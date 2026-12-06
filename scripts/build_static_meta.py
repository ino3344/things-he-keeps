import json, re, unicodedata
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.parse import urlparse
import requests

ROOT = Path(".")
scrape = json.loads((ROOT / "scraped-books.json").read_text(encoding="utf-8"))
meta = json.loads((ROOT / "decoded-book-meta.json").read_text(encoding="utf-8"))

def clean(s):
    s = re.sub(r"\s+", " ", str(s or "")).strip()
    s = re.sub(r"^(MD 한마디|책소개|도서 소개)\s*", "", s)
    return s[:420].rstrip(" .。") + ("…" if len(s) > 420 else "")

def translate(text, target):
    if not text:
        return ""
    try:
        r = requests.get(
            "https://translate.googleapis.com/translate_a/single",
            params={"client":"gtx","sl":"auto","tl":target,"dt":"t","q":text},
            headers={"User-Agent":"Mozilla/5.0"},
            timeout=18
        )
        r.raise_for_status()
        data = r.json()
        return "".join(part[0] for part in (data[0] or []) if part and part[0]).strip()
    except Exception as e:
        print("TRANSLATE_FAIL", target, str(e)[:120])
        return ""

def has_korean(s):
    return bool(re.search(r"[가-힣]", s))

def has_chinese(s):
    return bool(re.search(r"[\u4e00-\u9fff]", s))

def translate_record(args):
    item_id, source = args
    d = clean(source)
    if not d:
        return item_id, {}
    if has_korean(d):
        original_lang = "ko"
    elif has_chinese(d):
        original_lang = "zh"
    else:
        original_lang = "en"
    result = {original_lang: d}
    targets = [x for x in ("zh", "en", "ko") if x != original_lang]
    codes = {"zh":"zh-CN","en":"en","ko":"ko"}
    for target in targets:
        result[target] = translate(d, codes[target]) or d
    return item_id, result

items_by_id = {str(x.get("id")): x for x in scrape.get("items", [])}
translation_jobs = []
missing = []
for item_id, item in items_by_id.items():
    d = item.get("scraped") or {}
    rec = meta.setdefault(item_id, {})
    image = d.get("image") or ""
    if not image:
        m = re.search(r"/goods/(\d+)", d.get("url", ""))
        if m:
            image = f"https://image.yes24.com/goods/{m.group(1)}/XL"
    if image:
        rec["image"] = image
    year = d.get("year") or ""
    if year:
        rec["year"] = str(year)
    rec["metadataSource"] = "YES24"
    rec["metadataUrl"] = d.get("url") or ""
    description = d.get("description") or ""
    if not description:
        description = d.get("source_context") or ""
    if description:
        translation_jobs.append((item_id, description))
    else:
        missing.append(item_id)

translations = {}
with ThreadPoolExecutor(max_workers=8) as pool:
    futures = [pool.submit(translate_record, job) for job in translation_jobs]
    for f in as_completed(futures):
        try:
            item_id, values = f.result()
            translations[item_id] = values
        except Exception as e:
            print("DESCRIPTION_FAIL", str(e)[:120])

for item_id, values in translations.items():
    if values:
        rec = meta.setdefault(item_id, {})
        rec["descriptionI18n"] = values
        rec["description"] = values.get("zh") or values.get("en") or values.get("ko") or ""

# Fix known source-list author discrepancies in the archive data metadata.
meta.setdefault("B40", {})["creator"] = "한말숙"
meta.setdefault("B62", {})["creator"] = "김하 편역"

(ROOT / "book-meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
coverage = {
    "total": len(items_by_id),
    "matched": scrape.get("matched_count", 0),
    "with_image": sum(bool(meta.get(i, {}).get("image")) for i in items_by_id),
    "with_year": sum(bool(meta.get(i, {}).get("year")) for i in items_by_id),
    "with_description": sum(bool(meta.get(i, {}).get("descriptionI18n")) for i in items_by_id),
    "missing_description_ids": missing
}
(ROOT / "book-meta-coverage.json").write_text(json.dumps(coverage, ensure_ascii=False, indent=2), encoding="utf-8")
print("BOOK_META_COVERAGE", json.dumps(coverage, ensure_ascii=False))

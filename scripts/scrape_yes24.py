import json, re, time, unicodedata
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from urllib.parse import urljoin
import requests
from bs4 import BeautifulSoup

ROOT = Path(".")
session = requests.Session()
session.headers.update({"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36", "Accept-Language": "ko-KR,ko;q=0.9,en;q=0.8"})

def norm(s):
    return re.sub(r"[^0-9a-z가-힣ぁ-ゟァ-ヿ一-龯]", "", unicodedata.normalize("NFKC", str(s or "")).lower())

def meta(soup, key, attr="property"):
    tag = soup.find("meta", attrs={attr: key})
    return tag.get("content", "").strip() if tag else ""

def flatten_jsonld(value):
    if isinstance(value, dict):
        yield value
        for v in value.values():
            yield from flatten_jsonld(v)
    elif isinstance(value, list):
        for v in value:
            yield from flatten_jsonld(v)

def get_jsonld(soup):
    for tag in soup.find_all("script", type="application/ld+json"):
        try:
            raw = json.loads(tag.string or tag.get_text())
            yield from flatten_jsonld(raw)
        except Exception:
            continue

def page_data(url):
    try:
        r = requests.get(url, headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36", "Accept-Language": "ko-KR,ko;q=0.9,en;q=0.8"}, timeout=18)
        r.raise_for_status()
        soup = BeautifulSoup(r.text, "html.parser")
    except Exception as e:
        return {"url": url, "error": str(e)}

    title = meta(soup, "og:title") or (soup.find("h1").get_text(" ", strip=True) if soup.find("h1") else "")
    title = re.split(r"\s*[|｜]\s*", title)[0].strip()
    image = meta(soup, "og:image")
    description = meta(soup, "og:description") or meta(soup, "description", "name")
    author = meta(soup, "author", "name")
    date = ""
    jsonld = list(get_jsonld(soup))
    for obj in jsonld:
        if not title:
            title = str(obj.get("name") or title)
        if not image and obj.get("image"):
            image = obj.get("image")
            if isinstance(image, list):
                image = image[0] if image else ""
            if isinstance(image, dict):
                image = image.get("url", "")
        if not description and obj.get("description"):
            description = str(obj.get("description"))
        if not date and (obj.get("datePublished") or obj.get("dateCreated")):
            date = str(obj.get("datePublished") or obj.get("dateCreated"))[:10]
        if not author and obj.get("author"):
            a = obj.get("author")
            if isinstance(a, list):
                author = " ".join(str(x.get("name", "")) if isinstance(x, dict) else str(x) for x in a)
            elif isinstance(a, dict):
                author = str(a.get("name", ""))
            else:
                author = str(a)

    full_text = soup.get_text(" ", strip=True)
    if not date:
        # The first product-info date normally follows the publisher field.
        m = re.search(r"\|\s*[^|]{1,100}\|\s*(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일", full_text)
        if m:
            date = f"{int(m.group(1)):04d}-{int(m.group(2)):02d}-{int(m.group(3)):02d}"
        else:
            m = re.search(r"발행일\s*(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일", full_text)
            if m:
                date = f"{int(m.group(1)):04d}-{int(m.group(2)):02d}-{int(m.group(3)):02d}"

    # Prefer the dedicated book-introduction section over generic SEO text.
    intro = None
    for selector in ["#infoset_introduce", "#infoset_introduce .infoSetCont_wrap", ".infoSetCont_wrap", "[id*='introduce']"]:
        node = soup.select_one(selector)
        if node:
            txt = node.get_text(" ", strip=True)
            if len(txt) > 35:
                intro = txt
                break
    if intro:
        description = intro
    description = re.sub(r"\s+", " ", str(description or "")).strip()
    if len(description) > 700:
        description = description[:697].rstrip() + "…"

    return {
        "url": url, "title": title, "author": author, "date": date,
        "year": date[:4] if date else "", "image": image,
        "description": description, "http_status": r.status_code
    }

# Read the already-decoded archive source and its translation map.
bundle = json.loads((ROOT / "decoded-site-bundle.json").read_text(encoding="utf-8"))
source_js = bundle["content"]
start, end = source_js.index("{"), source_js.rindex("};") + 1
archive = json.loads(source_js[start:end])
items = archive.get("items", [])
meta_map = json.loads((ROOT / "decoded-book-meta.json").read_text(encoding="utf-8"))

source_url = "https://favorbook.co.kr/en/share/sangwonalpha-drive-one.html"
source_response = session.get(source_url, timeout=35)
source_response.raise_for_status()
source_soup = BeautifulSoup(source_response.text, "html.parser")

# Keep one record per YES24 product URL, preferring the anchor whose label is the book title.
records = {}
for a in source_soup.select("a[href]"):
    href = urljoin(source_url, a.get("href", ""))
    if "yes24.com/product/goods/" not in href:
        continue
    key = re.search(r"/product/goods/(\d+)", href, re.I)
    if not key:
        continue
    href = f"https://www.yes24.com/product/goods/{key.group(1)}"
    label = a.get_text(" ", strip=True)
    rec = records.setdefault(href, {"url": href, "labels": [], "context": ""})
    if label and label not in rec["labels"]:
        rec["labels"].append(label)
    # Capture the smallest parent context that contains both the linked title and Korean title/author.
    node = a
    best = ""
    for _ in range(6):
        if node.parent:
            node = node.parent
        txt = node.get_text(" ", strip=True)
        if 40 <= len(txt) <= 1400:
            best = txt
            if re.search(r"\([^)]*[가-힣][^)]*\)", txt):
                break
    if len(best) > len(rec["context"]):
        rec["context"] = best

print("UNIQUE_YES24_PRODUCTS", len(records))
scraped = []
rec_list = list(records.values())
with ThreadPoolExecutor(max_workers=8) as pool:
    future_map = {pool.submit(page_data, rec["url"]): rec for rec in rec_list}
    for i, future in enumerate(as_completed(future_map), 1):
        rec = future_map[future]
        try:
            d = future.result()
        except Exception as e:
            d = {"url": rec["url"], "error": str(e)}
        d["source_labels"] = rec["labels"]
        d["source_context"] = rec["context"][:1400]
        scraped.append(d)
        print(f"[{i}/{len(records)}] {d.get('title')} | {d.get('year')} | image={bool(d.get('image'))} | desc={bool(d.get('description'))}")

# Match product detail pages to archive items by Korean title and author.
unmatched = []
used = set()
for item in items:
    ititle, iauthor = norm(item.get("title")), norm(item.get("creator"))
    best, best_score = None, 0
    for d in scraped:
        if d.get("error") or d["url"] in used:
            continue
        ptitle, pauthor = norm(d.get("title")), norm(d.get("author"))
        score = 0
        if ititle and ptitle:
            if ititle == ptitle:
                score += 100
            elif ititle in ptitle or ptitle in ititle:
                score += 65
        if iauthor and pauthor:
            if iauthor in pauthor or pauthor in iauthor:
                score += 35
        # Some YES24 title fields include a subtitle or series suffix; source page's Korean title is a useful fallback.
        context = norm(d.get("source_context", ""))
        if ititle and ititle in context:
            score += 20
        if score > best_score:
            best, best_score = d, score
    if best and best_score >= 65:
        item["scraped"] = best
        used.add(best["url"])
    else:
        unmatched.append({"id": item.get("id"), "title": item.get("title"), "creator": item.get("creator"), "best_score": best_score})

output = {
    "source_url": source_url,
    "source_status": source_response.status_code,
    "source_product_count": len(records),
    "scraped_count": len(scraped),
    "matched_count": sum(1 for x in items if x.get("scraped")),
    "unmatched_items": unmatched,
    "items": items,
    "scraped_products": scraped
}
(ROOT / "scraped-books.json").write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding="utf-8")
print("MATCHED", output["matched_count"], "UNMATCHED", len(unmatched))
print("UNMATCHED_ITEMS", json.dumps(unmatched, ensure_ascii=False))

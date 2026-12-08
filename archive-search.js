(() => {
  const style = document.createElement('style');
  style.textContent = `
    .archive-search{display:flex;align-items:center;gap:14px;margin:22px 0 12px;padding:13px 0;border-bottom:1px solid #51463d}
    .archive-search .search-icon{position:relative;display:block;width:15px;height:15px;flex:0 0 15px;opacity:.78}
    .archive-search .search-icon:before{content:"";position:absolute;width:8px;height:8px;border:1.4px solid #c1ad9b;border-radius:50%;left:1px;top:1px}
    .archive-search .search-icon:after{content:"";position:absolute;width:6px;height:1.4px;background:#c1ad9b;transform:rotate(45deg);transform-origin:left center;left:9px;top:10px}
    .archive-search .search-label{flex:0 0 auto;font:9px var(--mono);letter-spacing:.13em;color:#9a8d81}
    .archive-search input{width:100%;min-width:0;background:transparent;border:0;outline:0;color:#eee;font:12px var(--mono);letter-spacing:.03em}
    .archive-search input::placeholder{color:#71675e}
    #collection [hidden],#filmGrid [hidden],#seriesGrid [hidden]{display:none!important}
    #films .series-head{margin-top:76px;padding:27px 0 0;border-top:1px solid #494039}
    #films .series-head .eyebrow{font:9px var(--mono);letter-spacing:.2em;color:#a38e7b}
    #films .series-head h3{font:italic clamp(34px,4.2vw,52px)/1.08 var(--serif);font-weight:400;margin:10px 0 0;color:#eee}
    #films .series-grid{display:block;max-width:none;margin-top:24px}
    #films .series-grid .film-card{display:grid;grid-template-columns:minmax(150px,220px) minmax(0,1fr);grid-template-rows:auto auto auto 1fr;grid-template-areas:"poster meta" "poster title" "poster original" "poster synopsis";column-gap:clamp(22px,4vw,48px);row-gap:7px;align-items:start;padding:24px;border:1px solid #39322d;background:linear-gradient(115deg,#1d1916,#11100f);max-width:100%;transition:border-color .25s}
    #films .series-grid .film-card:hover{border-color:#8a7868}
    #films .series-grid .film-poster{grid-area:poster;width:100%;aspect-ratio:2/3;height:auto}
    #films .series-grid .film-meta{grid-area:meta;margin:4px 0 7px;min-height:0}
    #films .series-grid .film-title{grid-area:title;font-size:clamp(27px,3.3vw,42px);line-height:1.1;min-height:0;margin:0}
    #films .series-grid .film-original{grid-area:original;min-height:0;font-size:11px}
    #films .series-grid .film-synopsis{grid-area:synopsis;font-size:14px;line-height:1.9;margin:15px 0 0;min-height:0;-webkit-line-clamp:unset;display:block;color:#b9b0a7;max-width:720px}
    @media(max-width:600px){
      .archive-search{gap:10px}.archive-search .search-label{font-size:8px}.archive-search input{font-size:11px}
      #films .series-grid .film-card{grid-template-columns:112px minmax(0,1fr);column-gap:15px;row-gap:5px;padding:14px}
      #films .series-grid .film-meta{font-size:8px;gap:5px;flex-wrap:wrap}
      #films .series-grid .film-title{font-size:25px}
      #films .series-grid .film-original{font-size:9px}
      #films .series-grid .film-synopsis{font-size:11px;line-height:1.65;margin-top:8px}
      #films .series-grid .film-poster{align-self:start}
    }
    @media(max-width:380px){#films .series-grid .film-card{grid-template-columns:94px minmax(0,1fr);padding:11px;column-gap:12px}}
  `;
  document.head.append(style);

  function addSearch({id, section, targetSelectors, label, placeholder, countSelector, countDefault}) {
    const root = document.querySelector(section);
    if (!root || document.getElementById(id)) return;
    const search = document.createElement('label');
    search.id = id;
    search.className = 'archive-search';
    search.innerHTML = '<span class="search-icon" aria-hidden="true"></span><span class="search-label">' + label + '</span><input type="search" placeholder="' + placeholder + '" autocomplete="off" aria-label="' + placeholder + '">';
    const head = root.querySelector('.section-head');
    if (head) head.insertAdjacentElement('afterend', search);
    const input = search.querySelector('input');
    const cards = () => targetSelectors.flatMap(sel => Array.from(document.querySelectorAll(sel + ' .film-card, ' + sel + ' .item-card')));
    const filter = () => {
      const all = cards();
      let shown = 0;
      all.forEach(card => {
        const match = !input.value.trim() || card.textContent.toLowerCase().includes(input.value.trim().toLowerCase());
        card.hidden = !match;
        if (match) shown++;
      });
      const count = document.querySelector(countSelector);
      if (count) count.textContent = input.value.trim() ? String(shown).padStart(2, '0') + ' RESULTS' : countDefault();
    };
    input.addEventListener('input', filter);
    const observer = new MutationObserver(filter);
    targetSelectors.forEach(sel => {
      const node = document.querySelector(sel);
      if (node) observer.observe(node, { childList: true, subtree: false });
    });
  }

  addSearch({
    id:'bookSearch', section:'#explore', targetSelectors:['#collection'],
    label:'SEARCH BOOKS', placeholder:'Search by title or author…',
    countSelector:'#count', countDefault:()=>document.querySelector('#collection')?.children.length + ' ITEMS'
  });
  addSearch({
    id:'filmSearch', section:'#films', targetSelectors:['#filmGrid','#seriesGrid'],
    label:'SEARCH THE SCREEN', placeholder:'Search films, series or creators…',
    countSelector:'#filmCount', countDefault:()=>document.querySelectorAll('#filmGrid .film-card').length + ' FILMS · ' + document.querySelectorAll('#seriesGrid .film-card').length + ' SERIES'
  });


 const archiveSearchLang={zh:{book:['搜索书籍','按书名或作者搜索……'],film:['搜索影视','搜索电影、剧集或创作者……']},en:{book:['SEARCH BOOKS','Search by title or author…'],film:['SEARCH THE SCREEN','Search films, series or creators…']},ko:{book:['도서 검색','제목 또는 저자로 검색…'],film:['영상 검색','영화, 시리즈 또는 창작자 검색…']}};
 document.addEventListener('thk:languagechange',()=>{const lang=window.THINGS_LANG||'zh',copy=archiveSearchLang[lang]||archiveSearchLang.zh;[['bookSearch','book'],['filmSearch','film']].forEach(([id,key])=>{const el=document.getElementById(id);if(!el)return;el.querySelector('.search-label').textContent=copy[key][0];el.querySelector('input').placeholder=copy[key][1];el.querySelector('input').setAttribute('aria-label',copy[key][1]);});});
  const seriesEyebrow = document.querySelector('#films .series-head .eyebrow');
  const seriesTitle = document.querySelector('#films .series-head h3');
  if (seriesEyebrow) seriesEyebrow.textContent = 'OTHERS / SERIES & TV';
  if (seriesTitle) seriesTitle.innerHTML = 'Beyond <i>the Cinema.</i>';
})();
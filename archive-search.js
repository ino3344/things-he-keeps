(() => {
 const style=document.createElement('style');style.textContent=`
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
 @media(max-width:600px){.archive-search{gap:10px}.archive-search .search-label{font-size:8px}.archive-search input{font-size:11px}#films .series-grid .film-card{grid-template-columns:112px minmax(0,1fr);column-gap:15px;row-gap:5px;padding:14px}#films .series-grid .film-meta{font-size:8px;gap:5px;flex-wrap:wrap}#films .series-grid .film-title{font-size:25px}#films .series-grid .film-original{font-size:9px}#films .series-grid .film-synopsis{font-size:11px;line-height:1.65;margin-top:8px}#films .series-grid .film-poster{align-self:start}}
 @media(max-width:380px){#films .series-grid .film-card{grid-template-columns:94px minmax(0,1fr);padding:11px;column-gap:12px}}
 `;document.head.append(style);
 const copy={
  zh:{bookLabel:'搜索书籍',bookPlaceholder:'按书名或作者搜索……',filmLabel:'搜索银幕档案',filmPlaceholder:'搜索电影、剧集或创作者……',results:n=>n+' 条结果',bookCount:n=>n+' 本收藏',filmCount:(f,s)=>f+' 部电影 · '+s+' 部剧集',seriesEyebrow:'剧集与电视',seriesTitle:'电影之外的<i>故事。</i>'},
  en:{bookLabel:'SEARCH BOOKS',bookPlaceholder:'Search by title or author…',filmLabel:'SEARCH THE SCREEN',filmPlaceholder:'Search films, series or creators…',results:n=>n+' RESULTS',bookCount:n=>n+' ITEMS',filmCount:(f,s)=>f+' FILMS · '+s+' SERIES',seriesEyebrow:'OTHERS / SERIES & TV',seriesTitle:'Beyond <i>the Cinema.</i>'},
  ko:{bookLabel:'도서 검색',bookPlaceholder:'책 제목 또는 저자로 검색…',filmLabel:'스크린 아카이브 검색',filmPlaceholder:'영화, 시리즈 또는 창작자 검색…',results:n=>n+'개 결과',bookCount:n=>n+'권',filmCount:(f,s)=>f+'편 영화 · '+s+'개 시리즈',seriesEyebrow:'시리즈와 TV',seriesTitle:'영화를 넘어선 <i>이야기.</i>'}
 };
 let lang=window.THINGS_LANG||'zh';const fields=[];
 function addSearch({id,section,targetSelectors,labelKey,placeholderKey,countSelector,countDefault}){
  const root=document.querySelector(section);if(!root||document.getElementById(id))return;
  const search=document.createElement('label');search.id=id;search.className='archive-search';search.innerHTML='<span class="search-icon" aria-hidden="true"></span><span class="search-label"></span><input type="search" autocomplete="off">';
  const head=root.querySelector('.section-head');if(head)head.insertAdjacentElement('afterend',search);
  const label=search.querySelector('.search-label'),input=search.querySelector('input');
  const cards=()=>targetSelectors.flatMap(sel=>Array.from(document.querySelectorAll(sel+' .film-card, '+sel+' .item-card')));
  const filter=()=>{const all=cards();let shown=0;all.forEach(card=>{const match=!input.value.trim()||card.textContent.toLowerCase().includes(input.value.trim().toLowerCase());card.hidden=!match;if(match)shown++;});const count=document.querySelector(countSelector);if(count)count.textContent=input.value.trim()?copy[lang].results(shown):countDefault();};
  input.addEventListener('input',filter);const observer=new MutationObserver(filter);targetSelectors.forEach(sel=>{const node=document.querySelector(sel);if(node)observer.observe(node,{childList:true,subtree:false});});
  fields.push({label,input,labelKey,placeholderKey,filter});
 }
 function applyLanguage(next){
  lang=['zh','en','ko'].includes(next)?next:(window.THINGS_LANG||'zh');const c=copy[lang];
  fields.forEach(field=>{field.label.textContent=c[field.labelKey];field.input.placeholder=c[field.placeholderKey];field.input.setAttribute('aria-label',c[field.placeholderKey]);field.filter();});
  const eyebrow=document.querySelector('#films .series-head .eyebrow'),title=document.querySelector('#films .series-head h3');
  if(eyebrow)eyebrow.textContent=c.seriesEyebrow;if(title)title.innerHTML=c.seriesTitle;
 }
 addSearch({id:'bookSearch',section:'#explore',targetSelectors:['#collection'],labelKey:'bookLabel',placeholderKey:'bookPlaceholder',countSelector:'#count',countDefault:()=>copy[lang].bookCount(document.querySelectorAll('#collection .item-card').length)});
 addSearch({id:'filmSearch',section:'#films',targetSelectors:['#filmGrid','#seriesGrid'],labelKey:'filmLabel',placeholderKey:'filmPlaceholder',countSelector:'#filmCount',countDefault:()=>copy[lang].filmCount(document.querySelectorAll('#filmGrid .film-card').length,document.querySelectorAll('#seriesGrid .film-card').length)});
 document.addEventListener('thk:languagechange',e=>applyLanguage(e.detail?.lang));applyLanguage(lang);
})();

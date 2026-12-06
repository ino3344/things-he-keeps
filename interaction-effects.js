(()=>{const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const css=document.createElement('style');css.textContent=`
#collection .item-card{transform-style:preserve-3d;transition:transform .45s,filter .45s}#collection .item-card:hover{transform:translateY(-5px) rotateY(-2deg);filter:drop-shadow(8px 12px 12px #0005)}#collection .item-visual{overflow:hidden;position:relative}#collection .item-visual img{transition:transform .8s}#collection .item-card:hover .item-visual img{transform:scale(1.035)}
#films #filmGrid{display:flex!important;gap:18px!important;overflow-x:auto!important;overflow-y:hidden!important;padding:22px 4px 28px!important;scroll-snap-type:x mandatory;scrollbar-width:thin;scrollbar-color:#786052 transparent}#films #filmGrid .film-card{flex:0 0 clamp(190px,23vw,260px)!important;scroll-snap-align:start}#films .film-scroll-hint{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin:-10px 2px 30px;color:#9a8c80;font:8px var(--mono);letter-spacing:.16em}#films .film-scroll-hint .hint-cn{font:11px var(--cond);letter-spacing:.08em;color:#82776e}#films #filmGrid .film-poster{border:8px solid #28221f!important;border-block-width:13px!important;position:relative}#films #filmGrid .film-poster:before,#films #filmGrid .film-poster:after{content:"";position:absolute;left:0;right:0;height:5px;z-index:2;pointer-events:none;background:radial-gradient(circle,#a89a88 1.5px,transparent 2.5px) 0 0/21px 5px}#films #filmGrid .film-poster:before{top:-10px}#films #filmGrid .film-poster:after{bottom:-10px}
#music .track-artwork{border-radius:50%!important;overflow:visible!important;box-shadow:0 0 0 8px #171513,0 0 0 9px #51443a,0 8px 22px #0008!important;transition:transform .5s}#music .track-artwork:before{inset:0!important;width:100%!important;height:100%!important;right:auto!important;top:auto!important;border:0!important;border-radius:50%!important;background:repeating-radial-gradient(circle,#171615 0 2px,#292522 3px 4px,#151413 5px 7px)!important;z-index:-1!important}#music .track-artwork:after{width:25%!important;aspect-ratio:1;right:37.5%!important;top:37.5%!important;border:5px solid #25201c!important;background:#a98270!important}#music .track-artwork img{border-radius:50%;inset:17%!important;width:66%!important;height:66%!important;z-index:1}#music .track-card:hover .track-artwork{transform:rotate(12deg)}#music .track-artwork.spinning{animation:vinylSpin 8s linear infinite}@keyframes vinylSpin{to{transform:rotate(360deg)}}
#surprise .draw-card{height:auto!important;min-height:0!important;width:100%!important;background:radial-gradient(ellipse at 50% 45%,#29201c,#171412 68%)!important;border:1px solid #39322d!important;padding:20px 14px!important;overflow:visible!important}#surprise .draw-inner{display:none!important}#surprise .archive-scene{width:100%;min-height:clamp(270px,42vw,405px);display:grid;place-items:center}#surprise .archive-envelope{width:min(650px,92vw);aspect-ratio:1.22;position:relative;cursor:pointer;filter:drop-shadow(0 20px 20px #0009);transition:transform .4s;isolation:isolate}#surprise .archive-envelope:hover{transform:translateY(-3px)}#surprise .env-back{position:absolute;inset:0;background:linear-gradient(145deg,#392b28,#251c1b 65%,#1d1716);clip-path:polygon(50% 0,100% 51%,100% 100%,0 100%,0 51%)}#surprise .env-lining{position:absolute;left:4%;right:4%;top:9%;height:67%;clip-path:polygon(50% 0,100% 58%,50% 100%,0 58%);background:repeating-linear-gradient(35deg,#e7dece 0 20px,#d9cbb8 21px 22px)}#surprise .env-paper{position:absolute;left:25%;width:50%;height:70%;bottom:14%;padding:clamp(12px,3vw,26px);background:#e8dfd1;color:#45382e;box-shadow:0 5px 15px #0005;transform:translateY(15%);transition:transform .9s;z-index:2;text-align:left}#surprise .env-paper strong{font:italic clamp(12px,2vw,20px) Georgia}#surprise .env-paper small{position:absolute;bottom:12px;right:12px;font:7px var(--mono);letter-spacing:.12em;color:#8b7868}#surprise .env-pocket{position:absolute;inset:30% 0 0;background:linear-gradient(145deg,#4b3932,#2d211f);clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%);z-index:4}#surprise .env-flap{position:absolute;inset:0 0 auto;height:54%;background:linear-gradient(145deg,#554039,#332522);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .75s;z-index:5}#surprise .archive-reveal{position:absolute;left:50%;bottom:9%;width:36%;height:78%;padding:9px;background:#e7ddce;color:#493b30;z-index:3;opacity:0;transform:translate(-50%,25%) scale(.86);transition:opacity .55s .25s,transform .85s;box-shadow:0 8px 24px #0007;pointer-events:none}#surprise .archive-reveal.show{opacity:1;transform:translate(-50%,-32%) scale(1);z-index:6}#surprise .archive-reveal img{width:100%;height:62%;object-fit:cover;display:block}#surprise .archive-reveal{pointer-events:auto;cursor:pointer}#surprise .archive-reveal .archive-entry-link{display:block;color:inherit;text-decoration:none;cursor:pointer}#surprise .archive-reveal .archive-entry-link:hover .name{text-decoration:underline;text-decoration-color:#a98d78;text-underline-offset:3px}#surprise .archive-reveal .entry-hint{font:7px var(--mono);letter-spacing:.1em;color:#98745f;margin-top:6px}#surprise .archive-reveal .kind{font:7px var(--mono);letter-spacing:.13em;color:#98745f;margin-top:7px}#surprise .archive-reveal .name{font:italic clamp(11px,1.5vw,16px)/1.15 Georgia;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#surprise .archive-envelope.open .env-flap{transform:rotateX(180deg)}#surprise .archive-envelope.open .env-paper{transform:translateY(-10%)}#guestbook .desk-form{background:#e4dacb!important;color:#312b26!important;padding:clamp(22px,4vw,38px)!important;box-shadow:0 18px 35px #0005;transform:rotate(-.4deg)}#guestbook .desk-form label{color:#847568!important}#guestbook .desk-form input,#guestbook .desk-form textarea,#guestbook .desk-form select{background:transparent!important;color:#312b26!important;border-color:#b9aa98!important}#guestbook .desk-form .desk-submit{background:#4b3932!important;color:#eee2d6!important}@media(max-width:680px){#films #filmGrid .film-card{flex-basis:72vw!important}#films .film-scroll-hint{justify-content:center;margin-top:-8px;gap:8px}#films .film-scroll-hint .hint-cn{font-size:10px}#surprise .archive-envelope{width:94vw}#surprise .archive-reveal{width:39%;padding:6px}#guestbook .desk-form{transform:none}}#surprise .archive-reveal .archive-entry-link{position:relative;z-index:1}#music .track-card.archive-track-focus{outline:1px solid #a98d78;outline-offset:5px;transition:outline .25s}
@media(prefers-reduced-motion:reduce){#collection .item-card,#music .track-artwork,#surprise .env-paper,#surprise .env-flap,#surprise .archive-reveal{transition:none!important;animation:none!important}}`;document.head.append(css);
const bookTurnStyle=document.createElement('style');
bookTurnStyle.textContent=`
#collection .item-card{cursor:pointer;perspective:1500px}
#collection .item-visual{box-shadow:inset 5px 0 9px #0005,0 8px 18px #0003}
#collection .item-card:hover .item-visual{box-shadow:inset 7px 0 10px #0006,0 14px 25px #0005}
.book-page-turn-clone{position:fixed!important;z-index:100000!important;margin:0!important;pointer-events:none!important;transform-origin:left center!important;transform:perspective(1400px) rotateY(0deg);transition:transform .62s cubic-bezier(.22,.75,.18,1),filter .62s;filter:drop-shadow(0 8px 10px #0005);overflow:visible!important;backface-visibility:hidden}
.book-page-turn-clone img,.book-page-turn-clone .item-number,.book-page-turn-clone .item-open,.book-page-turn-clone .item-placeholder{backface-visibility:hidden}
.book-page-turn-clone:after{content:"";position:absolute;inset:0;z-index:8;background:linear-gradient(90deg,#c9bca9,#eee5d8 12%,#d7cbbb 100%);border-left:5px solid #9d8a75;box-shadow:inset -12px 0 18px #6c58442b;transform:rotateY(180deg);backface-visibility:hidden}
.book-page-turn-clone.is-turning{transform:perspective(1400px) rotateY(-168deg);filter:drop-shadow(18px 14px 12px #0008)}
#detail.active #detailContent .detail-layout{transform-origin:left center;animation:archiveDetailEnter .65s cubic-bezier(.2,.75,.2,1) both}
@keyframes archiveDetailEnter{from{opacity:0;transform:translateX(18px) rotateY(-5deg)}to{opacity:1;transform:translateX(0) rotateY(0)}}
#collection .item-card:focus-visible{outline:1px solid #b89b86;outline-offset:7px}
@media(prefers-reduced-motion:reduce){.book-page-turn-clone{transition:none!important}#detail.active #detailContent .detail-layout{animation:none!important}}
`;
document.head.append(bookTurnStyle);
const vinylTouchStyle=document.createElement('style');
vinylTouchStyle.textContent=`
#music .track-artwork{cursor:pointer;touch-action:manipulation}
#music .track-artwork:focus-visible{outline:1px solid #b99a84;outline-offset:10px}
#music .track-artwork.is-pinned{animation:vinylSpin 8s linear infinite}
#music .track-artwork .vinyl-touch-hint{display:none;position:absolute;left:50%;bottom:-27px;transform:translateX(-50%);white-space:nowrap;font:7px var(--mono);letter-spacing:.15em;color:#9e8a7a}
@media(hover:none),(max-width:680px){#music .track-artwork .vinyl-touch-hint{display:block}}
@media(prefers-reduced-motion:reduce){#music .track-artwork.is-pinned{animation:none!important}#music .track-artwork.spinning{transform:none!important}}
`;
document.head.append(vinylTouchStyle);


const shelf=$('#musicShelf');if(shelf){const bind=()=>shelf.querySelectorAll('.track-artwork:not([data-spin-bound])').forEach(el=>{el.dataset.spinBound='1';el.setAttribute('role','button');el.setAttribute('tabindex','0');el.setAttribute('aria-pressed','false');el.setAttribute('aria-label','Spin vinyl artwork: '+(el.dataset.title||el.dataset.track||''));el.addEventListener('mouseenter',()=>el.classList.add('spinning'));el.addEventListener('mouseleave',()=>{if(!el.classList.contains('is-pinned'))el.classList.remove('spinning')});const toggle=()=>{const pinned=el.classList.toggle('is-pinned');el.classList.toggle('spinning',pinned);el.setAttribute('aria-pressed',String(pinned));};el.addEventListener('click',toggle);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});const hint=document.createElement('span');hint.className='vinyl-touch-hint';hint.textContent='TAP TO SPIN';el.append(hint);});bind();new MutationObserver(bind).observe(shelf,{childList:true,subtree:true});}
const books=(window.ARCHIVE_DEFAULT?.items||[]).map(x=>{const m=(window.BOOK_META||{})[String(x.id)]||{};return{kind:'BOOK',id:x.id,title:m.originalTitle||x.originalTitle||x.title,sub:m.creator||x.creator||'',img:m.image||x.image||'',year:m.year||x.year||''}}),films=(window.FILM_META?.films||[]).map(x=>({kind:'FILM',id:x.id,title:x.title?.zh||x.original,sub:x.original||'',img:x.poster||'',year:x.year||''})),tracks=(window.MUSIC_META?.tracks||[]).map(x=>({kind:'MUSIC',id:x.id,title:x.title,sub:x.artist||'',img:'',year:x.year||''})),pool=[...books,...films,...tracks].filter(x=>x.title);
const filmGrid=$('#filmGrid');if(filmGrid&&!$('#filmScrollHint')){const hint=document.createElement('div');hint.id='filmScrollHint';hint.className='film-scroll-hint';hint.innerHTML='<span>SCROLL TO EXPLORE →</span><span class="hint-cn">左右滑动，继续浏览</span>';filmGrid.insertAdjacentElement('afterend',hint);}
const card=$('#drawCard'),btn=$('#drawBtn');if(card&&btn&&pool.length){card.innerHTML='<div class="archive-scene"><div class="archive-envelope" id="archiveEnvelope"><div class="env-back"></div><div class="env-lining"></div><div class="env-paper"><strong>A little something, kept for you</strong><div style="height:1px;background:#c8b9a6;margin-top:13px;width:80%"></div><small>FROM THE PRIVATE ARCHIVE</small></div><div class="archive-reveal" id="archiveReveal"></div><div class="env-pocket"></div><div class="env-flap"></div></div></div><p class="letter-caption">OPEN THE ENVELOPE · FIND SOMETHING TO KEEP</p>';const env=$('#archiveEnvelope'),reveal=$('#archiveReveal');let opened=false,last=null;function openEntry(x){if(x.kind==='BOOK'){const target=document.querySelector('#collection .item-card[data-id="'+CSS.escape(String(x.id))+'"]');if(target)target.click();}else if(x.kind==='FILM'){const target=document.querySelector('#filmGrid .film-card[data-film-id="'+CSS.escape(String(x.id))+'"]');if(target)target.click();}else if(x.kind==='MUSIC'){const nav=document.querySelector('[data-page="music"]');if(nav)nav.click();requestAnimationFrame(()=>{const art=document.querySelector('#musicShelf [data-track="'+CSS.escape(String(x.id))+'"]');const row=art?.closest('.track-card');if(row){row.scrollIntoView({behavior:'smooth',block:'center'});row.classList.add('archive-track-focus');setTimeout(()=>row.classList.remove('archive-track-focus'),1800);}});}}
function draw(){let x=pool[Math.floor(Math.random()*pool.length)];if(last&&x.id===last.id&&x.kind===last.kind)x=pool[(pool.indexOf(x)+1)%pool.length];last=x;opened=true;env.classList.add('open');const art=x.img?'<img src="'+esc(x.img)+'" alt="'+esc(x.title)+'" onerror="this.remove()">':'<div style="height:62%;display:grid;place-items:center;background:radial-gradient(circle,#a78a75,#46352d);font:34px Georgia;color:#eee">🥀</div>';reveal.innerHTML='<a class="archive-entry-link" href="#" aria-label="Open '+esc(x.title)+'">'+art+'<div class="kind">'+esc(x.kind)+' · '+esc(x.id)+'</div><div class="name">'+esc(x.title)+'</div><div style="font:7px var(--mono);margin-top:4px">'+esc(x.sub)+'</div><div class="entry-hint">OPEN IN ARCHIVE ↗</div></a>';reveal.classList.add('show');reveal.querySelector('a').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openEntry(x);});btn.textContent='DRAW AGAIN ↗';}
function activate(){if(opened){env.classList.remove('open');reveal.classList.remove('show');opened=false;setTimeout(draw,420)}else draw()}
card.onclick=null;btn.onclick=activate;env.addEventListener('click',activate);env.setAttribute('role','button');env.setAttribute('tabindex','0');env.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});btn.textContent='DRAW FROM THE ARCHIVE ↗';}

/* Book cover page-turn transition: preserve the existing archive detail handler. */
const bookShelf=$('#collection');
if(bookShelf){
 const enhanceBookCards=()=>{
  bookShelf.querySelectorAll('.item-card').forEach(card=>{
   if(card.dataset.turnAccess==='1')return;
   card.dataset.turnAccess='1';
   card.setAttribute('role','button');
   card.setAttribute('tabindex','0');
   card.setAttribute('aria-label','Open book '+(card.querySelector('.item-title')?.textContent||card.dataset.id));
   card.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}
   });
  });
 };
 enhanceBookCards();
 new MutationObserver(enhanceBookCards).observe(bookShelf,{childList:true,subtree:true});
 document.addEventListener('click',e=>{
  const card=e.target.closest?.('#collection .item-card');
  if(!card||card.dataset.pageTurning==='1'||e.defaultPrevented)return;
  const visual=card.querySelector('.item-visual');
  if(!visual)return;
  e.preventDefault();
  e.stopImmediatePropagation();
  card.dataset.pageTurning='1';
  const rect=visual.getBoundingClientRect();
  const page=visual.cloneNode(true);
  page.classList.add('book-page-turn-clone');
  Object.assign(page.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});
  document.body.append(page);
  visual.style.visibility='hidden';
  void page.offsetWidth;
  requestAnimationFrame(()=>page.classList.add('is-turning'));
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(()=>{
   page.remove();
   visual.style.visibility='';
   delete card.dataset.pageTurning;
   if(typeof card.onclick==='function')card.onclick.call(card,e);
  },reduced?40:620);
 },true);
}

})();
(()=>{const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const css=document.createElement('style');css.textContent=`
#collection .item-card{transform-style:preserve-3d;transition:transform .45s,filter .45s}#collection .item-card:hover{transform:translateY(-5px) rotateY(-2deg);filter:drop-shadow(8px 12px 12px #0005)}#collection .item-visual{overflow:hidden;position:relative}#collection .item-visual img{transition:transform .8s}#collection .item-card:hover .item-visual img{transform:scale(1.035)}
#films #filmGrid{display:flex!important;gap:18px!important;overflow-x:auto!important;overflow-y:hidden!important;padding:22px 4px 28px!important;scroll-snap-type:x mandatory;scrollbar-width:thin;scrollbar-color:#786052 transparent}#films #filmGrid .film-card{flex:0 0 clamp(190px,23vw,260px)!important;scroll-snap-align:start}#films .film-scroll-hint{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin:-10px 2px 30px;color:#9a8c80;font:8px var(--mono);letter-spacing:.16em}#films .film-scroll-hint .hint-cn{font:11px var(--cond);letter-spacing:.08em;color:#82776e}#films #filmGrid .film-poster{border:8px solid #28221f!important;border-block-width:13px!important;position:relative}#films #filmGrid .film-poster:before,#films #filmGrid .film-poster:after{content:"";position:absolute;left:0;right:0;height:5px;z-index:2;pointer-events:none;background:radial-gradient(circle,#a89a88 1.5px,transparent 2.5px) 0 0/21px 5px}#films #filmGrid .film-poster:before{top:-10px}#films #filmGrid .film-poster:after{bottom:-10px}
#music .track-artwork{border-radius:50%!important;overflow:visible!important;box-shadow:0 0 0 8px #171513,0 0 0 9px #51443a,0 8px 22px #0008!important;transition:transform .5s}#music .track-artwork:before{inset:0!important;width:100%!important;height:100%!important;right:auto!important;top:auto!important;border:0!important;border-radius:50%!important;background:repeating-radial-gradient(circle,#171615 0 2px,#292522 3px 4px,#151413 5px 7px)!important;z-index:-1!important}#music .track-artwork:after{width:25%!important;aspect-ratio:1;right:37.5%!important;top:37.5%!important;border:5px solid #25201c!important;background:#a98270!important}#music .track-artwork img{border-radius:50%;inset:17%!important;width:66%!important;height:66%!important;z-index:1}#music .track-artwork{will-change:transform;cursor:pointer}#music .track-artwork.spinning{animation:vinylSpin 3.8s linear infinite!important}#music .track-card:hover .track-artwork:not(.spinning){transform:rotate(12deg)}#music .track-card:focus-within .track-artwork{animation:vinylSpin 3.8s linear infinite}@keyframes vinylSpin{to{transform:rotate(360deg)}}@media(hover:none){#music .track-artwork:active{animation:vinylSpin 1.2s linear infinite}}
#surprise .surprise-wrap{width:100%!important;max-width:none!important;margin:0 auto!important;padding:clamp(34px,5vw,76px) 0 54px!important;text-align:center}
#surprise .surprise-wrap>.eyebrow{letter-spacing:.22em;color:#a88f7c}
#surprise .surprise-wrap>h2{font:italic clamp(34px,5vw,58px)/1.05 var(--serif);font-weight:400;margin:14px 0 10px;color:#eee4da}
#surprise .surprise-wrap>.muted{margin:0 auto 24px;color:#a79a8e;font-size:13px}
#surprise .draw-card{width:100%!important;max-width:none!important;height:auto!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}
#surprise .archive-stage{position:relative;width:100%;min-height:clamp(570px,70vw,820px);display:flex;flex-direction:column;align-items:center;justify-content:center;isolation:isolate;overflow:visible}
#surprise .archive-wordline{position:relative;z-index:8;margin:0 0 14px;min-height:clamp(62px,8vw,100px);display:flex;align-items:center;justify-content:center;gap:clamp(10px,2vw,24px);color:#d4b7a1}
#surprise .archive-wordline .word-prefix{font:9px var(--mono);letter-spacing:.2em;color:#968477}
#surprise .liquid-word{display:inline-block;min-width:5.8ch;text-align:center;font:italic clamp(48px,8vw,94px)/.95 var(--serif);font-weight:400;letter-spacing:-.065em;color:#e3c7b0;transform-origin:center;transition:filter .24s ease,transform .45s cubic-bezier(.2,.8,.2,1),opacity .24s ease;filter:url(#softLiquid);text-shadow:0 0 28px #b58d6a22}
#surprise .liquid-word.morphing{filter:blur(7px);transform:scaleX(1.12) scaleY(.82);opacity:.68}
#surprise .archive-scene{position:relative;width:min(94vw,1120px);height:clamp(470px,60vw,690px);display:grid;place-items:center;isolation:isolate;margin:0 auto}
#surprise .archive-orbit{position:absolute;width:min(76vw,790px);height:min(76vw,790px);max-width:790px;max-height:790px;border-radius:50%;pointer-events:none;animation:orbitTurn 100s linear infinite}
#surprise .archive-orbit:before{content:"";position:absolute;inset:0;border:1px solid #a68d7538;border-radius:50%;box-shadow:0 0 80px #9e78601a,inset 0 0 70px #9e78600b}
#surprise .archive-orbit:after{content:"";position:absolute;inset:7%;border:1px solid #a68d751b;border-radius:50%}
#surprise .orbit-item{position:absolute;left:50%;top:50%;width:clamp(68px,8vw,104px);height:clamp(94px,12vw,142px);padding:4px;background:#e7ddcf;box-shadow:0 12px 30px #0008,0 0 0 1px #f2e6d622;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(calc(min(38vw,365px) * -1)) rotate(calc(var(--angle) * -1));display:flex;overflow:hidden;backface-visibility:hidden}
#surprise .orbit-item img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.84)}
#surprise .archive-envelope{width:clamp(190px,24vw,270px);aspect-ratio:1.22;position:relative;cursor:pointer;filter:drop-shadow(0 24px 28px #000b);transition:transform .4s;isolation:isolate;z-index:4}
#surprise .archive-envelope:hover{transform:translateY(-5px) scale(1.015)}
#surprise .env-back{position:absolute;inset:0;background:linear-gradient(145deg,#392b28,#251c1b 65%,#1d1716);clip-path:polygon(50% 0,100% 51%,100% 100%,0 100%,0 51%)}
#surprise .env-lining{position:absolute;left:4%;right:4%;top:9%;height:67%;clip-path:polygon(50% 0,100% 58%,50% 100%,0 58%);background:repeating-linear-gradient(35deg,#e7dece 0 20px,#d9cbb8 21px 22px)}
#surprise .env-paper{position:absolute;left:25%;width:50%;height:70%;bottom:14%;padding:clamp(12px,3vw,20px);background:#e8dfd1;color:#45382e;box-shadow:0 5px 15px #0005;transform:translateY(15%);transition:transform .9s;z-index:2;text-align:left}
#surprise .env-paper strong{font:italic clamp(11px,1.5vw,16px) Georgia}
#surprise .env-paper small{position:absolute;bottom:10px;right:10px;font:6px var(--mono);letter-spacing:.1em;color:#8b7868}
#surprise .env-pocket{position:absolute;inset:30% 0 0;background:linear-gradient(145deg,#4b3932,#2d211f);clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%);z-index:4}
#surprise .env-flap{position:absolute;inset:0 0 auto;height:54%;background:linear-gradient(145deg,#554039,#332522);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .75s;z-index:5}
#surprise .archive-reveal{position:absolute;left:50%;bottom:9%;width:43%;height:78%;box-sizing:border-box;padding:8px;background:#e7ddce;color:#493b30;z-index:3;opacity:0;transform:translate(-50%,25%) scale(.86);transition:opacity .55s .25s,transform .85s;box-shadow:0 8px 24px #0007;pointer-events:none;display:flex;flex-direction:column;overflow:hidden}
#surprise .archive-reveal.show{opacity:1;transform:translate(-50%,-32%) scale(1);z-index:6}
#surprise .archive-reveal img,#surprise .archive-reveal .archive-art{width:100%;height:62%;min-height:0;flex:0 0 62%;object-fit:cover;display:grid;place-items:center}
#surprise .archive-reveal .archive-music-art{background:radial-gradient(circle at 50% 50%,#b49a83 0 4%,#3b3029 4.5% 6%,#181614 6.5% 40%,#2c2520 40.5% 42%,#171513 43% 62%,#342a24 63% 64%,#171513 65%);position:relative}
#surprise .archive-reveal .archive-music-art:after{content:'🥀';font:clamp(20px,3vw,30px) Georgia}
#surprise .archive-reveal .kind{flex:0 0 auto;font:7px var(--mono);letter-spacing:.13em;color:#98745f;margin-top:7px}
#surprise .archive-reveal .name{font:italic clamp(11px,1.5vw,16px)/1.15 Georgia;margin-top:4px;min-height:2.3em;max-height:2.3em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#surprise .archive-reveal .archive-sub{min-height:2.2em;max-height:2.2em;overflow:hidden;flex:0 0 auto}
#surprise .archive-reveal .archive-entry-link{display:flex;flex-direction:column;width:100%;height:100%;min-height:0;color:inherit;text-decoration:none;cursor:pointer;position:relative;z-index:1}
#surprise .archive-reveal .entry-hint{font:7px var(--mono);letter-spacing:.1em;color:#98745f;margin-top:6px}
#surprise .archive-envelope.open .env-flap{transform:rotateX(180deg)}
#surprise .archive-envelope.open .env-paper{transform:translateY(-10%)}
#surprise .letter-caption{font:8px var(--mono);letter-spacing:.18em;color:#88796d;text-align:center;margin:12px 0 0}
#surprise #drawBtn{margin-top:8px}
@keyframes orbitTurn{to{transform:rotate(360deg)}}
@media(max-width:680px){#surprise .archive-stage{min-height:540px}#surprise .archive-wordline{margin-bottom:0;min-height:72px;flex-direction:column;gap:6px}#surprise .archive-wordline .word-prefix{font-size:7px}#surprise .liquid-word{font-size:54px}#surprise .archive-scene{width:100%;height:440px}#surprise .archive-orbit{width:88vw;height:88vw}#surprise .orbit-item{width:54px;height:76px;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(-42vw) rotate(calc(var(--angle) * -1))}#surprise .archive-envelope{width:190px}#surprise .archive-reveal{width:43%;padding:6px}#surprise .surprise-wrap{padding-top:30px!important}}
@media(max-width:390px){#surprise .archive-scene{height:400px}#surprise .archive-orbit{width:92vw;height:92vw}#surprise .orbit-item{width:46px;height:66px;transform:translate(-50%,-50%) rotate(var(--angle)) translateY(-44vw) rotate(calc(var(--angle) * -1))}#surprise .archive-envelope{width:170px}}
@media(prefers-reduced-motion:reduce){#surprise .archive-orbit{animation:none}#surprise .liquid-word{transition:none}}
#guestbook .desk-form{background:#e4dacb!important;color:#312b26!important;padding:clamp(22px,4vw,38px)!important;box-shadow:0 18px 35px #0005;transform:rotate(-.4deg)}#guestbook .desk-form label{color:#847568!important}#guestbook .desk-form input,#guestbook .desk-form textarea,#guestbook .desk-form select{background:transparent!important;color:#312b26!important;border-color:#b9aa98!important}#guestbook .desk-form .desk-submit{background:#4b3932!important;color:#eee2d6!important}@media(max-width:680px){#films #filmGrid .film-card{flex-basis:72vw!important}#films .film-scroll-hint{justify-content:center;margin-top:-8px;gap:8px}#films .film-scroll-hint .hint-cn{font-size:10px}#surprise .archive-envelope{width:94vw}#surprise .archive-reveal{width:39%;padding:6px}#guestbook .desk-form{transform:none}}#surprise .archive-reveal .archive-entry-link{position:relative;z-index:1}#music .track-card.archive-track-focus{outline:1px solid #a98d78;outline-offset:5px;transition:outline .25s}
@media(prefers-reduced-motion:reduce){#collection .item-card,#music .track-artwork,#surprise .env-paper,#surprise .env-flap,#surprise .archive-reveal{transition:none!important;animation:none!important}}`;css.textContent += '\n#surprise .archive-envelope{width:clamp(190px,24vw,270px)!important}\n@media(max-width:680px){#surprise .archive-envelope{width:190px!important}#surprise .archive-scene{height:440px!important}#surprise .archive-orbit{width:88vw!important;height:88vw!important}}\n@media(max-width:390px){#surprise .archive-envelope{width:170px!important}#surprise .archive-scene{height:400px!important}#surprise .archive-orbit{width:92vw!important;height:92vw!important}}';document.head.append(css);
const shelf=$('#musicShelf');if(shelf){const bind=()=>shelf.querySelectorAll('.track-artwork:not([data-spin-bound])').forEach(el=>{el.dataset.spinBound='1';el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')el.classList.add('spinning')});el.addEventListener('pointerleave',()=>el.classList.remove('spinning'));el.addEventListener('focus',()=>el.classList.add('spinning'));el.addEventListener('blur',()=>el.classList.remove('spinning'));});bind();new MutationObserver(bind).observe(shelf,{childList:true,subtree:true});}
const books=(window.ARCHIVE_DEFAULT?.items||[]).map(x=>{const m=(window.BOOK_META||{})[String(x.id)]||{};return{kind:'BOOK',id:x.id,title:m.originalTitle||x.originalTitle||x.title,sub:m.creator||x.creator||'',img:m.image||x.image||'',year:m.year||x.year||''}}),films=(window.FILM_META?.films||[]).map(x=>({kind:'FILM',id:x.id,title:x.title?.zh||x.original,sub:x.original||'',img:x.poster||'',year:x.year||''})),tracks=(window.MUSIC_META?.tracks||[]).map(x=>({kind:'MUSIC',id:x.id,title:x.title,sub:x.artist||'',img:'',year:x.year||''})),pool=[...books,...films,...tracks].filter(x=>x.title);
const filmGrid=$('#filmGrid');if(filmGrid&&!$('#filmScrollHint')){const hint=document.createElement('div');hint.id='filmScrollHint';hint.className='film-scroll-hint';hint.innerHTML='<span>SCROLL TO EXPLORE →</span><span class="hint-cn">左右滑动，继续浏览</span>';filmGrid.insertAdjacentElement('afterend',hint);}
const card=$('#drawCard'),btn=$('#drawBtn');if(card&&btn&&pool.length){
const imagePool=pool.filter(x=>x.img&&/^https?:\/\//i.test(x.img));
const orbitBase=imagePool.slice();
const orbitTracks=(window.MUSIC_META?.tracks||[]).slice(0,18);
card.innerHTML='<svg aria-hidden="true" width="0" height="0" style="position:absolute"><filter id="archiveLiquidSoft" x="-30%" y="-40%" width="160%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.018" numOctaves="2" seed="8" result="noise"><animate attributeName="baseFrequency" values="0.008 0.018;0.011 0.022;0.008 0.018" dur="2.4s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G"><animate attributeName="scale" values="0;5;0" dur="2.4s" repeatCount="indefinite"/></feDisplacementMap></filter></svg><div class="archive-stage"><div class="archive-wordline"><span class="word-prefix">A RANDOM ENCOUNTER WITH</span><span class="liquid-word" id="liquidWord">BOOKS</span></div><div class="archive-scene"><div class="archive-orbit" id="archiveOrbit" aria-hidden="true"></div><div class="archive-envelope" id="archiveEnvelope"><div class="env-back"></div><div class="env-lining"></div><div class="env-paper"><strong>A little something, kept for you</strong><div style="height:1px;background:#c8b9a6;margin-top:13px;width:80%"></div><small>FROM THE PRIVATE ARCHIVE</small></div><div class="archive-reveal" id="archiveReveal"></div><div class="env-pocket"></div><div class="env-flap"></div></div></div><p class="letter-caption">OPEN THE ENVELOPE · FIND SOMETHING TO KEEP</p></div>';
const env=$('#archiveEnvelope'),reveal=$('#archiveReveal'),liquid=$('#liquidWord'),orbit=$('#archiveOrbit');let opened=false,last=null;
function renderOrbit(items){
 const groups={BOOK:items.filter(x=>x.kind==='BOOK'),FILM:items.filter(x=>x.kind==='FILM'),MUSIC:items.filter(x=>x.kind==='MUSIC')};
 const list=[];let cursor=0;
 while(list.length<12){let added=false;for(const key of ['BOOK','FILM','MUSIC']){const item=groups[key][cursor];if(item){list.push(item);added=true;if(list.length>=12)break;}}if(!added)break;cursor++;}
 const count=list.length;if(!count)return;
 orbit.innerHTML='<div class="orbit-rotating-items">'+list.map((x,i)=>{
  const a=(Math.PI*2*i/count)-Math.PI/2;
  const px=50+47*Math.cos(a),py=50+43*Math.sin(a);
  const tilt=((i%5)-2)*2;
  const scale=[.94,1.02,.97,1.05,.95,1][i%6];
  return '<div class="orbit-item" style="--orbit-x:'+px+'%;--orbit-y:'+py+'%;--tilt:'+tilt+'deg;--card-scale:'+scale+'"><img src="'+esc(x.img)+'" alt="" loading="lazy" onerror="this.parentElement.remove()"></div>';
 }).join('')+'</div>';
}renderOrbit(orbitBase);
const words=['BOOKS','FILMS','MUSIC'];let wordIndex=0;setInterval(()=>{if(!liquid||!liquid.isConnected)return;liquid.classList.add('morphing');setTimeout(()=>{if(!liquid.isConnected)return;wordIndex=(wordIndex+1)%words.length;liquid.textContent=words[wordIndex];liquid.classList.remove('morphing');},280);},2600);
// Music sleeves are only admitted to the orbit after a real matching cover is found.
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
Promise.all(orbitTracks.map(t=>{const term=encodeURIComponent((t.artist||'')+' '+(t.title||''));return fetch('https://itunes.apple.com/search?term='+term+'&entity=song&limit=5').then(r=>r.ok?r.json():null).then(payload=>{const results=payload?.results||[],wanted=norm(t.title),artist=norm(t.artist);const match=results.find(x=>{const got=norm(x.trackName),gotArtist=norm(x.artistName);return (got===wanted||got.includes(wanted)||wanted.includes(got))&&(!artist||gotArtist.includes(artist)||artist.includes(gotArtist));});return match?.artworkUrl100?{kind:'MUSIC',id:t.id,title:t.title,sub:t.artist||'',img:match.artworkUrl100.replace('100x100bb','600x600bb')}:null;}).catch(()=>null);})).then(found=>{if(!orbit.isConnected)return;const withImages=[...orbitBase,...found.filter(Boolean)];renderOrbit(withImages);});
function openEntry(x){if(x.kind==='BOOK'){const target=document.querySelector('#collection .item-card[data-id="'+CSS.escape(String(x.id))+'"]');if(target)target.click();}else if(x.kind==='FILM'){const target=document.querySelector('#filmGrid .film-card[data-film-id="'+CSS.escape(String(x.id))+'"]');if(target)target.click();}else if(x.kind==='MUSIC'){if(typeof window.openMusicDetail==='function')window.openMusicDetail(x.id);}}
function draw(){let x=pool[Math.floor(Math.random()*pool.length)];if(last&&x.id===last.id&&x.kind===last.kind)x=pool[(pool.indexOf(x)+1)%pool.length];last=x;opened=true;env.classList.add('open');const art=x.img?'<img class="archive-art" src="'+esc(x.img)+'" alt="'+esc(x.title)+'" onerror="this.remove()">':x.kind==='MUSIC'?'<div class="archive-art archive-music-art" aria-hidden="true"></div>':'<div class="archive-art" style="background:radial-gradient(circle,#a78a75,#46352d);font:34px Georgia;color:#eee">🥀</div>';reveal.innerHTML='<a class="archive-entry-link" href="#" aria-label="Open '+esc(x.title)+'">'+art+'<div class="kind">'+esc(x.kind)+' · '+esc(x.id)+'</div><div class="name">'+esc(x.title)+'</div><div class="archive-sub" style="font:7px var(--mono);margin-top:4px">'+esc(x.sub)+'</div><div class="entry-hint">OPEN IN ARCHIVE ↗</div></a>';reveal.classList.add('show');reveal.querySelector('a').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openEntry(x);});btn.textContent='DRAW AGAIN ↗';}
function activate(){if(opened){env.classList.remove('open');reveal.classList.remove('show');opened=false;setTimeout(draw,420)}else draw()}
btn.onclick=activate;env.addEventListener('click',activate);env.setAttribute('role','button');env.setAttribute('tabindex','0');env.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});btn.textContent='DRAW FROM THE ARCHIVE ↗';
}

const wideStyle=document.createElement('style');wideStyle.textContent="\n/* Wide, open Melius-inspired discovery composition */\n#surprise .surprise-wrap{width:100%!important;max-width:none!important;padding:clamp(24px,3vw,42px) 0 38px!important;margin:0!important}\n#surprise .draw-card{display:block!important;width:100vw!important;max-width:none!important;margin:0 calc(50% - 50vw)!important;padding:0!important;border:0!important;outline:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}\n#surprise .archive-stage{position:relative;width:100vw!important;max-width:none!important;min-height:0!important;height:auto!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:center!important;overflow:visible!important;padding:0!important}\n#surprise .archive-wordline{position:relative!important;order:0!important;width:100%!important;min-height:clamp(105px,14vw,175px)!important;margin:0 auto clamp(2px,1vw,14px)!important;display:flex!important;flex-direction:column!important;gap:8px!important;justify-content:center!important;align-items:center!important;z-index:10!important}\n#surprise .archive-wordline .word-prefix{font:9px var(--mono)!important;letter-spacing:.28em!important;color:#a18c7b!important}\n#surprise .liquid-word{font:italic clamp(58px,10vw,132px)/.86 var(--serif)!important;letter-spacing:-.075em!important;min-width:0!important;color:#e6cbb5!important;filter:url(#archiveLiquid)!important;text-shadow:0 0 34px #c49b7c26!important}\n#surprise .liquid-word.morphing{filter:url(#archiveLiquid)!important;transform:scaleX(1.13) scaleY(.82)!important;opacity:.7!important}\n#surprise .archive-scene{order:1!important;position:relative!important;width:100vw!important;max-width:1600px!important;height:clamp(390px,43vw,590px)!important;margin:0 auto!important;display:grid!important;place-items:center!important;overflow:visible!important}\n#surprise .archive-orbit{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:min(96vw,1480px)!important;height:clamp(310px,39vw,530px)!important;max-width:none!important;max-height:none!important;border-radius:50%!important;animation:none!important;pointer-events:none!important}\n#surprise .archive-orbit:before{content:\"\"!important;position:absolute!important;inset:1.5% 1%!important;border:1px solid #b99a813b!important;border-radius:50%!important;box-shadow:0 0 85px #9e786018,inset 0 0 65px #9e78600b!important}\n#surprise .archive-orbit:after{content:\"\"!important;position:absolute!important;inset:8% 7%!important;border:1px solid #a68d7517!important;border-radius:50%!important}\n#surprise .orbit-item{position:absolute!important;left:var(--orbit-x)!important;top:var(--orbit-y)!important;width:clamp(58px,6.8vw,96px)!important;height:clamp(82px,9.2vw,130px)!important;padding:3px!important;background:#e7ddcf!important;box-shadow:0 12px 30px #0008,0 0 0 1px #f2e6d622!important;transform:translate(-50%,-50%) rotate(var(--tilt,0deg))!important;display:flex!important;overflow:hidden!important;animation:orbitFloat 5.5s ease-in-out infinite!important;animation-delay:var(--delay,0s)!important}\n#surprise .orbit-item img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;filter:saturate(.84)!important}\n#surprise .archive-envelope{width:clamp(170px,17vw,230px)!important;max-width:230px!important;z-index:5!important}\n#surprise .letter-caption{position:relative!important;z-index:7!important;margin:4px 0 0!important}\n#surprise #drawBtn{position:relative!important;z-index:8!important;margin-top:12px!important}\n@keyframes orbitFloat{0%,100%{margin-top:0}50%{margin-top:-9px}}\n@media(max-width:680px){\n #surprise .surprise-wrap{padding:18px 0 30px!important}\n #surprise .archive-wordline{min-height:104px!important;margin-bottom:0!important}\n #surprise .liquid-word{font-size:clamp(58px,15vw,82px)!important}\n #surprise .archive-scene{height:390px!important;width:100vw!important}\n #surprise .archive-orbit{width:98vw!important;height:350px!important}\n #surprise .archive-orbit:before{inset:2% 0!important}\n #surprise .archive-orbit:after{inset:12% 8%!important}\n #surprise .orbit-item{width:clamp(42px,11vw,58px)!important;height:clamp(60px,15vw,82px)!important}\n #surprise .archive-envelope{width:168px!important}\n #surprise .letter-caption{font-size:7px!important;letter-spacing:.12em!important}\n}\n@media(max-width:390px){\n #surprise .archive-scene{height:360px!important}\n #surprise .archive-orbit{height:330px!important}\n #surprise .archive-envelope{width:154px!important}\n}\n@media(prefers-reduced-motion:reduce){#surprise .orbit-item{animation:none!important}}\n";document.head.append(wideStyle);
const cleanTop=document.createElement('style');cleanTop.textContent='#surprise .surprise-wrap>.eyebrow,#surprise .surprise-wrap>h2,#surprise .surprise-wrap>.muted{display:none!important}';document.head.append(cleanTop);
const refineStyle=document.createElement('style');refineStyle.textContent="\n/* Softer retro liquid type, slow orbit, and generous reveal space */\n#surprise .liquid-word{font-family:Georgia,'Times New Roman',serif!important;font-style:italic!important;letter-spacing:-.055em!important;filter:url(#archiveLiquidSoft)!important;text-shadow:1px 1px 0 #b88f75,2px 2px 0 #8c6d5b,0 0 24px #c49b7c1c!important}\n#surprise .liquid-word.morphing{filter:url(#archiveLiquidSoft)!important;transform:scaleX(1.035) scaleY(.97)!important;opacity:.86!important}\n#surprise .archive-wordline:after{content:'▪  ·  ▪';display:block;color:#a98770;font:8px var(--mono);letter-spacing:.7em;opacity:.7;margin-top:4px}\n#surprise .archive-orbit{animation:archiveEllipseTurn 88s linear infinite!important}\n#surprise .orbit-item{width:clamp(66px,7.1vw,100px)!important;height:clamp(94px,10.1vw,142px)!important;animation:orbitFloat 6.8s ease-in-out infinite,orbitCounter 88s linear infinite!important;animation-delay:var(--delay,0s),0s!important;transform:translate(-50%,-50%) rotate(var(--tilt,0deg))!important}\n#surprise .archive-envelope{width:clamp(250px,27vw,340px)!important;max-width:340px!important;aspect-ratio:1.22!important}\n#surprise .archive-reveal{left:50%!important;bottom:5%!important;width:72%!important;height:132%!important;padding:12px!important;transform:translate(-50%,18%) scale(.88)!important;z-index:3!important}\n#surprise .archive-reveal.show{transform:translate(-50%,-27%) scale(1)!important;z-index:7!important}\n#surprise .archive-reveal img,#surprise .archive-reveal .archive-art{height:58%!important;flex:0 0 58%!important}\n#surprise .archive-reveal .kind{font-size:8px!important;margin-top:10px!important}\n#surprise .archive-reveal .name{font-size:clamp(15px,1.7vw,20px)!important;line-height:1.2!important;min-height:2.4em!important;max-height:2.4em!important}\n#surprise .archive-reveal .archive-sub{font-size:9px!important;min-height:2.2em!important;max-height:2.2em!important}\n#surprise .archive-reveal .entry-hint{font-size:8px!important;margin-top:8px!important}\n#surprise .archive-envelope.open{transform:scale(1.015)!important}\n#surprise .archive-envelope.open .env-paper{transform:translateY(-18%)!important}\n#surprise .archive-scene:has(.archive-envelope.open) .archive-orbit{opacity:.42;transition:opacity .6s}\n@keyframes archiveEllipseTurn{from{transform:translate(-50%,-50%) rotate(0deg)}to{transform:translate(-50%,-50%) rotate(360deg)}}\n@keyframes orbitCounter{from{rotate:0deg}to{rotate:-360deg}}\n@media(max-width:680px){\n #surprise .archive-scene{height:460px!important}\n #surprise .archive-orbit{width:98vw!important;height:390px!important}\n #surprise .orbit-item{width:clamp(48px,12vw,62px)!important;height:clamp(68px,17vw,88px)!important}\n #surprise .archive-envelope{width:230px!important;max-width:230px!important}\n #surprise .archive-reveal{width:76%!important;height:128%!important;padding:9px!important}\n #surprise .archive-reveal.show{transform:translate(-50%,-24%) scale(1)!important}\n #surprise .archive-reveal .name{font-size:15px!important}\n #surprise .archive-reveal .archive-sub{font-size:8px!important}\n}\n@media(max-width:390px){\n #surprise .archive-scene{height:430px!important}\n #surprise .archive-orbit{height:360px!important}\n #surprise .archive-envelope{width:210px!important;max-width:210px!important}\n}\n@media(prefers-reduced-motion:reduce){#surprise .archive-orbit{animation:none!important}#surprise .orbit-item{animation:none!important}}\n";document.head.append(refineStyle);

/* SURPRISE page only: preserve the original home hero and keep the scene in one viewport */
const finalTune=document.createElement('style');
finalTune.textContent=`
#surprise{box-sizing:border-box!important;overflow:hidden!important;min-height:0!important;height:calc(100svh - 172px)!important;max-height:calc(100svh - 172px)!important;padding:0!important}
#surprise .surprise-wrap{box-sizing:border-box!important;width:100%!important;height:100%!important;max-width:none!important;min-height:0!important;margin:0!important;padding:10px clamp(12px,2vw,28px) 8px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;overflow:hidden!important}
#surprise .surprise-wrap>.eyebrow,#surprise .surprise-wrap>h2,#surprise .surprise-wrap>.muted{display:none!important}
#surprise .draw-card{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:none!important;height:100%!important;min-height:0!important;flex:1 1 auto!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}
#surprise .archive-stage{box-sizing:border-box!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;padding:0!important;display:grid!important;grid-template-rows:clamp(58px,10vh,90px) minmax(0,1fr) auto!important;align-items:center!important;justify-items:center!important;gap:0!important;overflow:visible!important}
#surprise .archive-wordline{grid-row:1!important;width:100%!important;min-height:0!important;height:100%!important;margin:0!important;padding:0!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:10px!important}
#surprise .archive-wordline .word-prefix{font:8px var(--mono)!important;letter-spacing:.18em!important;color:#a18c7b!important}
#surprise .liquid-word{font:italic clamp(36px,5vw,62px)/1 Georgia,'Times New Roman',serif!important;letter-spacing:-.035em!important;min-width:0!important;color:#dfc2ab!important;filter:none!important;text-shadow:1px 1px 0 #9c7864!important;transform:none!important;opacity:1!important}
#surprise .liquid-word.morphing{filter:blur(1.2px)!important;transform:scaleX(1.035) scaleY(.98)!important;opacity:.82!important}
#surprise .archive-wordline:after{display:none!important}
#surprise .archive-scene{grid-row:2!important;box-sizing:border-box!important;width:100%!important;max-width:1440px!important;height:100%!important;min-height:0!important;max-height:100%!important;margin:0 auto!important;overflow:visible!important;display:grid!important;place-items:center!important}
#surprise .archive-orbit{position:absolute!important;left:50%!important;top:50%!important;width:min(96%,1380px)!important;height:min(92%,470px)!important;max-width:none!important;max-height:none!important;transform:translate(-50%,-50%) rotate(0deg)!important;animation:archiveOrbitMotion 72s linear infinite!important}
#surprise .archive-orbit:before{inset:2% 1%!important;border-color:#b99a8130!important}
#surprise .archive-orbit:after{inset:10% 8%!important;border-color:#a68d7514!important}
#surprise .orbit-item{width:clamp(58px,6.5vw,88px)!important;height:clamp(82px,9.2vw,124px)!important;animation:orbitFloat 7s ease-in-out infinite,orbitCounter 72s linear infinite!important;animation-delay:var(--delay,0s),0s!important}
#surprise .archive-envelope{width:clamp(250px,26vw,330px)!important;max-width:330px!important;z-index:5!important}
#surprise .archive-reveal{pointer-events:none!important;left:50%!important;bottom:5%!important;width:82%!important;height:142%!important;padding:12px!important;transform:translate(-50%,18%) scale(.88)!important;z-index:3!important}
#surprise .archive-reveal.show{opacity:1!important;transform:translate(-50%,-30%) scale(1)!important;z-index:8!important;pointer-events:auto!important}
#surprise .archive-reveal .archive-entry-link{pointer-events:auto!important;width:100%!important;height:100%!important}
#surprise .archive-reveal img,#surprise .archive-reveal .archive-art{height:60%!important;flex:0 0 60%!important}
#surprise .archive-reveal .name{font-size:clamp(15px,1.5vw,19px)!important;line-height:1.18!important;min-height:2.36em!important;max-height:2.36em!important}
#surprise .archive-reveal .archive-sub{font-size:9px!important}
#surprise .letter-caption{grid-row:3!important;margin:2px 0 0!important;font-size:7px!important;letter-spacing:.14em!important}
#surprise #drawBtn{flex:0 0 auto!important;margin:5px 0 0!important;padding:9px 18px!important}
#surprise .tiny-note{display:none!important}
@keyframes archiveOrbitMotion{from{transform:translate(-50%,-50%) rotate(0deg)}to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes orbitCounter{from{rotate:0deg}to{rotate:-360deg}}
@media(max-width:680px){
 #surprise{height:calc(100svh - 150px)!important;max-height:calc(100svh - 150px)!important}
 #surprise .surprise-wrap{padding:6px 8px!important}
 #surprise .archive-stage{grid-template-rows:54px minmax(0,1fr) auto!important}
 #surprise .archive-wordline{flex-direction:row!important;gap:7px!important}
 #surprise .archive-wordline .word-prefix{font-size:6px!important;letter-spacing:.1em!important}
 #surprise .liquid-word{font-size:clamp(32px,9vw,46px)!important}
 #surprise .archive-orbit{width:98%!important;height:88%!important}
 #surprise .orbit-item{width:clamp(42px,10vw,56px)!important;height:clamp(60px,14vw,78px)!important}
 #surprise .archive-envelope{width:clamp(205px,58vw,250px)!important;max-width:250px!important}
 #surprise .archive-reveal{width:84%!important;height:138%!important;padding:8px!important}
 #surprise .archive-reveal.show{transform:translate(-50%,-25%) scale(1)!important}
 #surprise .archive-reveal .name{font-size:14px!important}
 #surprise .archive-reveal .archive-sub{font-size:8px!important}
 #surprise .letter-caption{font-size:6px!important}
 #surprise #drawBtn{padding:8px 14px!important;font-size:8px!important}
}
@media(max-height:680px) and (min-width:681px){
 #surprise{height:calc(100svh - 150px)!important;max-height:calc(100svh - 150px)!important}
 #surprise .archive-stage{grid-template-rows:54px minmax(0,1fr) auto!important}
 #surprise .archive-envelope{width:clamp(210px,22vw,270px)!important}
 #surprise .archive-orbit{height:90%!important}
}
@media(prefers-reduced-motion:reduce){#surprise .archive-orbit,#surprise .orbit-item{animation:none!important}}
`;
document.head.append(finalTune);


/* Final layout correction: restrained home title + genuinely full-width discovery */
const finalComposition=document.createElement('style');
finalComposition.textContent=`
/* DISCOVERY — center the entire composition in the full viewport canvas */
#surprise{
  position:relative!important;
  width:100vw!important;
  max-width:none!important;
  margin-left:calc(50% - 50vw)!important;
  padding-left:0!important;
  padding-right:0!important;
  overflow:hidden!important;
}
#surprise .surprise-wrap{
  position:relative!important;
  left:50%!important;
  transform:translateX(-50%)!important;
  width:100vw!important;
  max-width:none!important;
  min-width:100vw!important;
  height:100%!important;
  margin:0!important;
  padding-left:clamp(14px,2vw,32px)!important;
  padding-right:clamp(14px,2vw,32px)!important;
  display:flex!important;
  flex-direction:column!important;
  align-items:stretch!important;
}
#surprise .draw-card{
  width:100%!important;
  max-width:none!important;
  min-width:0!important;
  align-self:stretch!important;
  flex:1 1 auto!important;
  margin:0!important;
}
#surprise .archive-stage{
  width:100%!important;
  max-width:none!important;
  min-width:0!important;
  justify-items:stretch!important;
}
#surprise .archive-wordline{width:100%!important}
#surprise .archive-scene{
  width:100%!important;
  max-width:none!important;
  min-width:0!important;
}
#surprise .archive-orbit{
  width:min(94vw,1460px)!important;
  max-width:none!important;
}
#surprise .archive-envelope{justify-self:center!important;align-self:center!important}
@media(max-width:680px){
  #surprise .surprise-wrap{padding-left:8px!important;padding-right:8px!important}
  #surprise .archive-scene{width:100%!important}
  #surprise .archive-orbit{width:96vw!important}
}
`;
document.head.append(finalComposition);


/* Precision composition pass: pixel-elegant title and centered, non-overlapping reveal */
const precisionPass=document.createElement('style');
precisionPass.textContent=`
/* Reset the broken 100vw + left:50% offsets. Keep the section in its real parent canvas. */
#surprise{
 box-sizing:border-box!important;
 position:relative!important;
 width:100%!important;
 min-width:0!important;
 max-width:none!important;
 margin:0!important;
 left:auto!important;
 right:auto!important;
 transform:none!important;
 height:calc(100svh - 172px)!important;
 min-height:620px!important;
 max-height:calc(100svh - 172px)!important;
 padding:0!important;
 overflow:hidden!important;
}
#surprise .surprise-wrap{
 box-sizing:border-box!important;
 position:relative!important;
 inset:auto!important;
 left:auto!important;
 transform:none!important;
 width:100%!important;
 min-width:0!important;
 max-width:none!important;
 height:100%!important;
 min-height:0!important;
 margin:0!important;
 padding:12px clamp(18px,3vw,48px) 10px!important;
 display:grid!important;
 grid-template-rows:minmax(0,1fr) auto!important;
 align-items:stretch!important;
 justify-items:stretch!important;
 gap:8px!important;
 overflow:hidden!important;
}
#surprise .surprise-wrap>.eyebrow,
#surprise .surprise-wrap>h2,
#surprise .surprise-wrap>.muted{display:none!important}
#surprise .draw-card{
 box-sizing:border-box!important;
 display:block!important;
 width:100%!important;
 min-width:0!important;
 max-width:none!important;
 height:100%!important;
 min-height:0!important;
 margin:0!important;
 padding:0!important;
 border:0!important;
 background:transparent!important;
 box-shadow:none!important;
 overflow:visible!important;
}
#surprise .archive-stage{
 box-sizing:border-box!important;
 position:relative!important;
 width:100%!important;
 height:100%!important;
 min-height:0!important;
 max-height:100%!important;
 padding:0!important;
 display:grid!important;
 grid-template-rows:64px minmax(0,1fr) 24px!important;
 align-items:center!important;
 justify-items:stretch!important;
 gap:0!important;
 overflow:visible!important;
}
#surprise .archive-wordline{
 grid-row:1!important;
 width:100%!important;
 height:100%!important;
 min-height:0!important;
 margin:0!important;
 padding:0!important;
 display:flex!important;
 align-items:center!important;
 justify-content:center!important;
 gap:14px!important;
}
#surprise .archive-wordline .word-prefix{
 font:8px 'IBM Plex Mono',monospace!important;
 letter-spacing:.18em!important;
 color:#9f8978!important;
 opacity:.9!important;
}
#surprise .liquid-word{
 font:400 clamp(28px,3.8vw,48px)/1 'DotGothic16','IBM Plex Mono',monospace!important;
 letter-spacing:.045em!important;
 min-width:0!important;
 color:#d9c0aa!important;
 filter:none!important;
 text-shadow:0 0 22px #c5a18422!important;
}
#surprise .liquid-word.morphing{filter:blur(1px)!important;transform:scaleX(1.025)!important;opacity:.8!important}
#surprise .archive-scene{
 grid-row:2!important;
 box-sizing:border-box!important;
 position:relative!important;
 width:100%!important;
 max-width:1500px!important;
 height:100%!important;
 min-height:0!important;
 max-height:100%!important;
 margin:0 auto!important;
 padding:0!important;
 display:grid!important;
 place-items:center!important;
 overflow:visible!important;
}
#surprise .archive-orbit{
 position:absolute!important;
 left:50%!important;
 top:50%!important;
 width:min(100%,1320px)!important;
 height:min(94%,500px)!important;
 max-width:none!important;
 max-height:none!important;
 transform:translate(-50%,-50%)!important;
 animation:archiveOrbitMotion 100s linear infinite!important;
}
#surprise .orbit-item{
 left:var(--orbit-x)!important;
 top:var(--orbit-y)!important;
 width:clamp(58px,5.4vw,84px)!important;
 height:clamp(82px,7.8vw,116px)!important;
 transform:translate(-50%,-50%) rotate(var(--tilt,0deg))!important;
}
#surprise .archive-envelope{
 position:relative!important;
 width:clamp(230px,23vw,300px)!important;
 max-width:300px!important;
 z-index:5!important;
}
#surprise .archive-reveal{
 left:50%!important;
 top:50%!important;
 bottom:auto!important;
 width:76%!important;
 height:116%!important;
 box-sizing:border-box!important;
 padding:11px!important;
 transform:translate(-50%,-43%) scale(.9)!important;
 opacity:0!important;
 z-index:3!important;
 pointer-events:none!important;
}
#surprise .archive-reveal.show{
 opacity:1!important;
 transform:translate(-50%,-50%) scale(1)!important;
 z-index:8!important;
 pointer-events:auto!important;
}
#surprise .archive-reveal .archive-entry-link{width:100%!important;height:100%!important;pointer-events:auto!important}
#surprise .archive-reveal img,
#surprise .archive-reveal .archive-art{height:58%!important;flex:0 0 58%!important}
#surprise .archive-reveal .kind{font-size:7px!important;margin-top:7px!important}
#surprise .archive-reveal .name{
 font:italic 16px/1.18 Georgia,serif!important;
 min-height:2.36em!important;
 max-height:2.36em!important;
 margin-top:5px!important;
}
#surprise .archive-reveal .archive-sub{font-size:8px!important;min-height:2em!important;max-height:2em!important}
#surprise .archive-reveal .entry-hint{font-size:7px!important;margin-top:6px!important}
#surprise .letter-caption{
 grid-row:3!important;
 margin:0!important;
 align-self:center!important;
 font:7px 'IBM Plex Mono',monospace!important;
 letter-spacing:.15em!important;
 color:#938174!important;
}
#surprise #drawBtn{
 grid-row:2!important;
 justify-self:center!important;
 align-self:end!important;
 position:relative!important;
 z-index:10!important;
 margin:0 0 10px!important;
 padding:9px 24px!important;
 background:#0c0b0a!important;
}
#surprise .tiny-note{display:none!important}
@keyframes archiveOrbitMotion{from{transform:translate(-50%,-50%) rotate(0deg)}to{transform:translate(-50%,-50%) rotate(360deg)}}
@media(max-width:680px){
 #surprise{height:calc(100svh - 150px)!important;min-height:560px!important;max-height:calc(100svh - 150px)!important}
 #surprise .surprise-wrap{padding:8px 10px!important;gap:4px!important}
 #surprise .archive-stage{grid-template-rows:54px minmax(0,1fr) 22px!important}
 #surprise .archive-wordline{gap:8px!important;flex-wrap:wrap!important}
 #surprise .archive-wordline .word-prefix{font-size:6px!important;letter-spacing:.1em!important}
 #surprise .liquid-word{font-size:clamp(25px,7vw,36px)!important}
 #surprise .archive-orbit{width:100%!important;height:86%!important}
 #surprise .orbit-item{width:clamp(42px,10vw,56px)!important;height:clamp(60px,14vw,78px)!important}
 #surprise .archive-envelope{width:clamp(205px,58vw,240px)!important;max-width:240px!important}
 #surprise .archive-reveal{width:78%!important;height:112%!important;padding:8px!important}
 #surprise .archive-reveal .name{font-size:14px!important}
 #surprise .archive-reveal .archive-sub{font-size:7px!important}
 #surprise #drawBtn{font-size:8px!important;padding:8px 16px!important;margin-bottom:6px!important}
}
@media(max-height:720px) and (min-width:681px){
 #surprise{height:calc(100svh - 172px)!important;min-height:0!important}
 #surprise .archive-stage{grid-template-rows:50px minmax(0,1fr) 20px!important}
 #surprise .archive-envelope{width:clamp(205px,20vw,260px)!important}
 #surprise .archive-reveal{height:110%!important}
}
`;
document.head.append(precisionPass);


/* Wide horizontal orbit only — do not alter the rest of the discovery composition */
const horizontalOrbit=document.createElement('style');
horizontalOrbit.textContent=`
#surprise .archive-orbit{
 width:min(100%,1480px)!important;
 height:clamp(150px,34vh,300px)!important;
 max-height:48%!important;
}
#surprise .orbit-item{
 left:var(--orbit-x)!important;
 top:var(--orbit-y)!important;
}
@media(max-width:680px){
 #surprise .archive-orbit{width:100%!important;height:clamp(120px,28vh,210px)!important;max-height:44%!important}
}
`;
document.head.append(horizontalOrbit);


/* Planet-like motion: the orbit stays fixed while covers travel along its ellipse */
const meliusOrbitField=document.createElement('style');
meliusOrbitField.textContent="#surprise .archive-scene{width:100%!important;max-width:none!important;min-width:0!important}\n#surprise .archive-orbit{position:absolute!important;left:50%!important;top:50%!important;width:min(96vw,1680px)!important;height:min(72vh,620px)!important;max-width:none!important;max-height:none!important;border-radius:50%!important;transform:translate(-50%,-50%)!important;transform-origin:50% 50%!important;animation:none!important;pointer-events:none!important}\n#surprise .archive-orbit:before{display:block!important;content:''!important;position:absolute!important;inset:1%!important;border:1px solid #b99a813b!important;border-radius:50%!important;box-shadow:0 0 85px #9e786018,inset 0 0 65px #9e78600b!important}\n#surprise .archive-orbit:after{display:block!important;content:''!important;position:absolute!important;inset:8% 7%!important;border:1px solid #a68d7517!important;border-radius:50%!important}\n#surprise .orbit-item{position:absolute!important;left:auto!important;top:auto!important;offset-path:ellipse(49% 49% at 50% 50%)!important;offset-distance:0%!important;offset-rotate:0deg!important;width:clamp(64px,6.4vw,104px)!important;height:clamp(90px,9.1vw,144px)!important;padding:3px!important;background:#e7ddcf!important;box-shadow:0 12px 30px #0008,0 0 0 1px #f2e6d622!important;transform:translate(-50%,-50%) rotate(var(--tilt,0deg))!important;display:flex!important;overflow:hidden!important;z-index:1!important;animation:orbitPlanetTravel 88s linear infinite!important;animation-delay:var(--orbit-delay,0s)!important}\n#surprise .orbit-item img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important;filter:saturate(.84)!important}\n@keyframes orbitPlanetTravel{from{offset-distance:0%}to{offset-distance:100%}}\n@media(max-width:680px){#surprise .archive-scene{width:100%!important;max-width:none!important}#surprise .archive-orbit{width:98vw!important;height:min(60vh,430px)!important}#surprise .orbit-item{width:clamp(42px,10vw,62px)!important;height:clamp(60px,14vw,86px)!important;animation-duration:76s!important}}\n@media(prefers-reduced-motion:reduce){#surprise .orbit-item{animation:none!important}}";
document.head.append(meliusOrbitField);
/* Final orbit layout: exactly twelve evenly spaced covers rotate with one shared ring. */
const sharedOrbitMotion=document.createElement('style');
sharedOrbitMotion.textContent=`
/* Twelve covers travel together around one fixed wide ellipse. */
#surprise .archive-orbit{
 position:absolute!important;left:50%!important;top:50%!important;
 width:min(96vw,1680px)!important;height:min(72vh,620px)!important;
 transform:translate(-50%,-50%)!important;transform-origin:50% 50%!important;
 animation:none!important;opacity:1!important;visibility:visible!important;
 overflow:visible!important;z-index:2!important;pointer-events:none!important;
}
#surprise .archive-orbit .orbit-rotating-items{
 position:absolute!important;inset:0!important;width:100%!important;height:100%!important;
 transform-origin:50% 50%!important;animation:archiveItemsOrbit 88s linear infinite!important;
 will-change:transform!important;
}
#surprise .archive-orbit .orbit-item{
 position:absolute!important;left:var(--orbit-x)!important;top:var(--orbit-y)!important;
 width:clamp(64px,6.4vw,104px)!important;height:clamp(90px,9.1vw,144px)!important;
 box-sizing:border-box!important;padding:3px!important;display:flex!important;overflow:hidden!important;
 opacity:1!important;visibility:visible!important;
 transform:translate(-50%,-50%) rotate(var(--tilt,0deg))!important;
 animation:archiveItemKeepUpright 88s linear infinite!important;
}
#surprise .archive-orbit .orbit-item img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important}
#surprise .archive-scene:has(.archive-envelope.open) .archive-orbit,
#surprise .archive-scene:has(.archive-envelope.open) .orbit-rotating-items,
#surprise .archive-scene:has(.archive-envelope.open) .orbit-item{opacity:1!important;visibility:visible!important}
#surprise .archive-envelope{z-index:5!important}
#surprise .archive-reveal.show{z-index:8!important}
@keyframes archiveItemsOrbit{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes archiveItemKeepUpright{
 from{transform:translate(-50%,-50%) rotate(var(--tilt,0deg))}
 to{transform:translate(-50%,-50%) rotate(calc(var(--tilt,0deg) - 360deg))}
}
@media(max-width:680px){
 #surprise .archive-orbit{width:98vw!important;height:min(60vh,430px)!important}
 #surprise .archive-orbit .orbit-item{width:clamp(42px,10vw,62px)!important;height:clamp(60px,14vw,86px)!important}
 #surprise .archive-orbit .orbit-rotating-items,#surprise .archive-orbit .orbit-item{animation-duration:76s!important}
}
@media(prefers-reduced-motion:reduce){
 #surprise .archive-orbit .orbit-rotating-items,#surprise .archive-orbit .orbit-item{animation:none!important}
}
`;
document.head.append(sharedOrbitMotion);




/* THE KEEPSAKE EDITION — visual skin only; archive structure and interactions stay intact */
const keepsakeSkin=document.createElement('style');
keepsakeSkin.textContent=`
:root{--ink:#17120f;--ink-soft:#211914;--paper:#d8c9b6;--paper-dim:#b7a590;--sepia:#92745c;--wine:#74483f;--line:rgba(190,158,126,.24);--serif:'Playfair Display',Georgia,serif;--mono:'IBM Plex Mono',monospace}
html{background:#130f0d}
body{background:radial-gradient(ellipse at 50% 0%,#30231c 0%,#1b1511 48%,#120f0d 100%)!important;color:#d8cbbb!important}
body:before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(90deg,rgba(105,70,48,.045),transparent 18%,transparent 82%,rgba(105,70,48,.04)),repeating-linear-gradient(0deg,rgba(224,198,166,.012) 0 1px,transparent 1px 4px);mix-blend-mode:screen;opacity:.55}
.grain{opacity:.18!important;mix-blend-mode:soft-light!important}
.topbar{background:rgba(22,17,14,.94)!important;border-bottom:1px solid var(--line)!important;box-shadow:0 8px 30px #08060555!important;backdrop-filter:blur(14px)}
.wordmark{color:#e3d6c6!important;letter-spacing:.13em!important}
.wordmark i{color:#b28e78!important}
.wordmark small,.topbar nav button,.edit-btn,.language-switch button{color:#a99683!important}
.topbar nav button{letter-spacing:.16em!important;transition:color .25s,border-color .25s!important}
.topbar nav button:hover,.topbar nav button.current,.language-switch button.active{color:#ead8c3!important;border-color:#92745c!important}
.edit-btn{border-color:var(--line)!important}
.page{background:transparent!important;color:#d8cbbb!important}
.eyebrow,.count,.muted,.page-foot,.music-bottomline,.film-footnote{color:#a18d79!important}
h1,h2,h3,.section-head h2,.series-head h3{color:#e4d6c5!important}
.section-head{border-bottom:1px solid var(--line)!important}
.section-head h2,.series-head h3{font-family:var(--serif)!important;font-weight:400!important;letter-spacing:-.035em!important}
.section-head h2 i,.series-head h3 i{color:#b28d76!important}
#home{background-color:#17110e!important}
#home .hero-bg{filter:sepia(.28) saturate(.72) brightness(.76)!important}
#home .hero-frame{border-color:rgba(195,164,133,.34)!important}
#home .hero-center h1{font-family:var(--serif)!important;font-weight:400!important;letter-spacing:-.045em!important;text-shadow:0 8px 36px #0008!important}
#home .hero-center h1 em{color:#c19a80!important}
#home .hero-cn{color:#c2ae99!important;letter-spacing:.18em!important}
#home .eyebrow,#home .hero-bottom,#home .hero-side{color:#a48c77!important}
#home .enter-btn{border-color:#9d8069!important;color:#e0cbb5!important;background:rgba(35,24,19,.32)!important}
#home .enter-btn:hover{background:#765044!important;color:#f4e8d9!important}
#home .rose{opacity:.25!important;filter:sepia(.5) saturate(.7)!important}
#explore,#films,#music,#guestbook,#detail{background:linear-gradient(180deg,rgba(39,29,23,.32),rgba(18,14,12,.12))!important}
#collection .item-card{background:linear-gradient(145deg,#30241d,#1c1612)!important;border:1px solid rgba(184,151,119,.2)!important;box-shadow:0 14px 34px #08060555!important}
#collection .item-visual{background:#211812!important}
#collection .item-title{font-family:var(--serif)!important;font-weight:400!important;color:#e4d5c3!important}
#collection .item-creator{color:#a99480!important}
#collection .item-card:hover{border-color:rgba(190,151,116,.48)!important;filter:drop-shadow(0 14px 18px #0008)!important}
#films .film-card{background:#211914!important;border:1px solid rgba(186,151,118,.24)!important;box-shadow:0 12px 32px #08060566!important}
#films .film-poster{border-color:#2a201a!important;box-shadow:inset 0 0 0 1px #b49a7b22!important}
#films .film-card h3,#films .film-title{font-family:var(--serif)!important;font-weight:400!important;color:#e6d8c7!important}
#films .film-card p,#films .film-meta{color:#a99581!important}
#films .film-scroll-hint{color:#a38b76!important}
#music .music-intro{border-top:1px solid var(--line)!important;border-bottom:1px solid var(--line)!important;color:#c7b49f!important}
#music .music-intro p{font:italic clamp(22px,3vw,34px)/1.2 var(--serif)!important;color:#e1d1be!important}
#music .music-intro span{color:#a38c77!important}
#music .music-tabs{border-bottom:1px solid var(--line)!important}
#music .music-tabs button,#music .music-tabs button i{color:#a99480!important}
#music .music-tabs button.active,#music .music-tabs button:hover{color:#e6d6c4!important;border-color:#a17f66!important}
#music .track-card{background:linear-gradient(145deg,#30241d,#1d1713)!important;border:1px solid rgba(186,151,118,.22)!important;box-shadow:0 12px 30px #08060555!important}
#music .track-info h3{font-family:var(--serif)!important;font-weight:400!important;color:#e5d5c3!important}
#music .track-info p,#music .track-origin,#music .track-index,#music .track-source{color:#a99581!important}
#music .track-platform{border-color:var(--line)!important;color:#c4aa92!important}
#music .track-artwork{box-shadow:0 0 0 8px #181310,0 0 0 9px #80634d,0 8px 24px #0009!important}
#detail .back-link{color:#bba58f!important}
#detail .detail-copy h1,#detail h1{font-family:var(--serif)!important;font-weight:400!important;color:#eadbc9!important}
#detail .detail-copy p,#detail .detail-copy .detail-meta{color:#b8a48f!important}
#guestbook .guestbook-card,#guestbook .guestbook-form,#guestbook .guestbook-entry{background:#241b16!important;border-color:var(--line)!important}
#guestbook input,#guestbook textarea{background:#17120f!important;color:#e0d1bf!important;border-color:#765f4d!important}
button,.outline-btn,.solid-btn,.text-btn{transition:background .25s,border-color .25s,color .25s,transform .25s!important}
.outline-btn,.solid-btn{border-color:#94745b!important;color:#e3d0bb!important}
.outline-btn:hover,.solid-btn:hover{background:#745044!important;color:#f3e7d8!important}
.modal-panel{background:#211914!important;border:1px solid var(--line)!important;color:#e1d2c0!important}
#surprise .archive-wordline .word-prefix{color:#a48a74!important}
#surprise .liquid-word{font-family:var(--serif)!important;color:#d9b99d!important}
#surprise .archive-orbit{
 position:absolute!important;left:50%!important;top:50%!important;
 width:min(96vw,1680px)!important;height:min(72vh,620px)!important;
 max-width:none!important;max-height:none!important;border-radius:50%!important;
 transform:translate(-50%,-50%)!important;transform-origin:50% 50%!important;
 animation:none!important;overflow:visible!important;z-index:2!important;
 opacity:1!important;visibility:visible!important;pointer-events:none!important
}
#surprise .archive-orbit .orbit-rotating-items{
 position:absolute!important;inset:0!important;width:100%!important;height:100%!important;
 transform-origin:50% 50%!important;animation:keepsakeOrbit 100s linear infinite!important;
 will-change:transform!important
}
#surprise .archive-orbit .orbit-item{
 position:absolute!important;left:var(--orbit-x)!important;top:var(--orbit-y)!important;
 offset-path:none!important;offset-distance:auto!important;
 width:clamp(58px,5.5vw,88px)!important;height:clamp(82px,7.8vw,118px)!important;
 box-sizing:border-box!important;padding:3px!important;display:flex!important;overflow:hidden!important;
 transform:translate(-50%,-50%) rotate(var(--tilt,0deg))!important;
 animation:keepsakeUpright 100s linear infinite!important;
 opacity:1!important;visibility:visible!important
}
#surprise .archive-orbit .orbit-item img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;filter:sepia(.16) saturate(.82)!important}
#surprise .archive-envelope{z-index:5!important}
#surprise .archive-reveal.show{z-index:8!important}
@keyframes keepsakeOrbit{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes keepsakeUpright{from{transform:translate(-50%,-50%) rotate(var(--tilt,0deg))}to{transform:translate(-50%,-50%) rotate(calc(var(--tilt,0deg) - 360deg))}}
@media(max-width:680px){
 #surprise .archive-orbit{width:98vw!important;height:min(60vh,430px)!important}
 #surprise .archive-orbit .orbit-item{width:clamp(42px,10vw,58px)!important;height:clamp(60px,14vw,82px)!important}
 #surprise .archive-orbit .orbit-rotating-items,#surprise .archive-orbit .orbit-item{animation-duration:100s!important}
}
@media(prefers-reduced-motion:reduce){#surprise .archive-orbit .orbit-rotating-items,#surprise .archive-orbit .orbit-item{animation:none!important}}

/* Typography direction A: vintage magazine × private journal */
:root{--serif:'Cormorant Garamond',Georgia,serif;--mono:'IBM Plex Mono',monospace}
body{font-family:'IBM Plex Sans','Noto Serif SC',sans-serif}
h1,h2,h3,.wordmark,.section-head h2,.series-head h3,#collection .item-title,#films .film-title,#music .track-info h3,#detail .detail-copy h1{font-family:'Cormorant Garamond','Noto Serif SC',serif!important}
.muted,.book-summary,.description,.item-creator,.film-synopsis,.detail-copy,.tiny-note{font-family:'Noto Serif SC','Noto Serif KR',serif}
#site-soundtrack strong{font-family:'Cormorant Garamond','Noto Serif SC',serif!important}
#surprise .env-paper strong{font:500 26px/1.1 'Caveat',cursive!important;color:#75534a}
#surprise .letter-caption{font-family:'DotGothic16','IBM Plex Mono',monospace!important;letter-spacing:.12em}
#home .hero-side,#home .hero-bottom,#explore .eyebrow,#films .eyebrow,#music .eyebrow,#surprise .archive-wordline .word-prefix,.item-number,.film-index,.track-index,.archive-reveal .kind,.archive-reveal .entry-hint,.count{
 font-family:'DotGothic16','IBM Plex Mono',monospace!important;letter-spacing:.08em
}
.item-number,.film-index,.track-index{font-size:8px!important}
#surprise .archive-wordline .word-prefix{font-size:8px!important}
.hero-cn,.desk-form .desk-privacy{font-family:'LXGW WenKai','Noto Serif SC',serif!important}
\n`;
document.head.append(keepsakeSkin);


/* SANGWON NOTES — personality-led editorial chapter; archive data untouched. */
const sangwonNotes = document.createElement('section');
sangwonNotes.className='page';
sangwonNotes.id='sangwon-notes';
sangwonNotes.innerHTML=`
<div class="section-head"><div><p class="eyebrow">A STUDY IN DETAILS / 002</p><h2>Notes on <i>Sangwon.</i></h2><p class="muted">不是定义一个人，而是收藏那些让他成为他自己的细节。</p></div><div class="count">LEE SANGWON / 2003</div></div>
<div class="sn-intro"><div class="sn-portrait"><div class="sn-portrait-mark">私</div><span>THE PERSON BEHIND THE FRAGMENTS</span></div><div class="sn-intro-copy"><p class="sn-hand">a little winter, a little wonder.</p><h3>Quietly curious.<br><i>Particular about details.</i></h3><p>喜欢把自己关进没有歌词的音乐里，也会把喜欢的句子折进书页。对他来说，很多重要的东西不必大声说出来——它们藏在习惯、气味、衣着和日常的小动作里。</p><div class="sn-tags"><span>INFP / INFJ</span><span>BOOKS</span><span>HOUSE</span><span>WINTER</span><span>PHOTOGRAPHY</span></div></div></div>
<div class="sn-columns">
<article class="sn-note sn-reading"><span class="sn-index">01 / THE READER</span><h3>Fold the page.<br><i>Keep the sentence.</i></h3><p>爱惜书，也会在遇到喜欢的页面时折起书角，用彩色便利贴做笔记，或把喜欢的句子画下来。不是把书保存得完美，而是让它留下读过的痕迹。</p><div class="sn-sticky">a line worth<br>coming back to.</div></article>
<article class="sn-note sn-sound"><span class="sn-index">02 / THE LISTENER</span><h3>A world<br><i>without words.</i></h3><p>喜欢纯音乐和 House。比起歌词，更享受没有语言的空间：可以自己想象、感受，像把自己暂时关进另一个世界。</p><div class="sn-wave">∿ ∿ ∿ ∿ ∿</div><small>FRED AGAIN.. / HOUSE / INSTRUMENTAL</small></article>
<article class="sn-note sn-style"><span class="sn-index">03 / THE DETAILS</span><h3>Small rituals,<br><i>personal style.</i></h3><p>冷帽、丝巾、香水、指甲油、有线耳机、戒指。喜欢自己搭配，也会改衣服下摆和袖口。风格不是精心摆出来的标签，而是日常习惯慢慢长出来的样子。</p><div class="sn-objects"><span>SCENT</span><span>SCARF</span><span>BEANIE</span><span>RINGS</span></div></article>
</div>
<div class="sn-bottom"><div><span class="sn-index">04 / THE WAY HE MOVES</span><h3>Like a bicycle.<br><i>Steady, curious, free.</i></h3><p>喜欢骑自行车、跑步、乒乓球和 F1。治愈地点是大海，喜欢的街区是付岩洞。比起热闹的定义，他似乎更珍惜能自在待着的地方。</p></div><div class="sn-quote"><span>LOVE, IN HIS WORDS</span><strong>等待、好奇、幸福。</strong><small>WAITING · CURIOSITY · HAPPINESS</small></div></div>
<div class="page-foot"><span>THINGS HE KEEPS / PERSONAL NOTES</span><span>THE DETAILS MAKE THE PERSON.</span></div>`;
const explorePage=document.querySelector('#explore');
if(explorePage && !document.querySelector('#sangwon-notes')) explorePage.parentNode.insertBefore(sangwonNotes,explorePage);
const nav=document.querySelector('.topbar nav');
if(nav && !nav.querySelector('[data-page="sangwon-notes"]')){
 const b=document.createElement('button');b.dataset.page='sangwon-notes';b.textContent='NOTES';nav.insertBefore(b,nav.querySelector('[data-page="explore"]'));
 b.addEventListener('click',()=>{document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='sangwon-notes'));document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('current',x===b));nav.classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});});
}
const sangwonStyle=document.createElement('style');
sangwonStyle.textContent=`
#sangwon-notes{padding:clamp(38px,6vw,86px) clamp(22px,7vw,104px) 54px;background:radial-gradient(ellipse at 80% 12%,#3b2923 0,transparent 42%),linear-gradient(180deg,#211813,#15110f)!important}
#sangwon-notes .sn-intro{display:grid;grid-template-columns:minmax(240px,.8fr) 1.2fr;gap:clamp(30px,7vw,100px);align-items:center;margin:48px 0 90px}
#sangwon-notes .sn-portrait{min-height:430px;position:relative;display:flex;align-items:flex-end;padding:22px;background:linear-gradient(145deg,#46352d,#1b1512 68%);border:1px solid #92745c55;overflow:hidden}
#sangwon-notes .sn-portrait:before{content:'S';position:absolute;right:8%;top:-18%;font:clamp(230px,34vw,430px)/1 'Cormorant Garamond',serif;color:#d8c9b6;opacity:.055}
#sangwon-notes .sn-portrait:after{content:'🥀';position:absolute;right:14%;bottom:18%;font-size:clamp(55px,8vw,90px);opacity:.7;filter:saturate(.7)}
#sangwon-notes .sn-portrait-mark{position:absolute;left:12%;top:13%;font:italic clamp(80px,12vw,150px) 'Noto Serif SC';color:#c29b82;opacity:.22}
#sangwon-notes .sn-portrait>span{font:8px var(--mono);letter-spacing:.2em;color:#c2a991}
#sangwon-notes .sn-hand{font:26px 'Caveat',cursive;color:#bd8c83;margin:0 0 18px}
#sangwon-notes .sn-intro-copy h3{font:clamp(40px,5.6vw,76px)/.95 'Cormorant Garamond',serif;font-weight:400;margin:0 0 28px;color:#eadbca}
#sangwon-notes .sn-intro-copy h3 i,#sangwon-notes .sn-note h3 i,#sangwon-notes .sn-bottom h3 i{color:#b58a78}
#sangwon-notes .sn-intro-copy>p:not(.sn-hand),#sangwon-notes .sn-note p,#sangwon-notes .sn-bottom p{max-width:580px;font:13px/2.15 'Noto Serif SC',serif;color:#bca997}
#sangwon-notes .sn-tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:28px}
#sangwon-notes .sn-tags span,.sn-objects span{border:1px solid #92745c55;padding:8px 11px;font:8px var(--mono);letter-spacing:.12em;color:#c7ad96}
#sangwon-notes .sn-columns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
#sangwon-notes .sn-note{position:relative;min-height:340px;padding:26px 24px;background:linear-gradient(145deg,#2a201a,#1a1411);border:1px solid #8d6e5544;overflow:hidden}
#sangwon-notes .sn-index{font:8px var(--mono);letter-spacing:.18em;color:#a88b73}
#sangwon-notes .sn-note h3,#sangwon-notes .sn-bottom h3{font:clamp(30px,3.4vw,46px)/.98 'Cormorant Garamond',serif;font-weight:400;color:#e7d8c7;margin:38px 0 18px}
#sangwon-notes .sn-note p{font-size:12px;position:relative;z-index:1}
#sangwon-notes .sn-sticky{position:absolute;right:16px;bottom:14px;padding:12px 16px;background:#d5c4a9;color:#5a4437;font:19px/1 'Caveat',cursive;transform:rotate(-7deg);box-shadow:0 6px 18px #0005}
#sangwon-notes .sn-wave{font:30px 'Cormorant Garamond';letter-spacing:.18em;color:#b58a78;margin-top:20px}
#sangwon-notes .sn-sound small{font:7px var(--mono);letter-spacing:.1em;color:#8e7b6a}
#sangwon-notes .sn-objects{display:flex;gap:7px;flex-wrap:wrap;margin-top:22px}
#sangwon-notes .sn-bottom{display:grid;grid-template-columns:1.2fr .8fr;gap:8vw;align-items:center;margin:90px 0 45px;padding:42px 0;border-top:1px solid #8d6e5544;border-bottom:1px solid #8d6e5544}
#sangwon-notes .sn-bottom h3{margin:22px 0 12px}
#sangwon-notes .sn-quote{padding:30px 25px;border-left:1px solid #9b7063;background:linear-gradient(90deg,#39272055,transparent)}
#sangwon-notes .sn-quote span,#sangwon-notes .sn-quote small{display:block;font:8px var(--mono);letter-spacing:.17em;color:#a88b73}
#sangwon-notes .sn-quote strong{display:block;margin:24px 0;font:clamp(24px,3vw,38px) 'Noto Serif SC',serif;font-weight:400;color:#e2cdb8}
@media(max-width:760px){#sangwon-notes .sn-intro{grid-template-columns:1fr;margin:35px 0 55px;gap:30px}#sangwon-notes .sn-portrait{min-height:330px;width:88%;margin:auto}#sangwon-notes .sn-columns{grid-template-columns:1fr}#sangwon-notes .sn-note{min-height:290px}#sangwon-notes .sn-bottom{grid-template-columns:1fr;margin:55px 0 35px;gap:25px}#sangwon-notes .sn-quote{padding:22px 18px}}
`;
document.head.append(sangwonStyle);


/* HOMEPAGE ROSE: brighter, clearer focal accents. */
const roseBrightness=document.createElement('style');
roseBrightness.textContent=`.rose{opacity:.94!important;filter:brightness(1.72) saturate(1.42) drop-shadow(0 5px 13px rgba(160,48,67,.42))!important}#home .rose:before{filter:brightness(1.12) saturate(1.18)!important;text-shadow:0 0 18px rgba(190,92,106,.28)}`;
document.head.append(roseBrightness);

})();
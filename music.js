(() => {
 const data=window.MUSIC_META||{tracks:[],playlists:[]};
 const shelf=document.querySelector('#musicShelf'),tabs=document.querySelector('#musicTabs');
 if(!shelf||!tabs)return;
 tabs.innerHTML='<button class="active" data-kind="all">ALL</button><button data-kind="familiar">EARLY PICKS</button><button data-kind="deep">MORE PICKS</button><button data-kind="live">LIVE SET</button><button data-kind="playlist">PLAYLIST</button>';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let kind='all', query='';
 const albums={
  M01:'Talk That Talk',M02:'Blonde',M03:'Still Over It',M04:'While We Wait',
  M05:'Changes',M06:'ODDINARY',M07:'130 mood: TRBL',M08:'Poetic Pain',
  M09:'Secret Life',M12:'ten days',M15:'Temporary Highs in the Violet Skies (Deluxe)',
  M19:'Last Day of Summer',M20:'Clear',M21:'Back of My Mind',
  M22:'PARTYNEXTDOOR TWO',M23:'Khaled Khaled',M24:'Trouble in the Streets',
  M28:'Over It',M29:'Don’t Say I Didn’t Warn You',M31:'4275',M32:'Colours 2',
  M33:'Hardstone Psycho',M42:'Woman',M43:'Woman',M44:'Woman',M45:'Home',M46:'Home'
 };
 const link=(url,label,cls)=>'<a class="track-platform '+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
 const musicI18n={zh:{tabs:['全部','早期分享','更多推荐','现场歌单','播放列表'],search:'搜索',placeholder:'搜索歌曲或歌手……',groups:{all:'精选曲目',familiar:'早期分享',deep:'近期发现',live:'现场歌单'},tracks:'首曲',side:'A面',source:'相沅的选择',editorial:'资料整理自公开社交平台、采访、节目及直播歌单；外链跳转至对应平台搜索结果，曲目可用性以平台及地区版权为准。',playlist:'打开歌单 ↗',listen:'聆听档案'},en:{tabs:['ALL','EARLY PICKS','MORE PICKS','LIVE SET','PLAYLIST'],search:'SEARCH',placeholder:'Find a track or artist…',groups:{all:'SELECTED TRACKS',familiar:'EARLY SHARES',deep:'RECENT DISCOVERIES',live:'LIVE PLAYLIST'},tracks:'TRACKS',side:'SIDE A',source:'SANGWON’S SELECTION',editorial:'Compiled from public social posts, interviews, shows and live playlists. Links open platform search results; availability may vary by region.',playlist:'OPEN PLAYLIST ↗',listen:'THE LISTENING ARCHIVE'},ko:{tabs:['전체','초기 공유곡','더 많은 추천곡','라이브 세트','플레이리스트'],search:'검색',placeholder:'곡이나 아티스트 검색…',groups:{all:'선정된 트랙',familiar:'초기 공유곡',deep:'최근 발견',live:'라이브 플레이리스트'},tracks:'곡',side:'SIDE A',source:'상원의 선택',editorial:'공개 SNS, 인터뷰, 방송 및 라이브 플레이리스트를 바탕으로 정리했습니다. 링크는 각 플랫폼 검색 결과로 연결되며, 곡 제공 여부는 지역에 따라 다를 수 있습니다.',playlist:'플레이리스트 열기 ↗',listen:'감상 아카이브'}};
 let lang=window.THINGS_LANG||localStorage.getItem('things-he-keeps-language')||'zh';const tr=()=>musicI18n[lang]||musicI18n.zh;
 function applyMusicLanguage(){lang=window.THINGS_LANG||localStorage.getItem('things-he-keeps-language')||lang;const u=tr();tabs.querySelectorAll('button').forEach((b,i)=>b.textContent=u.tabs[i]||b.textContent);const sl=document.querySelector('#music .music-search .search-label'),si=document.querySelector('#music .music-search input');if(sl)sl.textContent=u.search;if(si){si.placeholder=u.placeholder;si.setAttribute('aria-label',u.placeholder);}const intro=document.querySelector('#music .music-intro');if(intro){intro.querySelector('p').textContent=({zh:'有些声音无法被看见。',en:'Not everything we keep can be seen.',ko:'간직하는 모든 것을 눈으로 볼 수 있는 건 아니에요.'})[lang];intro.querySelector('span').textContent=({zh:'声音档案 · 专辑 / 单曲 / 歌单',en:'SOUND ARCHIVE · ALBUMS / TRACKS / PLAYLISTS',ko:'사운드 아카이브 · 앨범 / 트랙 / 플레이리스트'})[lang];}const li=shelf.querySelector('.music-list-intro');if(li){li.firstElementChild.textContent=u.groups[kind]||u.groups.all;li.lastElementChild.textContent=String(shelf.querySelectorAll('.track-card').length).padStart(2,'0')+' '+u.tracks;}shelf.querySelectorAll('.artwork-caption').forEach(el=>el.textContent=u.side+' · '+el.closest('.track-artwork')?.dataset.track);shelf.querySelectorAll('.track-origin').forEach(el=>{const id=el.closest('.track-card')?.querySelector('.track-artwork')?.dataset.track;const item=data.tracks.find(t=>t.id===id);el.textContent=item?(albums[item.id]||({familiar:u.groups.familiar,deep:u.groups.deep,live:u.groups.live}[item.group]||u.tracks)):u.tracks;});shelf.querySelectorAll('.track-source').forEach(el=>{if(['SANGWON’S SELECTION','상원의 선택','相沅的选择'].includes(el.textContent))el.textContent=u.source;});const editorial=shelf.querySelector('.music-editorial-note');if(editorial)editorial.textContent=u.editorial;const playlist=shelf.querySelector('.music-playlist-feature');if(playlist){playlist.querySelector('.eyebrow').textContent=u.listen;playlist.querySelector('.track-platform').textContent=u.playlist;}}
 document.addEventListener('thk:languagechange',()=>{lang=window.THINGS_LANG||lang;render();applyMusicLanguage();});
 function render(){
  tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.kind===kind));
  if(kind==='playlist'){
   const p=data.playlists?.[0]||{};
   shelf.innerHTML='<div class="music-playlist-feature"><div class="playlist-disc">♫</div><div><p class="eyebrow">THE LISTENING ARCHIVE</p><h3>'+esc(p.title||'A listening archive')+'</h3><p>'+esc(p.description||'A collection of songs and sounds.')+'</p><a class="track-platform spotify" href="'+esc(p.url||'https://www.youtube.com/results?search_query=Lee+Sangwon+playlist')+'" target="_blank" rel="noopener">OPEN PLAYLIST ↗</a></div></div>';
   return;
  }
  const tracks=(data.tracks||[]).filter(t=>(kind==='all'||t.group===kind)&&(!query||[t.title,t.artist,t.album,albums[t.id],t.source].join(' ').toLowerCase().includes(query)));
  shelf.innerHTML='<div class="music-list-intro"><span>'+({all:'SELECTED TRACKS',familiar:'EARLY SHARES',deep:'RECENT DISCOVERIES',live:'LIVE PLAYLIST'}[kind]||'TRACKS')+'</span><span>'+String(tracks.length).padStart(2,'0')+' TRACKS</span></div><div class="track-grid">'+tracks.map(t=>'<article class="track-card"><div class="track-artwork" data-track="'+esc(t.id)+'" data-title="'+esc(t.title)+'" data-artist="'+esc(t.artist)+'"><span class="artwork-monogram">'+esc((t.artist||'').replace(/[^A-Za-z0-9가-힣]/g,'').slice(0,2).toUpperCase()||'♫')+'</span><span class="artwork-caption">SIDE A · '+esc(t.id)+'</span></div><div class="track-info"><div class="track-card-top"><span class="track-index">'+esc(t.id)+'</span><span class="track-origin">'+esc(albums[t.id]||({familiar:'EARLY PICK',deep:'PERSONAL PICK',live:'LIVE SET'}[t.group]||'TRACK'))+'</span></div><h3>'+esc(t.title)+'</h3><p class="track-artist">'+esc(t.artist)+(t.year?' · '+esc(t.year):'')+'</p><div class="track-card-bottom"><span class="track-source">'+esc(t.source||'SANGWON’S SELECTION')+'</span><div class="track-platforms">'+link(t.spotify,'SPOTIFY','spotify')+link(t.youtube,'YOUTUBE','youtube')+'</div></div></div></article>').join('')+'</div><p class="music-editorial-note">资料整理自公开社交平台、采访、节目及直播歌单；外链跳转至对应平台搜索结果，曲目可用性以平台及地区版权为准。</p>';
 }
 tabs.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.kind;render();}));
 const style=document.createElement('style');
 style.textContent=`
 .music-intro{margin-top:38px}.music-tabs{gap:clamp(14px,3vw,34px);flex-wrap:wrap}.music-search{display:flex;align-items:center;gap:12px;margin:18px 0 4px;border-bottom:1px solid #51463d;padding:10px 0}.music-search .search-label{font:9px var(--mono);letter-spacing:.14em;color:#8d8176;flex:0 0 auto}.music-search .search-icon{position:relative;display:block;width:15px;height:15px;flex:0 0 15px;opacity:.78}.music-search .search-icon:before{content:'';position:absolute;width:8px;height:8px;border:1.4px solid #c1ad9b;border-radius:50%;left:1px;top:1px}.music-search .search-icon:after{content:'';position:absolute;width:6px;height:1.4px;background:#c1ad9b;transform:rotate(45deg);transform-origin:left center;left:9px;top:10px}.music-search input{width:100%;background:transparent;border:0;outline:0;color:#eee;font:12px var(--mono);letter-spacing:.04em}.music-search input::placeholder{color:#6f665e}
 .music-list-intro{display:flex;justify-content:space-between;padding:22px 0 14px;color:#91867c;font:9px var(--mono);letter-spacing:.14em}
 .track-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .track-card{min-width:0;display:grid;grid-template-columns:116px minmax(0,1fr);gap:0;padding:12px;border:1px solid #39322d;background:linear-gradient(135deg,#1b1715,#11100f);min-height:148px;overflow:hidden;transition:border-color .25s,transform .25s;align-items:stretch}.track-card:hover{border-color:#8a7868;transform:translateY(-2px)}.track-info{min-width:0;display:flex;flex-direction:column;padding:2px 4px 2px 15px}
 .track-artwork{position:relative;width:116px;aspect-ratio:1/1;align-self:start;overflow:hidden;display:flex;align-items:flex-end;padding:10px;background:radial-gradient(circle at 72% 20%,#9b7767 0,transparent 34%),linear-gradient(135deg,#47342d,#171311 72%,#715044);isolation:isolate;border:1px solid rgba(220,195,174,.15);box-shadow:0 5px 16px rgba(0,0,0,.25)}.track-artwork:before,.track-artwork:after{content:'';position:absolute;border:1px solid rgba(232,211,190,.24);border-radius:50%;z-index:-1}.track-artwork:before{width:75%;aspect-ratio:1;right:-20%;top:-24%}.track-artwork:after{width:48%;aspect-ratio:1;right:1%;top:4%;box-shadow:0 0 0 8px rgba(255,255,255,.025),0 0 0 18px rgba(255,255,255,.02)}.track-artwork img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.94;filter:saturate(.82)}.artwork-monogram{font:italic 32px/1 var(--serif);color:#eee2d6;letter-spacing:-.06em;text-shadow:0 2px 16px #000}.artwork-caption{margin-left:auto;font:7px var(--mono);letter-spacing:.12em;color:#d2bca8;align-self:flex-end}.track-artwork.has-image .artwork-monogram,.track-artwork.has-image .artwork-caption{opacity:0}
 .track-card-top,.track-card-bottom{display:flex;justify-content:space-between;align-items:center;gap:8px}
 .track-index,.track-album{font:9px var(--mono);letter-spacing:.08em;color:#887c71}.track-album{color:#b59e89;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:65%}
 .track-card h3{font:italic clamp(19px,2vw,25px)/1.08 var(--serif);font-weight:400;color:#eee;margin:12px 0 5px;overflow-wrap:anywhere}
 .track-artist{font:10px var(--mono);letter-spacing:.02em;color:#b0a69c;margin:0 0 10px}
 .track-card-bottom{border-top:1px solid #342e29;padding-top:8px;align-items:center;margin-top:auto}
 .track-source{font:8px/1.3 var(--mono);color:#80766d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1}
 .track-platforms{display:flex;gap:6px;flex-wrap:nowrap;justify-content:flex-end;flex-shrink:0}
 .track-platform{display:inline-block;padding:6px 8px;text-decoration:none;font:8px var(--mono);letter-spacing:.07em;border:1px solid #65584d;color:#c8b4a1;white-space:nowrap}
 .track-platform.youtube{border-color:#614541;color:#d2a39b}.track-platform:hover{background:#b8a18d;color:#171311}
 .music-editorial-note{font:9px/1.2 var(--mono);color:#756d65;margin:18px 0 54px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
 .music-playlist-feature{margin:32px 0 0;padding:42px;display:flex;gap:36px;align-items:center;border:1px solid #3a332e;background:radial-gradient(ellipse at 25% 50%,#30241e,#141211 65%)}
 .playlist-disc{width:150px;height:150px;flex:0 0 150px;border-radius:50%;display:grid;place-items:center;color:#d5c2af;font:54px var(--serif);background:repeating-radial-gradient(circle,#171311 0 4px,#312721 5px 6px);border:1px solid #766252;box-shadow:0 0 0 9px #201a16,0 0 0 10px #6a5748}
 .music-playlist-feature h3{font:italic clamp(28px,4vw,42px)/1.1 var(--serif);font-weight:400;color:#eee;margin:12px 0}.music-playlist-feature p:not(.eyebrow){font:13px/1.8 var(--cond);color:#aaa098}
 @media(max-width:760px){.track-grid{grid-template-columns:1fr}.track-card{min-height:0;grid-template-columns:104px minmax(0,1fr);padding:10px}.track-artwork{width:104px;aspect-ratio:1}.track-info{padding-left:12px}.track-card-bottom{align-items:flex-end}.music-editorial-note{font-size:8px}.music-playlist-feature{padding:28px 22px;gap:24px;flex-direction:column;align-items:flex-start}.playlist-disc{width:112px;height:112px;flex-basis:112px;font-size:42px}.track-card h3{margin-top:18px}}
 @media(max-width:390px){.track-card{grid-template-columns:88px minmax(0,1fr);padding:8px}.track-artwork{width:88px}.track-info{padding-left:10px}.track-platform{padding:5px 6px;font-size:7px}.track-source{max-width:44%}}
 `;
 document.head.append(style);
 const search=document.createElement('label');search.className='music-search';search.innerHTML='<span class="search-icon" aria-hidden="true"></span><span class="search-label">SEARCH</span><input type="search" id="musicSearchInput" placeholder="Find a track or artist…" autocomplete="off">';tabs.insertAdjacentElement('afterend',search);
 search.querySelector('input').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();render();});
 render();applyMusicLanguage();
 // Load matching cover artwork lazily; fall back to the typographic sleeve when no reliable match exists.
 const artworkObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target;artworkObserver.unobserve(el);
  const title=el.dataset.title||'',artist=el.dataset.artist||'';
  const term=encodeURIComponent(artist+' '+title);
  fetch('https://itunes.apple.com/search?term='+term+'&entity=song&limit=5')
   .then(r=>r.ok?r.json():null).then(payload=>{
    const results=(payload?.results||[]);
    const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
    const wanted=norm(title);
    const wantedArtist=norm(artist);const match=results.find(x=>{const got=norm(x.trackName),gotArtist=norm(x.artistName);const titleOK=got===wanted||got.includes(wanted)||wanted.includes(got);const artistOK=!wantedArtist||wantedArtist==='未注明'||gotArtist.includes(wantedArtist)||wantedArtist.includes(gotArtist);return titleOK&&artistOK;});
    if(!match?.artworkUrl100)return;
    const img=document.createElement('img');img.loading='lazy';img.alt=title+' — '+artist+' cover artwork';img.src=match.artworkUrl100.replace('100x100bb','600x600bb');
    img.onload=()=>el.classList.add('has-image');el.prepend(img);
   }).catch(()=>{});
 }),{rootMargin:'180px'});
 const observeArtwork=()=>document.querySelectorAll('.track-artwork:not([data-observed])').forEach(el=>{el.dataset.observed='1';artworkObserver.observe(el);});
 observeArtwork();
 const artworkMutation=new MutationObserver(observeArtwork);artworkMutation.observe(shelf,{childList:true,subtree:true});

 // Every track opens a dedicated in-site detail view; external platform links remain independent.
 window.openMusicDetail=function(id){
  const track=(data.tracks||[]).find(t=>String(t.id)===String(id));
  if(!track)return;
  const shelfArt=document.querySelector('#musicShelf [data-track="'+CSS.escape(String(id))+'"]');
  const cover=shelfArt?.querySelector('img')?.src||'';
  const detail=document.querySelector('#detailContent');
  const back=document.querySelector('#detail .back-link');
  if(!detail||!back)return;
  const escDetail=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const detailCopy=({zh:{archive:'声音档案',artist:'歌手',year:'年份',source:'收录来源',back:'返回音乐收藏',share:'原始分享'},en:{archive:'SOUND ARCHIVE',artist:'ARTIST',year:'YEAR',source:'ARCHIVE SOURCE',back:'BACK TO MUSIC',share:'ORIGINAL SHARE'},ko:{archive:'사운드 아카이브',artist:'아티스트',year:'연도',source:'아카이브 출처',back:'음악 컬렉션으로 돌아가기',share:'원본 공유'}})[window.THINGS_LANG||'zh'];
  const art=cover
   ?'<img src="'+escDetail(cover)+'" alt="'+escDetail(track.title)+' cover">'
   :'<div class="music-detail-placeholder"><span>🥀</span><small>'+escDetail(track.id)+'</small></div>';
  detail.innerHTML='<div class="music-detail-layout"><div class="music-detail-art">'+art+'</div><div class="music-detail-copy"><p class="eyebrow">'+escDetail(track.id)+' / '+detailCopy.archive+'</p><h1>'+escDetail(track.title)+'</h1><p class="music-detail-artist">'+escDetail(track.artist||'')+(track.year?' · '+escDetail(track.year):'')+'</p>'+(track.note?'<p class="description">'+escDetail(track.note)+'</p>':'')+'<div class="music-detail-facts"><div><label>'+detailCopy.artist+'</label><span>'+escDetail(track.artist||'—')+'</span></div><div><label>'+detailCopy.year+'</label><span>'+escDetail(track.year||'—')+'</span></div><div><label>'+detailCopy.source+'</label><span>'+escDetail(track.source||'—')+'</span></div></div><div class="music-detail-links">'+(track.spotify?'<a href="'+escDetail(track.spotify)+'" target="_blank" rel="noopener">SPOTIFY ↗</a>':'')+(track.youtube?'<a href="'+escDetail(track.youtube)+'" target="_blank" rel="noopener">YOUTUBE ↗</a>':'')+(track.sourceUrl?'<a href="'+escDetail(track.sourceUrl)+'" target="_blank" rel="noopener">'+detailCopy.share+' ↗</a>':'')+'</div></div></div>';
  back.dataset.page='music';
  back.textContent='← '+detailCopy.back;
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='detail'));
  document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('current',b.dataset.page==='detail'));
  document.querySelector('.topbar nav')?.classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
 };
 if(!shelf.dataset.detailBound){
  shelf.dataset.detailBound='1';
  shelf.addEventListener('click',e=>{
   if(e.target.closest('a'))return;
   const card=e.target.closest('.track-card');
   const id=card?.querySelector('[data-track]')?.dataset.track;
   if(id)window.openMusicDetail(id);
  });
 }
 const musicDetailStyle=document.createElement('style');
 musicDetailStyle.textContent=`
 .track-card{cursor:pointer}
 .music-detail-layout{display:grid;grid-template-columns:minmax(220px,.8fr) minmax(0,1.2fr);gap:clamp(30px,6vw,88px);align-items:start;margin:42px 0 90px}
 .music-detail-art{width:100%;max-width:460px;aspect-ratio:1/1;overflow:hidden;border:1px solid #38312d;background:radial-gradient(circle at 70% 22%,#8b6b5b 0,transparent 36%),linear-gradient(135deg,#49372f,#171311 75%);display:grid;place-items:center}
 .music-detail-art img{width:100%;height:100%;object-fit:cover}
 .music-detail-placeholder{width:100%;height:100%;display:grid;place-items:center;align-content:center;gap:14px;background:repeating-radial-gradient(circle at center,#211a17 0 5px,#30251f 6px 7px)}
 .music-detail-placeholder span{font:56px Georgia;color:#c7a58d}.music-detail-placeholder small{font:9px var(--mono);letter-spacing:.2em;color:#b7a18f}
 .music-detail-copy h1{font:italic clamp(2.8rem,6vw,5.6rem)/.98 var(--serif);font-weight:400;color:#eee;margin:0 0 12px}
 .music-detail-artist{font:11px var(--mono);letter-spacing:.08em;color:#b6a89a;margin:0 0 28px}
 .music-detail-copy .description{font:14px/2 var(--cond);color:#c3bcb5;margin:26px 0}
 .music-detail-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid #38312d;border-left:1px solid #38312d}
 .music-detail-facts>div{padding:15px;border-right:1px solid #38312d;border-bottom:1px solid #38312d;display:grid;gap:8px}
 .music-detail-facts label{font:8px var(--mono);letter-spacing:.16em;color:#8d8176}.music-detail-facts span{font:11px/1.6 var(--cond);color:#ddd}
 .music-detail-links{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
 .music-detail-links a{padding:10px 14px;border:1px solid #67584d;color:#cbb7a4;text-decoration:none;font:9px var(--mono);letter-spacing:.1em}
 .music-detail-links a:hover{background:#b8a18d;color:#171311}
 @media(max-width:680px){.music-detail-layout{grid-template-columns:1fr;gap:26px;margin-top:24px}.music-detail-art{max-width:100%;max-height:380px}.music-detail-copy h1{font-size:clamp(2.4rem,12vw,4rem)}}
 `;
 document.head.append(musicDetailStyle);

})();
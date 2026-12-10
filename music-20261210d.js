(() => {
 const data=window.MUSIC_META||{tracks:[],albums:[]};
 const shelf=document.querySelector('#musicShelf'),tabs=document.querySelector('#musicTabs');
 if(!shelf||!tabs)return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let kind='all', query='', lang=window.THINGS_LANG||'zh', activeDetailId=null;
 const i18n={
 zh:{tabs:['全部','单曲','专辑','自作曲'],search:'搜索',searchPlaceholder:'查找歌曲或艺人……',playlistEyebrow:'聆听档案',playlistFallbackTitle:'聆听档案',playlistFallbackDescription:'收藏的歌曲与声音。',openPlaylist:'打开歌单',groups:{all:'精选曲目',single:'单曲',original:'自作曲',albums:'专辑',other:'曲目'},trackCount:'首曲目',albumCount:'张专辑',earlyPick:'早期选择',personalPick:'个人收藏',liveSet:'现场歌单',track:'曲目',selection:'相沅的精选',editorial:'资料整理自公开社交平台、采访、节目及直播歌单；外链跳转至对应平台，曲目可用性以平台及地区版权为准。',musicCount:'A 面 / B 面',intro:'不是所有被珍藏的东西都看得见。',introSub:'声音档案 · 单曲 / 专辑 / 自作曲',bottomA:'THINGS HE KEEPS / 声音档案',bottomB:'B 面 — 未完待续',artistLabel:'艺人',yearLabel:'年份',sourceLabel:'档案来源',backMusic:'← 返回音乐收藏',detailEyebrow:'声音档案'},
 en:{tabs:['ALL','SINGLES','ALBUMS','ORIGINALS'],search:'SEARCH',searchPlaceholder:'Find a track or artist…',playlistEyebrow:'THE LISTENING ARCHIVE',playlistFallbackTitle:'A listening archive',playlistFallbackDescription:'A collection of songs and sounds.',openPlaylist:'OPEN PLAYLIST',groups:{all:'SELECTED TRACKS',single:'SINGLES',original:'ORIGINALS',albums:'ALBUMS',other:'TRACKS'},trackCount:'TRACKS',albumCount:'ALBUMS',earlyPick:'EARLY PICK',personalPick:'PERSONAL PICK',liveSet:'LIVE SET',track:'TRACK',selection:'SANGWON’S SELECTION',editorial:'Compiled from public social posts, interviews, shows and live playlists. External links open the corresponding platform; availability may vary by region.',musicCount:'SIDE A / SIDE B',intro:'Not everything we keep can be seen.',introSub:'SOUND ARCHIVE · SINGLES / ALBUMS / ORIGINALS',bottomA:'THINGS HE KEEPS / SOUND ARCHIVE',bottomB:'SIDE B — TO BE CONTINUED',artistLabel:'ARTIST',yearLabel:'YEAR',sourceLabel:'ARCHIVE SOURCE',backMusic:'← BACK TO MUSIC',detailEyebrow:'SOUND ARCHIVE'},
 ko:{tabs:['전체','싱글','앨범','자작곡'],search:'검색',searchPlaceholder:'곡이나 아티스트 검색…',playlistEyebrow:'감상 아카이브',playlistFallbackTitle:'감상 아카이브',playlistFallbackDescription:'간직한 노래와 소리의 모음.',openPlaylist:'플레이리스트 열기',groups:{all:'선정된 곡',single:'싱글',original:'자작곡',albums:'앨범',other:'트랙'},trackCount:'곡',albumCount:'개 앨범',earlyPick:'초기 추천',personalPick:'개인 추천',liveSet:'라이브 셋',track:'트랙',selection:'상원의 추천',editorial:'공개 소셜 게시물, 인터뷰, 방송 및 라이브 플레이리스트를 바탕으로 정리했습니다. 외부 링크는 해당 플랫폼으로 연결되며, 재생 가능 여부는 지역 및 플랫폼 정책에 따라 달라질 수 있습니다.',musicCount:'SIDE A / SIDE B',intro:'간직한 모든 것을 눈으로 볼 수 있는 것은 아닙니다.',introSub:'사운드 아카이브 · 싱글 / 앨범 / 자작곡',bottomA:'THINGS HE KEEPS / 사운드 아카이브',bottomB:'SIDE B — TO BE CONTINUED',artistLabel:'아티스트',yearLabel:'연도',sourceLabel:'아카이브 출처',backMusic:'← 음악 컬렉션으로 돌아가기',detailEyebrow:'사운드 아카이브'}
 };
 const ui=()=>i18n[lang]||i18n.zh,tabKinds=['all','singles','albums','originals'];
 function buildTabs(){tabs.innerHTML=tabKinds.map((k,i)=>'<button type="button" data-kind="'+k+'">'+ui().tabs[i]+'</button>').join('');tabs.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.kind;render();}));}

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
 function render(){
  const copy=ui();
  tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.kind===kind));
  const platformLinks=(o,format)=>Object.entries(o||{}).map(([p,u])=>link(u,format==='music-video'&&p==='apple'?'APPLE MUSIC VIDEO':p.toUpperCase(),p)).join('');
  const albumCards=(data.albums||[]).filter(a=>!query||[a.title,a.artist,a.year,(a.tracks||[]).map(t=>typeof t==='string'?t:t.title).join(' ')].join(' ').toLowerCase().includes(query));
  const albumTrackList=a=>(a.tracks||[]).map(t=>typeof t==='string'?'<span>'+esc(t)+'</span>':'<a href="'+esc(t.url)+'" target="_blank" rel="noopener">'+esc(t.title)+' ↗</a>').join(' · ');
  if(kind==='albums'){
   shelf.innerHTML='<div class="music-list-intro"><span>'+copy.groups.albums+'</span><span>'+String(albumCards.length).padStart(2,'0')+' '+copy.albumCount+'</span></div><div class="track-grid">'+albumCards.map(a=>'<article class="track-card album-card" data-album="'+esc(a.id)+'"><div class="track-artwork" data-art-kind="album" data-art-id="'+esc(a.id)+'" data-title="'+esc(a.title)+'" data-artist="'+esc(a.artist)+'"><span class="artwork-monogram">LP</span><span class="artwork-caption">'+esc(a.id)+'</span></div><div class="track-info"><div class="track-card-top"><span class="track-index">'+esc(a.id)+'</span><span class="track-origin">ALBUM</span></div><h3>'+esc(a.title)+'</h3><p class="track-artist">'+esc(a.artist)+(a.year?' · '+esc(a.year):'')+'</p>'+(a.note?'<p class="track-source">'+esc(a.note)+'</p>':'')+'<div class="track-card-bottom"><span class="track-source">FULL ALBUM</span><div class="track-platforms">'+platformLinks(a.links,a.format)+'</div></div></div></article>').join('')+'</div><p class="music-editorial-note">'+copy.editorial+'</p>';
   return;
  }
  const tracks=(data.tracks||[]).filter(t=>(kind==='all'||kind==='singles'&&t.group==='single'||kind==='originals'&&t.group==='original')&&(!query||[t.title,t.artist,t.album,t.source,t.year].join(' ').toLowerCase().includes(query)));
  shelf.innerHTML='<div class="music-list-intro"><span>'+(kind==='all'?copy.groups.all:kind==='originals'?copy.groups.original:copy.groups.single)+'</span><span>'+String(tracks.length).padStart(2,'0')+' '+copy.trackCount+'</span></div><div class="track-grid">'+tracks.map(t=>'<article class="track-card" data-track="'+esc(t.id)+'"><div class="track-artwork" data-track="'+esc(t.id)+'" data-art-kind="track" data-art-id="'+esc(t.id)+'" data-title="'+esc(t.title)+'" data-artist="'+esc(t.artist)+'"><span class="artwork-monogram">'+esc((t.artist||'').replace(/[^A-Za-z0-9가-힣]/g,'').slice(0,2).toUpperCase()||'♫')+'</span><span class="artwork-caption">'+esc(t.group==='original'?'ORIGINAL':t.id)+'</span></div><div class="track-info"><div class="track-card-top"><span class="track-index">'+esc(t.id)+'</span><span class="track-origin">'+(t.group==='original'?'ORIGINAL':copy.groups.single)+'</span></div><h3>'+esc(t.title)+'</h3><p class="track-artist">'+esc(t.artist)+(t.year?' · '+esc(t.year):'')+'</p><div class="track-card-bottom"><span class="track-source">'+esc(t.source||copy.selection)+'</span><div class="track-platforms">'+(Object.keys(t.links||{}).length?platformLinks(t.links,t.format):t.linkPending?'<span class="track-source">LINK TO VERIFY</span>':'')+'</div></div></div></article>').join('')+'</div>'+(kind==='all'&&albumCards.length?'<div class="music-list-intro"><span>'+copy.groups.albums+'</span><span>'+String(albumCards.length).padStart(2,'0')+' ALBUMS</span></div><div class="track-grid">'+albumCards.map(a=>'<article class="track-card album-card" data-album="'+esc(a.id)+'"><div class="track-artwork" data-art-kind="album" data-art-id="'+esc(a.id)+'" data-title="'+esc(a.title)+'" data-artist="'+esc(a.artist)+'"><span class="artwork-monogram">LP</span><span class="artwork-caption">'+esc(a.id)+'</span></div><div class="track-info"><div class="track-card-top"><span class="track-index">'+esc(a.id)+'</span><span class="track-origin">ALBUM</span></div><h3>'+esc(a.title)+'</h3><p class="track-artist">'+esc(a.artist)+(a.year?' · '+esc(a.year):'')+'</p><div class="track-card-bottom"><span class="track-source">FULL ALBUM</span><div class="track-platforms">'+platformLinks(a.links)+'</div></div></div></article>').join('')+'</div>':'')+'<p class="music-editorial-note">'+copy.editorial+'</p>';
 }
 buildTabs();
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
 const search=document.createElement('label');search.className='music-search';search.innerHTML='<span class="search-icon" aria-hidden="true"></span><span class="search-label">'+ui().search+'</span><input type="search" id="musicSearchInput" placeholder="'+ui().searchPlaceholder+'" autocomplete="off">';tabs.insertAdjacentElement('afterend',search);
 const searchLabel=search.querySelector('.search-label'),searchInput=search.querySelector('input');
 searchInput.addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();render();});
 render();
 // Resolve official artwork where available; use a bespoke typographic sleeve as a guaranteed visual fallback.
 const coverCache=window.__THK_COVER_CACHE||(window.__THK_COVER_CACHE={});
 const coverPending={};
 const normCover=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
 function designedCover(item,kind){
  const title=String(item.title||'').replace(/[&<>]/g,' ');
  const artist=String(item.artist||'').replace(/[&<>]/g,' ');
  const hue=(String(item.id||'').split('').reduce((n,c)=>n+c.charCodeAt(0),0)*13)%360;
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl('+hue+',18%,29%)"/><stop offset="1" stop-color="#100e0d"/></linearGradient><radialGradient id="r"><stop stop-color="hsl('+((hue+22)%360)+',25%,55%)" stop-opacity=".7"/><stop offset="1" stop-color="#111" stop-opacity="0"/></radialGradient></defs><rect width="900" height="900" fill="url(#g)"/><circle cx="690" cy="220" r="380" fill="url(#r)"/><g fill="none" stroke="#d9c4b0" stroke-opacity=".28"><circle cx="690" cy="220" r="270"/><circle cx="690" cy="220" r="205"/><path d="M80 110H820M80 790H820"/></g><text x="80" y="150" fill="#d7c2ae" font-family="Georgia,serif" font-size="24" letter-spacing="8">THINGS HE KEEPS</text><text x="80" y="590" fill="#f0e6dc" font-family="Georgia,serif" font-size="64" font-style="italic">'+title.slice(0,30)+'</text><text x="82" y="650" fill="#c5b5a7" font-family="Arial,sans-serif" font-size="24" letter-spacing="4">'+artist.slice(0,42)+'</text><text x="82" y="820" fill="#a18a78" font-family="Arial,sans-serif" font-size="18" letter-spacing="5">'+String(item.id||'').toUpperCase()+' / '+(kind==='album'?'ALBUM':'SOUND ARCHIVE')+'</text></svg>';
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 }
 function getCover(item,kind='track'){
  const key=kind+':'+item.id;
  if(coverCache[key])return Promise.resolve(coverCache[key]);
  if(coverPending[key])return coverPending[key];
  const fallback=designedCover(item,kind);
  const apple=Object.entries(item.links||{}).find(([p])=>p==='apple')?.[1]||'';
  const matchId=apple.match(/\/(\d+)(?:\?|$)/)?.[1];
  const endpoint=matchId?'https://itunes.apple.com/lookup?id='+matchId:'https://itunes.apple.com/search?term='+encodeURIComponent((item.artist||'')+' '+(item.title||''))+'&entity='+(kind==='album'?'album':'song')+'&limit=10';
  coverPending[key]=fetch(endpoint).then(r=>r.ok?r.json():null).then(payload=>{
   const results=payload?.results||[];
   const wantedTitle=normCover(item.title),wantedArtist=normCover(item.artist);
   const found=results.find(x=>{
    const gotTitle=normCover(kind==='album'?x.collectionName:x.trackName);
    const gotArtist=normCover(x.artistName);
    const titleOK=gotTitle===wantedTitle||(gotTitle&&wantedTitle&&(gotTitle.includes(wantedTitle)||wantedTitle.includes(gotTitle))&&Math.min(gotTitle.length,wantedTitle.length)/Math.max(gotTitle.length,wantedTitle.length)>.78);
    const artistOK=!wantedArtist||!gotArtist||gotArtist===wantedArtist||gotArtist.includes(wantedArtist)||wantedArtist.includes(gotArtist);
    return titleOK&&artistOK;
   })|| (matchId?results[0]:null);
   const url=found?.artworkUrl100?.replace('100x100bb','1000x1000bb')||found?.artworkUrl600||fallback;
   coverCache[key]=url;return url;
  }).catch(()=>{coverCache[key]=fallback;return fallback;});
  return coverPending[key];
 }
 const artworkObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target;artworkObserver.unobserve(el);
  const kind=el.dataset.artKind||'track',id=el.dataset.artId;
  const item=kind==='album'?(data.albums||[]).find(x=>String(x.id)===String(id)):(data.tracks||[]).find(x=>String(x.id)===String(id));
  if(!item)return;
  const img=document.createElement('img');img.loading='lazy';img.alt=item.title+' — '+item.artist+' cover artwork';img.src=designedCover(item,kind);el.prepend(img);
  getCover(item,kind).then(url=>{if(!img.isConnected)return;img.src=url;el.classList.add('has-image');});
 }),{rootMargin:'220px'});
 const observeArtwork=()=>document.querySelectorAll('.track-artwork:not([data-observed])').forEach(el=>{el.dataset.observed='1';artworkObserver.observe(el);});
 observeArtwork();
 const artworkMutation=new MutationObserver(observeArtwork);artworkMutation.observe(shelf,{childList:true,subtree:true});

 // Every track opens a dedicated in-site detail view; external platform links remain independent.
 window.openMusicDetail=function(id){
  activeDetailId=String(id);const copy=ui();
  const track=(data.tracks||[]).find(t=>String(t.id)===String(id));
  if(!track)return;
  const cover=coverCache['track:'+String(id)]||designedCover(track,'track');
  const detail=document.querySelector('#detailContent');
  const back=document.querySelector('#detail .back-link');
  if(!detail||!back)return;
  const escDetail=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const art='<img src="'+escDetail(cover)+'" alt="'+escDetail(track.title)+' cover">';
  detail.innerHTML='<div class="music-detail-layout"><div class="music-detail-art">'+art+'</div><div class="music-detail-copy"><p class="eyebrow">'+escDetail(track.id)+' / '+copy.detailEyebrow+'</p><h1>'+escDetail(track.title)+'</h1><p class="music-detail-artist">'+escDetail(track.artist||'')+(track.year?' · '+escDetail(track.year):'')+'</p>'+(track.note?'<p class="description">'+escDetail(track.note)+'</p>':'')+'<div class="music-detail-facts"><div><label>'+copy.artistLabel+'</label><span>'+escDetail(track.artist||'—')+'</span></div><div><label>'+copy.yearLabel+'</label><span>'+escDetail(track.year||'—')+'</span></div><div><label>'+copy.sourceLabel+'</label><span>'+escDetail(track.source||'—')+'</span></div></div><div class="music-detail-links">'+Object.entries(track.links||{}).map(([platform,url])=>'<a href="'+escDetail(url)+'" target="_blank" rel="noopener">'+escDetail(track.format==='music-video'&&platform==='apple'?'APPLE MUSIC VIDEO':platform.toUpperCase())+' ↗</a>').join('')+(track.linkPending&&!Object.keys(track.links||{}).length?'<small>LINK TO VERIFY</small>':'')+'</div></div></div>';
  back.dataset.page='music';
  back.textContent=copy.backMusic;
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='detail'));
  document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('current',b.dataset.page==='detail'));
  document.querySelector('.topbar nav')?.classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
  getCover(track,'track').then(url=>{if(activeDetailId===String(id)&&document.querySelector('#detailContent .music-detail-art img'))document.querySelector('#detailContent .music-detail-art img').src=url;});
 };
 window.openAlbumDetail=function(id){
  activeDetailId='album:'+String(id);const copy=ui();
  const album=(data.albums||[]).find(a=>String(a.id)===String(id));if(!album)return;
  const detail=document.querySelector('#detailContent'),back=document.querySelector('#detail .back-link');if(!detail||!back)return;
  const escDetail=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const art='<img src="'+escDetail(coverCache['album:'+String(id)]||designedCover(album,'album'))+'" alt="'+escDetail(album.title)+' cover">';
  const trackList=(album.tracks||[]).map(t=>'<li>'+(typeof t==='string'?escDetail(t):'<span>'+escDetail(t.title)+'</span>'+(t.url?'<a href="'+escDetail(t.url)+'" target="_blank" rel="noopener">OPEN TRACK ↗</a>':''))+'</li>').join('');
  detail.innerHTML='<div class="music-detail-layout"><div class="music-detail-art">'+art+'</div><div class="music-detail-copy"><p class="eyebrow">'+escDetail(album.id)+' / '+copy.detailEyebrow+' · ALBUM</p><h1>'+escDetail(album.title)+'</h1><p class="music-detail-artist">'+escDetail(album.artist||'')+(album.year?' · '+escDetail(album.year):'')+'</p>'+(album.note?'<p class="description">'+escDetail(album.note)+'</p>':'')+'<div class="music-detail-facts"><div><label>'+copy.artistLabel+'</label><span>'+escDetail(album.artist||'—')+'</span></div><div><label>'+copy.yearLabel+'</label><span>'+escDetail(album.year||'—')+'</span></div><div><label>FORMAT</label><span>ALBUM</span></div><div><label>'+copy.sourceLabel+'</label><span>THINGS HE KEEPS</span></div></div>'+(trackList?'<div class="album-tracklist"><p class="eyebrow">SELECTED TRACKS</p><ol>'+trackList+'</ol></div>':'')+'<div class="music-detail-links">'+Object.entries(album.links||{}).map(([platform,url])=>'<a href="'+escDetail(url)+'" target="_blank" rel="noopener">'+escDetail(platform.toUpperCase())+' ↗</a>').join('')+'</div></div></div>';
  back.dataset.page='music';back.textContent=copy.backMusic;
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='detail'));
  document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('current',b.dataset.page==='detail'));
  document.querySelector('.topbar nav')?.classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});
  getCover(album,'album').then(url=>{if(activeDetailId==='album:'+String(id)&&document.querySelector('#detailContent .music-detail-art img'))document.querySelector('#detailContent .music-detail-art img').src=url;});
 };

 if(!shelf.dataset.detailBound){
  shelf.dataset.detailBound='1';
  shelf.addEventListener('click',e=>{
   if(e.target.closest('a'))return;
   const card=e.target.closest('.track-card');
   if(!card)return;
   if(card.dataset.album){window.openAlbumDetail(card.dataset.album);return;}
   const id=card.dataset.track||card.querySelector('[data-track]')?.dataset.track;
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
 .album-tracklist{margin-top:28px;border-top:1px solid #38312d;padding-top:18px}.album-tracklist ol{padding-left:20px;color:#c9bcb0;font:11px/2 var(--cond)}.album-tracklist li{padding:3px 0}.album-tracklist li a{float:right;color:#bda58f;text-decoration:none;font:8px var(--mono);letter-spacing:.08em}.album-tracklist li span{display:inline-block;max-width:78%}

 @media(max-width:680px){.music-detail-layout{grid-template-columns:1fr;gap:26px;margin-top:24px}.music-detail-art{max-width:100%;max-height:380px}.music-detail-copy h1{font-size:clamp(2.4rem,12vw,4rem)}}
 `;
 document.head.append(musicDetailStyle);

 function applyLanguage(next){
  lang=['zh','en','ko'].includes(next)?next:(window.THINGS_LANG||'zh');
  buildTabs();searchLabel.textContent=ui().search;searchInput.placeholder=ui().searchPlaceholder;searchInput.setAttribute('aria-label',ui().searchPlaceholder);
  const copy=ui(),intro=document.querySelector('#music .music-intro'),count=document.querySelector('#musicCount'),bottom=document.querySelector('#music .music-bottomline');
  if(intro){intro.querySelector('p').textContent=copy.intro;intro.querySelector('span').textContent=copy.introSub;}
  if(count)count.textContent=copy.musicCount;
  if(bottom){bottom.children[0].textContent=copy.bottomA;bottom.children[1].textContent=copy.bottomB;}
  render();if(activeDetailId&&document.querySelector('#detail')?.classList.contains('active')&&document.querySelector('#detailContent .music-detail-layout')){if(activeDetailId.startsWith('album:'))window.openAlbumDetail(activeDetailId.slice(6));else window.openMusicDetail(activeDetailId);}
 }
 document.addEventListener('thk:languagechange',e=>applyLanguage(e.detail?.lang));applyLanguage(lang);

})();
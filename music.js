(() => {
 const data=window.MUSIC_META||{tracks:[],playlists:[]};
 const shelf=document.querySelector('#musicShelf');
 const tabs=document.querySelector('#musicTabs');
 if(!shelf||!tabs)return;
 tabs.innerHTML='<button class="active" data-kind="all">ALL <i>全部</i></button><button data-kind="familiar">EASY LISTENING <i>入门推荐</i></button><button data-kind="deep">SANGWON PICKS <i>相沅分享</i></button><button data-kind="playlist">PLAYLISTS <i>歌单</i></button>';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let kind='all';
 const platform=(url,label,cls)=>'<a class="track-platform '+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>';
 function render(){
  tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.kind===kind));
  if(kind==='playlist'){
   const p=data.playlists?.[0];
   shelf.innerHTML='<div class="music-playlist-feature"><div class="playlist-disc">♫</div><div><p class="eyebrow">A PLAYLIST TO START WITH</p><h3>'+esc(p?.title||"Sangwon's Shared Songs")+'</h3><p>'+esc(p?.description||'按公开分享时间整理的歌曲线索。')+'</p><a class="track-platform spotify" href="'+esc(p?.url||'https://www.youtube.com/results?search_query=Lee+Sangwon+recommended+songs')+'" target="_blank" rel="noopener">OPEN PLAYLIST ↗</a></div></div><p class="music-editorial-note">歌单由公开分享记录整理而来，曲目与平台可能因地区而异。</p>';
   return;
  }
  const tracks=(data.tracks||[]).filter(t=>kind==='all'||t.group===kind);
  shelf.innerHTML='<div class="music-list-intro"><span>'+(kind==='all'?'THE SOUND ARCHIVE':kind==='familiar'?'A GOOD PLACE TO BEGIN':'TRACKS HE SHARED')+'</span><span>'+String(tracks.length).padStart(2,'0')+' TRACKS</span></div><div class="track-grid">'+tracks.map((t,i)=>'<article class="track-card"><div class="track-card-top"><span class="track-index">'+esc(t.id)+'</span><span class="track-origin">'+(t.group==='familiar'?'EASY LISTENING':'SANGWON PICK')+'</span></div><h3>'+esc(t.title)+'</h3><p class="track-artist">'+esc(t.artist)+(t.year?' · '+esc(t.year):'')+'</p><p class="track-note">'+esc(t.note)+'</p><div class="track-card-bottom"><span class="track-source">'+esc(t.source)+'</span><div class="track-platforms">'+platform(t.spotify,'SPOTIFY','spotify')+platform(t.youtube,'YOUTUBE','youtube')+'</div></div></article>').join('')+'</div><p class="music-editorial-note">平台按钮会打开对应平台的歌曲搜索结果；是否可播放以所在地区及平台版权为准。歌曲来源按公开分享记录标注。</p>';
 }
 tabs.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.kind;render();}));
 const style=document.createElement('style');
 style.textContent=`
 .music-intro{margin-top:38px}
 .music-tabs{gap:clamp(14px,3vw,34px);flex-wrap:wrap}
 .music-list-intro{display:flex;justify-content:space-between;padding:22px 0 14px;color:#91867c;font:9px var(--mono);letter-spacing:.14em}
 .track-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
 .track-card{min-width:0;display:flex;flex-direction:column;padding:23px 24px 20px;border:1px solid #39322d;background:linear-gradient(135deg,#1b1715,#11100f);min-height:238px;transition:border-color .25s,transform .25s}
 .track-card:hover{border-color:#8a7868;transform:translateY(-2px)}
 .track-card-top,.track-card-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px}
 .track-index,.track-origin{font:9px var(--mono);letter-spacing:.13em;color:#887c71}
 .track-origin{color:#b59e89}
 .track-card h3{font:italic clamp(25px,3vw,35px)/1.08 var(--serif);font-weight:400;color:#eee;margin:24px 0 7px;overflow-wrap:anywhere}
 .track-artist{font:11px var(--mono);letter-spacing:.03em;color:#b0a69c;margin:0}
 .track-note{font:13px/1.7 var(--cond);color:#a79e95;margin:17px 0 22px;flex:1}
 .track-card-bottom{border-top:1px solid #342e29;padding-top:13px;align-items:flex-end}
 .track-source{font:9px/1.5 var(--mono);color:#80766d;max-width:52%}
 .track-platforms{display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end}
 .track-platform{display:inline-block;padding:7px 9px;text-decoration:none;font:8px var(--mono);letter-spacing:.08em;border:1px solid #65584d;color:#c8b4a1;white-space:nowrap}
 .track-platform.youtube{border-color:#614541;color:#d2a39b}
 .track-platform:hover{background:#b8a18d;color:#171311}
 .music-editorial-note{font:10px/1.8 var(--mono);color:#756d65;margin:18px 0 54px}
 .music-playlist-feature{margin:32px 0 0;padding:42px;display:flex;gap:36px;align-items:center;border:1px solid #3a332e;background:radial-gradient(ellipse at 25% 50%,#30241e,#141211 65%)}
 .playlist-disc{width:150px;height:150px;flex:0 0 150px;border-radius:50%;display:grid;place-items:center;color:#d5c2af;font:54px var(--serif);background:repeating-radial-gradient(circle,#171311 0 4px,#312721 5px 6px);border:1px solid #766252;box-shadow:0 0 0 9px #201a16,0 0 0 10px #6a5748}
 .music-playlist-feature h3{font:italic clamp(28px,4vw,42px)/1.1 var(--serif);font-weight:400;color:#eee;margin:12px 0}
 .music-playlist-feature p:not(.eyebrow){font:13px/1.8 var(--cond);color:#aaa098}
 @media(max-width:760px){.track-grid{grid-template-columns:1fr}.track-card{min-height:0;padding:20px}.music-playlist-feature{padding:28px 22px;gap:24px;flex-direction:column;align-items:flex-start}.playlist-disc{width:112px;height:112px;flex-basis:112px;font-size:42px}.track-card h3{margin-top:18px}}
 `;
 document.head.append(style);
 render();
})();
(() => {
 const home=document.querySelector('#home');if(!home)return;
 const expiresAt=Date.parse('2026-12-11T18:00:00+08:00');
 const storageKey='thk-site-notice-dismissed-20261210a';
 try{if(localStorage.getItem(storageKey)==='1')return;}catch(_){}
 const style=document.createElement('style');
 style.textContent=`
 #siteNotice{position:fixed;top:82px;right:clamp(14px,3.2vw,42px);z-index:60;width:min(354px,calc(100vw - 28px));box-sizing:border-box;padding:18px 20px 16px;background:linear-gradient(145deg,rgba(38,29,24,.97),rgba(18,16,15,.97));border:1px solid rgba(184,148,119,.34);box-shadow:0 18px 44px rgba(0,0,0,.34);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#e8ded3;animation:siteNoticeIn .45s cubic-bezier(.2,.8,.2,1) both}
 #siteNotice[hidden],#home:not(.active) #siteNotice{display:none!important}
 #siteNotice .site-notice-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
 #siteNotice .site-notice-kicker{font:8px var(--mono);letter-spacing:.2em;color:#b2957c}
 #siteNotice .site-notice-close{width:25px;height:25px;flex:0 0 25px;padding:0;border:1px solid rgba(184,148,119,.3);border-radius:50%;background:transparent;color:#c8b8a8;font:17px/1 var(--serif);cursor:pointer}
 #siteNotice .site-notice-title{margin:11px 0 9px;font:italic 24px/1.1 var(--serif);font-weight:400;color:#eee2d5}
 #siteNotice .site-notice-body{font:10px/1.85 var(--cond);letter-spacing:.025em;color:#bfb2a6}
 #siteNotice .site-notice-body p{margin:0 0 8px}#siteNotice .site-notice-body p:last-child{margin-bottom:0}
 #siteNotice .site-notice-body strong{font:8px var(--mono);letter-spacing:.12em;color:#d2b59a}
 #siteNotice .site-notice-dismiss{display:block;margin:13px 0 0 auto;padding:7px 12px;border:1px solid rgba(184,148,119,.38);background:rgba(255,255,255,.025);color:#d9c4b1;font:8px var(--mono);letter-spacing:.16em;cursor:pointer}
 #siteNotice.is-dismissed{opacity:0;transform:translateY(-6px);transition:opacity .22s,transform .22s}
 @keyframes siteNoticeIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
 @media(max-width:600px){#siteNotice{top:72px;right:12px;width:min(340px,calc(100vw - 24px));padding:15px 16px 14px}#siteNotice .site-notice-title{font-size:22px}}
 @media(prefers-reduced-motion:reduce){#siteNotice{animation:none}}
 `;
 document.head.append(style);
 const notice=document.createElement('aside');notice.id='siteNotice';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
 notice.innerHTML='<div class="site-notice-top"><span class="site-notice-kicker">SITE NOTICE / 12.10</span><button class="site-notice-close" type="button" aria-label="关闭公告">×</button></div><h2 class="site-notice-title">收藏资料已更新</h2><div class="site-notice-body"><p>书籍、音乐与影视档案已完成一轮整理，分类与可核实的外部平台链接已更新。少量暂未找到可靠直达页的旧曲目会保留待补提示。</p><p>更新期间页面可能短暂刷新或加载较慢；请稍后重试。首页、随机发现、抽屉与留言功能不在本次修改范围内。</p><p>感谢你的耐心。资料更新完成后，本公告会自动失效。</p></div><button class="site-notice-dismiss" type="button">知道了 ↗</button>';
 home.append(notice);
 function dismiss(){notice.classList.add('is-dismissed');try{localStorage.setItem(storageKey,'1')}catch(_){}setTimeout(()=>notice.remove(),240)}
 notice.querySelector('.site-notice-close').addEventListener('click',dismiss);notice.querySelector('.site-notice-dismiss').addEventListener('click',dismiss);
 document.addEventListener('thk:languagechange',e=>{if(e.detail?.lang==='en'){notice.querySelector('.site-notice-kicker').textContent='SITE NOTICE / DEC 10';notice.querySelector('.site-notice-title').textContent='Archive update';notice.querySelector('.site-notice-body').innerHTML='<p>The book, music and film archives have been updated, including categories, metadata and verified platform links. A few older tracks still show a link-verification note.</p><p>Pages may briefly refresh or load slowly. The homepage, discovery, drawer and feedback features are not part of this update.</p><p>This notice will expire automatically when the update window ends.</p>';notice.querySelector('.site-notice-dismiss').textContent='GOT IT ↗'}else if(e.detail?.lang==='ko'){notice.querySelector('.site-notice-kicker').textContent='SITE NOTICE / 12.10';notice.querySelector('.site-notice-title').textContent='아카이브 업데이트';notice.querySelector('.site-notice-body').innerHTML='<p>도서·음악·영화 아카이브의 분류, 작품 정보와 확인된 외부 링크 업데이트를 마쳤습니다. 일부 오래된 곡은 링크 확인 안내가 표시됩니다.</p><p>업데이트 중 페이지가 잠시 새로고침되거나 느려질 수 있습니다. 홈, 랜덤 발견, 서랍 및 피드백 기능은 이번 수정 범위에 포함되지 않습니다.</p><p>안내는 업데이트 기간이 끝나면 자동으로 종료됩니다.</p>';notice.querySelector('.site-notice-dismiss').textContent='확인했어요 ↗'}});
 setTimeout(()=>{if(notice.isConnected)dismiss()},Math.max(0,expiresAt-Date.now()));
})();
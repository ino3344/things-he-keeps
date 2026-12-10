(() => {
 const home=document.querySelector('#home');if(!home)return;
 const expiresAt=Date.parse('2026-12-12T18:00:00+08:00');
 const storageKey='thk-site-notice-dismissed-20261210b';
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
 #siteNotice .site-notice-dismiss{display:block;margin:13px 0 0 auto;padding:7px 12px;border:1px solid rgba(184,148,119,.38);background:rgba(255,255,255,.025);color:#d9c4b1;font:8px var(--mono);letter-spacing:.16em;cursor:pointer}
 #siteNotice.is-dismissed{opacity:0;transform:translateY(-6px);transition:opacity .22s,transform .22s}
 @keyframes siteNoticeIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
 @media(max-width:600px){#siteNotice{top:72px;right:12px;width:min(340px,calc(100vw - 24px));padding:15px 16px 14px}#siteNotice .site-notice-title{font-size:22px}}
 @media(prefers-reduced-motion:reduce){#siteNotice{animation:none}}
 `;
 document.head.append(style);
 const notice=document.createElement('aside');notice.id='siteNotice';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
 notice.innerHTML='<div class="site-notice-top"><span class="site-notice-kicker">SITE NOTICE / 12.10</span><button class="site-notice-close" type="button" aria-label="关闭公告">×</button></div><h2 class="site-notice-title">音乐档案已补充更新</h2><div class="site-notice-body"><p>本轮已补充一批可核实的歌曲直达链接，并校正部分发行年份与曲目信息。少量暂时无法确认的旧条目仍保留待补标记，不以搜索结果页代替正式链接。</p><p>公告可随时关闭，并会于北京时间 12 月 12 日 18:00 自动失效。此次仅更新收藏资料与公告，不调整首页视觉、随机发现、抽屉或留言功能。</p><p>感谢你继续帮这份档案补全细节。</p></div><button class="site-notice-dismiss" type="button">知道了 ↗</button>';
 home.append(notice);
 function dismiss(){notice.classList.add('is-dismissed');try{localStorage.setItem(storageKey,'1')}catch(_){}setTimeout(()=>notice.remove(),240)}
 notice.querySelector('.site-notice-close').addEventListener('click',dismiss);notice.querySelector('.site-notice-dismiss').addEventListener('click',dismiss);
 document.addEventListener('thk:languagechange',e=>{if(e.detail?.lang==='en'){notice.querySelector('.site-notice-kicker').textContent='SITE NOTICE / DEC 10';notice.querySelector('.site-notice-title').textContent='Music archive updated';notice.querySelector('.site-notice-body').innerHTML='<p>A new batch of verified direct music links has been added, alongside corrections to selected release years and track details. A few older entries remain marked for verification; search-result pages are not used as substitutes for official links.</p><p>You can dismiss this notice at any time. It will expire automatically on Dec 12 at 18:00 Beijing time. Only archive data and this notice have changed; the homepage design, discovery, drawer and feedback features remain untouched.</p><p>Thank you for helping this archive grow.</p>';notice.querySelector('.site-notice-dismiss').textContent='GOT IT ↗'}else if(e.detail?.lang==='ko'){notice.querySelector('.site-notice-kicker').textContent='SITE NOTICE / 12.10';notice.querySelector('.site-notice-title').textContent='음악 아카이브 업데이트';notice.querySelector('.site-notice-body').innerHTML='<p>확인 가능한 곡의 공식 바로가기 링크를 추가하고 일부 발매 연도와 곡 정보를 수정했습니다. 확인이 어려운 일부 오래된 항목은 검색 결과 페이지 대신 확인 필요 표시로 남겨 두었습니다.</p><p>안내는 언제든 닫을 수 있으며, 베이징 시간 12월 12일 18시에 자동 종료됩니다. 이번 변경은 아카이브 자료와 안내에만 적용되며 홈 디자인, 랜덤 발견, 서랍 및 피드백 기능은 그대로 유지됩니다.</p><p>아카이브를 함께 채워 주셔서 감사합니다.</p>';notice.querySelector('.site-notice-dismiss').textContent='확인했어요 ↗'}});
 setTimeout(()=>{if(notice.isConnected)dismiss()},Math.max(0,expiresAt-Date.now()));
})();
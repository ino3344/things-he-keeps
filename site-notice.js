(() => {
 const home=document.querySelector('#home');if(!home)return;
 const expiresAt=Date.parse('2026-12-08T17:00:00+08:00');if(Date.now()>=expiresAt)return;
 const storageKey='thk-site-notice-dismissed-20261208';
 try{if(localStorage.getItem(storageKey)==='1')return;}catch(_){}
 const style=document.createElement('style');
 style.textContent=`
 #siteNotice{position:fixed;top:82px;right:clamp(14px,3.2vw,42px);z-index:60;width:min(354px,calc(100vw - 28px));box-sizing:border-box;padding:18px 20px 16px;background:linear-gradient(145deg,rgba(38,29,24,.97),rgba(18,16,15,.97));border:1px solid rgba(184,148,119,.34);box-shadow:0 18px 44px rgba(0,0,0,.34);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#e8ded3;animation:siteNoticeIn .45s cubic-bezier(.2,.8,.2,1) both}
 #siteNotice[hidden],#home:not(.active) #siteNotice{display:none!important}
 #siteNotice .site-notice-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
 #siteNotice .site-notice-kicker{font:8px var(--mono);letter-spacing:.2em;color:#b2957c}
 #siteNotice .site-notice-close{width:25px;height:25px;flex:0 0 25px;padding:0;border:1px solid rgba(184,148,119,.3);border-radius:50%;background:transparent;color:#c8b8a8;font:17px/1 var(--serif);cursor:pointer}
 #siteNotice .site-notice-close:hover{background:rgba(184,148,119,.14);color:#fff}
 #siteNotice .site-notice-title{margin:11px 0 9px;font:italic 24px/1.1 var(--serif);font-weight:400;color:#eee2d5}
 #siteNotice .site-notice-body{font:10px/1.85 var(--cond);letter-spacing:.025em;color:#bfb2a6}
 #siteNotice .site-notice-body p{margin:0 0 8px}
 #siteNotice .site-notice-body p:last-child{margin-bottom:0}
 #siteNotice .site-notice-body strong{font:8px var(--mono);letter-spacing:.12em;color:#d2b59a}
 #siteNotice .site-notice-dismiss{display:block;margin:13px 0 0 auto;padding:7px 12px;border:1px solid rgba(184,148,119,.38);background:rgba(255,255,255,.025);color:#d9c4b1;font:8px var(--mono);letter-spacing:.16em;cursor:pointer;transition:background .2s,border-color .2s}
 #siteNotice .site-notice-dismiss:hover{background:rgba(184,148,119,.14);border-color:rgba(210,181,154,.65)}
 #siteNotice.is-dismissed{opacity:0;transform:translateY(-6px);transition:opacity .22s,transform .22s}
 @keyframes siteNoticeIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
 @media(max-width:600px){#siteNotice{top:72px;right:12px;width:min(340px,calc(100vw - 24px));padding:15px 16px 14px}#siteNotice .site-notice-title{font-size:22px}#siteNotice .site-notice-body{font-size:10px;line-height:1.75}}
 @media(prefers-reduced-motion:reduce){#siteNotice{animation:none}}
 `;
 document.head.append(style);
 const notice=document.createElement('aside');notice.id='siteNotice';notice.className='site-notice';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
 notice.innerHTML='<div class="site-notice-top"><span class="site-notice-kicker"></span><button class="site-notice-close" type="button" aria-label="Close notice">×</button></div><h2 class="site-notice-title"></h2><div class="site-notice-body"></div><button class="site-notice-dismiss" type="button"></button>';home.append(notice);
 const copy={
  zh:{kicker:'SITE NOTICE / 12.08',title:'网站维护公告',body:'<p>今天（12.8）15:00–17:00（北京时间），网站将进行语言包更新。期间，英语与韩语切换可能暂时不够流畅，给你带来不便，我们深表歉意。</p><p>留言功能已恢复正常，欢迎通过 <strong>ARCHIVE DESK</strong> 留下反馈。</p><p>更新期间页面可能短暂卡顿，但中文区的核心收藏内容仍可正常浏览，欢迎按需查找。</p>',close:'关闭公告',dismiss:'知道了 ↗'},
  en:{kicker:'SITE NOTICE / DEC 08',title:'A small site update',body:'<p>Today (Dec 8), 3:00–5:00 PM Beijing time, the site is undergoing a language-pack update. English and Korean switching may be temporarily unstable. We’re sorry for the inconvenience.</p><p>The message form is working again. You’re welcome to leave feedback through <strong>ARCHIVE DESK</strong>.</p><p>Pages may load a little slowly during deployment, but the core Chinese collection remains available to browse.</p>',close:'Close notice',dismiss:'GOT IT ↗'},
  ko:{kicker:'SITE NOTICE / 12.08',title:'사이트 업데이트 안내',body:'<p>오늘(12월 8일) 오후 3시부터 5시까지(중국 표준시) 언어 패키지를 업데이트합니다. 이 시간 동안 영어·한국어 전환이 일시적으로 원활하지 않을 수 있습니다. 이용에 불편을 드려 죄송합니다.</p><p>메시지 남기기 기능은 정상적으로 복구되었습니다. <strong>ARCHIVE DESK</strong>를 통해 자유롭게 의견을 남겨 주세요.</p><p>업데이트 중에는 페이지가 잠시 느려질 수 있지만, 중국어 핵심 컬렉션은 계속 이용하실 수 있습니다.</p>',close:'공지 닫기',dismiss:'확인했어요 ↗'}
 };
 function setLanguage(next){const lang=['zh','en','ko'].includes(next)?next:'zh',c=copy[lang];notice.querySelector('.site-notice-kicker').textContent=c.kicker;notice.querySelector('.site-notice-title').textContent=c.title;notice.querySelector('.site-notice-body').innerHTML=c.body;notice.querySelector('.site-notice-close').setAttribute('aria-label',c.close);notice.querySelector('.site-notice-dismiss').textContent=c.dismiss;}
 function dismiss(){notice.classList.add('is-dismissed');try{localStorage.setItem(storageKey,'1');}catch(_){}window.setTimeout(()=>notice.remove(),240);}
 notice.querySelector('.site-notice-close').addEventListener('click',dismiss);notice.querySelector('.site-notice-dismiss').addEventListener('click',dismiss);
 document.addEventListener('thk:languagechange',e=>setLanguage(e.detail?.lang));setLanguage(window.THINGS_LANG||'zh');
 window.setTimeout(()=>{if(notice.isConnected)dismiss();},Math.max(0,expiresAt-Date.now()));
})();

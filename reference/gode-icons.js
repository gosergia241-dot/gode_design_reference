/* GODE V2 — shared icon set, injector & QR generator
   Usage: <span class="ic" data-ic="send"></span> ; window.svgFor(name) ; window.godeQR(el, opts) */
(function(){
  const ICONS = {
    'home':'<path d="M3.5 11.5 12 4.5l8.5 7"/><path d="M5.6 10v9.6h12.8V10"/>',
    'wallet':'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 9.6h18"/><circle cx="16.4" cy="13" r="1.3" fill="currentColor" stroke="none"/>',
    'send':'<path d="M21 3.6 2.7 11.1c-.5.2-.5.9 0 1l6.4 2.1 2.1 6.4c.2.5.8.5 1 0z"/><path d="M21 3.6 9.2 14"/>',
    'receive':'<path d="M12 4v10"/><path d="M7.2 11 12 15.8 16.8 11"/><path d="M5 20h14"/>',
    'deposit':'<circle cx="12" cy="12" r="8.4"/><path d="M12 8.2v7.6M8.2 12h7.6"/>',
    'withdraw':'<circle cx="12" cy="12" r="8.4"/><path d="M8.2 12h7.6"/>',
    'scan':'<path d="M4 8V5.6A1.6 1.6 0 0 1 5.6 4H8"/><path d="M16 4h2.4A1.6 1.6 0 0 1 20 5.6V8"/><path d="M20 16v2.4a1.6 1.6 0 0 1-1.6 1.6H16"/><path d="M8 20H5.6A1.6 1.6 0 0 1 4 18.4V16"/><path d="M7.5 12h9"/>',
    'qr':'<rect x="4" y="4" width="7" height="7" rx="1.2"/><rect x="13" y="4" width="7" height="7" rx="1.2"/><rect x="4" y="13" width="7" height="7" rx="1.2"/><path d="M13.5 13.5h2.5v2.5M20 13.5v.01M16 20h-2.5M20 16.5V20h-2.5"/>',
    'bell':'<path d="M6 9.5a6 6 0 0 1 12 0c0 4.8 2 6 2 6H4s2-1.2 2-6"/><path d="M10.4 19a1.7 1.7 0 0 0 3.2 0"/>',
    'settings':'<circle cx="12" cy="12" r="3"/><path d="M12 2.6v2.2M12 19.2v2.2M21.4 12h-2.2M4.8 12H2.6M18.5 5.5l-1.6 1.6M7.1 16.9l-1.6 1.6M18.5 18.5l-1.6-1.6M7.1 7.1 5.5 5.5"/>',
    'eye':'<path d="M2.6 12S6 5.6 12 5.6 21.4 12 21.4 12 18 18.4 12 18.4 2.6 12 2.6 12"/><circle cx="12" cy="12" r="3"/>',
    'eye-off':'<path d="M4 4l16 16"/><path d="M9.6 5.9A9.5 9.5 0 0 1 12 5.6c6 0 9.4 6.4 9.4 6.4a16 16 0 0 1-2.4 3.1M6.3 7.3A15.6 15.6 0 0 0 2.6 12S6 18.4 12 18.4a9.4 9.4 0 0 0 2.8-.4"/><path d="M9.9 10a3 3 0 0 0 4.2 4.2"/>',
    'chevron-right':'<path d="M9 5.5 15.5 12 9 18.5"/>',
    'chevron-down':'<path d="M5.5 9 12 15.5 18.5 9"/>',
    'arrow-right':'<path d="M4.5 12h15M13 5.5 19.5 12 13 18.5"/>',
    'arrow-left':'<path d="M19.5 12h-15M11 5.5 4.5 12 11 18.5"/>',
    'shield':'<path d="M12 3 5.2 6v5.4c0 4.4 2.9 7.4 6.8 8.8 3.9-1.4 6.8-4.4 6.8-8.8V6z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
    'users':'<circle cx="9" cy="9" r="3.1"/><path d="M3.6 19a5.4 5.4 0 0 1 10.8 0"/><path d="M16 6.2a3.1 3.1 0 0 1 0 5.6M17.6 19a5.4 5.4 0 0 0-3-4.8"/>',
    'bus':'<rect x="4" y="5" width="16" height="11.5" rx="2.4"/><path d="M4 11h16"/><circle cx="8" cy="19" r="1.5" fill="currentColor" stroke="none"/><circle cx="16" cy="19" r="1.5" fill="currentColor" stroke="none"/>',
    'bolt':'<path d="M13 3 5.5 13H11l-1 8 8.5-10.5H13z"/>',
    'phone':'<path d="M6 3h3.5l1.6 5-2.1 1.5a12.5 12.5 0 0 0 5 5L21 14v3.5a2 2 0 0 1-2.1 2A16 16 0 0 1 4.5 5 2 2 0 0 1 6 3"/>',
    'check':'<path d="M5 12.5 10 17.5 19.2 7"/>',
    'check-circle':'<circle cx="12" cy="12" r="9"/><path d="M8 12.2 11 15.2 16 9.4"/>',
    'lock':'<rect x="5" y="10.5" width="14" height="9.5" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    'search':'<circle cx="11" cy="11" r="6.4"/><path d="M16 16l4.2 4.2"/>',
    'copy':'<rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5 15H4.2A1.2 1.2 0 0 1 3 13.8V4.2A1.2 1.2 0 0 1 4.2 3h9.6A1.2 1.2 0 0 1 15 4.2V5"/>',
    'gift':'<rect x="4" y="9" width="16" height="11" rx="1.6"/><path d="M4 13.2h16M12 9v11"/><path d="M12 9C11 6.5 9.6 4.6 8 5.1 6.6 5.6 7 8.4 9.4 9M12 9c1-2.5 2.4-4.4 4-3.9 1.4.5 1 3.3-1.4 3.9"/>',
    'chart':'<path d="M4 19.2h16"/><path d="M7 19V13M12 19V6M17 19v-8"/>',
    'user':'<circle cx="12" cy="8.4" r="3.7"/><path d="M5 19.4a7 7 0 0 1 14 0"/>',
    'user-plus':'<circle cx="9" cy="8.4" r="3.5"/><path d="M3.5 19.4a5.6 5.6 0 0 1 11 0M17.5 8v5M20 10.5h-5"/>',
    'card':'<rect x="3" y="6" width="18" height="12" rx="2.6"/><path d="M3 10h18"/>',
    'grid':'<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
    'arrow-up-right':'<path d="M7 17 17 7M8 7h9v9"/>',
    'arrow-down-left':'<path d="M17 7 7 17M16 17H7V8"/>',
    'clock':'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3 1.9"/>',
    'plus':'<path d="M12 5v14M5 12h14"/>',
    'x':'<path d="M6 6l12 12M18 6 6 18"/>',
    'download':'<path d="M12 4v10"/><path d="M7.5 11 12 15.5 16.5 11"/><path d="M5 19.5h14"/>',
    'share':'<circle cx="6.5" cy="12" r="2.3"/><circle cx="17.5" cy="6" r="2.3"/><circle cx="17.5" cy="18" r="2.3"/><path d="M8.5 10.9 15.5 7.1M8.5 13.1l7 3.8"/>',
    'printer':'<path d="M7 9V4h10v5"/><rect x="3.5" y="9" width="17" height="7.5" rx="1.6"/><path d="M7 14h10v5.5H7z"/>',
    'maximize':'<path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/>',
    'store':'<path d="M4.5 9.5 6 4.5h12l1.5 5"/><path d="M5 9.5h14v10H5z"/><path d="M4.5 9.5a2.4 2.4 0 0 0 4.8 0 2.4 2.4 0 0 0 4.8 0 2.4 2.4 0 0 0 4.4 0"/><path d="M10 19.5v-4.5h4v4.5"/>',
    'image':'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M5 17l4.5-4 3.5 3 3-2.5L19 17"/>',
    'message':'<path d="M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v8a1.5 1.5 0 0 1-1.5 1.5H9l-5 4z"/>',
    'info':'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.02"/>',
    'flash':'<path d="M13 3 5.5 13H11l-1 8 8.5-10.5H13z"/>',
    'sliders':'<path d="M4 7h12M19 7h1M4 12h2M9 12h11M4 17h7M14 17h6"/><circle cx="17.5" cy="7" r="1.6"/><circle cx="7.5" cy="12" r="1.6"/><circle cx="12.5" cy="17" r="1.6"/>',
    'drop':'<path d="M12 3.4c4 4.9 6 7.4 6 10.4a6 6 0 0 1-12 0c0-3 2-5.5 6-10.4z"/>',
    'wifi':'<path d="M2.6 8.6a14 14 0 0 1 18.8 0"/><path d="M5.6 12a9.4 9.4 0 0 1 12.8 0"/><path d="M8.6 15.4a5 5 0 0 1 6.8 0"/><circle cx="12" cy="18.8" r="1.1" fill="currentColor" stroke="none"/>',
    'tv':'<rect x="3" y="7" width="18" height="12" rx="2.2"/><path d="M8 3.8 12 7l4-3.2"/>',
    'school':'<path d="M12 4 2.6 9 12 14l9.4-5z"/><path d="M6 11.2V16c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4v-4.8"/><path d="M21.4 9.2v5"/>',
    'receipt':'<path d="M5 3.5h14v17l-2.3-1.4-2.3 1.4-2.4-1.4-2.4 1.4-2.3-1.4L5 20.5z"/><path d="M8.5 8h7M8.5 11.4h7M8.5 14.8h4.4"/>',
    'calendar':'<rect x="4" y="5.6" width="16" height="14" rx="2.2"/><path d="M4 9.6h16M8.5 3.6v4M15.5 3.6v4"/>',
    'repeat':'<path d="M4 9a5 5 0 0 1 5-5h7l-2.4-2.4M20 15a5 5 0 0 1-5 5H8l2.4 2.4"/>',
    'zap':'<path d="M13 3 5.5 13H11l-1 8 8.5-10.5H13z"/>',
    'location':'<path d="M12 21.4c4.2-4.4 6.4-7.6 6.4-10.9a6.4 6.4 0 0 0-12.8 0c0 3.3 2.2 6.5 6.4 10.9z"/><circle cx="12" cy="10.4" r="2.4"/>',
    'broadcast':'<circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/><path d="M7.9 7.9a6 6 0 0 0 0 8.2M16.1 16.1a6 6 0 0 0 0-8.2M5.3 5.3a9.6 9.6 0 0 0 0 13.4M18.7 18.7a9.6 9.6 0 0 0 0-13.4"/>',
    'building':'<path d="M5 20.5V5.2A1.2 1.2 0 0 1 6.2 4h11.6A1.2 1.2 0 0 1 19 5.2v15.3"/><path d="M3.5 20.5h17"/><path d="M9 8h2M13 8h2M9 11.5h2M13 11.5h2M9 15h2M13 15h2"/>',
    'gauge':'<path d="M4 16a8 8 0 0 1 16 0"/><path d="M12 16l4-3.2"/><circle cx="12" cy="16" r="1.3" fill="currentColor" stroke="none"/><path d="M3.5 19.5h17"/>',
    'pencil':'<path d="M14.5 5.5 18.5 9.5M4 20l1-4L16 5a1.8 1.8 0 0 1 2.6 0l.4.4a1.8 1.8 0 0 1 0 2.6L8 19z"/>',
    'trash':'<path d="M4.5 6.5h15M9 6.5V4.8A1.3 1.3 0 0 1 10.3 3.5h3.4A1.3 1.3 0 0 1 15 4.8V6.5M7 6.5l.8 12.2A1.5 1.5 0 0 0 9.3 20h5.4a1.5 1.5 0 0 0 1.5-1.3L17 6.5"/>',
    'bookmark':'<path d="M6 4.5h12v15l-6-3.6-6 3.6z"/>'
  };
  function svgFor(name){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||'')+'</svg>';
  }
  function injectIcons(root){
    (root||document).querySelectorAll('[data-ic]').forEach(el=>{ if(!el.dataset.icDone){ el.innerHTML = svgFor(el.getAttribute('data-ic')); el.dataset.icDone='1'; } });
  }
  // deterministic faux-QR (decorative) with rounded finder patterns + clear centre for logo
  function godeQR(el, opt){
    opt=opt||{}; var n=opt.n||29, dark=opt.dark||'#15140F', light=opt.light||'#FFFFFF';
    var seed=opt.seed||7; function rnd(){ seed=(seed*9301+49297)%233280; return seed/233280; }
    var cell=100/n, rects='', mid=(n-1)/2, clearR=opt.clear||4;
    function inFinder(r,c){ function b(r0,c0){return r>=r0&&r<r0+7&&c>=c0&&c<c0+7;} return b(0,0)||b(0,n-7)||b(n-7,0); }
    for(var r=0;r<n;r++)for(var c=0;c<n;c++){
      if(inFinder(r,c)) continue;
      if(Math.abs(r-mid)<=clearR&&Math.abs(c-mid)<=clearR) continue;
      if(rnd()>0.52) rects+='<rect x="'+(c*cell).toFixed(2)+'" y="'+(r*cell).toFixed(2)+'" width="'+cell.toFixed(2)+'" height="'+cell.toFixed(2)+'" rx="'+(cell*0.18).toFixed(2)+'"/>';
    }
    function finder(r0,c0){ var x=c0*cell,y=r0*cell,s=7*cell;
      return '<rect x="'+x.toFixed(2)+'" y="'+y.toFixed(2)+'" width="'+s.toFixed(2)+'" height="'+s.toFixed(2)+'" rx="'+(cell*1.7).toFixed(2)+'" fill="'+dark+'"/>'
        +'<rect x="'+(x+cell).toFixed(2)+'" y="'+(y+cell).toFixed(2)+'" width="'+(5*cell).toFixed(2)+'" height="'+(5*cell).toFixed(2)+'" rx="'+(cell*1.1).toFixed(2)+'" fill="'+light+'"/>'
        +'<rect x="'+(x+2*cell).toFixed(2)+'" y="'+(y+2*cell).toFixed(2)+'" width="'+(3*cell).toFixed(2)+'" height="'+(3*cell).toFixed(2)+'" rx="'+(cell*0.7).toFixed(2)+'" fill="'+dark+'"/>'; }
    el.innerHTML='<svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMid meet"><g fill="'+dark+'">'+rects+'</g>'+finder(0,0)+finder(0,n-7)+finder(n-7,0)+'</svg>';
  }
  window.svgFor=svgFor; window.injectIcons=injectIcons; window.godeQR=godeQR;
  if(document.readyState!=='loading') injectIcons(); else document.addEventListener('DOMContentLoaded',()=>injectIcons());
})();

/* Accessible native modal drawer; desktop navigation remains unchanged. */
(() => {
  'use strict';
  const root=document.documentElement;
  const trigger=document.getElementById('mobile-menu-toggle');
  const drawer=document.getElementById('mobile-menu');
  const closeButton=document.getElementById('mobile-menu-close');
  if(!trigger||!drawer||!closeButton||typeof drawer.showModal!=='function')return;
  const mobile=matchMedia('(max-width:1000px)');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let closing=false,closeTimer=0,afterClose=null;
  drawer.hidden=false;
  trigger.hidden=false;
  root.classList.add('has-mobile-menu');
  function updateCurrent(){
    const hash=location.hash||'#home';
    drawer.querySelectorAll('.mobile-menu-links a').forEach(link=>{
      if(link.getAttribute('href')===hash)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function finishClose(){
    clearTimeout(closeTimer);
    if(drawer.open)drawer.close();
  }
  function closeMenu(callback,immediate=false){
    if(!drawer.open){if(callback)callback();return;}
    if(callback)afterClose=callback;
    if(closing){if(immediate)finishClose();return;}
    closing=true;
    if(immediate||motion.matches){finishClose();return;}
    drawer.classList.add('is-closing');
    closeTimer=setTimeout(finishClose,240);
  }
  drawer.addEventListener('close',()=>{
    clearTimeout(closeTimer);
    closing=false;
    drawer.classList.remove('is-closing');
    root.classList.remove('menu-open');
    trigger.setAttribute('aria-expanded','false');
    const callback=afterClose;afterClose=null;
    if(callback)callback();
    else if(mobile.matches)trigger.focus({preventScroll:true});
  });
  trigger.addEventListener('click',()=>{
    if(!mobile.matches||drawer.open||root.classList.contains('intro-pending'))return;
    updateCurrent();
    try{drawer.showModal();}catch(_){return;}
    root.classList.add('menu-open');
    trigger.setAttribute('aria-expanded','true');
    closeButton.focus({preventScroll:true});
  });
  closeButton.addEventListener('click',()=>closeMenu());
  drawer.addEventListener('cancel',event=>{event.preventDefault();closeMenu();});
  drawer.addEventListener('click',event=>{
    if(event.target===drawer){
      const rect=drawer.getBoundingClientRect();
      if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeMenu();
    }
  });
  drawer.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click',event=>{
      const hash=link.getAttribute('href'),target=document.getElementById(hash.slice(1));
      if(!target)return;
      event.preventDefault();
      closeMenu(()=>{
        try{history.pushState(null,'',hash);}catch(_){}
        if(hash==='#home')window.scrollTo({top:0,left:0,behavior:motion.matches?'instant':'smooth'});
        else target.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'});
        target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
        updateCurrent();
      });
    });
  });
  drawer.querySelectorAll('a[download]').forEach(link=>link.addEventListener('click',()=>closeMenu()));
  if(mobile.addEventListener)mobile.addEventListener('change',event=>{if(!event.matches)closeMenu(null,true);});
  window.addEventListener('pagehide',()=>closeMenu(null,true));
  window.addEventListener('hashchange',updateCurrent);
})();
/* Visible-only auto-scroll for local full-page screenshots; no third-party requests. */
(() => {
  'use strict';
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const cards=[...document.querySelectorAll('[data-scroll-preview]')];
  if(!cards.length)return;
  const states=cards.map(card=>{
    const viewport=card.querySelector('.real-preview-viewport');
    const button=card.querySelector('.real-preview-toggle');
    const image=viewport?.querySelector('img');
    if(!viewport||!button||!image)return null;
    return {card,viewport,button,image,visible:false,paused:motion.matches,hover:false,direction:1,position:0,holdUntil:0};
  }).filter(Boolean);
  let frame=0,last=0;
  function runnable(s){return s.visible&&!s.paused&&!s.hover&&!document.hidden&&s.image.complete&&s.image.naturalWidth>0&&s.viewport.scrollHeight>s.viewport.clientHeight+1;}
  function update(s){
    s.button.hidden=false;
    s.button.querySelector('i').className=s.paused?'ri-play-line':'ri-pause-line';
    s.button.querySelector('span').textContent=s.paused?'Play':'Pause';
    const name=s.image.alt.replace('Full-page screenshot of ','');
    s.button.setAttribute('aria-label',(s.paused?'Play ':'Pause ')+name+' automatic preview');
  }
  function sync(){if(states.some(runnable)){if(!frame){last=0;frame=requestAnimationFrame(tick);}}else if(frame){cancelAnimationFrame(frame);frame=0;last=0;}}
  function tick(now){
    frame=0;
    const dt=last?Math.min((now-last)/1000,.06):0;
    last=now;
    for(const s of states){
      if(!runnable(s))continue;
      const max=s.viewport.scrollHeight-s.viewport.clientHeight;
      if(now<s.holdUntil)continue;
      if(Math.abs(s.position-s.viewport.scrollTop)>3)s.position=s.viewport.scrollTop;
      const speed=Math.max(45,Math.min(115,max/38));
      s.position+=s.direction*speed*dt;
      if(s.position>=max){s.position=max;s.direction=-1;s.holdUntil=now+1100;}
      else if(s.position<=0){s.position=0;s.direction=1;s.holdUntil=now+900;}
      s.viewport.scrollTop=s.position;
    }
    if(states.some(runnable))frame=requestAnimationFrame(tick);
    else last=0;
  }
  function pause(s){s.paused=true;update(s);sync();}
  for(const s of states){
    update(s);
    s.button.addEventListener('click',()=>{
      s.paused=!s.paused;
      s.position=s.viewport.scrollTop;
      s.holdUntil=0;
      update(s);sync();
    });
    s.viewport.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){s.hover=true;sync();}});
    s.viewport.addEventListener('pointerleave',()=>{s.hover=false;sync();});
    s.viewport.addEventListener('wheel',()=>pause(s),{passive:true});
    s.viewport.addEventListener('pointerdown',()=>pause(s),{passive:true});
    s.viewport.addEventListener('focus',()=>pause(s));
    s.image.addEventListener('load',()=>{s.position=s.viewport.scrollTop;s.holdUntil=performance.now()+850;sync();});
    s.image.addEventListener('error',()=>{s.button.hidden=true;sync();});
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries){const s=states.find(x=>x.viewport===e.target);if(s){if(e.isIntersecting&&!s.visible)s.holdUntil=performance.now()+850;s.visible=e.isIntersecting;}}
      sync();
    },{threshold:.08});
    states.forEach(s=>observer.observe(s.viewport));
  }else{states.forEach(s=>s.visible=true);}
  document.addEventListener('visibilitychange',sync);
  if(motion.addEventListener)motion.addEventListener('change',e=>{if(e.matches)states.forEach(pause);sync();});
  window.addEventListener('resize',()=>{states.forEach(s=>{s.position=s.viewport.scrollTop;});sync();},{passive:true});
  sync();
})();
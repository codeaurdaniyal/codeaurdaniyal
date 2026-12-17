/* Read-only desktop previews: scroll the scaled outer canvas, never the foreign DOM. */
(() => {
  'use strict';
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const states=[...document.querySelectorAll('.live-preview-viewport[data-preview-height]')].map(viewport=>{
    const track=viewport.querySelector('.desktop-preview-track');
    const iframe=viewport.querySelector('iframe');
    const button=viewport.closest('.real-browser')?.querySelector('.live-preview-toggle');
    if(!track||!iframe||!button)return null;
    return {viewport,track,iframe,button,height:Number(viewport.dataset.previewHeight),visible:false,ready:false,paused:motion.matches,hover:false,dir:1,pos:0,hold:0};
  }).filter(Boolean);
  let frame=0,last=0;
  function fit(s){
    const width=s.viewport.clientWidth;
    if(!width||!Number.isFinite(s.height))return;
    const scale=width/1440;
    s.viewport.style.setProperty('--desktop-preview-scale',String(scale));
    s.viewport.style.setProperty('--desktop-preview-height',s.height+'px');
    s.track.style.height=Math.ceil(s.height*scale)+'px';
    s.viewport.classList.add('is-desktop-preview');
    s.pos=s.viewport.scrollTop;
  }
  function update(s){
    s.button.hidden=false;
    s.button.querySelector('i').className=s.paused?'ri-play-line':'ri-pause-line';
    s.button.querySelector('span').textContent=s.paused?'Play':'Pause';
    s.button.setAttribute('aria-label',(s.paused?'Play ':'Pause ')+s.iframe.title+' automatic scrolling');
  }
  function runnable(s){return s.ready&&s.visible&&!s.paused&&!s.hover&&!document.hidden&&s.viewport.scrollHeight>s.viewport.clientHeight+2;}
  function sync(){
    if(states.some(runnable)){if(!frame){last=0;frame=requestAnimationFrame(tick);}}
    else if(frame){cancelAnimationFrame(frame);frame=0;last=0;}
  }
  function tick(now){
    frame=0;
    const dt=last?Math.min((now-last)/1000,.06):0;last=now;
    states.forEach(s=>{
      if(!runnable(s)||now<s.hold)return;
      const max=s.viewport.scrollHeight-s.viewport.clientHeight;
      if(Math.abs(s.pos-s.viewport.scrollTop)>3)s.pos=s.viewport.scrollTop;
      s.pos+=s.dir*Math.max(45,Math.min(100,max/40))*dt;
      if(s.pos>=max){s.pos=max;s.dir=-1;s.hold=now+900;}
      else if(s.pos<=0){s.pos=0;s.dir=1;s.hold=now+900;}
      s.viewport.scrollTop=s.pos;
    });
    if(states.some(runnable))frame=requestAnimationFrame(tick);else last=0;
  }
  function pause(s){s.paused=true;update(s);sync();}
  states.forEach(s=>{
    fit(s);update(s);
    s.iframe.addEventListener('load',()=>{s.ready=true;sync();});
    // Handles frames that completed before the deferred script, without touching their DOM.
    setTimeout(()=>{s.ready=true;sync();},1800);
    s.button.addEventListener('click',()=>{s.paused=!s.paused;s.pos=s.viewport.scrollTop;s.hold=0;update(s);sync();});
    s.viewport.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){s.hover=true;sync();}});
    s.viewport.addEventListener('pointerleave',()=>{s.hover=false;sync();});
    s.viewport.addEventListener('wheel',()=>pause(s),{passive:true});
    s.viewport.addEventListener('pointerdown',()=>pause(s),{passive:true});
    s.viewport.addEventListener('focus',()=>pause(s));
  });
  if('IntersectionObserver' in window){
    const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{const s=states.find(x=>x.viewport===e.target);if(s)s.visible=e.isIntersecting;});sync();},{threshold:.12});
    states.forEach(s=>obs.observe(s.viewport));
  }else states.forEach(s=>s.visible=true);
  if('ResizeObserver' in window){const obs=new ResizeObserver(entries=>{entries.forEach(e=>{const s=states.find(x=>x.viewport===e.target);if(s)fit(s);});sync();});states.forEach(s=>obs.observe(s.viewport));}
  else window.addEventListener('resize',()=>{states.forEach(fit);sync();},{passive:true});
  document.addEventListener('visibilitychange',sync);
  if(motion.addEventListener)motion.addEventListener('change',e=>{if(e.matches)states.forEach(pause);sync();});
  window.addEventListener('pageshow',()=>{states.forEach(fit);sync();});
  sync();
})();
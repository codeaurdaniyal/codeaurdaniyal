/* Visual terminal typing: actual profile code, no layout shifts or background polling. */
(() => {
  'use strict';
  const box=document.querySelector('.typing-code');
  const source=box?.querySelector('.code-original');
  const output=box?.querySelector('.code-live');
  const status=document.getElementById('coding-status');
  if(!box||!source||!output||!status)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  // Preserve original syntax highlighting by extracting text and its existing classes.
  const tokens=[];
  [...source.children].forEach((line,i,lines)=>{
    const spaces=line.classList.contains('indent2')?'    ':line.classList.contains('indent')?'  ':'';
    if(spaces)tokens.push({text:spaces,cls:''});
    [...line.childNodes].forEach(node=>tokens.push({text:node.textContent,cls:node.nodeType===1?node.className:''}));
    if(i<lines.length-1)tokens.push({text:'\n',cls:''});
  });
  const total=tokens.reduce((n,t)=>n+t.text.length,0);
  let count=0,timer=0,visible=true,phase='type',running=false;
  const cursor=document.createElement('span');cursor.className='typing-cursor';cursor.setAttribute('aria-hidden','true');
  // Update text nodes incrementally rather than replacing the whole terminal on each tick.
  let pieces=[];
  function reset(){
    output.replaceChildren();
    pieces=tokens.map(t=>{const el=document.createElement('span');if(t.cls)el.className=t.cls;el.textContent='';output.append(el);return el;});
    output.append(cursor);count=0;phase='type';
  }
  function draw(n){
    let remaining=n;
    tokens.forEach((t,i)=>{const next=t.text.slice(0,Math.max(0,remaining));if(pieces[i].textContent!==next)pieces[i].textContent=next;remaining-=t.text.length;});
    // Put the cursor immediately after the last character, even inside a highlighted token.
    let left=n,index=0;
    while(index<tokens.length-1&&left>=tokens[index].text.length){left-=tokens[index].text.length;index++;}
    pieces[index].after(cursor);
  }
  function stop(){clearTimeout(timer);timer=0;running=false;}
  function canRun(){return !motion.matches&&visible&&!document.hidden&&!document.documentElement.classList.contains('intro-pending');}
  function schedule(delay){clearTimeout(timer);timer=setTimeout(tick,delay);}
  function tick(){
    timer=0;
    if(!canRun()){running=false;return;}
    if(phase==='hold'){phase='erase';status.textContent='EDITING CODE';}
    if(phase==='restart'){reset();status.textContent='TYPING CODE';schedule(250);return;}
    if(phase==='type'){
      count=Math.min(total,count+1);draw(count);
      if(count===total){phase='hold';status.textContent='READY TO BUILD';schedule(2200);return;}
      const all=tokens.map(t=>t.text).join('');
      schedule(all[count-1]==='\n'?115:16+Math.random()*24);
    }else{
      count=Math.max(0,count-4);draw(count);
      if(count===0){phase='restart';schedule(350);return;}
      schedule(18);
    }
  }
  function sync(){
    if(motion.matches){stop();box.classList.remove('is-typing');output.hidden=true;status.textContent='READY TO BUILD';return;}
    if(!canRun()){stop();return;}
    if(running)return;
    if(!box.classList.contains('is-typing')){reset();output.hidden=false;box.classList.add('is-typing');status.textContent='TYPING CODE';}
    running=true;schedule(120);
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:0.08});
    observer.observe(box);
  }
  const introObserver=new MutationObserver(sync);
  introObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',sync);
  if(motion.addEventListener)motion.addEventListener('change',sync);
  sync();
})();
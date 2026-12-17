/* Portfolio opening and scroll reveals. All page content remains accessible without JS. */
(() => {
  'use strict';
  const technologies = [["Python","python","3776AB","Py","#ffffff"],["JavaScript","javascript","F5A623","JS","#ffffff"],["PHP","php","777BB4","PHP","#ffffff"],["Dart","dart","0175C2","Dart","#ffffff"],["TypeScript","typescript","3178C6","TS","#ffffff"],["C","c","00599C","C","#ffffff"],["C++","cplusplus","00599C","C++","#ffffff"],["HTML5","html5","E34F26","HTML","#ffffff"],["CSS3","css","1572B6","CSS","#ffffff"],["React","react","61DAFB","React","#14202c"],["Next.js","nextdotjs","151515","Next","#ffffff"],["Tailwind CSS","tailwindcss","06B6D4","TW","#14202c"],["Bootstrap","bootstrap","7952B3","BS","#ffffff"],["Flutter","flutter","02569B","FL","#ffffff"],["Flask","flask","576574","Flask","#ffffff"],["Laravel","laravel","FF2D20","LV","#ffffff"],["Node.js","nodedotjs","339933","Node","#ffffff"],["Express.js","express","454545","EX","#ffffff"],["MERN Stack",null,"157B73","MERN","#ffffff"],["WordPress","wordpress","21759B","WP","#ffffff"],["REST APIs","openapiinitiative","246B78","API","#ffffff"],["MongoDB","mongodb","47A248","MDB","#ffffff"],["PostgreSQL","postgresql","4169E1","PG","#ffffff"],["Firebase","firebase","FFCA28","FB","#14202c"],["Supabase","supabase","3ECF8E","SB","#14202c"],["Redis","redis","DC382D","Redis","#ffffff"],["Prisma","prisma","2D3748","PR","#ffffff"],["Solidity","solidity","363636","SOL","#ffffff"],["Ethereum","ethereum","627EEA","ETH","#ffffff"],["Hardhat","hardhat","F5C542","HH","#14202c"],["Git","git","F05032","Git","#ffffff"],["GitHub","github","24292F","GH","#ffffff"],["Pillow",null,"426B88","PIL","#ffffff"],["OpenPyXL",null,"217346","XLSX","#ffffff"],["Swagger","swagger","85EA2D","SW","#14202c"],["n8n","n8n","EA4B71","n8n","#ffffff"],["Linux","linux","FCC624","Linux","#14202c"],["Cloudflare","cloudflare","F38020","CF","#14202c"],["Docker","docker","2496ED","DK","#ffffff"],["Vercel","vercel","151515","V","#ffffff"],["Netlify","netlify","00C7B7","NF","#14202c"],["Render","render","46E3B7","R","#14202c"],["Technical SEO","googlesearchconsole","246B78","SEO","#ffffff"],["ChatGPT","openai","147D72","GPT","#ffffff"],["Codex",null,"343434","CDX","#ffffff"],["Gemini","googlegemini","4285F4","G","#ffffff"],["Claude","claude","D97757","CL","#ffffff"]];
  const cdn = 'https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Static contact icons keep readable initials if the CDN fails.
  document.querySelectorAll('.contact-tech-ball img').forEach(img => {
    const fallback=img.parentElement.querySelector('.contact-logo-fallback');
    const show=()=>{if(img.naturalWidth){img.hidden=false;fallback.hidden=true;}};
    img.addEventListener('load',show,{once:true});
    if(img.complete)show();
  });
  // Reveal each section's content on entry, without hiding the static page before JavaScript.
  const activeReveals=new Set();
  function setupScrollReveals(){
    if(scrollRevealObserver)scrollRevealObserver.disconnect();
    activeReveals.forEach(a=>a.cancel());activeReveals.clear();
    if(motion.matches || !('IntersectionObserver' in window) || !Element.prototype.animate)return;
    const targets=[...document.querySelectorAll('#work .section-head, #work .project, #about > div, #career .section-head, #career .career-card, #stack .section-head, #stack .stack-grid > article, #web .section-head, #web .web-project-grid > article, #web .web-preview-note, #contact .contact, body > footer')];
    const observer=new IntersectionObserver(items=>{
      let stagger=0;
      for(const item of items){
        if(!item.isIntersecting)continue;
        observer.unobserve(item.target);
        if(motion.matches || item.target.contains(document.activeElement))continue;
        const animation=item.target.animate([
          {opacity:0,transform:'translate3d(0,26px,0)'},
          {opacity:1,transform:'translate3d(0,0,0)'}
        ],{duration:740,delay:Math.min(stagger++*75,225),easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
        activeReveals.add(animation);
        animation.finished.then(()=>activeReveals.delete(animation),()=>activeReveals.delete(animation));
      }
    },{threshold:0,rootMargin:'0px 0px -12px 0px'});
    scrollRevealObserver=observer;
    targets.forEach(el=>{
      if(el.getBoundingClientRect().bottom>0)observer.observe(el);
    });
  }
  if(motion.addEventListener)motion.addEventListener('change',event=>{
    if(event.matches){scrollRevealObserver?.disconnect();activeReveals.forEach(a=>a.cancel());activeReveals.clear();}
  });
  document.addEventListener('focusin',event=>{
    activeReveals.forEach(a=>{if(a.effect?.target?.contains(event.target))a.cancel();});
  });
  let introActive=false;
  let scrollRevealObserver=null;
  function playOpeningIntro(){
    const overlay=document.getElementById('portfolio-intro');
    const field=document.getElementById('intro-balls');
    const root=document.documentElement;
    if(introActive)return;
    if(!overlay||!field||motion.matches){
      root.classList.remove('intro-pending','intro-running');setupScrollReveals();return;
    }
    introActive=true;
    root.classList.add('intro-pending','intro-running');
    let done=false,exitTimer=0,revealTimer=0,cleanupTimer=0,failTimer=0;
    const content=[...document.querySelectorAll('body > header, body > main, body > footer, body > .skip')];
    overlay.hidden=false;
    overlay.style.setProperty('--intro-height', Math.round(window.innerHeight || root.clientHeight)+'px');
    overlay.classList.add('intro-viewport-locked');
    overlay.removeAttribute('aria-hidden');
    overlay.classList.remove('is-exiting','is-leaving');
    field.replaceChildren();
    window.scrollTo({top:0,left:0,behavior:'instant'});
    content.forEach(el=>{el.inert=true;});
    overlay.focus({preventScroll:true});
    function finish(explicit=false){
      if(done)return;done=true;
      clearTimeout(exitTimer);clearTimeout(revealTimer);clearTimeout(cleanupTimer);clearTimeout(failTimer);
      root.classList.remove('intro-pending','intro-running');
      window.scrollTo({top:0,left:0,behavior:'instant'});
      content.forEach(el=>{el.inert=false;});
      document.removeEventListener('keydown',onKey);
      if(motion.removeEventListener)motion.removeEventListener('change',onMotion);
      if(overlay.contains(document.activeElement))document.activeElement.blur();
      overlay.classList.add('is-leaving');
      overlay.setAttribute('aria-hidden','true');
      if(!motion.matches)document.getElementById('home')?.classList.add('hero-reveal');
      if(explicit){const main=document.getElementById('main');if(main){main.setAttribute('tabindex','-1');main.focus({preventScroll:true});}}
      cleanupTimer=setTimeout(()=>{overlay.hidden=true;field.replaceChildren();overlay.classList.remove('intro-viewport-locked');introActive=false;},410);
      setupScrollReveals();
    }
    function onKey(event){if(event.key==='Escape'){event.preventDefault();finish(true);}else if(event.key==='Tab'){event.preventDefault();overlay.focus({preventScroll:true});}}
    function onMotion(event){if(event.matches)finish(false);}
    document.addEventListener('keydown',onKey);
    if(motion.addEventListener)motion.addEventListener('change',onMotion);
    failTimer=setTimeout(()=>finish(false),4100);
    try{
      const width=field.clientWidth,height=field.clientHeight;
      if(!width||!height){finish(false);return;}
      const compact=width<=600||height<=460;
      const gap=compact?6:9;
      let size,cols,order;
      if(compact){
        // Give the most relevant technologies more room on phones instead of crowding 47 small circles.
        const preferred=['Python','JavaScript','PHP','Dart','TypeScript','React','Next.js','Node.js','Laravel','Flask','Flutter','MongoDB','Firebase','PostgreSQL','Supabase','Redis','Tailwind CSS','WordPress','C','C++','HTML5','CSS3','Git','GitHub','Docker','Cloudflare','Express.js','MERN Stack','Bootstrap','Linux','Prisma','Swagger','REST APIs'];
        cols=width<375?5:width<600?6:Math.max(7,Math.floor((width-20)/76));
        size=Math.min(74,Math.max(36,Math.floor((width-20-(cols-1)*gap)/cols)));
        const reserved=height<=460?Math.min(165,height*.48):Math.max(200,height*.40);
        let rows=Math.max(1,Math.floor((height-reserved-12+gap)/(size+gap)));
        const limit=Math.min(30,cols*rows);
        order=preferred.slice(0,limit).map(name=>technologies.find(t=>t[0]===name)).filter(Boolean);
      }else{
        order=[...technologies];
        size=Math.max(22,Math.min(96,Math.floor(Math.sqrt(width*Math.max(60,height*.46)/order.length)*.82)));
        cols=Math.max(1,Math.floor((width-20+gap)/(size+gap)));
        while(size>18&&Math.ceil(order.length/cols)*(size+gap)>height*.50){size--;cols=Math.max(1,Math.floor((width-20+gap)/(size+gap)));}
      }
      const n=order.length;
      for(let i=order.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[order[i],order[k]]=[order[k],order[i]];}
      const fragment=document.createDocumentFragment();
      order.forEach(([name,slug,color,initials,ink],i)=>{
        const row=Math.floor(i/cols),col=i%cols,count=Math.min(cols,n-row*cols);
        const x=(width-(count*size+(count-1)*gap))/2+col*(size+gap);
        const y=Math.max(0,height-size-8-row*(size+gap));
        const el=document.createElement('div');el.className='intro-ball';
        const props={'--size':size+'px','--x':x+'px','--y':y+'px','--delay':(i*.014+Math.random()*.12).toFixed(3)+'s','--duration':(.92+Math.random()*.35).toFixed(3)+'s','--bounce':Math.round(size*.23)+'px','--exit-delay':(row*.045+Math.random()*.07).toFixed(3)+'s','--exit-distance':(height-y+size+30)+'px','--drift':Math.round((Math.random()-.5)*size)+'px','--ball-color':'#'+color,'--ball-ink':ink,'--logo-filter':ink==='#ffffff'?'brightness(0) invert(1)':'brightness(0)'};
        Object.entries(props).forEach(([key,value])=>el.style.setProperty(key,value));
        const fallback=document.createElement('span');fallback.className='intro-initial';fallback.textContent=initials;el.append(fallback);
        if(slug){const img=new Image();img.alt='';img.hidden=true;img.decoding='async';img.addEventListener('load',()=>{img.hidden=false;fallback.hidden=true;},{once:true});img.addEventListener('error',()=>img.remove(),{once:true});el.append(img);img.src=cdn+slug+'.svg';}
        fragment.append(el);
      });
      field.append(fragment);
      exitTimer=setTimeout(()=>{
        overlay.classList.add('is-exiting');
        revealTimer=setTimeout(()=>finish(false),Math.min(1050,740+Math.ceil(n/cols)*45));
      },2450);
    }catch(_){finish(false);}
  }
  // Also handle a browser restoring the page from its back/forward cache.
  window.addEventListener('pageshow',event=>{
    if(event.persisted){
      window.scrollTo({top:0,left:0,behavior:'instant'});
      if(!motion.matches){
        document.getElementById('home')?.classList.remove('hero-reveal');
        document.documentElement.classList.add('intro-pending');
        playOpeningIntro();
      }
    }else if(document.documentElement.classList.contains('intro-pending')){
      window.scrollTo({top:0,left:0,behavior:'instant'});
    }
  });
  window.scrollTo({top:0,left:0,behavior:'instant'});
  playOpeningIntro();
})();
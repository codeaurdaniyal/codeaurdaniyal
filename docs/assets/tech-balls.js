/* Technology playground: lightweight local physics, no third-party JS. */
(() => {
  'use strict';
  const stage = document.getElementById('ball-stage');
  const layer = document.getElementById('ball-layer');
  const controls = document.getElementById('chamber-controls');
  const pauseButton = document.getElementById('ball-pause');
  const replayButton = document.getElementById('ball-replay');
  const status = document.getElementById('ball-status');
  if (!stage || !layer || !controls || !pauseButton || !replayButton || !status) return;
  const technologies = [["Python","python","3776AB","Py","#ffffff"],["JavaScript","javascript","F7DF1E","JS","#14202c"],["PHP","php","777BB4","PHP","#ffffff"],["Dart","dart","0175C2","Dart","#ffffff"],["TypeScript","typescript","3178C6","TS","#ffffff"],["C","c","00599C","C","#ffffff"],["C++","cplusplus","00599C","C++","#ffffff"],["HTML5","html5","E34F26","HTML","#ffffff"],["CSS3","css","1572B6","CSS","#ffffff"],["React","react","61DAFB","React","#14202c"],["Next.js","nextdotjs","151515","Next","#ffffff"],["Tailwind CSS","tailwindcss","06B6D4","TW","#14202c"],["Bootstrap","bootstrap","7952B3","BS","#ffffff"],["Flutter","flutter","02569B","FL","#ffffff"],["Flask","flask","576574","Flask","#ffffff"],["Laravel","laravel","FF2D20","LV","#ffffff"],["Node.js","nodedotjs","339933","Node","#ffffff"],["Express.js","express","454545","EX","#ffffff"],["MERN Stack",null,"157B73","MERN","#ffffff"],["WordPress","wordpress","21759B","WP","#ffffff"],["REST APIs","openapiinitiative","246B78","API","#ffffff"],["MongoDB","mongodb","47A248","MDB","#ffffff"],["PostgreSQL","postgresql","4169E1","PG","#ffffff"],["Firebase","firebase","FFCA28","FB","#14202c"],["Supabase","supabase","3ECF8E","SB","#14202c"],["Redis","redis","DC382D","Redis","#ffffff"],["Prisma","prisma","2D3748","PR","#ffffff"],["Solidity","solidity","363636","SOL","#ffffff"],["Ethereum","ethereum","627EEA","ETH","#ffffff"],["Hardhat","hardhat","F5C542","HH","#14202c"],["Git","git","F05032","Git","#ffffff"],["GitHub","github","24292F","GH","#ffffff"],["Pillow",null,"426B88","PIL","#ffffff"],["OpenPyXL",null,"217346","XLSX","#ffffff"],["Swagger","swagger","85EA2D","SW","#14202c"],["n8n","n8n","EA4B71","n8n","#ffffff"],["Linux","linux","FCC624","Linux","#14202c"],["Cloudflare","cloudflare","F38020","CF","#14202c"],["Docker","docker","2496ED","DK","#ffffff"],["Vercel","vercel","151515","V","#ffffff"],["Netlify","netlify","00C7B7","NF","#14202c"],["Render","render","46E3B7","R","#14202c"],["Technical SEO","googlesearchconsole","246B78","SEO","#ffffff"],["ChatGPT","openai","147D72","GPT","#ffffff"],["Codex",null,"343434","CDX","#ffffff"],["Gemini","googlegemini","4285F4","G","#ffffff"],["Claude","claude","D97757","CL","#ffffff"]];
  const cdn = 'https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // A short opening sequence, separate from the interactive footer simulation.
  function playOpeningIntro() {
    const overlay = document.getElementById('portfolio-intro');
    const field = document.getElementById('intro-balls');
    const skip = document.getElementById('intro-skip');
    const root = document.documentElement;
    if (!overlay || !field || !skip || !root.classList.contains('intro-pending')) return;
    if (motion.matches) { root.classList.remove('intro-pending'); return; }
    let finished = false, timer = 0, removalTimer = 0;
    const previouslyFocused = document.activeElement;
    const content = [...document.querySelectorAll('body > header, body > main, body > footer, body > .skip')];
    overlay.hidden = false;
    content.forEach(el => { el.inert = true; });
    const finish = (explicit = false) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      clearTimeout(removalTimer);
      try { sessionStorage.setItem('daniyal-intro-v1','1'); } catch (_) {}
      root.classList.remove('intro-pending');
      content.forEach(el => { el.inert = false; });
      overlay.classList.add('is-leaving');
      overlay.setAttribute('aria-hidden','true');
      document.removeEventListener('keydown',onKey);
      window.removeEventListener('resize',onResize);
      if (motion.removeEventListener) motion.removeEventListener('change',onMotion);
      if (explicit) {
        const main = document.getElementById('main');
        if (main) { main.setAttribute('tabindex','-1'); main.focus({preventScroll:true}); }
      } else if (overlay.contains(document.activeElement)) {
        if (previouslyFocused && previouslyFocused !== document.body) previouslyFocused.focus({preventScroll:true});
        else document.activeElement.blur();
      }
      removalTimer = setTimeout(() => { overlay.hidden = true; field.replaceChildren(); }, 540);
    };
    const onKey = event => {
      if (event.key === 'Escape') { event.preventDefault(); finish(true); }
      if (event.key === 'Tab') { event.preventDefault(); skip.focus({preventScroll:true}); }
    };
    const onResize = () => finish(false);
    const onMotion = event => { if (event.matches) finish(false); };
    skip.addEventListener('click',()=>finish(true),{once:true});
    document.addEventListener('keydown',onKey);
    window.addEventListener('resize',onResize);
    if(motion.addEventListener)motion.addEventListener('change',onMotion);
    // Start the fail-safe before creating any visual elements.
    timer=setTimeout(()=>finish(false),2700);
    try {
      const width=field.clientWidth, height=field.clientHeight;
      if (!width || !height) { finish(false); return; }
      const n=technologies.length;
      const gap=width<600?5:9;
      const size=Math.max(24,Math.min(width<600?52:96,Math.floor(Math.sqrt(width*Math.max(80,height*.50)/n)*.86)));
      const columns=Math.max(1,Math.floor((width-20+gap)/(size+gap)));
      const shuffled=[...technologies];
      for(let i=shuffled.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[k]]=[shuffled[k],shuffled[i]];}
      const fragment=document.createDocumentFragment();
      shuffled.forEach(([name,slug,color,initials,ink],i)=>{
        const row=Math.floor(i/columns), col=i%columns;
        const inRow=Math.min(columns,n-row*columns);
        const rowWidth=inRow*size+(inRow-1)*gap;
        const x=(width-rowWidth)/2+col*(size+gap);
        const y=height-size-8-row*(size+gap);
        const el=document.createElement('div');
        el.className='intro-ball';
        el.style.setProperty('--size',size+'px');
        el.style.setProperty('--x',x+'px');
        el.style.setProperty('--y',Math.max(0,y)+'px');
        el.style.setProperty('--delay',(i*.014+Math.random()*.12).toFixed(3)+'s');
        el.style.setProperty('--duration',(.92+Math.random()*.35).toFixed(3)+'s');
        el.style.setProperty('--bounce',Math.round(size*.23)+'px');
        el.style.setProperty('--ball-color','#'+color);
        el.style.setProperty('--ball-ink',ink);
        el.style.setProperty('--logo-filter',ink==='#ffffff'?'brightness(0) invert(1)':'brightness(0)');
        const fallback=document.createElement('span');
        fallback.className='intro-initial';
        fallback.textContent=initials;
        el.append(fallback);
        if(slug){
          const img=new Image();
          img.alt='';img.hidden=true;img.decoding='async';
          img.addEventListener('load',()=>{img.hidden=false;fallback.hidden=true;},{once:true});
          img.addEventListener('error',()=>img.remove(),{once:true});
          el.append(img);img.src=cdn+slug+'.svg';
        }
        fragment.append(el);
      });
      field.append(fragment);
    } catch (_) { finish(false); }
  }
  playOpeningIntro();

  const balls = technologies.map(([name, slug, color, initials, ink]) => {
    const el = document.createElement('div');
    el.className = 'tech-ball';
    el.title = name;
    el.style.setProperty('--ball-color', '#' + color);
    el.style.setProperty('--ball-ink', ink);
    el.style.setProperty('--logo-filter', ink === '#ffffff' ? 'brightness(0) invert(1)' : 'brightness(0)');
    const fallback = document.createElement('span');
    fallback.className = 'ball-initial';
    fallback.textContent = initials;
    el.append(fallback);
    if (slug) {
      const img = new Image();
      img.alt = '';
      img.draggable = false;
      img.hidden = true;
      img.decoding = 'async';
      img.addEventListener('load', () => { img.hidden = false; fallback.hidden = true; });
      img.addEventListener('error', () => { img.remove(); fallback.hidden = false; });
      el.append(img);
      img.src = cdn + slug + '.svg';
    }
    layer.append(el);
    return { el, x: 0, y: 0, vx: 0, vy: 0, delay: 0, active: false };
  });
  let w = 0, h = 0, radius = 20, elapsed = 0, frame = 0, last = 0;
  let paused = false, staticMode = false, settled = false, dragging = null;
  let inView = false, started = false;
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  function measure() {
    w = stage.clientWidth;
    h = stage.clientHeight;
    const size = clamp(Math.floor(Math.sqrt(w * (h - 20) / balls.length) * .86), 40, 96);
    radius = size / 2;
    layer.style.setProperty('--ball-size', size + 'px');
  }
  function draw() {
    for (const b of balls) {
      b.el.style.transform = 'translate3d(' + (b.x-radius).toFixed(1) + 'px,' + (b.y-radius).toFixed(1) + 'px,0)';
    }
  }
  function updateControls() {
    pauseButton.disabled = staticMode || settled;
    pauseButton.setAttribute('aria-label', paused ? 'Resume animation' : 'Pause animation');
    pauseButton.title = paused ? 'Resume animation' : 'Pause animation';
    pauseButton.querySelector('i').className = paused ? 'ri-play-line' : 'ri-pause-line';
    pauseButton.querySelector('span').textContent = paused ? 'Resume' : 'Pause';
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }
  function schedule() {
    if (inView && !frame && !paused && !staticMode && !settled) frame = requestAnimationFrame(tick);
  }
  function reset(forceMotion = false) {
    stop();
    dragging = null;
    measure();
    staticMode = motion.matches && !forceMotion;
    stage.classList.add('is-active');
    stage.classList.toggle('is-static', staticMode);
    controls.hidden = false;
    paused = false;
    settled = false;
    elapsed = 0;
    if (staticMode) {
      status.textContent = balls.length + ' technologies · Static view';
      updateControls();
      return;
    }
    // Stagger the releases to produce an actual falling cascade.
    const order = [...balls].sort(() => Math.random() - .5);
    order.forEach((b,i) => {
      b.x = radius + Math.random() * Math.max(1,w-2*radius);
      b.y = -radius - 3;
      b.vx = (Math.random() - .5) * 100;
      b.vy = 15 + Math.random()*45;
      b.delay = i * .045;
      b.active = false;
    });
    status.textContent = balls.length + ' technologies · Drag to interact';
    draw();
    updateControls();
    schedule();
  }
  function bounds(b) {
    if (b.x < radius) { b.x = radius; b.vx = Math.abs(b.vx) * .48; }
    if (b.x > w-radius) { b.x = w-radius; b.vx = -Math.abs(b.vx) * .48; }
    if (b.y > h-radius-5) {
      b.y = h-radius-5;
      b.vy = -Math.abs(b.vy) * .31;
      if (Math.abs(b.vy) < 23) b.vy = 0;
      b.vx *= .83;
    }
  }
  function step(dt) {
    elapsed += dt;
    for (const b of balls) {
      if (!b.active && elapsed >= b.delay) b.active = true;
      if (!b.active || dragging?.ball === b) continue;
      b.vy += 1120 * dt;
      b.vx *= Math.pow(.985, dt*60);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      bounds(b);
    }
    const minDistance = radius * 2 + 1;
    for (let pass=0;pass<4;pass++) {
      for (let i=0;i<balls.length;i++) {
        const a=balls[i]; if (!a.active) continue;
        for (let j=i+1;j<balls.length;j++) {
          const b=balls[j]; if (!b.active) continue;
          let dx=b.x-a.x, dy=b.y-a.y;
          let distance=Math.hypot(dx,dy);
          if (distance>=minDistance) continue;
          if (distance<.001) { dx=.01; dy=0; distance=.01; }
          const nx=dx/distance, ny=dy/distance;
          const aWeight=dragging?.ball===a?0:1, bWeight=dragging?.ball===b?0:1, total=aWeight+bWeight;
          if (!total) continue;
          const correction=(minDistance-distance)*.78/total;
          a.x-=nx*correction*aWeight; a.y-=ny*correction*aWeight;
          b.x+=nx*correction*bWeight; b.y+=ny*correction*bWeight;
          const relative=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
          if (relative<0) {
            const impulse=-1.30*relative/total;
            a.vx-=impulse*nx*aWeight; a.vy-=impulse*ny*aWeight;
            b.vx+=impulse*nx*bWeight; b.vy+=impulse*ny*bWeight;
          }
        }
        if (dragging?.ball!==a) bounds(a);
      }
    }
  }
  let calm=0;
  function tick(now) {
    frame=0;
    if (!inView || paused || staticMode || settled) return;
    const dt = last ? Math.min((now-last)/1000,.032) : 1/60;
    last=now;
    step(dt/2); step(dt/2); draw();
    const slow=elapsed>4 && balls.every(b=>b.active && Math.abs(b.vx)<14 && Math.abs(b.vy)<18);
    calm=slow&&!dragging?calm+dt:0;
    if (!dragging && (calm>.6 || elapsed>18)) {
      settled=true;
      status.textContent=balls.length+' technologies · Drag or replay';
      updateControls();
      stop();
      return;
    }
    schedule();
  }
  pauseButton.addEventListener('click',()=>{
    if (staticMode || settled) return;
    paused=!paused;
    if(paused){stop(); status.textContent='Animation paused';}
    else{status.textContent=balls.length+' technologies · Drag to interact'; schedule();}
    updateControls();
  });
  replayButton.addEventListener('click',()=>{started=true;calm=0;reset(true);});
  layer.addEventListener('pointerdown',event=>{
    if(staticMode || paused || dragging || event.button!==0) return;
    const target=event.target.closest('.tech-ball');
    const b=balls.find(item=>item.el===target);
    if(!b||!b.active)return;
    event.preventDefault();
    const rect=stage.getBoundingClientRect();
    const x=event.clientX-rect.left, y=event.clientY-rect.top;
    dragging={ball:b,id:event.pointerId,ox:x-b.x,oy:y-b.y,x:b.x,y:b.y,time:performance.now()};
    b.vx=0;b.vy=0;
    target.setPointerCapture(event.pointerId);
    if(settled){settled=false;elapsed=3;calm=0;updateControls();schedule();}
  });
  layer.addEventListener('pointermove',event=>{
    if(!dragging||dragging.id!==event.pointerId)return;
    const b=dragging.ball, rect=stage.getBoundingClientRect(), now=performance.now();
    const nx=clamp(event.clientX-rect.left-dragging.ox,radius,w-radius);
    const ny=clamp(event.clientY-rect.top-dragging.oy,radius,h-radius-5);
    const dt=Math.max(.012,(now-dragging.time)/1000);
    b.vx=clamp((nx-dragging.x)/dt,-650,650); b.vy=clamp((ny-dragging.y)/dt,-650,650);
    b.x=nx;b.y=ny;dragging.x=nx;dragging.y=ny;dragging.time=now;draw();
  });
  function release(event) {
    if(!dragging||dragging.id!==event.pointerId)return;
    const b=dragging.ball;
    if(event.type==='pointercancel'||performance.now()-dragging.time>100){b.vx=0;b.vy=0;}
    dragging=null;elapsed=3;calm=0;settled=false;schedule();
  }
  layer.addEventListener('pointerup',release);
  layer.addEventListener('pointercancel',release);
  layer.addEventListener('lostpointercapture',release);
  if(typeof ResizeObserver!=='undefined'){
    let prevWidth=0,prevHeight=0;
    const observer=new ResizeObserver(()=>{
      const nw=stage.clientWidth,nh=stage.clientHeight;
      if(nw===prevWidth&&nh===prevHeight)return;
      prevWidth=nw;prevHeight=nh;
      if(started){calm=0;reset();}
    });
    observer.observe(stage);
  }else{window.addEventListener('resize',()=>{if(started){calm=0;reset();}});}
  if(motion.addEventListener)motion.addEventListener('change',()=>{if(started){calm=0;reset();}});
  if(typeof IntersectionObserver !== 'undefined'){
    const visibility = new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting;
      if(inView){if(!started){started=true;reset();}else schedule();}
      else stop();
    },{threshold:0.12});
    visibility.observe(stage);
  }else{inView=true;started=true;reset();}
})();
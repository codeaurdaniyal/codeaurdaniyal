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
  const technologies = [["Python","python","3776AB","Py"],["JavaScript","javascript","F7DF1E","JS"],["PHP","php","777BB4","PHP"],["Dart","dart","0175C2","Dart"],["TypeScript","typescript","3178C6","TS"],["C","c","00599C","C"],["C++","cplusplus","00599C","C++"],["HTML5","html5","E34F26","HTML"],["CSS3","css","1572B6","CSS"],["React","react","087EA4","React"],["Next.js","nextdotjs","343434","Next"],["Tailwind CSS","tailwindcss","0891B2","TW"],["Bootstrap","bootstrap","7952B3","BS"],["Flutter","flutter","02569B","FL"],["Flask","flask","576574","Flask"],["Laravel","laravel","FF2D20","LV"],["Node.js","nodedotjs","339933","Node"],["Express.js","express","454545","EX"],["MERN Stack",null,"157B73","MERN"],["WordPress","wordpress","21759B","WP"],["REST APIs","openapiinitiative","246B78","API"],["MongoDB","mongodb","3F8F29","MDB"],["PostgreSQL","postgresql","4169E1","PG"],["Firebase","firebase","FFAA00","FB"],["Supabase","supabase","3ECF8E","SB"],["Redis","redis","DC382D","Redis"],["Prisma","prisma","2D3748","PR"],["Solidity","solidity","363636","SOL"],["Ethereum","ethereum","627EEA","ETH"],["Hardhat","hardhat","EAB308","HH"],["Git","git","F05032","Git"],["GitHub","github","343434","GH"],["Pillow",null,"426B88","PIL"],["OpenPyXL",null,"217346","XLSX"],["Swagger","swagger","65A30D","SW"],["n8n","n8n","EA4B71","n8n"],["Linux","linux","EAB308","Linux"],["Cloudflare","cloudflare","F38020","CF"],["Docker","docker","2496ED","DK"],["Vercel","vercel","343434","V"],["Netlify","netlify","00A69C","NF"],["Render","render","4351E8","R"],["Technical SEO","googlesearchconsole","246B78","SEO"],["ChatGPT","openai","147D72","GPT"],["Codex",null,"343434","CDX"],["Gemini","googlegemini","4285F4","G"],["Claude","claude","C66B4D","CL"]];
  const cdn = 'https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const balls = technologies.map(([name, slug, color, initials]) => {
    const el = document.createElement('div');
    el.className = 'tech-ball';
    el.title = name;
    el.style.setProperty('--ball-color', '#' + color);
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
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  function measure() {
    w = stage.clientWidth;
    h = stage.clientHeight;
    const size = clamp(Math.floor(Math.sqrt(w * (h - 40) / balls.length) * .75), 28, 54);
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
    if (!frame && !paused && !staticMode && !settled) frame = requestAnimationFrame(tick);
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
    if (paused || staticMode || settled) return;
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
  replayButton.addEventListener('click',()=>{calm=0;reset(true);});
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
      calm=0;reset();
    });
    observer.observe(stage);
  }else{window.addEventListener('resize',()=>{calm=0;reset();});}
  if(motion.addEventListener)motion.addEventListener('change',()=>{calm=0;reset();});
  reset();
})();
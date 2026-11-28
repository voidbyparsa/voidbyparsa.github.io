(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const gsap = window.gsap;
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const reduceMotion = () => motionPreference.matches;
  if (gsap && window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  const announce = message => { const status = $('#action-status'); if (status) status.textContent = message; };
  let pageStarted = false;

  function beginPage() {
    if (pageStarted) return;
    pageStarted = true;
    if (gsap) {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const introduction = gsap.timeline({ defaults: { ease: 'power4.out' } });
        introduction.from('.site-header', { y: -18, autoAlpha: 0, duration: .75 }, 0)
          .from('.hero-kicker, .intro-top', { autoAlpha: 0, duration: .6 }, .1)
          .from('.display .line-inner', { yPercent: 108, rotation: 2, duration: 1.1, stagger: .08 }, .08)
          .from('.hero-description, .hero-actions, .hero-details, .page-lede', { autoAlpha: 0, y: 12, duration: .8, stagger: .08 }, .4)
          .from('.portrait-frame', { autoAlpha: 0, y: 28, rotation: -2, duration: 1.1 }, .2);
        if (window.ScrollTrigger) {
          $$('.photo-preview img, .about-portrait img').forEach(img => {
            gsap.fromTo(img, { scale: 1.065 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } });
          });
        }
      });
    }
    document.fonts?.ready.then(() => window.ScrollTrigger?.refresh());
    window.ScrollTrigger?.refresh();
  }

  const startup = $('#startup');
  let leavingIntro = false;
  function showIntro() {
    if (!startup || startup.open) return;
    leavingIntro = false;
    if (gsap) gsap.set([startup, $('.startup-inner', startup), ...$$('h2 > span', startup), $('p', startup), $('#startup-enter')], { clearProps: 'all' });
    startup.showModal();
    $('#startup-enter').focus({ preventScroll: true });
    if (gsap && !reduceMotion()) {
      const opening = gsap.timeline({ defaults: { ease: 'power4.out' } });
      opening.fromTo(startup, { yPercent: 100 }, { yPercent: 0, duration: .85 }, 0)
        .fromTo($$('h2 > span', startup), { y: 65, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .85, stagger: .055 }, .22)
        .fromTo($('p', startup), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .65 }, .64)
        .fromTo($('#startup-enter'), { autoAlpha: 0, scale: .84, y: 25 }, { autoAlpha: 1, scale: 1, y: 0, duration: .75, ease: 'back.out(1.5)' }, .72);
    }
  }
  function leaveIntro() {
    if (!startup?.open || leavingIntro) return;
    leavingIntro = true;
    try { sessionStorage.setItem('void-intro-seen-v2', '1'); } catch {}
    const finish = () => {
      startup.close();
      if (gsap) gsap.set(startup, { clearProps: 'all' });
      beginPage();
      $('.site-header .brand')?.focus({ preventScroll: true });
      window.ScrollTrigger?.refresh();
    };
    if (!gsap || reduceMotion()) return finish();
    gsap.killTweensOf([startup, ...$$('h2 > span', startup), $('p', startup), $('#startup-enter')]);
    gsap.timeline({ defaults: { ease: 'power3.inOut' } })
      .to($('#startup-enter'), { scale: .95, autoAlpha: 0, duration: .22 }, 0)
      .to($('p', startup), { autoAlpha: 0, duration: .2 }, .03)
      .to($$('h2 > span', startup), { y: -45, autoAlpha: 0, stagger: .035, duration: .4 }, .03)
      .to(startup, { yPercent: -105, duration: .8, ease: 'power4.inOut', onComplete: finish }, .15);
  }
  $('#startup-enter')?.addEventListener('click', leaveIntro);
  startup?.addEventListener('cancel', event => { event.preventDefault(); leaveIntro(); });
  $('#replay-intro')?.addEventListener('click', showIntro);

  function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    if (gsap) gsap.set(dialog, { clearProps: 'opacity,visibility,transform' });
    dialog.showModal();
    if (gsap && !reduceMotion()) gsap.fromTo(dialog, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .35, ease: 'power3.out' });
  }
  function closeDialog(dialog) {
    if (!dialog?.open || dialog.dataset.closing) return;
    dialog.dataset.closing = 'true';
    const finish = () => { dialog.close(); delete dialog.dataset.closing; if (gsap) gsap.set(dialog, { clearProps: 'opacity,visibility,transform' }); };
    if (!gsap || reduceMotion()) return finish();
    gsap.to(dialog, { autoAlpha: 0, duration: .18, overwrite: true, onComplete: finish });
  }
  $$('dialog:not(#startup)').forEach(dialog => {
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(dialog); });
    dialog.addEventListener('click', event => { if (event.target === dialog && !['lightbox', 'reel-dialog'].includes(dialog.id)) closeDialog(dialog); });
  });
  $$('[data-close]').forEach(button => button.addEventListener('click', () => closeDialog(document.getElementById(button.dataset.close))));
  const menu = $('#mobile-menu');
  $('#menu-toggle')?.addEventListener('click', () => {
    openDialog(menu);
    $('#menu-toggle').setAttribute('aria-expanded', 'true');
    if (gsap && !reduceMotion()) gsap.fromTo($$('.nav-link', menu), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .035, duration: .45, ease: 'power3.out' });
  });
  menu?.addEventListener('close', () => $('#menu-toggle').setAttribute('aria-expanded', 'false'));
  $('#secret-trigger')?.addEventListener('click', () => openDialog($('#secret-dialog')));

  $$('[data-copy]').forEach(button => {
    const label = $('span', button) || button;
    const original = label.textContent;
    let resetTimer;
    button.addEventListener('click', async () => {
    clearTimeout(resetTimer);
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(button.dataset.copy);
      else {
        const textarea = document.createElement('textarea');
        textarea.value = button.dataset.copy;
        textarea.style.cssText = 'position:fixed;left:-9999px;top:0';
        document.body.append(textarea); textarea.select();
        const copied = document.execCommand('copy'); textarea.remove();
        if (!copied) throw Error('Copy unavailable');
      }
      label.textContent = 'Email copied'; announce('Email address copied to clipboard.');
    } catch {
      label.textContent = 'Select the email to copy'; announce('Copy is unavailable. You can select the email address above.');
    }
    resetTimer = window.setTimeout(() => { label.textContent = original; }, 2400);
    });
  });

  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion()) {
    let glassTarget = null, point = null, frame = 0;
    document.addEventListener('pointermove', event => {
      const target = event.target.closest?.('.glass');
      if (!target) return;
      glassTarget = target; point = [event.clientX, event.clientY];
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0; if (!glassTarget?.isConnected) return;
        const rect = glassTarget.getBoundingClientRect();
        glassTarget.style.setProperty('--shine-x', `${point[0] - rect.left}px`);
        glassTarget.style.setProperty('--shine-y', `${point[1] - rect.top}px`);
      });
    }, { passive: true });
  }

  function setupGallery() {
    const grid = $('#photo-grid'); if (!grid) return;
    const cards = $$('.photo-card', grid);
    let filtered = cards.map((_, i) => i), current = 0;
    const dialog = $('#lightbox'), display = $('#lightbox-image');
    let previousFocus;
    function displayPhoto(index) {
      current = (index + filtered.length) % filtered.length;
      const card = cards[filtered[current]], image = $('img', card);
      display.src = image.src; display.alt = image.alt;
      $('#lightbox-caption').textContent = `${card.dataset.category} / Parsa Solhjoo`;
      $('#lightbox-counter').textContent = `${current + 1} / ${filtered.length}`;
      if (gsap && !reduceMotion()) gsap.fromTo(display, { autoAlpha: .35, scale: .985 }, { autoAlpha: 1, scale: 1, duration: .32, overwrite: true, ease: 'power2.out' });
    }
    cards.forEach((card, i) => card.addEventListener('click', () => {
      previousFocus = card; displayPhoto(filtered.indexOf(i)); openDialog(dialog);
    }));
    $('#photo-previous').addEventListener('click', () => displayPhoto(current - 1));
    $('#photo-next').addEventListener('click', () => displayPhoto(current + 1));
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); displayPhoto(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); displayPhoto(current + 1); }
    });
    dialog.addEventListener('close', () => previousFocus?.focus({ preventScroll: true }));
    let startX = 0;
    display.addEventListener('touchstart', event => { startX = event.changedTouches[0].clientX; }, { passive: true });
    display.addEventListener('touchend', event => { const difference = event.changedTouches[0].clientX - startX; if (Math.abs(difference) > 55) displayPhoto(current + (difference < 0 ? 1 : -1)); }, { passive: true });
    $$('[data-filter]').forEach(button => button.addEventListener('click', () => {
      $$('[data-filter]').forEach(b => { const active = b === button; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active)); });
      const filter = button.dataset.filter;
      if (gsap) gsap.killTweensOf(cards);
      filtered = [];
      cards.forEach((card, i) => {
        const visible = filter === 'all' || filter === card.dataset.category;
        card.hidden = !visible;
        if (gsap) gsap.set(card, { clearProps: 'opacity,visibility,transform' });
        if (visible) filtered.push(i);
      });
      $('#gallery-count').textContent = `${filtered.length} photographs`;
      announce(`${filtered.length} ${filter === 'all' ? '' : filter + ' '}photographs shown.`);
      if (gsap && !reduceMotion()) gsap.fromTo(filtered.map(i => cards[i]), { autoAlpha: 0, scale: .985 }, { autoAlpha: 1, scale: 1, duration: .45, stagger: { amount: .22 }, ease: 'power3.out' });
      window.ScrollTrigger?.refresh();
    }));
  }

  function setupProcess() {
    const section = $('.process-section'), viewport = $('#process-viewport'), track = $('#process-track');
    if (!section) return;
    const cards = $$('.process-card', track), count = cards.length, position = $('#process-position');
    let tween = null;
    const update = progress => {
      const index = Math.round(progress * (count - 1));
      position.textContent = String(index + 1);
      $('.process-progress > span').style.transform = `scaleX(${.1 + progress * .9})`;
      $('#process-prev').disabled = index === 0;
      $('#process-next').disabled = index === count - 1;
    };
    if (gsap && window.ScrollTrigger) {
      const media = gsap.matchMedia();
      media.add('(min-width: 1000px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)', () => {
        viewport.scrollLeft = 0;
        section.classList.add('is-pinned');
        tween = gsap.to(track, { x: () => -(track.scrollWidth - viewport.clientWidth), ease: 'none', scrollTrigger: {
          trigger: section, start: 'top 112px', end: () => `+=${track.scrollWidth - viewport.clientWidth}`, pin: true, scrub: .8, invalidateOnRefresh: true,
          onUpdate: self => update(self.progress),
        } });
        return () => { tween = null; section.classList.remove('is-pinned'); track.style.transform = ''; };
      });
    }
    function move(direction) {
      const current = Number(position.textContent) - 1;
      const next = Math.max(0, Math.min(count - 1, current + direction));
      if (tween?.scrollTrigger) {
        const trigger = tween.scrollTrigger;
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * next / (count - 1), behavior: reduceMotion() ? 'instant' : 'smooth' });
      } else {
        viewport.scrollTo({ left: cards[next].offsetLeft - cards[0].offsetLeft, behavior: reduceMotion() ? 'instant' : 'smooth' });
      }
    }
    $('#process-prev').addEventListener('click', () => move(-1));
    $('#process-next').addEventListener('click', () => move(1));
    viewport.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
    });
    viewport.addEventListener('scroll', () => { if (!tween) update(viewport.scrollLeft / Math.max(1, track.scrollWidth - viewport.clientWidth)); }, { passive: true });
    update(0);
  }

  class LiquidReel {
    constructor(host, items, images) {
      this.host = host; this.items = items; this.images = images; this.index = 0; this.progress = 0;
      this.paused = reduceMotion(); this.visible = false; this.modal = false; this.frame = 0; this.lastFrame = 0; this.lastChange = performance.now(); this.tween = null;
      this.canvas = document.createElement('canvas'); this.canvas.setAttribute('aria-hidden', 'true');
      try { this.gl = this.canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (this.gl) this.initializeGL(); } catch { this.gl = null; this.canvas = document.createElement('canvas'); }
      if (!this.gl) this.context = this.canvas.getContext('2d');
      this.host.append(this.canvas);
      this.resizeObserver = new ResizeObserver(() => { this.resize(); this.draw(performance.now()); });
      this.resizeObserver.observe(host);
      this.observer = new IntersectionObserver(entries => { this.visible = entries[0].isIntersecting; this.schedule(); }, { rootMargin: '80px' });
      this.observer.observe(host);
      this.resize(); this.draw(performance.now());
      document.addEventListener('visibilitychange', () => this.schedule());
      motionPreference.addEventListener('change', () => { this.paused = reduceMotion(); this.tween?.pause(); this.schedule(); this.draw(performance.now()); });
    }
    initializeGL() {
      const gl = this.gl;
      const vertex = 'attribute vec2 position;varying vec2 uv;void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}';
      const fragment = `precision mediump float;varying vec2 uv;uniform sampler2D firstImage;uniform sampler2D secondImage;uniform vec2 firstSize;uniform vec2 secondSize;uniform vec2 resolution;uniform float progress;uniform float time;
        vec2 cover(vec2 p,vec2 size){float ratio=(resolution.x/resolution.y)/(size.x/size.y);return(p-.5)*vec2(min(ratio,1.),min(1./ratio,1.))+.5;}
        void main(){float envelope=sin(progress*3.14159265);float wave=sin(uv.y*9.+progress*6.+sin(uv.x*4.)*.5)*envelope;vec2 a=cover(vec2(uv.x+wave*.085,1.-uv.y),firstSize);vec2 b=cover(vec2(uv.x-wave*.065,1.-uv.y),secondSize);float blend=smoothstep(0.,1.,progress+wave*.16);vec4 color=mix(texture2D(firstImage,a),texture2D(secondImage,b),blend);float split=envelope*.003;color.r=mix(texture2D(firstImage,a+vec2(split,0.)).r,texture2D(secondImage,b+vec2(split,0.)).r,blend);color.b=mix(texture2D(firstImage,a-vec2(split,0.)).b,texture2D(secondImage,b-vec2(split,0.)).b,blend);float grain=(fract(sin(dot(gl_FragCoord.xy+time,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;color.rgb+=grain;gl_FragColor=vec4(color.rgb,1.);}`;
      const compile = (type, source) => { const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader); if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error('Shader unavailable'); return shader; };
      const program = gl.createProgram(); gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex)); gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment)); gl.linkProgram(program); if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error('Renderer unavailable'); gl.useProgram(program);
      const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
      const attribute = gl.getAttribLocation(program, 'position'); gl.enableVertexAttribArray(attribute); gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
      this.uniforms = Object.fromEntries(['firstImage','secondImage','firstSize','secondSize','resolution','progress','time'].map(name=>[name, gl.getUniformLocation(program, name)]));
      this.textures = this.images.map(image => { const texture = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, texture); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); return texture; });
    }
    resize() {
      const rect = this.host.getBoundingClientRect(), ratio = Math.min(devicePixelRatio || 1, 1.5);
      this.canvas.width = Math.max(1, Math.round(Math.min(rect.width, 1440) * ratio));
      this.canvas.height = Math.max(1, Math.round(this.canvas.width * rect.height / Math.max(1, rect.width)));
      if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }
    draw(now) {
      const current = this.index % this.images.length, next = (current + 1) % this.images.length;
      if (this.gl) {
        const gl = this.gl, u = this.uniforms;
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.textures[current]); gl.uniform1i(u.firstImage, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.textures[next]); gl.uniform1i(u.secondImage, 1);
        gl.uniform2f(u.firstSize, this.images[current].width, this.images[current].height); gl.uniform2f(u.secondSize, this.images[next].width, this.images[next].height);
        gl.uniform2f(u.resolution, this.canvas.width, this.canvas.height); gl.uniform1f(u.progress, this.progress); gl.uniform1f(u.time, this.paused || reduceMotion() ? 0 : now * .001); gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (this.context) {
        const ctx = this.context, w = this.canvas.width, h = this.canvas.height;
        const draw = (image, alpha) => { const scale = Math.max(w / image.width, h / image.height); ctx.globalAlpha = alpha; ctx.drawImage(image, (w-image.width*scale)/2, (h-image.height*scale)/2, image.width*scale, image.height*scale); };
        ctx.clearRect(0, 0, w, h); draw(this.images[current], 1); draw(this.images[next], this.progress); ctx.globalAlpha = 1;
      }
    }
    next() {
      if (this.tween) { if (this.tween.paused()) this.tween.progress(1); return; }
      const advance = () => { this.index = (this.index + 1) % this.images.length; this.progress = 0; this.lastChange = performance.now(); this.tween = null; this.updateLabel(); this.draw(performance.now()); };
      if (!gsap || reduceMotion()) return advance();
      this.tween = gsap.to(this, { progress: 1, duration: 1.55, ease: 'power2.inOut', onUpdate: () => this.draw(performance.now()), onComplete: advance });
    }
    updateLabel() { const label = $('#reel-label'); if (label) label.textContent = `${this.items[this.index].category} / ${this.index + 1} of ${this.images.length}`; }
    schedule() {
      const active = (this.visible || this.modal) && !document.hidden && !this.paused;
      if (!active) { this.tween?.pause(); cancelAnimationFrame(this.frame); this.frame = 0; return; }
      this.tween?.resume();
      if (this.frame) return;
      const loop = now => {
        this.frame = 0;
        if ((!this.visible && !this.modal) || document.hidden || this.paused) return;
        if (now - this.lastFrame > 33) { this.draw(now); this.lastFrame = now; }
        if (!this.tween && now - this.lastChange > (this.modal ? 3100 : 5800)) this.next();
        this.frame = requestAnimationFrame(loop);
      };
      this.frame = requestAnimationFrame(loop);
    }
    attach(host, modal) {
      this.host = host; this.modal = modal; host.append(this.canvas); this.resizeObserver.disconnect(); this.resizeObserver.observe(host); this.resize(); this.draw(performance.now()); this.lastChange = performance.now(); this.schedule(); this.updateLabel();
    }
    pause(value) { this.paused = value; if (value) this.tween?.pause(); else this.tween?.resume(); this.lastChange = performance.now(); this.schedule(); }
  }

  async function setupReel() {
    const preview = $('#reel-preview-host'); if (!preview) return;
    let reel;
    try {
      const response = await fetch('/assets/void-ui/reel.json'); if (!response.ok) throw Error('Reel unavailable');
      const items = await response.json();
      const images = await Promise.all(items.map(item => new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = item.src; })));
      reel = new LiquidReel(preview, items, images);
    } catch {
      // The still-image preview remains useful if a device cannot load the motion sequence.
    }
    const dialog = $('#reel-dialog'), screen = $('#reel-screen');
    $('#play-reel').addEventListener('click', () => {
      openDialog(dialog);
      if (reel) { reel.attach(screen, true); reel.pause(reduceMotion()); $('#reel-pause').textContent = reel.paused ? 'Play' : 'Pause'; }
      else { screen.replaceChildren($('.reel-fallback').cloneNode()); $('#reel-label').textContent = 'Through my lens'; $('#reel-pause').hidden = true; $('#reel-next').hidden = true; }
    });
    $('#reel-pause').addEventListener('click', () => { if (!reel) return; reel.pause(!reel.paused); $('#reel-pause').textContent = reel.paused ? 'Play' : 'Pause'; });
    $('#reel-next').addEventListener('click', () => reel?.next());
    dialog.addEventListener('close', () => { if (reel) { reel.attach(preview, false); reel.pause(reduceMotion()); } $('#play-reel').focus({ preventScroll: true }); });
  }

  function setupGame() {
    const canvas = $('#snake'); if (!canvas) return;
    const ctx = canvas.getContext('2d'), cells = 13, unit = 20;
    let snake, food, direction, requested, running = false, started = false, timer = 0, score = 0;
    function placeFood() { do { food = { x: Math.floor(Math.random()*cells), y: Math.floor(Math.random()*cells) }; } while (snake.some(p=>p.x===food.x&&p.y===food.y)); }
    function draw() {
      ctx.clearRect(0, 0, 260, 260); ctx.fillStyle = '#d8dad1'; ctx.fillRect(0,0,260,260);
      ctx.strokeStyle = '#191b1e09'; ctx.lineWidth = 1;
      for (let i=0;i<=cells;i++) { ctx.beginPath(); ctx.moveTo(i*unit,0);ctx.lineTo(i*unit,260);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*unit);ctx.lineTo(260,i*unit);ctx.stroke(); }
      snake.forEach((p,i)=>{ctx.fillStyle=i?'#41463e':'#191b1e';ctx.beginPath();ctx.roundRect(p.x*unit+2,p.y*unit+2,unit-4,unit-4,4);ctx.fill();});
      ctx.fillStyle='#bc343a';ctx.beginPath();ctx.arc(food.x*unit+10,food.y*unit+10,5,0,Math.PI*2);ctx.fill();
    }
    function reset() { snake=[{x:6,y:6},{x:5,y:6},{x:4,y:6}];direction={x:1,y:0};requested=direction;score=0;placeFood();draw();$('#game-score').textContent='Score: 0'; }
    function stop() { running=false;clearTimeout(timer);$('#game-pause').textContent='Resume'; }
    function tick() {
      if(!running)return;direction=requested;
      const head={x:(snake[0].x+direction.x+cells)%cells,y:(snake[0].y+direction.y+cells)%cells};
      const eating=head.x===food.x&&head.y===food.y;
      if(snake.slice(0,eating?snake.length:-1).some(p=>p.x===head.x&&p.y===head.y)){stop();started=false;$('#game-cover').hidden=false;$('#game-cover>span').textContent='One more go?';$('#game-start').textContent='Play again';$('#game-pause').hidden=true;announce(`Game over. Score ${score}.`);return;}
      snake.unshift(head);
      if(eating){score++;$('#game-score').textContent=`Score: ${score}`;if(snake.length===cells*cells){stop();announce('You filled the board!');return;}placeFood();}else snake.pop();draw();timer=setTimeout(tick,145);
    }
    function change(name) { const values={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};const next=values[name];if(next&&(next.x!==-direction.x||next.y!==-direction.y))requested=next; }
    $('#game-start').addEventListener('click',()=>{clearTimeout(timer);reset();started=true;running=true;$('#game-cover').hidden=true;$('#game-pause').hidden=false;$('#game-pause').textContent='Pause';$('#game-instructions').textContent='Arrow keys or direction buttons to move.';canvas.focus({preventScroll:true});timer=setTimeout(tick,145);});
    $('#game-pause').addEventListener('click',()=>{if(running)stop();else{running=true;$('#game-pause').textContent='Pause';canvas.focus({preventScroll:true});tick();}});
    canvas.addEventListener('keydown',event=>{const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};if(keys[event.key]&&started){event.preventDefault();change(keys[event.key]);}if(event.code==='Space'&&started){event.preventDefault();$('#game-pause').click();}});
    $$('[data-direction]').forEach(button=>button.addEventListener('click',()=>change(button.dataset.direction)));
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop();});
    reset();
  }

  setupGallery(); setupProcess(); setupGame(); setupReel();
  let seen = false;
  try { seen = sessionStorage.getItem('void-intro-seen-v2') === '1'; } catch {}
  if (seen) beginPage(); else showIntro();
  window.addEventListener('load', () => window.ScrollTrigger?.refresh(), { once: true });
})();

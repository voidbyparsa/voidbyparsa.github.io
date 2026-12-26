// Browser controller, bundled with VoidRun ahead of the portfolio script.
window.VoidShooter=class VoidShooter {
  constructor(world,{onLaunch}) {
    this.world=world;this.onLaunch=onLaunch;
    this.$=s=>world.querySelector(s);this.canvas=this.$('#arcade-canvas');this.ctx=this.canvas.getContext('2d');
    this.fa=document.documentElement.lang==='fa';this.tr=(en,fa)=>this.fa?fa:en;
    this.n=n=>new Intl.NumberFormat(this.fa?'fa-IR':'en-US',{useGrouping:false}).format(n);
    this.$('#arcade-wave').parentElement.querySelector('span').textContent=this.tr('Level','مرحله');this.$('#arcade-lives').parentElement.querySelector('span').textContent=this.tr('Hull','بدنه');this.ship=this.$('#world-pulse img');this.hero=this.$('#world-hero');this.mode='idle';this.frame=0;this.keys=new Set();this.direction=0;
    this.best=0;try{const v=Number(localStorage.getItem('void-arcade-best-v1'));if(Number.isSafeInteger(v)&&v>0&&v<1e9)this.best=v;}catch{}
    this.comboLabel=document.createElement('small');this.comboLabel.className='arcade-wave-count';this.$('#arcade-score').parentElement.appendChild(this.comboLabel);
    const guide=document.createElement('details');guide.className='arcade-guide';guide.textContent=this.tr('50 bosses · 10 sectors. Five small waves per regular level. Five lives. Drag or A/D to steer; Shift or Dash to dodge. Optional checkpoints save after every 12 completed levels.','۵۰ غول · ۱۰ ناحیه. هر مرحلهٔ عادی پنج موج کوچک دارد. پنج جان داری. با کشیدن یا A/D هدایت کن؛ با شیفت یا دکمهٔ جهش جاخالی بده. پس از هر ۱۲ مرحله یک نقطهٔ ادامهٔ اختیاری ذخیره می‌شود.');const guideTitle=document.createElement('summary');guideTitle.textContent=this.tr('Campaign & controls','راهنمای بازی و مسیر');guide.prepend(guideTitle);this.$('.world-copy').appendChild(guide);
    this.waveCount=document.createElement('small');this.waveCount.className='arcade-wave-count';this.$('#arcade-wave').parentElement.appendChild(this.waveCount);
    this.dashButton=document.createElement('button');this.dashButton.type='button';this.dashButton.className='glass on-dark arcade-dash';this.dashButton.textContent=this.tr('Dash','جهش');this.dashButton.title=this.tr('Dash · Shift · 5-second cooldown','جهش · شیفت · ۵ ثانیه بازیابی');this.dashButton.addEventListener('click',()=>{if(this.mode==='playing')this.run.dash(this.direction||this.run.lastDirection);});this.$('.world-header').appendChild(this.dashButton);
    this.resumeButtons=[];for(const holder of [this.$('.world-copy'),this.$('#arcade-result .arcade-panel')]){const button=document.createElement('button');button.type='button';button.className='arcade-retry';button.addEventListener('click',()=>this.start(true));holder.appendChild(button);this.resumeButtons.push(button);}this.updateCheckpointUI();
    this.$('#world-pulse').setAttribute('aria-label',this.tr('Launch the skull ship','پرواز با سفینهٔ جمجمه'));
    this.$('#arcade-launch').addEventListener('click',()=>this.start());
    this.$('#arcade-again').addEventListener('click',()=>this.start());
    this.$('#arcade-pause').addEventListener('click',()=>this.pause(this.mode!=='paused'));
    this.$('#arcade-resume').addEventListener('click',()=>this.pause(false));
    this.canvas.addEventListener('pointerdown',e=>{if(this.mode!=='playing'||!e.isPrimary)return;this.canvas.focus({preventScroll:true});this.drag={id:e.pointerId,x:e.clientX};this.canvas.setPointerCapture(e.pointerId);});
    this.canvas.addEventListener('pointermove',e=>{if(this.mode!=='playing'||this.drag?.id!==e.pointerId)return;this.run.player.target+=(e.clientX-this.drag.x)/this.scale;this.drag.x=e.clientX;});
    const release=()=>{this.drag=null;};this.canvas.addEventListener('pointerup',release);this.canvas.addEventListener('pointercancel',release);
    world.querySelectorAll('[data-arcade-direction]').forEach(button=>{
      button.addEventListener('pointerdown',e=>{if(this.mode!=='playing')return;this.direction=Number(button.dataset.arcadeDirection);button.setPointerCapture(e.pointerId);});
      button.addEventListener('click',e=>{if(e.detail===0&&this.mode==='playing')this.run.player.target+=Number(button.dataset.arcadeDirection)*55;});
      for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,()=>{this.direction=0;});
    });
    world.addEventListener('keydown',e=>{
      if(!['playing','paused'].includes(this.mode)||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
      if(['ShiftLeft','ShiftRight'].includes(e.code)&&!e.repeat&&this.mode==='playing'){e.preventDefault();this.run.dash(this.direction||this.run.lastDirection);}
      if(['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code)){e.preventDefault();this.keys.add(e.code);}
      if((e.code==='KeyP'||e.code==='Space')&&!e.repeat&&e.target===this.canvas){e.preventDefault();this.pause(this.mode!=='paused');}
    });
    window.addEventListener('keyup',e=>this.keys.delete(e.code));
    window.addEventListener('blur',()=>{if(this.mode==='playing')this.pause(true);});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&this.mode==='playing')this.pause(true);});
    new ResizeObserver(()=>{if(this.mode!=='idle'){this.resize();this.render();}}).observe(world);
  }
  save() {if(this.run)this.best=Math.max(this.best,this.run.score);try{localStorage.setItem('void-arcade-best-v1',String(this.best));}catch{}}
  updateCheckpointUI(){this.checkpoint=null;try{const data=JSON.parse(localStorage.getItem('void-campaign-checkpoint-v4')||'null');if(data&&new VoidRun().restore(data))this.checkpoint=data;}catch{}for(const button of this.resumeButtons){button.hidden=!this.checkpoint||this.checkpoint.level===1;button.textContent=this.tr('Continue level ','ادامهٔ مرحلهٔ ')+this.n(this.checkpoint?.level||1);}}
  saveCheckpoint(){if(!this.run||this.run.completed||!this.run.isCheckpointLevel()||(this.checkpoint&&this.checkpoint.level>=this.run.wave))return;try{localStorage.setItem('void-campaign-checkpoint-v4',JSON.stringify(this.run.checkpoint()));}catch{}this.updateCheckpointUI();}
  resize() {
    this.w=this.world.clientWidth;this.h=this.world.clientHeight;this.scale=Math.min(this.w-24,640,this.h*.9)/480;this.offset=(this.w-480*this.scale)/2;
    const dpr=Math.min(devicePixelRatio||1,1.5);this.canvas.width=Math.round(this.w*dpr);this.canvas.height=Math.round(this.h*dpr);this.ctx.setTransform(dpr,0,0,dpr,0,0);
    this.top=(this.w<641?195:190)/this.scale;this.bottom=(this.h-85)/this.scale;
    if(this.run){const delta=this.top-this.run.top;this.run.top=this.top;this.run.bottom=this.bottom;this.run.height=this.h/this.scale;this.run.player.y=this.bottom;for(const e of this.run.enemies){e.homeY+=delta;e.y+=delta;}}
  }
  start(resume=false) {
    if(this.world.dataset.entry)return;
    if(['launching','playing','paused','shop','curse'].includes(this.mode))return;
    this.save();this.mode='launching';this.world.dataset.arcade='launching';this.onLaunch();this.resize();
    window.gsap?.killTweensOf(this.hero);window.gsap?.set(this.hero,{clearProps:'opacity,visibility,transform'});
    this.run=new VoidRun({height:this.h/this.scale,top:this.top,bottom:this.bottom});if(resume&&this.checkpoint)this.run.restore(this.checkpoint);this.saveCheckpoint();this.keys.clear();this.direction=0;this.drag=null;this.last=0;
    this.playControls(false);
    this.$('#arcade-result').hidden=true;this.$('#arcade-paused').hidden=true;this.$('#arcade-note').textContent=this.tr('Skull ship online.','سفینهٔ جمجمه آماده‌ست.');this.updateHud();
    const begin=()=>{if(this.mode!=='launching')return;this.mode='playing';this.world.dataset.arcade='playing';this.canvas.focus({preventScroll:true});this.last=0;this.tick(performance.now());};
    this.render();
    const gsap=window.gsap;
    if(!gsap||matchMedia('(prefers-reduced-motion: reduce)').matches){begin();return;}
    const from=this.hero.getBoundingClientRect(),box=this.world.getBoundingClientRect();
    gsap.killTweensOf(this.hero);
    // The full-size logo docks into the tiny ship before the first wave starts.
    gsap.to(this.hero,{x:this.offset+240*this.scale-(from.left+from.width/2-box.left),y:this.bottom*this.scale-(from.top+from.height/2-box.top),scale:52*this.scale/from.width,rotationY:360,rotationZ:0,duration:.85,ease:'power3.inOut',onComplete:begin});
  }
  updateHud() {
    const r=this.run;this.comboLabel.textContent=r.combo>1?this.tr('Combo +','زنجیره +')+this.n((r.combo-1)*5)+'%':'';
    this.$('#arcade-score').textContent=this.n(r.score);this.$('#arcade-best').textContent=this.n(Math.max(this.best,r.score));
    this.waveCount.textContent=r.bossStage?this.tr('Boss ','غول ')+this.n(r.cycle)+'/50':this.tr('Wave ','موج ')+this.n(r.battleWave)+'/5';this.dashButton.disabled=this.mode!=='playing'||r.dashCooldown>0;this.dashButton.textContent=r.dashCooldown>0?this.n(Math.ceil(r.dashCooldown)):this.tr('Dash','جهش');this.$('#arcade-wave').textContent=this.n(r.wave);this.$('#arcade-wave').title=this.tr(`${r.enemies.length} enemies remaining of ${r.levelTotal}`,`${this.n(r.enemies.length)} دشمن باقی‌مانده از ${this.n(r.levelTotal)}`);this.$('#arcade-lives').textContent=this.n(r.player.hp);
  }
  pause(paused) {
    if(!['playing','paused'].includes(this.mode))return;
    this.keys.clear();this.direction=0;this.drag=null;
    this.mode=paused?'paused':'playing';this.updateHud();this.$('#arcade-paused').hidden=!paused;
    this.$('#arcade-pause').textContent=this.tr(paused?'Resume':'Pause',paused?'ادامه':'توقف');
    this.$('#arcade-pause').setAttribute('aria-pressed',String(paused));
    if(paused){cancelAnimationFrame(this.frame);this.frame=0;this.$('#arcade-resume').focus({preventScroll:true});}
    else{this.canvas.focus({preventScroll:true});this.last=0;this.tick(performance.now());}
  }
  tick(time) {
    this.frame=0;if(this.mode!=='playing')return;
    const dt=this.last?Math.min((time-this.last)/1000,.035):0;this.last=time;
    const left=this.keys.has('ArrowLeft')||this.keys.has('KeyA'),right=this.keys.has('ArrowRight')||this.keys.has('KeyD');
    this.run.update(dt,this.direction||(Number(right)-Number(left)));let curseAlert=false;
    for(const event of this.run.events){
      if(event.type==='assault')this.$('#arcade-note').textContent=this.tr(`Level ${event.level} · wave ${event.value}/5`,`مرحلهٔ ${this.n(event.level)} · موج ${this.n(event.value)}/۵`);
      if(event.type==='wave')this.$('#arcade-note').textContent=event.boss?this.tr('Boss stage · watch the red warnings','مرحلهٔ غول · مراقب هشدارهای قرمز باش'):this.tr(`Level ${event.value} · wave 1/5`,`مرحلهٔ ${this.n(event.value)} · موج ۱/۵`);
      if(event.type==='curse'||event.type==='false-curse')curseAlert=true;
      if(event.type==='phase')this.$('#arcade-note').textContent=this.tr(`Boss form ${event.value} · get ready`,`فرم ${this.n(event.value)} غول · آماده باش`);
      if(event.type==='boost')this.$('#arcade-note').textContent=this.tr('Overdrive · twin fire!','قدرت بیشتر · شلیک دوتایی!');
      if(event.type==='hit')this.$('#arcade-note').textContent=this.tr('Shield recharging…','سپر داره شارژ می‌شه…');
    }
    this.run.events=[];this.updateHud();this.render();if(curseAlert){this.showCurse();return;}
    if(this.run.over){this.finish();return;}
    if(this.run.shop){this.openShop();return;}
    this.frame=requestAnimationFrame(t=>this.tick(t));
  }
  showCurse(){
    this.mode='curse';this.keys.clear();this.direction=0;this.drag=null;this.playControls(true);this.$('.world-header').inert=true;
    const panel=document.createElement('div');panel.className='arcade-overlay arcade-curse-message';panel.setAttribute('role','alertdialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','arcade-curse-title');
    const box=document.createElement('div');box.className='curse-announcement';const title=document.createElement('h2');title.id='arcade-curse-title';title.textContent=this.tr('The VOID has put a curse on you.','خلأ تو را نفرین کرده است.');
    const accept=document.createElement('button');accept.type='button';accept.className='glass button on-dark';accept.textContent=this.tr('Continue','ادامه');accept.addEventListener('click',()=>{if(this.mode!=='curse')return;panel.remove();this.$('.world-header').inert=false;this.playControls(false);this.mode='playing';this.last=0;this.canvas.focus({preventScroll:true});if(this.run.over)this.finish();else if(this.run.shop)this.openShop();else this.tick(performance.now());});panel.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();accept.focus();}});box.append(title,accept);panel.appendChild(box);this.world.appendChild(panel);accept.focus({preventScroll:true});
  }
  openShop(){
    this.mode='shop';this.keys.clear();this.direction=0;this.drag=null;this.playControls(true);
    const panel=document.createElement('div');panel.className='arcade-overlay arcade-upgrades';panel.style.display='grid';
    const box=document.createElement('div');box.className='arcade-panel';const title=document.createElement('h3');title.textContent=this.tr('Choose your graft','ارتقای سفینه');box.appendChild(title);
    const note=document.createElement('p');note.textContent=this.tr('Choose a graft or continue free. Prices reduce your score. You can only spend points you have.','یک ارتقا بگیر یا رایگان ادامه بده. فقط امتیازی را که داری خرج می‌کنی؛ امتیازت منفی نمی‌شود.');box.appendChild(note);const reward=document.createElement('p');reward.textContent=this.tr('Level bonus +','پاداش مرحله +')+this.n(this.run.clearBonus||0)+this.tr(' · available: ',' · موجودی: ')+this.n(this.run.score);box.appendChild(reward);const chapter=document.createElement('p');const nextBoss=VoidRun.campaign()[Math.min(49,Math.floor(this.run.wave/4))];chapter.textContent=this.tr('Sector ','ناحیهٔ ')+this.n(nextBoss.sector)+'/10 · '+(this.fa?nextBoss.sectorFa:nextBoss.sectorName);box.appendChild(chapter);const loadout=document.createElement('details');loadout.className='arcade-loadout';const loadoutTitle=document.createElement('summary');loadoutTitle.textContent=this.tr('Your build','ارتقاهای تو');loadout.appendChild(loadoutTitle);const list=document.createElement('ul');for(const item of this.run.catalog()){const rank=this.run.upgrades[item.id]||0;if(!rank)continue;const line=document.createElement('li');line.dataset.rarity=String(VoidRun.rarity(item.id));line.textContent=(this.fa?item.fa:item.name)+' · '+this.n(rank);list.appendChild(line);}if(!list.childElementCount){const line=document.createElement('li');line.textContent=this.tr('Choose your first graft below.','اولین ارتقا را از پایین انتخاب کن.');list.appendChild(line);}loadout.appendChild(list);box.appendChild(loadout);
    const choose=offer=>{if(this.mode!=='shop'||!this.run.buy(offer))return;panel.remove();this.saveCheckpoint();this.playControls(false);this.mode='playing';this.last=0;this.canvas.focus({preventScroll:true});this.tick(performance.now());};
    for(const offer of this.run.offers()){const button=document.createElement('button');button.className='glass button on-dark';const name=document.createElement('strong');const roman=n=>['','I','II','III','IV','V','VI','VII','VIII','IX','X'][n]||String(n);name.textContent=(this.fa?offer.fa:offer.name)+' '+roman(offer.rank);button.dataset.graft=offer.id;button.dataset.rarity=String(offer.tier);const rarity=document.createElement('small');rarity.className='graft-rarity';rarity.textContent=this.tr(['','I · Common','II · Rare','III · Epic'][offer.tier],['','I · معمولی','II · کمیاب','III · حماسی'][offer.tier]);button.appendChild(rarity);const preview=document.createElement('span');preview.className='graft-preview graft-'+offer.id;preview.setAttribute('aria-hidden','true');preview.textContent=({surge:'ϟ ϟ ϟ',piercing:'┃ ┃ ┃',blast:'✺',ricochet:'↱ ↗',critical:'✦',frost:'❄',drone:'● ◌ ●',leech:'⌁ ♥ ⌁',rapid:'╎╎╎',power:'◆',spread:'↖ ↑ ↗',speed:'≫',repair:'✚',hull:'⬡',shield:'◎',bounty:'✧ + ✧'})[offer.id];button.appendChild(preview);const detail=document.createElement('span');detail.textContent=this.fa?offer.detail:offer.description;const price=document.createElement('small');button.disabled=offer.price>this.run.score;price.textContent=this.tr('Cost ','هزینه ')+this.n(offer.price)+this.tr(' · score after: ',' · امتیاز بعد: ')+(offer.price>this.run.score?this.tr('need more points','امتیاز کافی نداری'):this.n(this.run.score-offer.price));button.append(name,detail,price);button.addEventListener('click',()=>choose(offer));box.appendChild(button);}
    const skip=document.createElement('button');skip.className='arcade-retry';skip.textContent=this.tr('Keep score · continue','حفظ امتیاز · ادامه');skip.addEventListener('click',()=>choose(null));box.appendChild(skip);panel.appendChild(box);this.world.appendChild(panel);box.querySelector('button:not(:disabled)').focus();
  }
  finish() {
    this.mode='over';this.world.dataset.arcade='over';this.save();this.keys.clear();this.direction=0;
    if(this.run.completed)this.updateCheckpointUI();this.$('#arcade-result h3').textContent=this.run.completed?this.tr('You conquered the VOID.','خلأ را فتح کردی.'):this.tr('Flight complete.','پرواز تموم شد.');
    this.playControls(true);this.$('#arcade-note').textContent=this.tr('Flight complete.','پرواز تموم شد.');
    this.$('#arcade-final').textContent=this.n(this.run.score);this.$('#arcade-record').textContent=this.n(this.best);
    const message=`the void is nigh — my high score is ${this.best}. This run: ${this.run.score}. Bosses defeated: ${this.run.bossesCleared}/50.`;
    const share=new URL(this.$('#arcade-share').dataset.shareBase);share.searchParams.set('text',message);this.$('#arcade-share').href=share.href;
    this.$('#arcade-share-message').textContent=message;this.$('#arcade-result').hidden=false;
    this.$('#arcade-again').focus({preventScroll:true});
  }
  playControls(inert) {for(const el of [this.canvas,this.$('.arcade-hud'),this.$('.arcade-bottom'),this.dashButton])el.inert=inert;}
  stop() {
    this.world.querySelectorAll('.arcade-upgrades,.arcade-curse-message').forEach(el=>el.remove());this.$('.world-header').inert=false;cancelAnimationFrame(this.frame);this.frame=0;this.save();this.mode='idle';delete this.world.dataset.arcade;
    this.keys.clear();this.direction=0;this.drag=null;this.$('#arcade-result').hidden=true;this.$('#arcade-paused').hidden=true;
    this.$('#arcade-pause').textContent=this.tr('Pause','توقف');this.$('#arcade-pause').setAttribute('aria-pressed','false');
    window.gsap?.set(this.hero,{clearProps:'opacity,visibility,transform'});
  }
  render() {
    if(!this.run)return;
    const c=this.ctx,r=this.run,s=this.scale;
    c.clearRect(0,0,this.w,this.h);c.globalAlpha=1;
    // Quiet fixed matrix, with a moving star stream inside the playable corridor.
    c.fillStyle='#bba0d833';for(let x=22;x<this.w;x+=40)for(let y=22;y<this.h;y+=40)c.fillRect(x,y,1,1);
    c.save();c.translate(this.offset,0);c.scale(s,s);
    for(let i=0;i<55;i++){const x=(i*137.51)%480,y=(i*71.7+r.time*(18+i%4*8))%(this.h/s);c.fillStyle=i%7?'#f5f1ea66':'#ef536888';c.fillRect(x,y,1.5,i%4===0?4:1.5);}
    c.strokeStyle='#d7b6ef22';c.lineWidth=1/s;c.strokeRect(0,this.top-18,480,this.bottom-this.top+63);
    for(const beam of r.beams){c.fillStyle=beam.age<1?'#e82d4425':'#e82d44cc';c.fillRect(beam.x-beam.width/2,this.top,beam.width,this.bottom-this.top+30);c.strokeStyle='#ff5a71';c.setLineDash(beam.age<1?[8,8]:[]);c.strokeRect(beam.x-beam.width/2,this.top,beam.width,this.bottom-this.top+30);c.setLineDash([]);}
    const boss=r.enemies.find(e=>e.boss);if(boss){c.fillStyle='#280b16';c.fillRect(40,this.top-20,400,5);c.fillStyle='#b92640';c.fillRect(40,this.top-20,400*boss.hp/boss.maxHp,5);c.textAlign='center';c.font='12px sans-serif';c.fillStyle='#e99aa6';c.fillText((this.fa?boss.profile.fa:boss.profile.name)+' · '+this.n(boss.form)+'/'+this.n(boss.profile.phases),240,this.top-32);if(boss.warning){c.fillStyle='#dc24452a';c.fillRect(boss.warningX-35,this.top,70,this.bottom-this.top);}}
    for(const b of r.bullets){c.shadowColor=r.upgrades.drone?'#ff8b96':'#d52646';c.shadowBlur=r.upgrades.power?8:0;c.fillStyle=r.boost>0?'#ff8a9e':'#b12b40';c.fillRect(b.x-1.5-r.upgrades.power*.3,b.y-9,3+r.upgrades.power*.6,r.upgrades.piercing?25+r.upgrades.piercing*4:15);c.shadowBlur=0;}
    for(const b of r.hostile){c.fillStyle=b.mine?'#b98aaa':'#ff617c';if(b.mine){c.strokeStyle='#bd789c66';c.beginPath();c.arc(b.x,b.y,8+Math.sin(r.time*5)*2,0,Math.PI*2);c.stroke();}c.beginPath();c.arc(b.x,b.y,3.5,0,Math.PI*2);c.fill();}
    for(const e of r.enemies){
      if(!e.visible)continue;
      c.save();c.translate(e.x,e.y);if(e.slow>0){c.strokeStyle='#ac85ba';c.beginPath();c.arc(0,0,e.boss?52:24,0,Math.PI*2);c.stroke();}if(e.dive)c.rotate(Math.sin(e.t*5)*.35);if(!e.boss&&e.kind===1)c.scale(1.12,.8);if(!e.boss&&e.kind===2){c.strokeStyle='#e07a88';c.strokeRect(-9,-12,18,18);}
      if(e.boss){c.rotate(e.ability===4?Math.sin(r.time)*.2:0);c.scale(2.4,2.1);if(e.ability===3){c.strokeStyle='#ce91b1';for(let i=0;i<6;i++){const a=i/6*Math.PI*2;c.beginPath();c.moveTo(Math.cos(a)*15,Math.sin(a)*15);c.lineTo(Math.cos(a)*30,Math.sin(a)*30);c.stroke();}}}if(e.flash)c.globalAlpha=.5;if(e.shielded){c.strokeStyle='#ff385a';c.beginPath();c.ellipse(0,0,29,25,0,0,Math.PI*2);c.stroke();}
      c.strokeStyle=e.kind===1?'#cc314d':e.kind===2?'#9c192f':'#ed6575';c.fillStyle=e.kind===1?'#45254e':'#4b2034';c.lineWidth=1.5;
      c.beginPath();c.moveTo(-20,-9);c.lineTo(-12,9);c.lineTo(-5,4);c.lineTo(0,12);c.lineTo(5,4);c.lineTo(12,9);c.lineTo(20,-9);c.lineTo(7,-2);c.lineTo(0,-11);c.lineTo(-7,-2);c.closePath();c.fill();c.stroke();
      c.fillStyle='#fff3e6';c.fillRect(-7,-1,3,3);c.fillRect(4,-1,3,3);c.restore();
    }
    for(const f of r.effects){c.globalAlpha=Math.min(1,f.life*2);c.fillStyle=f.color;if(f.ring){c.strokeStyle=f.color;c.lineWidth=2;c.beginPath();c.arc(f.x,f.y,f.ring*(1-f.life/.4),0,Math.PI*2);c.stroke();}else c.fillRect(f.x-1,f.y-1,2,2);}c.globalAlpha=1;
    const p=r.player;
    if(!r.over){
      if(r.upgrades.drone){c.strokeStyle='#b1486430';c.lineWidth=.6;c.beginPath();c.ellipse(p.x,p.y-16,52,26,0,0,Math.PI*2);c.stroke();}
      for(let i=0;i<r.upgrades.drone;i++){const angle=r.time*1.6+i*Math.PI*2/r.upgrades.drone,x=p.x+Math.cos(angle)*52,y=p.y-16+Math.sin(angle)*26;c.save();const glow=c.createRadialGradient(x-2,y-2,1,x,y,9);glow.addColorStop(0,'#ffe0e8');glow.addColorStop(.28,'#f16a85');glow.addColorStop(.65,'#94223f');glow.addColorStop(1,'#340b21');c.shadowColor='#d92b61';c.shadowBlur=14;c.fillStyle=glow;c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.fill();c.strokeStyle='#f8a5ba';c.lineWidth=.8;c.stroke();c.restore();}
      c.save();c.translate(p.x,p.y);if(r.dashTime>0){c.strokeStyle='#f8b2c5aa';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-this.run.dashDirection*(20+i*14),-12);c.lineTo(-this.run.dashDirection*(38+i*14),12);c.stroke();}}if(r.upgrades.speed){c.strokeStyle='#b8325044';for(let i=0;i<r.upgrades.speed;i++){c.beginPath();c.moveTo(-26-i*5,10);c.lineTo(-26-i*5,35);c.moveTo(26+i*5,10);c.lineTo(26+i*5,35);c.stroke();}}if(p.maxHp>5){c.strokeStyle='#e07c8c';for(let i=0;i<p.maxHp-5;i++)c.strokeRect(-12+i*9,13,6,6);}
      for(const side of [-1,1]){c.save();c.translate(side*15,14);const flame=c.createLinearGradient(0,0,0,35);flame.addColorStop(0,'#ffb1b8');flame.addColorStop(.3,'#c32240');flame.addColorStop(1,'#850b2800');c.fillStyle=flame;c.beginPath();c.moveTo(-5,0);c.lineTo(0,27+Math.sin(r.time*35)*8);c.lineTo(5,0);c.fill();c.restore();}
      c.shadowColor='#9f142e';c.shadowBlur=14;const armor=c.createLinearGradient(-30,-25,30,25);armor.addColorStop(0,'#b52e48');armor.addColorStop(.45,'#230610');armor.addColorStop(1,'#6e1228');c.fillStyle=armor;c.strokeStyle='#df5268';c.lineWidth=1.3;
      c.beginPath();c.moveTo(0,-31);c.bezierCurveTo(8,-13,15,-9,30,-25);c.lineTo(36,19);c.lineTo(22,11);c.lineTo(13,22);c.lineTo(0,14);c.lineTo(-13,22);c.lineTo(-22,11);c.lineTo(-36,19);c.lineTo(-30,-25);c.bezierCurveTo(-15,-9,-8,-13,0,-31);c.closePath();c.fill();c.stroke();c.shadowBlur=0;
      c.strokeStyle='#f07486';for(const side of [-1,1]){c.beginPath();c.moveTo(side*29,-15);c.lineTo(side*24,5);c.lineTo(side*15,12);c.stroke();}
      if(this.ship.complete&&this.ship.naturalWidth){if(!this.redSkull){this.redSkull=document.createElement('canvas');this.redSkull.width=this.ship.naturalWidth;this.redSkull.height=this.ship.naturalHeight;const ink=this.redSkull.getContext('2d');ink.drawImage(this.ship,0,0,this.redSkull.width,this.redSkull.height);ink.globalCompositeOperation='source-in';ink.fillStyle='#d34158';ink.fillRect(0,0,this.redSkull.width,this.redSkull.height);}c.drawImage(this.redSkull,-16,-15,32,32*this.ship.naturalHeight/this.ship.naturalWidth);}
      if(p.shield>0){c.strokeStyle=`rgba(243,83,115,${.3+Math.sin(r.time*12)*.2})`;c.beginPath();c.ellipse(0,0,35,32,0,0,Math.PI*2);c.stroke();}c.restore();
    }
    if(r.intermission>0){c.textAlign='center';c.fillStyle='#f4f1eb';c.font='600 22px Switzer, sans-serif';c.fillText(this.tr(`LEVEL ${r.wave}`,`موج ${this.n(r.wave)}`),240,(this.top+this.bottom)/2);}
    c.restore();
  }
};

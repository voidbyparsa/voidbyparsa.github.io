// Original VOID arcade simulation: queued assaults, four-stage cycles and scored upgrades.
export class VoidRun {
  static campaign(){
    const sectors=[['The Threshold','آستانه'],['Blood Orchard','باغ خون'],['Hollow Cathedral','کلیسای تهی'],['Bone Archive','بایگانی استخوان'],['Black Current','جریان سیاه'],['Ashen Crown','تاج خاکستر'],['Dream Rot','پوسیدگی رویا'],['Crimson Engine','ماشین خونین'],['Last Eclipse','آخرین کسوف'],['Heart of VOID','قلب خلأ']];
    const forms=[['Riftkeeper','نگهبان شکاف','Lane rupture'],['Choir','هم‌سرایان','Rotating spiral and shield'],['Reaper','دروگر','Telegraphed charge'],['Sporeheart','قلب هاگ','Dormant spores that wake and seek'],['Mirror Warden','نگهبان آینه','Alternating twin volleys']];
    return Array.from({length:50},(_,i)=>{const n=i+1,sector=Math.floor(i/5),form=i%5;return {number:n,level:n*4,sector:sector+1,sectorName:sectors[sector][0],sectorFa:sectors[sector][1],name:n===50?'The Last Heart':forms[form][0]+' of '+sectors[sector][0],fa:n===50?'آخرین قلب':forms[form][1]+' · '+sectors[sector][1],ability:form,power:forms[form][2],hp:3*Math.round(900*(1+.22*i+.018*i*i)),phases:n<6?1:n<16?2:3,escorts:n<=5?0:Math.min(6,2+Math.floor((n-6)/2)),shotSpeed:Math.min(225,135+n*4),attackScale:Math.min(1.6,1+i*.025),reward:2500+n*500};});
  }
  static rarity(id){return ['drone','leech','spread','surge'].includes(id)?3:['piercing','blast','ricochet','critical','frost','bounty'].includes(id)?2:1;}
  constructor({height=850,top=120,bottom=760,random=Math.random}={}){
    Object.assign(this,{height,top,bottom,random});this.player={x:240,target:240,y:bottom,hp:5,maxHp:5,shield:3.5};
    this.score=0;this.peakScore=0;this.curseStacks=0;this.flawlessStreak=0;this.perfectionStacks=0;this.wave=0;this.time=0;this.kills=0;this.boost=0;this.over=false;this.shop=false;this.events=[];this.effects=[];
    this.bossesCleared=0;this.completed=false;this.combo=0;this.comboClock=0;this.levelHits=0;this.dashCooldown=0;this.dashTime=0;this.lastDirection=1;
    this.upgrades={rapid:0,power:0,speed:0,spread:0,bounty:0,piercing:0,blast:0,ricochet:0,critical:0,frost:0,drone:0,leech:0};this.nextWave();
  }
  nextWave(){
    this.shop=false;this.currentOffers=null;this.wave++;this.levelHits=0;this.battleWave=1;this.wavesPerLevel=5;this.waveTime=0;this.intermission=1.2;this.fire=.15;this.bullets=[];this.hostile=[];this.beams=[];this.enemies=[];this.player.shield=Math.max(2,this.player.shield);
    this.cycle=Math.floor((this.wave-1)/4)+1;this.bossStage=this.wave%4===0;
    this.bossProfile=this.bossStage?VoidRun.campaign()[this.cycle-1]:null;if(this.bossStage){this.player.hp=Math.min(this.player.maxHp,this.player.hp+1);this.player.shield=Math.max(4,this.player.shield);const maxHp=this.enemyHealth(this.bossProfile.hp);this.enemies.push({x:240,y:this.top+60,homeX:240,homeY:this.top+60,hp:maxHp,maxHp,boss:true,kind:3,visible:true,phase:0,attackTimer:2,ability:this.bossProfile.ability,form:1,profile:this.bossProfile,shielded:false});}
    if(!this.bossStage)this.spawnAssaultWave();else if(this.cycle>5)this.spawnMinions(this.bossProfile.escorts,4);this.levelTotal=this.enemies.length;this.waveKillStart=this.kills;
    this.events.push({type:'wave',value:this.wave,boss:this.bossStage});
  }
  spawnMinions(count,delay=1.5){const formation=(Math.floor((this.cycle-1)/5)+this.battleWave-1)%5;for(let i=0;i<count;i++)this.enemies.push({x:-60,y:this.top-60,homeX:formation===0?240+(i-(count-1)/2)*55:formation===1?(i%2?375:105):formation===3?240+Math.sin((i+1)/(count+1)*Math.PI*2)*145:formation===4?240+(i%3-1)*90:70+(i%6)*68,homeY:this.top+45+(formation===3?Math.cos((i+1)/(count+1)*Math.PI*2)*25:(i%3)*20),hp:this.enemyHealth(2*(12+Math.floor((this.wave-1)/2)*3)),maxHp:this.enemyHealth(2*(12+Math.floor((this.wave-1)/2)*3)),kind:(i+this.wave)%3,entry:delay+i*Math.max(.5,.85-(this.cycle-1)*.008),side:i%2?1:-1,visible:false,dive:false,t:0});}
  spawnAssaultWave(){this.enemies=[];this.hostile=[];this.bullets=[];this.beams=[];this.waveTime=0;this.intermission=1.5;this.spawnMinions(Math.min(8,2+Math.floor((this.wave-1)/2)));this.levelTotal=this.enemies.length;this.waveKillStart=this.kills;this.events.push({type:'assault',value:this.battleWave,level:this.wave});}
  upgradeCap(id,base){const maximum={rapid:10,power:10,speed:6,spread:3,piercing:8,blast:8,ricochet:8,critical:8,frost:8,drone:5,leech:6};return Math.min(maximum[id]||base,base+Math.floor(this.bossesCleared/5));}
  catalog(){return [
      {id:'surge',name:'Blood surge',fa:'خروش خون',description:'Begin the next stage in overdrive; +2 seconds per rank.',detail:'مرحلهٔ بعد با قدرت مضاعف؛ هر رتبه ۲ ثانیه بیشتر.',base:450},
      {id:'piercing',name:'Piercing',fa:'نفوذ',description:'Pass through one more enemy per rank. Long crimson lances.',detail:'هر رتبه: عبور از یک دشمن بیشتر؛ نیزه‌های سرخ.',base:700,max:5},
      {id:'blast',name:'Rupture',fa:'انفجار',description:'Impacts damage nearby enemies; radius grows per rank.',detail:'ضربه به دشمنان نزدیک هم آسیب می‌زند؛ شعاع بیشتر در هر رتبه.',base:900,max:4},
      {id:'ricochet',name:'Ricochet',fa:'کمانه',description:'Bounce toward another target once per rank.',detail:'هر رتبه: یک کمانه به سوی هدف دیگر.',base:800,max:4},
      {id:'critical',name:'Deathmark',fa:'نشان مرگ',description:'+10% chance per rank for triple damage. White-hot impacts.',detail:'هر رتبه: ۱۰٪ شانس ضربهٔ سه‌برابر با درخشش سفید.',base:650,max:5},
      {id:'frost',name:'Stasis venom',fa:'زهر سکون',description:'Hits slow enemies; duration grows per rank.',detail:'ضربه دشمن را کند می‌کند؛ هر رتبه مدت بیشتر.',base:600,max:4},
      {id:'drone',name:'Orbiting orbs',fa:'گوی‌های مداری',description:'Add a floating orb that orbits your ship and fires straight shots.',detail:'هر رتبه یک گوی شناور دور سفینه با شلیک مستقل اضافه می‌کند.',base:1200,max:3},
      {id:'leech',name:'Blood siphon',fa:'مکندهٔ خون',description:'Heal after kills: 18 / rank kills per life.',detail:'با شکار جان بگیر: هر ۱۸ تقسیم بر رتبه شکار.',base:1000,max:4},
      {id:'rapid',name:'Sanguine accelerator',fa:'شتاب‌دهندهٔ خونین',description:'Fire 20% faster per graft.',detail:'هر ارتقا: ۲۰٪ شلیک سریع‌تر.',base:350,max:5},
      {id:'power',name:'Bonebreaker rounds',fa:'گلوله‌های استخوان‌شکن',description:'+8 damage per shot (base damage: 16).',detail:'۸ واحد قدرت بیشتر برای هر شلیک (قدرت پایه: ۱۶).',base:550,max:5},
      {id:'spread',name:'Splitfang array',fa:'آرایهٔ دوشاخه',description:'Add two angled weapons.',detail:'دو سلاح زاویه‌دار اضافه می‌کند.',base:800,max:2},
      {id:'speed',name:'Reaper thrusters',fa:'پیشرانهٔ دروگر',description:'Faster steering and response.',detail:'هدایت و واکنش سریع‌تر.',base:250,max:3},
      {id:'repair',name:'Living hull repair',fa:'ترمیم بدنهٔ زنده',description:'Restore lives equal to rank, up to maximum hull.',detail:'به اندازهٔ رتبه جان می‌گیری؛ تا ظرفیت بدنه.',base:300},
      {id:'hull',name:'Carapace graft',fa:'پیوند زره',description:'+1 maximum life and repair.',detail:'یک جان به ظرفیت و جان فعلی اضافه می‌کند.',base:650},
      {id:'shield',name:'Blood ward',fa:'سپر خون',description:'10 seconds of protection; +2 seconds per rank.',detail:'۱۰ ثانیه محافظت؛ هر رتبه ۲ ثانیه بیشتر.',base:400,max:5},
      {id:'bounty',name:'Predator contract',fa:'قرارداد شکارچی',description:'Earn 10% more per kill.',detail:'۱۰٪ امتیاز بیشتر برای هر شکار.',base:600}
    ];}
  offers(){
    if(this.currentOffers)return this.currentOffers;
    const pool=this.catalog().filter(o=>(!o.max||(this.upgrades[o.id]||0)<this.upgradeCap(o.id,o.max))&&(o.id!=='repair'||this.player.hp<this.player.maxHp)&&(o.id!=='hull'||this.player.maxHp<8));
    const priced=pool.map(o=>({...o,rank:(this.upgrades[o.id]||0)+1,tier:VoidRun.rarity(o.id),price:Math.max(75,Math.round(o.base*.4*(1+(this.upgrades[o.id]||0)*.2)/25)*25)}));
    const chosen=[];for(let i=0;i<2;i++){let candidates=priced.filter(o=>!chosen.some(c=>c.id===o.id));if(i===1&&!chosen.some(o=>o.price<=this.score)){const affordable=candidates.filter(o=>o.price<=this.score);if(affordable.length)candidates=affordable;}const weights=candidates.map(o=>{const tierWeight=this.cycle<6?[.6,.33,.07]:this.cycle<21?[.45,.4,.15]:[.35,.43,.22];return tierWeight[o.tier-1]/Math.max(1,candidates.filter(c=>c.tier===o.tier).length);});let pick=this.random()*weights.reduce((a,b)=>a+b,0),index=0;for(;index<weights.length-1;index++){pick-=weights[index];if(pick<=0)break;}chosen.push(candidates[index]);}return this.currentOffers=chosen;
  }
  buy(offer){
    if(!this.shop)return false;
    if(offer){const selected=this.offers().find(o=>o.id===offer.id&&o.price===offer.price);if(!selected||selected.price>this.score)return false;this.score-=selected.price;
      if(['repair','hull','shield'].includes(selected.id))this.upgrades[selected.id]=(this.upgrades[selected.id]||0)+1;
      if(selected.id==='repair')this.player.hp=Math.min(this.player.maxHp,this.player.hp+(this.upgrades.repair||1));
      else if(selected.id==='hull'){this.player.maxHp++;this.player.hp++;}
      else if(selected.id==='surge'){this.upgrades.surge=(this.upgrades.surge||0)+1;this.boost=6+this.upgrades.surge*2;}
      else if(selected.id==='shield')this.player.shield=10+2*(this.upgrades.shield-1);
      else this.upgrades[selected.id]++;this.burst(this.player.x,this.player.y,'#ff8297',35);
    }
    this.nextWave();return true;
  }
  dash(direction=this.lastDirection){if(this.over||this.shop||this.dashCooldown>0)return false;this.dashCooldown=5;this.dashTime=.2;this.dashDirection=direction||1;this.player.shield=Math.max(.5,this.player.shield);this.burst(this.player.x,this.player.y,'#e78a9c',12);return true;}
  damageMultiplier(){return Math.pow(.1,this.curseStacks);}
  curseBossKill(enemy){if(!enemy.boss||this.waveTime<=0||this.waveTime>=3)return;this.curseStacks++;this.events.push({type:'curse'});}
  healthScale(){this.peakScore=Math.max(this.peakScore,this.score);return Math.min(2.5,1+Math.log1p(this.peakScore/10000)*.15);}
  enemyDamage(){return Math.pow(1.3,this.perfectionStacks);}
  enemyHealth(base){return Math.round(base*this.healthScale()*Math.pow(1.3,this.perfectionStacks));}
  queueFakeCurse(){if(!this.events.some(e=>e.type==='curse')&&this.random()<.05)this.events.push({type:'false-curse'});}
  recordLevelClear(){if(this.levelHits===0){this.flawlessStreak++;if(this.flawlessStreak===2){this.perfectionStacks++;this.flawlessStreak=0;}}else this.flawlessStreak=0;}
  isCheckpointLevel(){return this.wave===1||(this.wave-1)%12===0;}
  checkpoint(){this.healthScale();return {version:4,peakScore:this.peakScore,curseStacks:this.curseStacks,flawlessStreak:this.flawlessStreak,perfectionStacks:this.perfectionStacks,level:this.wave,score:this.score,player:{hp:this.player.hp,maxHp:this.player.maxHp},active:{boost:this.boost,shield:this.player.shield},upgrades:{...this.upgrades},bossesCleared:this.bossesCleared};}
  restore(data){if(data?.version!==4||!Number.isInteger(data.level)||data.level<1||data.level>200||!Number.isSafeInteger(data.score)||data.score<0||data.score>1e9||!Number.isInteger(data.player?.maxHp)||data.player.maxHp<5||data.player.maxHp>8||!Number.isFinite(data.player.hp)||data.player.hp<1||data.player.hp>data.player.maxHp)return false;
    const perfect=data.perfectionStacks??0,streak=data.flawlessStreak??0;if(!Number.isInteger(perfect)||perfect<0||perfect>100||!Number.isInteger(streak)||streak<0||streak>1)return false;
    const stacks=data.curseStacks??(data.cursed?1:0);if(!Number.isInteger(stacks)||stacks<0||stacks>50)return false;
    const peak=data.peakScore??data.score;if(!Number.isSafeInteger(peak)||peak<data.score||peak>1e9)return false;
    const boost=data.active?.boost??0,shield=data.active?.shield??3.5;if(!Number.isFinite(boost)||boost<0||boost>410||!Number.isFinite(shield)||shield<0||shield>30)return false;
    const upgrades={...this.upgrades};for(const id of Object.keys({...upgrades,surge:0,repair:0,hull:0,shield:0})){const value=data.upgrades?.[id]||0;const caps={rapid:10,power:10,speed:6,spread:3,piercing:8,blast:8,ricochet:8,critical:8,frost:8,drone:5,leech:6,hull:3,shield:5};if(!Number.isInteger(value)||value<0||value>(caps[id]||200))return false;upgrades[id]=value;}this.upgrades=upgrades;this.score=data.score;this.peakScore=peak;this.curseStacks=stacks;this.perfectionStacks=perfect;this.flawlessStreak=streak;this.player.hp=data.player.hp;this.player.maxHp=data.player.maxHp;this.bossesCleared=Math.floor((data.level-1)/4);this.wave=data.level-1;this.nextWave();this.player.hp=data.player.hp;this.boost=boost;this.player.shield=shield;return true;}
  burst(x,y,color='#b52d42',count=15){for(let i=0;i<count;i++){const a=this.random()*Math.PI*2,v=35+this.random()*150;this.effects.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.45+this.random()*.4,color});}}
  strike(e,damage){if(e.hp<=0||e.shielded)return;e.hp-=damage;e.flash=.1;if(e.hp>0)return;this.curseBossKill(e);
    this.combo=this.comboClock>0?Math.min(5,this.combo+1):1;this.comboClock=3;this.score+=Math.round((e.boss?this.bossProfile.reward:e.dive?200:150)*(1+this.upgrades.bounty*.1)*(1+(this.combo-1)*.05));this.peakScore=Math.max(this.peakScore,this.score);this.kills++;this.burst(e.x,e.y,e.boss?'#cf394d':'#921d34',e.boss?40:14);if(this.upgrades.bounty)this.burst(e.x,e.y,'#e7aa7b',6);this.events.push({type:'kill',score:this.score});if(this.upgrades.leech&&this.kills%Math.max(3,Math.floor(18/this.upgrades.leech))===0){this.player.hp=Math.min(this.player.maxHp,this.player.hp+1);this.burst(this.player.x,this.player.y,'#ffb3c4',22);}}
  hit(){if(this.player.shield>0||this.over)return;this.player.hp=Math.max(0,this.player.hp-this.enemyDamage());this.levelHits++;this.player.shield=2.2;this.hostile=[];this.burst(this.player.x,this.player.y,'#bb3145',25);this.events.push({type:'hit',value:this.player.hp});if(this.player.hp<=0){this.over=true;this.events.push({type:'over',score:this.score});}}
  bossAttack(e,dt){
    e.phase+=dt;e.attackTimer-=dt;const fraction=e.hp/e.maxHp,nextForm=e.profile.phases>=3&&fraction<.25?3:e.profile.phases>=2&&fraction<.6?2:1;if(nextForm>e.form){e.form=nextForm;e.attackTimer=Math.max(e.attackTimer,1.5);this.events.push({type:'phase',value:e.form});}
    e.shielded=e.ability===1&&e.phase%9<.8;
    if(e.ability===2){const t=e.phase%8;if(t<.9){e.warningX=this.player.x;}if(t>=.9&&t<2.8){e.x+=(e.warningX-e.x)*(1-Math.exp(-dt*5));e.y=this.top+60+Math.sin((t-.9)/1.9*Math.PI)*(this.bottom-this.top-110);}else{e.x=240+Math.sin(e.phase*.65)*145;e.y=this.top+60;}e.warning=t<.9;}
    else{e.x=240+Math.sin(e.phase*.65)*145;e.y=this.top+60+Math.sin(e.phase)*12;}
    if(e.attackTimer<=0){e.attackTimer=(e.ability===1?1.6:2.1)/e.profile.attackScale/(1+(e.form-1)*.12);
      const speed=e.profile.shotSpeed,count=e.ability===1?5+Math.min(3,Math.floor(this.cycle/5)):4+Math.min(4,Math.floor(this.cycle/5)),aim=Math.atan2(this.player.y-e.y,this.player.x-e.x);
      for(let i=0;i<count;i++){const angle=e.ability===1?e.phase*(e.form%2?1:-1)*1.2+i/count*Math.PI*2:aim+(i-(count-1)/2)*.21;const x=e.x+(e.ability===4?(i%2?52:-52):0);this.hostile.push({x,y:e.y,vx:Math.cos(angle)*speed*(e.ability===3?.22:1),vy:Math.sin(angle)*speed*(e.ability===3?.22:1),mine:e.ability===3,age:0});}
      if(e.ability===0&&Math.floor(e.phase/2)%3===0){this.beams.push({x:this.player.x,age:0,width:20});this.events.push({type:'rift'});if(e.form>1)this.beams.push({x:Math.max(25,Math.min(455,this.player.x+(this.player.x>240?-75:75))),age:-.5,width:16});}
    }
  }
  update(dt,input=0){
    if(this.over||this.shop)return;dt=Math.max(0,Math.min(dt,.035));this.time+=dt;this.waveTime+=dt;this.comboClock=Math.max(0,this.comboClock-dt);if(!this.comboClock)this.combo=0;this.dashCooldown=Math.max(0,this.dashCooldown-dt);this.dashTime=Math.max(0,this.dashTime-dt);this.intermission=Math.max(0,this.intermission-dt);
    const p=this.player;if(input)this.lastDirection=input;if(this.dashTime>0)p.target+=this.dashDirection*950*dt;if(input)p.target+=input*(310+this.upgrades.speed*40)*dt;p.target=Math.max(24,Math.min(456,p.target));p.x+=(p.target-p.x)*(1-Math.exp(-(18+this.upgrades.speed*3)*dt));p.shield=Math.max(0,p.shield-dt);
    this.boost=Math.max(0,this.boost-dt);this.fire-=dt;
    if(this.fire<=0){this.fire=(this.boost>0?.13:.24)/(1+this.upgrades.rapid*.2);const guns=1+this.upgrades.spread*2;for(let i=0;i<guns;i++){const offset=i-(guns-1)/2;this.bullets.push({x:p.x+offset*7,y:p.y-24,vy:-650,vx:offset*65});}if(this.boost>0)this.bullets.push({x:p.x-12,y:p.y-22,vx:0,vy:-650},{x:p.x+12,y:p.y-22,vx:0,vy:-650});}
    if(this.upgrades.drone&&this.time>=(this.droneFire||0)){this.droneFire=this.time+.55;for(let i=0;i<this.upgrades.drone;i++)this.bullets.push({x:p.x+Math.cos(this.time*1.6+i*Math.PI*2/this.upgrades.drone)*52,y:p.y-16+Math.sin(this.time*1.6+i*Math.PI*2/this.upgrades.drone)*26-10,vx:0,vy:-650,drone:true});}
    for(const b of this.bullets){b.x+=(b.vx||0)*dt;b.y+=b.vy*dt;}
    for(const b of this.hostile){b.age=(b.age||0)+dt;if(b.mine&&b.age>1.8){b.mine=false;const angle=Math.atan2(p.y-b.y,p.x-b.x);b.vx=Math.cos(angle)*145;b.vy=Math.sin(angle)*145;}b.x+=b.vx*dt;b.y+=b.vy*dt;}
    for(const beam of this.beams){beam.age+=dt;if(beam.age>1&&beam.age<1.6&&Math.abs(p.x-beam.x)<beam.width/2+12)this.hit();}this.beams=this.beams.filter(b=>b.age<1.7);
    for(const f of this.effects){f.x+=f.vx*dt;f.y+=f.vy*dt;f.life-=dt;}this.effects=this.effects.filter(f=>f.life>0).slice(-180);
    for(const e of this.enemies){
      e.slow=Math.max(0,(e.slow||0)-dt);if(e.boss)this.bossAttack(e,e.slow>0?dt*.65:dt);
      else{
        if(e.slow>0)e.entry+=dt*.4;const age=this.waveTime-e.entry;e.visible=age>=0;if(!e.visible)continue;
        if(age<.7){const t=age/.7;e.x=(e.side<0?-50:530)+(e.homeX-(e.side<0?-50:530))*(1-Math.pow(1-t,3));e.y=this.top-35+(e.homeY-this.top+35)*t;e.dive=false;}
        else if(age<1.3){e.x=e.homeX+Math.sin(age*3)*6;e.y=e.homeY;e.dive=false;}
        else{const previousX=e.x,previousY=e.y,t=(age-1.3)*(.6+Math.min(this.cycle,12)*.035);if(!e.dive){e.aim=p.x;e.fromX=e.x;}e.dive=true;e.t=t;e.x=e.fromX+(e.aim-e.fromX)*Math.min(1,t)+Math.sin(t*(e.kind===1?9:5.5))*(e.kind===2?95:50);e.y=e.homeY+t*(this.bottom-this.top)*.7;
          e.vx=dt>0?(e.x-previousX)/dt:0;e.vy=dt>0?(e.y-previousY)/dt:0;if(e.y<p.y-35&&this.random()<dt*(2*Math.min(1.1,.35+this.cycle*.05))){const a=Math.atan2(p.y-e.y,p.x-e.x),speed=Math.min(210,115+this.cycle*8);this.hostile.push({x:e.x+Math.cos(a)*20,y:e.y+Math.sin(a)*20,vx:e.vx+Math.cos(a)*speed,vy:e.vy+Math.sin(a)*speed,sourceDive:true});}
          if(e.y>this.bottom+65){e.hp=0;e.escaped=true;e.visible=false;e.dive=false;this.events.push({type:'escaped'});continue;}
        }
      }
      for(const b of this.bullets){if(!b.dead&&Math.abs(b.x-e.x)<(e.boss?42:19)&&Math.abs(b.y-e.y)<(e.boss?30:16)){
        if(b.hits?.includes(e))continue;b.hits??=[];b.hits.push(e);if(e.shielded){b.dead=true;continue;}
        const critical=this.random()<this.upgrades.critical*.1,damage=(16+this.bossesCleared*1.5+this.upgrades.power*8)*(critical?3:1)*this.damageMultiplier();this.strike(e,damage);if(critical)this.burst(e.x,e.y,'#fff0ed',12);
        if(this.upgrades.frost){e.slow=.5+this.upgrades.frost*.65;this.burst(e.x,e.y,'#9b789f',4);}
        if(this.upgrades.blast){const radius=30+this.upgrades.blast*15;this.effects.push({x:e.x,y:e.y,vx:0,vy:0,life:.35,color:'#f34361',ring:radius});for(const other of this.enemies)if(other!==e&&other.visible&&Math.hypot(other.x-e.x,other.y-e.y)<radius)this.strike(other,damage*.6);}
        const target=this.enemies.filter(other=>other.visible&&other.hp>0&&!b.hits.includes(other)).sort((a,z)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(z.x-e.x,z.y-e.y))[0];
        if((b.bounces||0)<this.upgrades.ricochet&&target){b.bounces=(b.bounces||0)+1;const a=Math.atan2(target.y-b.y,target.x-b.x);b.vx=Math.cos(a)*650;b.vy=Math.sin(a)*650;this.effects.push({x:e.x,y:e.y,vx:0,vy:0,life:.2,color:'#ffb2b9',ring:12});}
        else b.dead=b.hits.length>this.upgrades.piercing;
        if(e.hp<=0)break;
      }}
      e.flash=Math.max(0,(e.flash||0)-dt);if(e.hp>0&&Math.abs(e.x-p.x)<(e.boss?45:26)&&Math.abs(e.y-p.y)<(e.boss?34:25))this.hit();
    }
    for(const b of this.hostile)if(Math.hypot(b.x-p.x,b.y-p.y)<17){b.dead=true;this.hit();}
    this.enemies=this.enemies.filter(e=>e.hp>0);this.bullets=this.bullets.filter(b=>!b.dead&&b.y>this.top-30&&b.y<this.height+30&&b.x>-20&&b.x<500);this.hostile=this.hostile.filter(b=>!b.dead&&b.y<this.height+30&&b.y>this.top-60&&b.x>-30&&b.x<510);
    if(!this.enemies.length&&!this.over){if(!this.bossStage&&this.battleWave<this.wavesPerLevel){this.score+=100;this.battleWave++;this.spawnAssaultWave();return;}this.hostile=[];this.bullets=[];this.beams=[];this.recordLevelClear();this.queueFakeCurse();const bonus=(this.bossStage?1200+this.cycle*200:250+this.wave*25)+(this.levelHits===0?150:0);if(this.bossStage)this.bossesCleared=this.cycle;this.score+=bonus;this.clearBonus=bonus;this.player.hp=Math.min(this.player.maxHp,this.player.hp+(this.bossStage?2:1));if(this.bossStage&&this.cycle===50){this.completed=true;this.over=true;this.events.push({type:'victory'});return;}this.shop=true;this.events.push({type:'shop',bonus});}
  }
}

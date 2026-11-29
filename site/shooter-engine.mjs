// Original arcade simulation. Kept separate from rendering and browser input.
export class VoidRun {
  constructor({height=850,top=120,bottom=760,random=Math.random}={}) {
    this.height=height;this.top=top;this.bottom=bottom;this.random=random;
    this.player={x:240,target:240,y:bottom,hp:3,shield:2};
    this.score=0;this.wave=0;this.time=0;this.fire=0;this.attack=2;
    this.bullets=[];this.hostile=[];this.enemies=[];this.effects=[];
    this.events=[];this.over=false;this.intermission=.8;this.boost=0;this.kills=0;
    this.nextWave();
  }
  nextWave() {
    this.wave++;this.intermission=1.1;this.attack=2.5;
    const rows=Math.min(5,2+Math.ceil(this.wave/2)),columns=6;
    for(let r=0;r<rows;r++)for(let c=0;c<columns;c++){
      this.enemies.push({x:65+c*70,y:this.top+40+r*38,homeX:65+c*70,homeY:this.top+40+r*38,phase:this.random()*6.28,hp:r===0&&this.wave>2?2:1,kind:r%3,dive:false,t:0});
    }
    if(this.wave%3===0)this.enemies.push({x:240,y:this.top+12,homeX:240,homeY:this.top+12,phase:0,hp:8+this.wave*2,kind:3,dive:false,t:0,boss:true});
    this.events.push({type:'wave',value:this.wave});
  }
  burst(x,y,color='#ef5368',count=13) {
    for(let i=0;i<count;i++){const a=this.random()*Math.PI*2,v=35+this.random()*130;this.effects.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.45+this.random()*.4,color});}
  }
  hit() {
    if(this.player.shield>0||this.over)return;
    this.player.hp--;this.player.shield=2.2;this.hostile=[];
    this.burst(this.player.x,this.player.y,'#e8d9ff',22);
    this.events.push({type:'hit',value:this.player.hp});
    if(this.player.hp<=0){this.over=true;this.events.push({type:'over',score:this.score});}
  }
  update(dt,input=0) {
    if(this.over)return;
    dt=Math.max(0,Math.min(dt,.035));this.time+=dt;
    const p=this.player;
    if(input)p.target+=input*310*dt;
    p.target=Math.max(23,Math.min(457,p.target));
    p.x+=(p.target-p.x)*(1-Math.exp(-18*dt));p.shield=Math.max(0,p.shield-dt);
    this.boost=Math.max(0,this.boost-dt);
    this.fire-=dt;
    if(this.fire<=0){
      this.fire=this.boost>0?.12:.22;
      for(const offset of this.boost>0?[-10,10]:[0])this.bullets.push({x:p.x+offset,y:p.y-23,vy:-650});
    }
    for(const b of this.bullets)b.y+=b.vy*dt;
    for(const b of this.hostile){b.x+=b.vx*dt;b.y+=b.vy*dt;}
    for(const f of this.effects){f.x+=f.vx*dt;f.y+=f.vy*dt;f.life-=dt;}
    this.effects=this.effects.filter(f=>f.life>0).slice(-160);
    this.intermission=Math.max(0,this.intermission-dt);this.attack-=dt;
    if(this.attack<=0&&this.enemies.length&&this.intermission===0){
      this.attack=Math.max(.48,1.7-this.wave*.10);
      const available=this.enemies.filter(e=>!e.dive),e=available[Math.floor(this.random()*available.length)];
      if(e){e.dive=true;e.t=0;e.fromX=e.x;e.fromY=e.y;e.aim=p.x;}
    }
    for(const e of this.enemies){
      if(e.dive){
        e.t+=dt*(.75+Math.min(this.wave,12)*.045);
        e.x=e.fromX+(e.aim-e.fromX)*Math.min(1,e.t)+Math.sin(e.t*5.5)*55;
        e.y=e.fromY+e.t*(this.bottom-this.top)*.66;
        if(e.y>this.bottom+55){e.dive=false;e.x=e.homeX;e.y=e.homeY;}
      }else{e.x=e.homeX+Math.sin(this.time*1.1+e.phase)*17;e.y=e.homeY+Math.sin(this.time*1.5+e.phase)*5;}
      if(this.intermission===0&&this.random()<dt*(.10+this.wave*.014)){
        const aim=Math.atan2(p.y-e.y,p.x-e.x),speed=160+Math.min(this.wave,14)*9;
        this.hostile.push({x:e.x,y:e.y,vx:Math.cos(aim)*speed,vy:Math.sin(aim)*speed});
      }
      for(const b of this.bullets){
        if(!b.dead&&Math.abs(b.x-e.x)<(e.boss?36:19)&&Math.abs(b.y-e.y)<(e.boss?23:16)){
          b.dead=true;e.hp--;
          if(e.hp<=0){this.score+=e.boss?600:e.dive?150:100;this.kills++;this.burst(e.x,e.y,e.kind===1?'#dfb3ff':'#ff667f',e.boss?30:12);this.events.push({type:'kill',score:this.score});if(this.kills%10===0){this.boost=5;this.events.push({type:'boost'});}break;}
        }
      }
      if(e.hp>0&&Math.abs(e.x-p.x)<27&&Math.abs(e.y-p.y)<26)this.hit();
    }
    for(const b of this.hostile)if(Math.hypot(b.x-p.x,b.y-p.y)<18){b.dead=true;this.hit();}
    this.enemies=this.enemies.filter(e=>e.hp>0);
    this.bullets=this.bullets.filter(b=>!b.dead&&b.y>this.top-30);
    this.hostile=this.hostile.filter(b=>!b.dead&&b.y<this.height+30&&b.x>-30&&b.x<510);
    if(!this.enemies.length&&!this.over){this.hostile=[];this.bullets=[];this.nextWave();}
  }
}

import assert from 'node:assert/strict';
import {VoidRun} from '../site/shooter-engine.mjs';
let seed=42;
const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
const make=()=>new VoidRun({height:850,top:120,bottom:760,random});

const movement=make();
for(let i=0;i<240;i++)movement.update(1/60,1);
assert(movement.player.x<=457&&movement.player.x>450,'Ship stays inside the right boundary');
for(let i=0;i<300;i++)movement.update(1/60,-1);
assert(movement.player.x>=23&&movement.player.x<30,'Ship stays inside the left boundary');
assert(movement.bullets.length>0,'Auto-fire produces live projectiles');

const collision=make();collision.enemies=[{x:240,y:200,homeX:240,homeY:200,phase:0,hp:1,kind:0,dive:false},{x:80,y:200,homeX:80,homeY:200,phase:0,hp:1,kind:0,dive:false}];
collision.bullets=[{x:240,y:205,vy:-650}];collision.update(1/60);
assert.equal(collision.score,100,'A hit awards points');assert.equal(collision.enemies.length,1,'Destroyed enemies leave the formation');
collision.enemies=[];collision.update(1/60);assert.equal(collision.wave,2,'Clearing a formation advances the wave');
collision.enemies=[];collision.update(1/60);assert(collision.enemies.some(e=>e.boss&&e.hp>1),'Every third wave includes a boss');

const damage=make();damage.player.shield=0;damage.hostile=[{x:240,y:760,vx:0,vy:0}];damage.update(1/60);
assert.equal(damage.player.hp,2);assert(damage.player.shield>2,'Damage grants temporary protection');
damage.hostile=[{x:240,y:760,vx:0,vy:0}];damage.update(1/60);assert.equal(damage.player.hp,2,'Protection prevents immediate repeat damage');
damage.player.hp=1;damage.player.shield=0;damage.hostile=[{x:240,y:760,vx:0,vy:0}];damage.update(1/60);
assert(damage.over);assert(damage.events.some(e=>e.type==='over'),'Last life ends the run');
const t=damage.time;damage.update(1/60);assert.equal(damage.time,t,'Finished runs stop simulating');

const session=make();let frames=0;
while(!session.over&&frames<60*180){session.update(1/60);frames++;}
assert(session.score>0,'An uninterrupted run can score');assert(session.over,'The enemy waves can end a run');
assert(session.effects.length<=160,'Particle count stays bounded');
console.log(`Shooter checks passed. Seeded idle run: ${session.score} points, wave ${session.wave}, ${(frames/60).toFixed(1)} seconds.`);

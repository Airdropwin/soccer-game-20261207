import {FIELD,MUD,PUDDLES} from './config.js';
export function surface(x,y){if(MUD.some(a=>x>a.x&&x<a.x+a.w&&y>a.y&&y<a.y+a.h))return .72;if(PUDDLES.some(a=>Math.hypot(x-a.x,y-a.y)<a.r))return 1.24;return .985;}
export function moveBall(world,dt){const b=world.ball;if(b.owner){b.x=b.owner.x+13;b.y=b.owner.y+5;b.vx=b.owner.vx;b.vy=b.owner.vy;return;}b.x+=b.vx*dt;b.y+=b.vy*dt;const drag=surface(b.x,b.y);b.vx*=Math.pow(.985*drag,dt*60);b.vy*=Math.pow(.985*drag,dt*60);b.z=Math.max(0,b.z+b.vz*dt);b.vz-=510*dt;if(b.z===0)b.vz=0;if(b.x<FIELD.left-18||b.x>FIELD.right+18){if(b.y>FIELD.goalTop&&b.y<FIELD.goalBottom){return b.x<FIELD.left?1:0;}b.vx*=-.72;b.x=Math.max(FIELD.left-17,Math.min(FIELD.right+17,b.x));}if(b.y<FIELD.top||b.y>FIELD.bottom)b.vy*=-.72;b.y=Math.max(FIELD.top,Math.min(FIELD.bottom,b.y));return -1;}
export function kick(world,from,target,power,loft=0){const b=world.ball;b.owner=null;b.x=from.x;b.y=from.y;b.vx=(target.x-from.x)*power;b.vy=(target.y-from.y)*power;b.vz=loft;b.z=4;}
export function collidePlayers(world){const b=world.ball;if(b.owner)return;for(const p of world.players)if(Math.hypot(p.x-b.x,p.y-b.y)<19&&b.z<20){b.owner=p;p.hasBall=true;break;}}
export function predictGoal(world){return moveBall(world,0);}
export function slowForSurface(world){const drag=surface(world.ball.x,world.ball.y);world.ball.vx*=drag;world.ball.vy*=drag;return drag;}

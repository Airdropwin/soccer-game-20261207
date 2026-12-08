import {FIELD} from './config.js';
const HOME=[[260,230],[370,335],[280,470],[480,255],[490,440]];
const AWAY=[[920,230],[810,335],[920,470],[720,250],[710,440]];
function player(x,y,team,index){return{x,y,vx:0,vy:0,team,index,stamina:100,hasBall:false,flash:0};}
export function createWorld(random){const players=[...HOME.map((p,i)=>player(...p,0,i)),...AWAY.map((p,i)=>player(...p,1,i))];return{random,players,ball:{x:600,y:349,vx:0,vy:0,z:0,vz:0,owner:0,trail:[]},score:[0,0],time:0,half:1,mode:'title',goalFlash:0,goalTeam:-1,selected:1,passes:0,shots:0,seeded:random()};}
export function resetWorld(world){const fresh=createWorld(world.random);Object.assign(world,fresh);world.mode='play';return world;}
export function nearest(world,team,x,y){let best=null,d=Infinity;for(const p of world.players)if(p.team===team){const n=Math.hypot(p.x-x,p.y-y);if(n<d){d=n;best=p;}}return best;}
export function giveBall(world,p){for(const q of world.players)q.hasBall=false;p.hasBall=true;world.ball.owner=p;world.ball.x=p.x+12;p.flash=.22;}
export function scoreGoal(world,team){world.score[team]++;world.goalTeam=team;world.goalFlash=2.8;world.mode='goal';world.ball.vx=world.ball.vy=0;world.ball.owner=null;}
export function keepInField(p){p.x=Math.max(FIELD.left+14,Math.min(FIELD.right-14,p.x));p.y=Math.max(FIELD.top+14,Math.min(FIELD.bottom-14,p.y));}
export function restartKickoff(world){world.ball.x=600;world.ball.y=349;world.ball.vx=world.ball.vy=0;world.ball.z=0;world.ball.owner=null;for(const p of world.players){p.hasBall=false;p.vx=p.vy=0;}giveBall(world,world.players[1]);}
export function setOwner(world,p){giveBall(world,p);world.ball.x=p.x+13;world.ball.y=p.y+5;return p;}

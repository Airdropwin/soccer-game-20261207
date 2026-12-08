export function drain(player,dt,sprinting){if(sprinting&&player.stamina>0)player.stamina=Math.max(0,player.stamina-25*dt);else player.stamina=Math.min(100,player.stamina+10*dt);return sprinting&&player.stamina>0?1.35:1;}
export function barColor(value){return value>55?'#b6e36b':value>25?'#ffd05a':'#ff6c54';}

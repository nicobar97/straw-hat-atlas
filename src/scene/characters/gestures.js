// Degrees relative to the sculpt. Positive arm lift brings a hanging hand forward.
// Timing, torso (pitch/yaw/roll), neck (pitch/yaw/roll), lead lift, opening angle,
// supporting lift. A gesture can also specify vertical travel in body heights.
function pose(seconds,torso,neck,lift,open,support,travel=0){
  return {seconds,torso,neck,lift,open,support,travel}
}
export const gestures={
  glare:pose(2.4,[4,-7,1],[9,17,-4],8,3,2),
  cut:pose(1.65,[6,19,-4],[-3,-14,2],44,9,5),
  wave:pose(2.25,[0,6,-5],[-5,9,6],54,42,6),
  bow:pose(2.9,[17,0,0],[12,0,0],-8,-4,-8),
  shake:pose(1.9,[0,5,0],[3,22,1],4,6,3),
  point:pose(2.1,[4,-12,2],[-2,17,0],62,5,0),
  laugh:pose(2.25,[-7,1,3],[-17,-2,4],24,18,19),
  aim:pose(2.8,[5,-15,2],[4,14,-5],51,3,23),
  bounce:pose(1.65,[-2,0,4],[-8,2,-3],13,19,17,.039),
  scan:pose(3.2,[1,11,0],[-4,27,-2],11,4,0),
  swim:pose(3,[3,12,5],[-6,18,3],26,25,-6),
  snap:pose(1.25,[9,-4,1],[17,-7,2],14,8,7),
  salute:pose(2.5,[-2,4,0],[4,4,1],72,17,0),
  brace:pose(2.15,[5,-8,3],[6,9,0],26,14,23),
  reach:pose(2.45,[6,-9,-3],[-8,11,5],48,11,17),
  recoil:pose(1.55,[-10,7,5],[-9,-13,2],26,20,20),
  glance:pose(2.1,[1,-5,2],[2,-25,-3],-3,4,4),
  flex:pose(2,[-4,4,1],[-6,-8,1],26,32,28),
  spread:pose(2.6,[-6,0,0],[-11,0,0],16,53,16),
  spin:pose(1.85,[2,34,-6],[2,22,-4],26,30,-8),
  sigh:pose(3.1,[6,0,-2],[14,2,3],-5,-3,-5),
  nod:pose(1.85,[3,0,0],[16,0,0],4,1,3),
  sniff:pose(1.95,[5,6,0],[15,11,-4],6,1,0),
  pounce:pose(1.4,[12,3,0],[-9,-4,1],55,19,53,.051),
  cast:pose(2.1,[3,14,5],[-9,-16,-7],57,24,12),
  roar:pose(2.2,[-9,0,-2],[-21,3,0],29,29,25),
  stomp:pose(1.7,[5,-3,6],[6,2,-4],-9,7,13,.018),
  dance:pose(2.3,[-2,10,9],[-8,-10,-11],33,37,8),
  tilt:pose(2.4,[1,3,-4],[2,7,-13],6,6,2),
  sway:pose(3,[0,-6,6],[1,8,5],11,10,-6),
  smile:pose(2.6,[-2,-3,-3],[-4,6,8],14,7,3),
  stalk:pose(2.9,[9,8,2],[8,-13,-2],3,7,-9),
  crouch:pose(1.95,[14,-5,0],[-8,4,1],-12,9,-8),
  swipe:pose(1.42,[4,-19,6],[3,13,-4],35,34,-7),
  jump:pose(1.7,[-4,3,2],[-12,0,4],32,39,20,.083),
  gasp:pose(1.65,[-6,-4,-3],[-14,-8,5],27,9,25),
  kick:pose(1.6,[-8,16,8],[6,-13,-4],-11,23,29),
  twist:pose(2.12,[1,-20,-3],[3,24,3],17,10,-7),
  strike:pose(1.35,[8,17,2],[-5,-12,0],60,6,-10),
  clap:pose(1.95,[2,0,0],[5,0,1],39,-22,39),
  thrust:pose(1.72,[10,-14,-2],[-6,14,0],53,2,-6),
  hook:pose(1.58,[4,21,-5],[2,-15,3],40,-12,17),
  chin:pose(2.6,[-5,2,1],[-15,5,1],1,6,2),
  lean:pose(2.7,[8,4,-6],[0,-6,4],9,4,-2),
  drum:pose(1.75,[4,9,-3],[10,-5,3],41,4,8),
  guard:pose(2.25,[3,12,1],[5,-16,0],32,-4,26),
  fire:pose(1.55,[-5,-9,-1],[-6,9,0],55,4,12),
  listen:pose(3,[3,7,4],[1,18,11],5,2,1),
  swing:pose(1.95,[6,-23,-5],[-3,14,5],42,28,11),
  float:pose(3.1,[-3,5,3],[-8,-6,-2],8,21,8,.057),
  whirl:pose(2,[4,-32,7],[-2,-17,4],23,38,21),
  dive:pose(2.15,[16,3,4],[9,-4,-5],-14,32,-14),
  stare:pose(3.25,[2,6,0],[5,-9,0],0,2,0),
  trot:pose(2,[4,3,3],[7,4,-2],15,3,-5,.022),
  peck:pose(1.52,[10,2,-2],[23,1,0],-5,6,-5),
  charge:pose(1.88,[13,6,-2],[6,-7,2],-13,12,19),
  grow:pose(2.65,[-5,0,0],[-9,0,0],21,25,21),
  flap:pose(2,[-3,0,-3],[-6,2,4],14,48,14,.034),
  cough:pose(1.84,[8,-2,0],[11,-4,0],26,-6,5),
  bite:pose(1.62,[7,4,1],[13,-6,4],39,-7,3),
  soar:pose(2.8,[-7,-9,5],[-11,11,-4],-7,44,-7,.068),
  grin:pose(2.26,[-4,7,3],[-8,10,6],13,10,7),
  smirk:pose(2.65,[-2,-7,4],[-6,12,-7],4,4,0),
  fade:pose(2.55,[5,-11,-4],[8,16,3],-4,-3,3),
  spring:pose(1.5,[-6,4,-1],[-7,-5,4],16,23,25,.071),
  pulse:pose(1.92,[-3,1,0],[-6,0,0],15,17,15),
  shout:pose(1.95,[8,0,1],[-15,3,-4],31,24,15),
  scuttle:pose(1.9,[3,-12,5],[6,10,4],7,15,12),
  flare:pose(2.05,[-7,7,-1],[-13,-5,1],41,47,38)
}

export const quick=new Set(['cut','strike','swipe','cast','fire','snap','thrust','hook','kick','pounce','swing'])
const alternate=new Set(['dance','shake','scan','swim','whirl','scuttle','sway'])
const repeat=new Set(['wave','laugh','sniff','drum','cough','flap','peck','bounce','clap','trot','pulse'])
// One asymmetric windup and release, or a pair of softer beats.
export function envelope(key,t){
  if(t<=0||t>=1)return 0
  const bell=u=>Math.sin(Math.PI*u)**2
  if(quick.has(key)){
    if(t<.4)return -.32*bell(t/.4)
    if(t>.79)return -.12*bell((t-.79)/.21)
    return bell((t-.4)/.39)
  }
  if(alternate.has(key))return t<.5?bell(t*2):-bell(t*2-1)
  if(repeat.has(key))return t<.52?bell(t/.52):.74*bell((t-.52)/.48)
  return bell(t)
}

import {sample,surface,sweep,form} from './crew/sculpt.js'
import {pi,sides} from './shapes.js'

export function coastLord(p,parts){
  const hide=0x947d6a,dark=0x49332b,ink=0x25191a,blue=0x75abc4,white=0xe0f3e7
  // Spine in the frontal plane. Carry the dorsal band around the outside bend.
  const path=[[.15,2.52,.04,.45],[.62,2.43,-.14,.49],[.84,1.77,-.28,.53],
    [.72,.88,-.32,.56],[.19,.54,-.27,.53],[-.61,.39,-.18,.39],
    [-1.17,.54,-.09,.24],[-1.33,1.15,0,.135],[-1.22,1.66,.08,.063],[-.85,1.97,.1,0]]
  function point(u,t,lift=0){
    const [x,y,z,r]=sample(path,t)
    const [a,b]=sample(path,Math.max(0,t-.001)),[c,d]=sample(path,Math.min(1,t+.001))
    const f=(r+lift)*Math.cos(u)/Math.hypot(c-a,d-b)
    return [x+(b-d)*f,y+.0207+(c-a)*f,z+(r+lift)*Math.sin(u)]
  }
  surface(p,hide,44,108,(u,t)=>point(2*pi*u,t))
  for(let i=0;i<24;i++){
    surface(p,i%2?white:blue,12,6,(u,v)=>point(u*.51+1.47,(i+v+.43*u)/25,.006),true)
  }
  for(let i=0;i<8;i++){
    surface(p,i%2?white:blue,12,6,(u,v)=>{
      const t=(i+v)/8
      const [x,y,z]=point(1.46,.75+.25*t)
      const w=Math.sin(pi*t*.87)*u
      return [x+.54*w,y+.32*w,z-.06*w]
    },true)
  }
  const h=parts(p.group('Head',.09,2.4507,.22))
  form(h,hide,[[-.46,0,.01],[-.37,.35,.37],[-.11,.52,.52],[.23,.51,.48],[.49,.34,.31],[.59,0,0]])
  h.ball(dark,0,.29,.358,.15,.171,.101).rotation.x=-.5
  h.ball(dark,0,-.17,.474,.49,.24,.14)
  form(h,hide,[[-.58,0,.01,0,.61],[-.54,.21,.23,0,.61],[-.39,.24,.29,0,.61],[-.32,.19,.22,0,.61]])
  h.ball(ink,0,-.328,.69,.25,.065,.222)
  h.ball(hide,0,-.185,.632,.247,.172,.291)
  h.ball(dark,0,-.076,.814,.142,.08,.088)
  for(const s of sides){
    h.ball(ink,s*.084,-.139,.902,.036,.012,.014).rotation.z=s*.48
    h.ball(ink,s*.153,.088,.503,.133,.056,.033).rotation.z=s*.79
    h.ball(0xc11920,s*.15,.084,.53,.077,.025,.016).rotation.z=s*.79
    h.ball(ink,s*.15,.084,.546,.009,.023,.005)
    sweep(h,dark,[[s*.026,.04,.552,.012],[s*.128,.184,.52,.046],[s*.263,.31,.405,.035],[s*.31,.442,.27,0]])
    sweep(h,hide,[[s*.18,-.21,.69,.082],[s*.32,-.091,.605,.104],[s*.45,.018,.411,.113],[s*.46,-.08,.242,.11]])
    sweep(h,hide,[[s*.132,-.46,.61,.087],[s*.283,-.324,.544,.088],[s*.434,-.146,.392,.097],[s*.471,-.062,.279,.057]])
    for(let i=0;i<6;i++){
      const t=i/5,x=s*(.222+.235*t),y=-.235+.255*t,z=.754-.306*t
      h.rod(0xfff3df,[x,y,z],[x+s*.018,y-.137,z+.03],.031,0)
      h.rod(0xfff3df,[x,y-.161,z-.006],[x+s*.014,y-.049,z+.038],.028,0)
    }
    for(let j=0;j<2;j++){
      const x=s*(.105+.065*j)
      h.rod(0xfff3df,[x,-.393,.862-.043*j],[x+s*.026,-.292-.032*(1-j),.909-.036*j],.032,0)
    }
  }
}

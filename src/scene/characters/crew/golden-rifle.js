import {shoulder} from './gears.js'
import {limb,fist,ink,surface} from './sculpt.js'

// Chapter 298, https://one-piece.com/anime/192/index.html
// The cast gold encloses the right hand, leaving the twisted arm exposed.
export function goldenRifle(p,parts,skin,skyStrike){
  const a=[-.51,5.36,0]
  const arm=shoulder(p,parts,-1,a)
  const length=skyStrike?4.95:4.7,radius=1.07
  // Local Y runs down the arm. Keep the casting rigid as the coil extends.
  const mount=arm.group('Golden Rifle',...a)
  mount.rotation.z=Math.PI/2
  const q=parts(mount)
  const reach=length-radius+.13
  const coil=q.group('Rolled arm')
  const rubber=parts(coil)
  const turns=skyStrike?6:5
  const tau=Math.PI*2
  // The centerline winds around the shot axis and tapers into both sockets.
  function spiral(u,t){
    const angle=u*tau,phase=t*turns*tau
    const tension=Math.min(1,t*9,(1-t)*9)
    const twist=.063*tension
    const r=.137+.068*Math.exp(-t*16)+.022*t+.019*Math.cos(angle-phase)
    return [twist*Math.sin(phase)+r*Math.sin(angle),t*reach,twist*Math.cos(phase)+r*Math.cos(angle)]
  }
  surface(rubber,skin,28,144,spiral)
  // Trace the inside of the fold so the winding reads in flat cel shading.
  surface(rubber,0xbc653c,3,144,(u,t)=>{
    const angle=t*turns+.5+(u-.5)*.064
    const [x,y,z]=spiral(angle,t)
    return [x+.004*Math.sin(angle*tau),y,z+.004*Math.cos(angle*tau)]
  },true)
  q.ball(skin,0,0,0,.224,.219,.213)
  const wrist=q.group('Rifle wrist',0,reach,0)
  const ball=parts(parts(wrist).group('Gold ball',0,radius-.13,0))
  function shell(u,t,offset=0){
    const angle=u*2*Math.PI,lat=(t-.5)*Math.PI
    const h=Math.cos(lat),y=Math.sin(lat),x=h*Math.sin(angle),z=h*Math.cos(angle)
    const r=radius+offset+.048*Math.sin(7*x+3*y)*Math.cos(6*z-5*y)+.024*Math.sin(11*z+4*x)
    return [r*x,r*y,r*z]
  }
  surface(ball,'gold',80,48,shell)
  // Narrow reflected streaks follow the irregular surface of the casting.
  for(const [u,t,w,h] of [[.66,.68,.054,.032],[.73,.65,.012,.02],[.13,.72,.041,.027],[.94,.58,.028,.017]]){
    surface(ball,0xffef99,24,5,(a,b)=>{
      const x=w*b*Math.cos(2*Math.PI*a)
      return shell(u+x,t+x*.47+h*b*Math.sin(2*Math.PI*a),.012)
    })
  }
  // Uneven lip where the molten gold set around the wrist.
  for(let i=0;i<9;i++){
    const angle=i*2*Math.PI/9
    ball.ball('gold',.205*Math.sin(angle),-radius+.035,.205*Math.cos(angle),.122,.13+.07*Math.cos(i*4),.117)
  }
  const b=[.51,5.36,0],elbow=[1.59,5.14,-.12],hand=[1.53,6.03,.04]
  const guard=shoulder(p,parts,1,b)
  limb(guard,skin,b,elbow,[[-.13,.14],[0,.21],[.5,.151],[1.08,.14]])
  limb(guard,skin,elbow,hand,[[-.08,.129],[.32,.155],[.86,.098],[1,.105]])
  limb(guard,ink,elbow,hand,[[.61,.144],[.83,.129]])
  fist(guard,parts,hand,skin,1.14,-.65)
}

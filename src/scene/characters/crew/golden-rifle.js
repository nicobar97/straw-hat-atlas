import {Vector3} from 'three'
import {shoulder} from './gears.js'
import {limb,fist,ink,surface} from './sculpt.js'

// Chapter 298, https://one-piece.com/anime/192/index.html
// The cast gold encloses the right hand, leaving the twisted arm exposed.
export function goldenRifle(p,parts,skin,skyStrike){
  const a=[-.51,5.36,0],center=skyStrike?[-2.92,8.35,3.04]:[-3.63,6.42,3.54]
  const arm=shoulder(p,parts,-1,a)
  const axis=new Vector3(...center).sub(new Vector3(...a))
  const length=axis.length(),radius=1.48
  const mount=arm.group('Golden Rifle',...a)
  mount.quaternion.setFromUnitVectors(new Vector3(0,1,0),axis.normalize())
  const q=parts(mount)
  const reach=length-radius+.18
  // A spiralling three-lobed cross-section narrows under tension.
  surface(q,skin,36,96,(u,t)=>{
    const angle=u*2*Math.PI
    const r=.11+.103*Math.exp(-t*9)+.032*t+.018*Math.sin(3*angle-18*t)
    return [r*Math.sin(angle),t*reach-.08,r*Math.cos(angle)]
  })
  q.ball(skin,0,0,0,.224,.219,.213)
  const ball=parts(q.group('Gold ball',0,length,0))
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
  const b=[.51,5.36,0],elbow=[1.31,4.93,-.42],hand=[1.02,4.47,.31]
  const guard=shoulder(p,parts,1,b)
  limb(guard,skin,b,elbow,[[-.13,.14],[0,.21],[.5,.151],[1.08,.14]])
  limb(guard,skin,elbow,hand,[[-.08,.129],[.32,.155],[.86,.098],[1,.105]])
  limb(guard,ink,elbow,hand,[[.61,.144],[.83,.129]])
  fist(guard,parts,hand,skin,1.14,-.65)
}

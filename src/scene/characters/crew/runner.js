import {emit} from '../effects.js'
import {surface,sweep} from './sculpt.js'

const tau=2*Math.PI

export function legWheel(p,parts,ratio){
  // Cancel the standing leg proportions outside the axle so it rolls true.
  const radius=1.55
  const axle=p.group('Axle',0,radius/ratio,0)
  axle.scale.set(1/1.116,1/ratio,1/1.116)
  const wheel=parts(parts(axle).group('Leg wheel'))
  // Round the shoulders of the wheel and spiral the grooves into each hub.
  function point(a,b,offset=0){
    const c=Math.cos(b),s=Math.sin(b)
    const groove=.034*c*Math.cos(32*b+.55*Math.sin(a)*c)
    const x=(.99+groove+offset)*s
    const r=(radius-.034+groove+offset)*c
    return [x,r*Math.sin(a),r*Math.cos(a)]
  }
  surface(wheel,0xffc478,80,160,(u,t)=>point(tau*u,Math.PI*(.5-t)))
  for(const side of [-1,1]){
    const curl=Array.from({length:57},(_,i)=>{
      const t=i/56
      return [...point(-tau*2.35*t,side*(1.55-.69*t),.008),.047*Math.sin(Math.PI*t)**.45]
    })
    sweep(wheel,0xe9984d,curl,8)
    for(let i=0;i<4;i++){
      const streak=Array.from({length:11},(_,j)=>{
        const a=i*2.4+j*.139
        return [...point(a,side*(i+.22)*Math.PI/16,.008),.019*Math.sin(Math.PI*j/10)]
      })
      sweep(wheel,0xffedb5,streak,6)
    }
  }
}

export function runTrail(p,parts){
  const trail=parts(p.group('Road dust'))
  for(let i=0;i<5;i++){
    const r=.18+i*.102,z=-.86-i*.45
    const puff=parts(trail.group('Dust puff',.12*Math.sin(i*4),.012,z))
    puff.ball(0xeee9df,0,r*.68,0,r,r*.68,r*1.35)
    puff.ball(0xfffcf4,-r*.38,r*1.18,0,r*.79,r*.93,r*.94)
    puff.ball(0xfff9ef,r*.47,r*.95,-r*.42,r*.7,r*.78,r*.78)
    const curl=Array.from({length:23},(_,j)=>{
      const a=j*.33,d=r*(.91-.035*j)
      return [-r*.89,1.18*r-d*Math.cos(a),d*Math.sin(a),r*(.192-.007*j)]
    })
    sweep(puff,0xffffff,curl,8)
    emit(trail,'dust',.18*Math.cos(i*2.39),r,-.9-i*.49,r*.56,.35,0xe2d8ca,0xfffcf6,[0,.25+i*.12,-.78])
  }
}

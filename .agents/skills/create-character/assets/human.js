// ATLAS_STUDY — replace this neutral study with the assigned design.
// Keep this marker until the identity and four-angle checks are complete.
import {pi,sides,shade} from '../shapes.js'
import {form,sweep,limb,fist,trousers,sample,surface,ink} from '../crew/sculpt.js'

const skin=0xf5b78d,hair=0x392239,coat=0x246079,trim=0xf2bd68
const hip=2.84,shoulder=4.33,headY=5.08

export default function build(p,parts){
  // Feet at zero. Change the hip, jacket hem and hand contacts together.
  trousers(p,parts,0x293144,{hip,spread:.41,lean:.038})
  const jacket=[[hip-.22,.48,.31],[hip-.18,.503,.344],[hip+.11,.446,.317],
    [3.36,.391,.283],[4.01,.552,.325],[shoulder,.632,.299],[4.49,.288,.217],[4.5,.01,.01]]
  form(p,coat,jacket)
  function cloth(t,a,lift){
    const [y,w,d]=sample(jacket,t)
    return [w*Math.sin(a),y,(d+lift)*Math.cos(a)]
  }
  p.drum(skin,0,4.58,0,.172,.204,.5,.9)
  p.drum(trim,0,hip+.05,0,.458,.468,.096,.706)
  p.box(ink,0,hip+.05,.336,.167,.119,.03)
  for(const s of sides){
    surface(p,trim,26,4,(u,t)=>cloth(.557+u*.285,s*u*(.613+.35*t),.012),true)
    const a=[s*.543,shoulder-.071,0]
    const b=[s*.814,3.614,s*.036]
    const hand=s<0?[-.748,2.966,.264]:[.442,3.197,.319]
    sweep(p,coat,[[s*.382,shoulder,.01,.156],[...a,.212],[...b,.174],[...hand,.113]],22)
    limb(p,trim,b,hand,[[.712,.145],[.785,.162],[.918,.147],[.93,.115]])
    fist(p,parts,hand,skin,1,-s*.352)
  }
  for(const t of [.34,.422,.496])p.ball(trim,...cloth(t,0,.009),.038,.038,.023)
  const head=p.group('Portrait',0,headY,.038)
  head.rotation.y=-.065
  paintHead(parts(head))
}

function paintHead(q){
  // Uniform Y spacing makes it possible to project both skin and ink with
  // one row lookup. Each row is [half width, depth radius, forward offset].
  const rows=[[.003,.003,.218],[.202,.222,.114],[.332,.323,.064],[.385,.37,.025],
    [.401,.4,.008],[.408,.407,0],[.408,.407,0],[.398,.388,0],[.372,.341,0],[.292,.29,0],[.004,.003,0]]
  // Measure from the bare skull. Move the anchors to match the subject.
  const crown=.55,chin=-.5,H=crown-chin
  const level=t=>crown-t*H
  const lid=level(.5),ear=level(.625),noseBase=level(.75),lip=level(.83)
  const tip=noseBase+.035
  const section=y=>sample(rows,(y-chin)/H)
  function front(x,y,lift=0){
    const [w,d,z]=section(y)
    const u=Math.min(1,Math.abs(x)/w)
    const nose=.078*Math.max(0,1-Math.abs(x)/.048)**1.4*
      Math.max(0,1-Math.abs(y-tip)/(y<tip ? tip-noseBase : lid-tip))
    return [x,y,z+d*Math.sqrt(1-u*u)*(1+.22*u*u)+nose+lift]
  }
  const skinSurface=surface(q,skin,128,88,(u,t)=>{
    const y=H*t+chin,[w,d,z]=section(y),a=u*2*pi,x=w*Math.sin(a)
    return Math.cos(a)>0?front(x,y):[x,y,z+d*Math.cos(a)]
  })
  skinSurface.name='Face surface'
  function stroke(color,r,points,lift=.003){
    const knots=Array.from({length:15},(_,i)=>{
      const t=i/14,[x,y]=sample(points,t)
      return [...front(x,y,lift),r*(.14+.86*Math.sin(pi*t)**.52)]
    })
    sweep(q,color,knots,8)
  }
  function oval(color,x,y,w,h,lift){
    surface(q,color,24,7,(u,t)=>front(x+w*Math.cos(u*pi),y+h*(2*t-1)*Math.sin(u*pi),lift),true)
  }
  for(const s of sides){
    q.ball(skin,s*.392,ear,0,.078,H/8,.069)
    q.line(shade(skin,.48),.007,[s*.412,ear+.051,.066],[s*.438,ear+.013,.056],[s*.4,ear-.053,.068])
    const upper=[[s*.073,lid-.065],[s*.155,lid-.007],[s*.243,lid+.004],[s*.298,lid-.023]]
    const lower=[[s*.073,lid-.065],[s*.155,lid-.107],[s*.243,lid-.089],[s*.298,lid-.023]]
    surface(q,0xfffcf8,32,8,(u,t)=>{
      const [x,y]=sample(upper,u)
      return front(x,y+(sample(lower,u)[1]-y)*t,.005)
    },true)
    const x=s*.175,y=lid-.055
    oval(ink,x,y,.044,.052,.009)
    oval(0x39888b,x,y-.003,.036,.044,.012)
    oval(ink,x,y+.004,.022,.035,.015)
    oval('white',x-.013,y+.021,.011,.012,.018)
    stroke(ink,.009,upper,.007)
    stroke(ink,.004,lower,.007)
    stroke(hair,.012,[[s*.055,lid+.02],[s*.171,lid+.076],[s*.313,lid+.067]])
  }
  stroke(0x7f4736,.004,[[-.007,tip+.103],[-.018,tip],[.008,noseBase+.008]])
  stroke(ink,.006,[[-.124,lip+.012],[-.035,lip-.002],[.066,lip+.004],[.143,lip+.034]])
  // Define a distinct hairline and mass before adding individual locks.
  q.ball(hair,0,.174,-.108,.461,.46,.437)
  q.ball(hair,0,-.038,-.207,.428,.442,.34)
  for(const s of sides){
    sweep(q,hair,[[s*.239,.328,.065,.132],[s*.373,.127,.144,.085],[s*.349,-.116,.188,.002]])
  }
  for(let i=-3;i<=3;i++){
    const x=i*.108,z=.436-.92*x*x
    sweep(q,hair,[[x*.4,.481,.127,.104],[x*.808,.352,z-.112,.125],
      [x,.226,z-.044,.084],[x-.064,.153+.041*Math.cos(i*3),z,.002]])
  }
}

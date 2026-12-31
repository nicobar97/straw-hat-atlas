import {chest,jacket} from './east-blue.js'
import {emperorPortrait} from './emperors.js'
import {joint,stance,form,sweep,limb,shoe,sash,skin,brass} from './sculpt.js'
import {sides,shade} from '../shapes.js'

export function shanks(parent,parts){
  const [legs,p]=stance(parent,parts,3.8,.85,1.07)
  const linen=0xfff4dd,pants=0x705256,cloak=0x171420,hair=0x901e2a
  for(const s of sides){
    const x=s*.754,z=s*.16
    shoe(legs,parts,x,z,s,skin,'sandal',1.14)
    limb(legs,skin,[x,.19,z],[s*.51,1.97,z],[[0,.121],[.29,.115],[.62,.171],[1,.149]])
    sweep(legs,pants,[[s*.21,3.9,0,.24],[s*.256,3.49,0,.319],[s*.34,2.77,z,.288],
      [s*.51,2.07,z,.264],[s*.53,1.879,z,.307],[s*.54,1.75,z,.26],[s*.54,1.73,z,.137]],28)
    for(let i=0;i<3;i++){
      const y=2.04+i*.55,a=s*(.505-i*.095),b=z*[1,1,.65][i]
      const point=(dx,dy)=>[a+dx-s*.17*dy,y+dy,b+Math.sqrt(.302**2-dx**2)-(i===2?z*1.35*dy:0)]
      for(let j=0;j<8;j++){
        const angle=j*Math.PI/4+.21*i,dx=Math.sin(angle),dy=Math.cos(angle)
        const r=j%2?.103:.166
        sweep(legs,0xd4bf88,[[...point(0,0),.018],[...point(dx*r*.62,dy*r*.62),.031],[...point(dx*r,dy*r),.003]],7)
      }
      legs.line(0x646037,.017,point(.103,.057),point(.171,.155),point(.145,.222))
    }
  }
  chest(p,skin,.59)
  jacket(p,linen,true)
  form(p,linen,[[3.84,.49,.39],[4.24,.474,.374],[4.61,.518,.39],[4.65,.546,.398],[4.77,.57,.398,0,0,.24],[5.16,.71,.39,0,0,.514],[5.44,.68,.365,0,0,.54]],{folds:9,ripple:.018})
  p.line(shade(linen,.71),.012,[0,3.89,.398],[-.024,4.22,.39],[.018,4.51,.403],[0,4.77,.407])
  for(const y of [4.1,4.36,4.62])p.ball(0x483a42,.046,y,.404,.037)
  sash(p,0xb51d31,3.88,.554,.408,-1)
  const elbow=[-.804,4.5,.178],hand=[-.807,3.415,.259]
  const arm=joint(p,parts,'Shoulder',-.46,5.42,0)
  sweep(arm,linen,[[-.46,5.42,0,.19],[-.649,5.31,.113,.237],[-.788,4.93,.132,.203],[...elbow,.238],[-.826,4.391,.206,.214]],24)
  limb(arm,skin,elbow,hand,[[0,.161],[.34,.174],[.82,.106],[1,.102]])
  limb(arm,linen,elbow,hand,[[.02,.224],[.1,.254],[.18,.214],[.225,.237],[.24,.17]])
  const palm=joint(arm,parts,'Hand',-.807,3.301,.261)
  palm.ball(skin,-.807,3.301,.261,.102,.168,.132)
  for(let i=0;i<4;i++){
    const z=.167+i*.058,y=3.054+.024*Math.abs(i-2)
    sweep(palm,skin,[[-.849,3.264,z,.039],[-.862,y,z,.031],[-.796,y-.039,z,.022]])
  }
  palm.rod(skin,[-.784,3.343,.334],[-.694,3.192,.371],.062,.037)
  form(p,cloak,[[.72,1.69,.784,0,-.653,1.11],[1.04,1.64,.8,0,-.61,1.12],
    [3.38,1.178,.664,0,-.26,1.09],[4.566,1.05,.546,0,-.073,1.1],
    [5.26,1.055,.565,0,0,.866],[5.534,.747,.446,0,0,.53],[5.737,.342,.308,0,0,.51],[5.94,.411,.321,0,0,.654]],
    {folds:14,ripple:.058,segments:96,distort:([x,y,z],a,t)=>[x+.34*(1-t)**2,y+.091*Math.sin(a*5)*(1-t),z]})
  form(p,cloak,[[5.47,.65,.421,0,-.061,.61],[5.782,.581,.425,0,-.072,.84],[6.033,.824,.53,0,-.175,.973]])
  const sword=p.group('Gryphon',-.609,3.963,.483),q=parts(sword)
  sword.rotation.z=.545
  sword.rotation.x=.018
  sword.scale.y=1.19
  sweep(q,0x15344a,[[.122,-2.889,0,.023],[.116,-2.811,0,.069],[.04,-1.62,0,.083],[0,0,0,.087]])
  q.drum(0x173b38,0,.386,0,.062,.062,.784)
  for(let i=0;i<9;i++)q.ring(0x30544b,0,.086*i,0,.062,.011,true).rotation.z=.21
  q.drum(brass,0,0,0,.197,.197,.063)
  q.line(brass,.041,[0,.779,0],[.213,.657,0],[.275,.194,0],[.136,0,0])
  q.ball(brass,0,.776,0,.084)
  const head=p.group('Head',0,6.128,.042),h=parts(head)
  head.scale.set(.51,.571,.543)
  head.rotation.x=.075
  emperorPortrait(h,{name:'Shanks',skin,hair,parts})
  h.ball(hair,0,.122,-.264,.704,.686,.532)
  for(const s of sides)for(let i=0;i<3;i++){
    const color=shade(hair,.58+i*.12)
    sweep(h,color,[[s*.012,.452,.659,.009],[s*(.169+i*.036),.604+i*.054,.641-i*.046,.018],[s*.462,.574+i*.04,.515-i*.073,.01],[s*.591,.431,.41,0]])
  }
  for(const s of sides)for(let i=0;i<9;i++){
    const a=i*.298
    sweep(h,i%3?hair:shade(hair,1.29),[[s*.054,.811,.216,.074],[s*.49,.618,.416-i*.091,.156],
      [s*.618*Math.cos(a),.177,.382-.944*Math.sin(a),.149],
      [s*.654*Math.cos(a),-.303-.027*i,.327-1.09*Math.sin(a),.077],
      [s*.636*Math.cos(a),-.591-.029*i,.309-1.04*Math.sin(a),0]])
  }
}

import {chest,jacket} from './east-blue.js'
import {emperorPortrait} from './emperors.js'
import {joint,stance,form,sweep,limb,fist,shoe,sash,ink,skin,brass} from './sculpt.js'
import {sides,shade} from '../shapes.js'

export function shanks(parent,parts){
  const [legs,p]=stance(parent,parts,3.8,.85,1.07)
  const linen=0xfff4dd,pants=0x735143,cloak=0x201e2c,hair=0x901e2a
  for(const s of sides){
    const x=s*.56,z=s*.16
    shoe(legs,parts,x,z,s,skin,'sandal',1.14)
    limb(legs,skin,[x,.19,z],[s*.41,1.97,z],[[0,.121],[.29,.115],[.62,.171],[1,.149]])
    sweep(legs,pants,[[s*.21,3.9,0,.24],[s*.256,3.49,0,.319],[s*.34,2.77,z,.288],
      [s*.41,2.07,z,.264],[s*.43,1.879,z,.307],[s*.44,1.75,z,.26],[s*.44,1.73,z,.137]],28)
    for(let i=0;i<5;i++){
      const y=1.86+i*.36,a=s*(.43-i*.036),b=z*Math.min(1,(3.55-y)/.83)
      for(const j of sides)legs.line(0xb89368,.019,[a-.18,y+.066*j,b+.221],[a,y-.063*j,b+.291],[a+.18,y+.066*j,b+.221])
    }
  }
  chest(p,skin,.59)
  jacket(p,linen,true)
  sash(p,0xb51d31,3.88,.554,.408,-1)
  const elbow=[-.878,4.52,.118],hand=[-.598,3.87,.558]
  const arm=joint(p,parts,'Shoulder',-.46,5.42,0)
  sweep(arm,linen,[[-.46,5.42,0,.19],[-.649,5.31,.113,.237],[-.788,4.93,.132,.203],[...elbow,.238],[-.826,4.391,.206,.214]],24)
  limb(arm,skin,elbow,hand,[[0,.161],[.34,.174],[.82,.106],[1,.102]])
  limb(arm,linen,elbow,hand,[[.02,.224],[.1,.254],[.18,.214],[.225,.237],[.24,.17]])
  fist(arm,parts,hand,skin,1.08,-.42)
  form(p,cloak,[[.72,1.69,.784,0,-.653,1.11],[1.04,1.64,.8,0,-.61,1.12],
    [3.38,1.178,.664,0,-.26,1.09],[4.566,1.05,.546,0,-.073,1.1],
    [5.26,1.055,.565,0,0,.866],[5.534,.747,.446,0,0,.53],[5.737,.342,.308,0,0,.51],[5.94,.411,.321,0,0,.654]],
    {folds:14,ripple:.058,segments:96,distort:([x,y,z],a,t)=>[x+.34*(1-t)**2,y+.091*Math.sin(a*5)*(1-t),z]})
  for(const s of sides){
    p.ball(brass,s*.263,5.566,.389,.072)
    p.line(shade(cloak,1.7),.018,[s*.249,5.914,.261],[s*.158,5.733,.296],[s*.267,5.55,.381])
  }
  p.line(brass,.019,[-.264,5.566,.392],[0,5.427,.414],[.264,5.566,.392])
  const sword=p.group('Gryphon',.528,3.93,.394),q=parts(sword)
  sword.rotation.z=.864
  sword.rotation.x=.377
  sweep(q,0x353544,[[.186,-2.889,0,.023],[.156,-2.811,0,.069],[.04,-1.62,0,.083],[0,0,0,.087]])
  q.drum(ink,0,.386,0,.062,.062,.784)
  for(let i=0;i<9;i++)q.ring(0x875446,0,.086*i,0,.062,.011,true).rotation.z=.21
  q.drum(brass,0,0,0,.197,.197,.063)
  q.line(brass,.041,[0,.779,0],[.213,.657,0],[.275,.194,0],[.136,0,0])
  q.ball(brass,0,.776,0,.084)
  const head=p.group('Head',0,6.192,.042),h=parts(head)
  head.scale.set(.626,.67,.626)
  head.rotation.y=-.146
  emperorPortrait(h,{name:'Shanks',skin,hair,parts})
  h.ball(hair,0,.122,-.264,.704,.686,.532)
  for(const s of sides)for(let i=0;i<9;i++){
    const a=i*.298
    sweep(h,i%3?hair:shade(hair,1.29),[[s*.054,.811,.216,.074],[s*.49,.618,.416-i*.091,.156],
      [s*.618*Math.cos(a),.177,.382-.944*Math.sin(a),.149],
      [s*.692*Math.cos(a),-.303-.027*i,.327-1.09*Math.sin(a),.077],
      [s*.761*Math.cos(a),-.439-.029*i,.309-1.04*Math.sin(a),0]])
  }
}

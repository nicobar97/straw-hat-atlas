import {form,sweep,stance,shoe,ink,sample,surface} from './sculpt.js'
import {face} from './faces.js'
import {pi,sides} from '../shapes.js'

const skin=0xffe6d9,red=0xa11b35,pink=0xe5a3c8,gold=0xd6aa46,white=0xf6f5f2

function portrait(h){
  face(h,'Robin',skin,({pen,oval,fill})=>{
    for(const s of sides){
      fill(white,(u,t)=>[s*(.047+.216*u),.023+.04*u+.049*Math.sin(pi*u)*(2*t-1)],.014)
      oval(0x413749,s*.151,.049,.043,.048,.023)
      oval(white,s*.147,.062,.012,.014,.028)
      pen(ink,.012,[[s*.048,.056],[s*.158,.107],[s*.246,.096],[s*.291,.121]],.032)
      pen(ink,.006,[[s*.047,.13],[s*.187,.197],[s*.262,.191]])
      for(let j=0;j<3;j++)pen(ink,.006,[[s*(.192+.023*j),.103],[s*(.218+.023*j),.134]])
    }
    pen(0x995956,.009,[[-.093,-.31],[0,-.294],[.073,-.303]])
  })
  h.ball(ink,0,.479,.155,.137,.098,.175)
  h.ball(ink,0,.209,-.146,.453,.399,.453)
  for(const s of sides){
    sweep(h,ink,[[s*.038,.511,.142,.104],[s*.292,.381,.201,.117],[s*.387,.033,.184,.076],[s*.416,-.432,.089,.056],[s*.463,-.944,.042,0]])
    h.ball(gold,s*.414,-.076,.248,.063,.071,.036)
    h.ring(gold,s*.433,-.283,.237,.097,.022).scale.y=1.872
    h.ball(gold,s*.439,-.481,.243,.047,.088,.034)
    h.ball(ink,s*.454,-.494,.276,.009)
  }
  form(h,ink,[[-3.638,.069,.027,0,-.794],[-2.989,.674,.143,0,-.729],[-1.331,.513,.159,0,-.579],[-.512,.467,.177,0,-.365],[.221,.408,.211,0,-.187]],{folds:18,ripple:.057})
}

function skirt(legs){
  const rows=[[.393,1.079,.811,-.031,.578],[1.974,.891,.635,-.026,.536],[3.607,.654,.489,0,.394],[4.171,.481,.337,0,.01]]
  const point=(u,t,lift=0)=>{
    const [y,w,d,z,g]=sample(rows,t),a=.573+g+(2*pi-2*g)*u
    return [(w+lift)*Math.sin(a),y,z+(d+lift)*Math.cos(a)]
  }
  surface(legs,red,72,48,point,true)
  surface(legs,0x514575,72,48,(u,t)=>point(u,t,-.009),true)
  for(const u of [.079,.33,.585,.845,.94])for(let i=0;i<4;i++){
    const v=.113+.229*i+(u>.9?.041:0)
    const petal=(a,r)=>point(u+Math.sin(a)*r*.059,v+Math.cos(a)*r*.064,.011)
    surface(legs,0x7aae48,52,5,(a,t)=>petal(a*2*pi,t*(1+.226*Math.cos(16*pi*a))))
    for(const [color,r,z] of [[white,.727,.015],[0xf09c8b,.465,.019]]){
      surface(legs,color,32,5,(a,t)=>point(u+.059*r*t*Math.sin(2*pi*a),v+.064*r*t*Math.cos(2*pi*a),z))
    }
    if(i<3)legs.line(0xeeb693,.016,...Array.from({length:13},(_,j)=>point(u+.039*Math.sin(pi*j/6),v+.019*j,.008)))
  }
}

export function hancock(parent,{parts}){
  const [legs,p]=stance(parent,parts,4.145,1,1)
  for(const s of sides){
    const x=s*.703
    shoe(legs,parts,x,0,s,red,'heel',1.104)
    sweep(legs,skin,[[x,.199,0,.101],[s*.565,1.103,.029,.147],[s*.488,2.073,.097,.121],[s*.326,3.257,.041,.218],[s*.221,4.147,0,.218]])
  }
  skirt(legs)
  for(const [color,f] of [[0xb7c4e0,.981],[white,1]]){
    const q=parts(p.group('Cloak'))
    q.parent.scale.set(f,1,f)
    form(q,color,[[.632,1.694,.965,0,-.448,1.115],[2.114,1.411,.824,0,-.399,1.141],[5.396,.828,.588,0,-.137,1.137],[6.073,.642,.443,0,-.116,1.028],[6.252,.297,.329,0,-.077,.885]],{folds:11,ripple:.046})
  }
  form(p,skin,[[3.947,.498,.343],[4.547,.308,.237],[5.087,.37,.31],[5.625,.565,.427],[5.922,.492,.322],[6.14,.186,.166],[6.406,.144,.151]])
  form(p,red,[[4.867,.378,.321],[5.167,.436,.369,0,0,.268],[5.614,.607,.478,0,0,.628],[5.943,.529,.368,0,0,.687],[6.031,.382,.314,0,0,.765]])
  for(let i=0;i<3;i++)p.drum(pink,0,4.038+i*.094,0,.568,.571,.116).scale.z=.716
  sweep(p,pink,[[.438,4.141,.186,.103],[.625,3.922,.119,.1],[.716,3.193,.226,.083],[.697,2.675,.274,0]])
  p.ball(gold,0,4.894,.331,.103,.119,.039)
  for(const s of sides){
    sweep(p,pink,[[0,4.893,.329,.037],[s*.251,5.396,.392,.052],[s*.355,5.728,.346,.044],[s*.259,6.039,.241,.045]])
    p.ball(gold,s*.551,6.048,0,.292,.061,.274)
    for(let i=0;i<10;i++){
      const a=i*pi/9
      p.rod(gold,[s*(.553+.276*Math.cos(a)),6.038,.248*Math.sin(a)],[s*(.572+.329*Math.cos(a)),5.855,.268*Math.sin(a)],.034)
    }
    const hand=s<0?[-.389,4.335,.333]:[.753,3.995,.138]
    const elbow=s<0?[-1.138,5.061,.167]:[.731,5.018,.211]
    const cuff=s<0?[-.687,4.657,.23]:[.744,4.407,.234]
    sweep(p,red,[[s*.513,5.873,.09,.144],[...elbow,.109],[...cuff,.112],[...hand,.076]])
    for(let i=0;i<4;i++){
      const v=cuff.map((n,k)=>n+(hand[k]-n)*i/4)
      p.ball(0xc87b8c,...v,.141-i*.008,.126,.127)
    }
    const [x,y,z]=hand
    p.ball(skin,x,y,z,.09,.099,.063)
    for(let i=0;i<4;i++)p.rod(skin,[x-.057+i*.038,y-.038,z+.032],[x-.057+i*.038+(s<0?.125:0),y-.184+.012*i,z+.062],.019,.011)
  }
  const h=p.group('Head',0,6.642,.066)
  h.scale.set(.727,.789,.743)
  h.rotation.y=.173
  portrait(parts(h))
}

import {seatedBonney} from './seated-bonney.js'
import {sides,around} from '../shapes.js'
import {joint,form,sweep,fist,shoe,ink,brass,mix} from './sculpt.js'
import {face} from './faces.js'
import {flameHair,vapor} from './gears.js'

const pink=0xf55c9a,cream=0xfff6ea,skin=0xffc49b,wine=0x9d2445
const mist=0xf5fbff

function portrait(q,key){
  const nika=key==='nika',old=key==='elder',child=key==='child'
  const hair=nika?mist:old?0xe7dce5:pink
  face(q,'Nami',skin,({pen,oval,fill})=>{
    for(const s of sides){
      const reflect=pts=>pts.map(([x,y])=>[x*s,y])
      const r=old?.041:child?.096:.076
      oval('white',s*.175,.003,.112,r)
      oval(ink,s*.168,.003,r*.686,r,.01)
      oval(nika?0xef4863:0x754054,s*.168,.002,r*.519,r*.859,.013)
      oval(ink,s*.168,.013,r*.313,r*.659,.016)
      oval('white',s*.152,.031,.013,.014,.021)
      pen(ink,.014,reflect([[.06,0],[.101,r*.81],[.188,r],[.267,r*.61],[.311,r*.96]]),.019)
      pen(nika?mist:0xa94462,nika?.023:.012,reflect(nika?[[.054,.126],[.186,.16],[.27,.138],[.265,.101],[.233,.114]]:[[.059,.114],[.176,.152],[.267,.128]]))
      if(old)for(let i=0;i<2;i++)pen(0x9c5e55,.006,reflect([[.109,-.066-.035*i],[.19,-.091-.034*i],[.27,-.071-.029*i]]))
    }
    pen(0x9c5e55,.006,[[-.032,-.177],[0,-.196],[.026,-.175]])
    if(nika){
      fill(0x672235,(u,t)=>[(u-.5)*.371,-.238-(.058+.14*t)*Math.sin(Math.PI*u)])
      fill('white',(u,t)=>[(u-.5)*.369,-.238-(.054+.055*t)*Math.sin(Math.PI*u)],.011)
      oval(0xff8182,0,-.385,.066,.023,.013)
    }else{
      pen(wine,.012,[[-.124,-.313],[0,old?-.293:-.349],[.124,-.311]])
      pen(0xdb6680,.009,[[-.057,-.356],[0,-.37],[.062,-.35]])
    }
    oval(brass,.226,-.108,.019,.019,.018)
  })
  q.ball(hair,0,.187,-.157,.445,.424,.361)
  if(nika)flameHair(q,'g5')
  else if(old)q.ball(hair,0,.421,-.454,.268)
  else{
    q.ball(wine,0,.421,-.061,.509,.312,.493)
    q.ball(0x6a3641,0,.299,.371,.431,.049,.289)
    q.ring(brass,0,.466,.437,.102,.017)
    for(const s of sides)q.ball(0xf9a8b7,s*.296,.498,.319,.099,.12,.038).rotation.z=s*.474
  }
  for(const s of sides){
    q.ring(brass,s*.402,-.189,.079,.065,.016)
    const length=old?.69:child?1.19:1.756
    for(let i=0;i<5;i++){
      const x=s*(.059+i*.084),z=-.346+i*.056
      sweep(q,hair,[[x,.239,z,.129],[x*1.13,-.145,z-.078,.14],
        [x*1.44,-length*.63,z-.324,.143],[x*1.58,-length*.84,z-.364,.117],
        [x*1.88,-length+.111*Math.sin(i),z-.287,0]])
    }
    sweep(q,hair,[[s*.21,.336,.192,.088],[s*.36,.134,.167,.084],
      [s*.39,-.311,.121,.072],[s*.437,-length*.71,.244,.056],[s*.387,-length*.898,.304,0]])
  }
}

function walkingStick(p,hand,floor){
  const [x,y,z]=hand
  p.rod(0x78422e,[x,floor,z],[x,y,z],.044,.053).name='Walking stick'
  p.rod(ink,[x,floor,z],[x,floor+.087,z],.059)
  p.line(0x78422e,.052,[x,y-.11,z],[x,y+.035,z],[x+.094,y+.115,z],[x+.188,y+.049,z],[x+.169,y-.023,z])
  p.rod(brass,[x,y-.204,z],[x,y-.162,z],.058)
}

function arms(p,parts,key,s,floor){
  const old=key==='elder',buff=key==='distorted',nika=key==='nika',child=key==='child'
  const a=[s*(buff?1.04:.462),5.304,0]
  let b=[s*.716,4.629,.061],hand=s<0?[-.803,4.947,.574]:[.412,4.074,.34]
  if(buff){
    b=[s*1.568,4.08,.169]
    hand=[s*1.894,s<0?5.136:3.021,1.055]
  }else if(old){
    b=[s*.709,4.746,.567]
    hand=s>0?[.63,4.28,1.136]:[-.424,4.073,.544]
    a[2]=.39
  }else if(nika){
    b=[s*1.076,s<0?5.683:4.768,.119]
    hand=s<0?[-.733,6.525,.49]:[1.448,4.333,.742]
  }else if(child)hand=[s*.377,4.961,.612]
  const r=buff?.416:child?.143:.122
  const sleeve=old?0x594968:nika?mist:buff?skin:cream
  if(!old)p=joint(p,parts,'Shoulder',...a)
  sweep(p,old?sleeve:skin,[[...a,r],[...mix(a,b,.453),r*1.147],[...b,r*.707],
    [...mix(b,hand,.379),r*1.094],[...hand,r*.626]],24)
  p.ball(sleeve,...a,r*1.38,r*1.295,r*1.37)
  if(buff){
    const center=mix(a,b,.477)
    p.ball(skin,center[0],center[1],center[2]+.249,.348,.473,.304).rotation.z=s*.396
    p.rod(wine,mix(b,hand,.732),mix(b,hand,.901),.348,.324)
  }
  fist(p,parts,hand,skin,buff?2.36:nika?1.16:.849,s*.129)
  if(old&&s===1)walkingStick(p,hand,floor)
  if(key==='base'&&s<0){
    p.rod('cream',[-.929,4.74,.578],[-.512,5.48,.575],.051)
    p.ball(0xab4c2b,-.598,5.331,.576,.211,.246,.197)
  }
}

export function bonney(p,parts,key){
  if(key==='base')return seatedBonney(p,parts)
  const child=key==='child',old=key==='elder',buff=key==='distorted',nika=key==='nika'
  const lower=p.group('Legs'),legs=parts(lower)
  const ratio=child?.66:old?.711:.911
  lower.scale.y=ratio
  const upper=p.group('Upper body',0,3.8*(ratio-1),0),q=parts(upper)
  const scale=child?.615:old?.782:1
  lower.scale.multiplyScalar(scale)
  upper.scale.setScalar(scale)
  upper.position.y*=scale
  const cloth=nika?mist:old?0x594968:cream
  const shorts=nika?mist:wine
  const w=buff?1.062:child?.483:.452
  const waist=buff?.607:child||old?.414:.32
  const hips=buff?.666:.499
  for(const s of sides){
    const x=s*(buff?.855:nika?.621:old?.315:.343),z=old?0:s*.148
    const r=buff?.32:.194
    shoe(legs,parts,x,z,s,nika?0x794329:ink,'shoe',buff?1.45:1)
    const knee=[x*.885,1.926,z+(old?.113:.079)]
    sweep(legs,skin,[[s*hips*.5,3.646,0,r],[s*hips*.608,3.136,0,r*1.16],[...knee,r*.711],
      [x,1.253,z,r*.839],[x,.241,z,r*.52]])
    sweep(legs,shorts,[[s*hips*.43,3.865,0,r*1.15],[s*hips*.532,3.557,0,r*1.395],[s*hips*.666,2.957,.056,r*1.278],[s*hips*.666,2.908,.056,r*.943]])
    if(nika)around(10,(u,v)=>legs.ball(mist,s*.335+u*.231,2.941,.056+v*.232,.092))
    else sweep(legs,ink,[[x,.193,z,r*.651],[x,1.182,z,r*.949],[...mix([x,1.182,z],knee,.748),r*.872]])
    arms(q,parts,key,s,-upper.position.y/scale)
  }
  if(old)form(legs,0x453850,[[.418,.685,.526],[2.242,.637,.581],[3.933,.511,.354]],{folds:18,ripple:.039})
  q.ball(shorts,0,3.736,0,hips,.288,buff?.443:.326)
  const lean=old?.588:0
  form(q,cloth,[[3.816,hips,.324],[4.269,waist,.282,0,lean*.174],[4.729,w*.862,buff?.443:.313,0,lean*.39],
    [5.126,w,buff?.575:.348,0,lean*.586],[5.387,w,buff?.482:.301,0,lean*.701],[5.573,.189,.166,0,lean*.944]])
  if(!old&&!buff){
    for(let i=0;i<6;i++){
      const y=4.23+i*.218,z=[.292,.311,.324,.337,.359,.34][i]
      q.ball(nika?'gold':wine,0,y,z,.031)
    }
    for(const s of sides)sweep(q,nika?mist:wine,[[0,5.47,.188,.041],[s*.188,5.414,.227,.072],[s*.316,5.516,.109,0]])
  }
  if(key==='base'){
    q.ring(brass,-hips*.72,4.013,.231,.105,.022)
    for(const s of sides)q.line(wine,.018,[s*.242,4.123,.266],[s*.188,4.486,.254],[s*.289,5.044,.291],[s*.238,5.398,.262])
  }
  if(buff)for(const s of sides){
    q.ball(cloth,s*.447,5.108,.354,.539,.374,.301)
    for(let i=0;i<3;i++)q.ball(cloth,s*.228,4.748-.243*i,.369-.055*i,.239,.159,.119)
  }
  q.drum(nika?'purple':wine,0,4.01,lean*.06,hips*.962,hips*1.032,.201,.75)
  for(const s of sides)sweep(q,nika?'purple':wine,[[-hips*.727,4.031,.173,.108],[-hips,3.813,.284,.111],[-hips-.172,3.386,.154+s*.12,.087],[-hips-.381,3.172+s*.201,.079,0]])
  q.rod(skin,[0,5.375,lean*.719],[0,5.955,lean+.026],.151,.132)
  const g=q.group('Portrait',0,6.016,lean+.068)
  g.scale.setScalar(child?1.217:buff?1.094:1)
  g.rotation.y=-.118
  g.rotation.x=old?.163:nika?-.113:0
  portrait(parts(g),key)
  if(nika){
    vapor(q,'g5')
    for(const s of sides)for(let j=0;j<4;j++){
      const x=s*(.61+j*.132)
      sweep(q,mist,[[s*.55,4.049,-.129,.058],[x,3.931-j*.074,-.241,.106],
        [x+s*.186,3.983-j*.101,-.418,.084],[x+s*.331,4.225-j*.104,-.46,0]])
    }
  }
}

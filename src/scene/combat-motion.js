import * as T from 'three'
import {solidSet} from './battle-set.js'

const {PI,sin,cos}=Math
const {smoothstep:ease,lerp}=T.MathUtils
const red=0xff2036,ink=0x270c25

// The gallery poses include wind-ups and looping demonstrations. Finish
// the motion in the direction of the opponent when used on the voyage.
export function combatMotion(beat,a,b,{shape,group,cleanup}){
  const {costume,power,strike,enemy}=beat
  const helpers=group(),updates=[]
  const fist=a.getObjectByName('Clenched fist')
  const contact=new T.Vector3()
  function aim(part,x,y,f){
    part.getWorldPosition(contact)
    a.position.x+=(x-contact.x)*f
    a.position.y+=(y-contact.y)*f
  }
  if(power==='redroc'){
    const arcs=group()
    arcs.name='Ryuo'
    for(let i=0;i<8;i++){
      const angle=i*2.399
      const points=[[0,0],[.41,.03],[.56,-.11],[.65,.068],[1.09,-.03],[1.42,.09]]
        .map(([u,v])=>new T.Vector3(u*cos(angle)-v*sin(angle),u*sin(angle)+v*cos(angle),.05))
      const path=new T.CatmullRomCurve3(points,false,'catmullrom',.08)
      for(const [r,color] of [[.031,ink],[.016,red]]){
        const bolt=shape(arcs,new T.TubeGeometry(path,15,r,5,false),color)
        if(color===red)bolt.position.z=.024
      }
    }
    updates.push((t,hit,back,recoil)=>{
      const charge=ease(t,.06,.36),swing=ease(t,.365,.552),drive=swing-back*.84
      a.position.set(-1.51-.24*charge+drive*.71,.28*charge+.33*sin(PI*swing)-.29*back,.24)
      a.rotation.set(0,.35-.24*charge+1.32*drive,.09-.23*drive)
      a.userData.pose(.12+charge*.41+.15*swing+.31*back)
      b.rotation.set(.38*recoil,-.55,-.83*recoil)
      b.position.set(1.04+recoil*.35,.31-recoil*.62,-.51)
      aim(fist,.47,.86,ease(t,.391,.542)*(1-back))
      arcs.position.set(.66,.88,2.1)
      arcs.visible=t>.48&&t<.82
      arcs.scale.setScalar(.05+.92*ease(t,.47,.55)*(1-ease(t,.68,.827)))
      arcs.rotation.z=3*t
      contact.set(.63,.91,2.3)
    })
  }
  if(power==='goldenrifle'){
    const ball=a.getObjectByName('Gold ball')
    const pivot=a.getObjectByName('Golden Rifle')
    const start=pivot.quaternion.clone(),destination=new T.Vector3()
    const coil=a.getObjectByName('Rolled arm'),wrist=a.getObjectByName('Rifle wrist')
    const length=wrist.position.y
    updates.push((t,hit,back)=>{
      const release=ease(t,.31,.546),reach=release-.69*back
      a.rotation.y=.56+.72*reach
      a.position.x=-1.24+.19*reach
      a.position.y=.12+.41*sin(PI*reach)
      // Rotate the shaft from its shoulder pivot. The wrist spins around
      // local Y, so the gold sphere stays on the end throughout the throw.
      destination.set(.61,.71,.76)
      pivot.parent.worldToLocal(destination).sub(pivot.position)
      wrist.position.y=lerp(length,Math.max(1,destination.length()-ball.position.y),release)
      coil.scale.y=wrist.position.y/length
      destination.normalize()
      const aim=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),destination)
      pivot.quaternion.copy(start).slerp(aim,reach)
      ball.getWorldPosition(contact)
      if(hit>.89)contact.set(.67,.69,2)
    })
  }
  if(power==='bajrang'){
    updates.push((t,hit,back,recoil)=>{
      const launch=ease(t,.3,.545),press=ease(t,.56,.82)
      a.rotation.set(.06,.14,-1.05-launch*.82-press*.65)
      a.position.set(-1.88+1.31*launch,.19+.42*sin(t*PI)-press,.32)
      b.position.set(1.42-.41*hit+recoil*.62,.05-.87*press,-.59)
      b.rotation.set(.17,-.41,-.49*press)
      aim(fist,.17,.99-press*1.14,launch)
      contact.set(.57,1.08-press*.94,2)
    })
  }
  if(strike==='clutch'){
    // The upper arms close around the torso as the lower pair pin the legs.
    const arms=a.getObjectsByProperty('name','Fleur arm').map(node=>[node,node.rotation.clone()])
    updates.push((t,hit,back,recoil)=>{
      a.position.set(-1.24+.88*hit,.23*hit,.53)
      a.rotation.set(0,.87,-.04-.33*hit)
      b.position.set(.95-.62*hit,-.06-.35*recoil,0)
      b.rotation.set(.1*hit,-.48,.61*recoil)
      for(const [i,[node,pose]] of arms.entries()){
        node.rotation.z=pose.z+(i%2?1:-1)*.52*hit
        node.scale.setScalar(1+hit*.33)
      }
      contact.set(.42,.34,1.85)
    })
  }
  if(costume==='decoys'){
    const copies=Array.from({length:4},(_,i)=>{
      const replica=b.clone()
      replica.name='Wax double'
      replica.position.set([-2.36,-.63,.32,2.29][i],-.11,-1.26)
      replica.rotation.y=-.43
      helpers.add(replica)
      return replica
    })
    updates.push((t,hit,back,recoil)=>{
      for(const [i,node] of copies.entries()){
        node.scale.setScalar(.84*(1-ease(t,.46+i*.045,.72+i*.045)))
        node.rotation.z=(i-1.5)*recoil*.92
      }
    })
  }
  if(costume==='god-thread'){
    const strings=group()
    for(let j=0;j<16;j++){
      const x=1.94+(j-7.5)*.17
      const curve=new T.CatmullRomCurve3([new T.Vector3(x,-1.36,-1),new T.Vector3(x+.44,0,-1),
        new T.Vector3(x*.79,1.08+.063*j,-.74),new T.Vector3(.13,.74,.15)])
      shape(strings,new T.TubeGeometry(curve,19,.021,5,false),j%3?0xffefe9:0xcf2e58)
    }
    updates.push((t,hit,back,recoil)=>{
      strings.scale.y=.21+.79*ease(t,0,.4)-recoil*.83
      strings.rotation.z=-.66*recoil
      a.rotation.z=-.43*hit
      a.rotation.y=1.34
      if(fist)aim(fist,.48,.68,ease(t,.32,.55)*(1-back))
      contact.set(.66,.62,2)
    })
  }
  if(enemy==='Buggy'){
    const head=b.getObjectByName('Head'),upper=b.getObjectByName('Upper body')
    const rest=head.position.clone(),base=upper.position.clone()
    updates.push((t,hit,back,recoil)=>{
      head.position.set(rest.x+.86*sin(7*t)+2*recoil,rest.y+1.12*recoil,rest.z)
      upper.position.set(base.x+.63*sin(7*t-1),base.y+.63*cos(5*t),base.z)
      head.rotation.z=-2.9*recoil
      contact.set(.74,.08,2)
    })
  }
  if(costume==='pacifista'){
    const laser=b.getObjectByName('Laser emitter')
    const star=shape(helpers,new T.OctahedronGeometry(.137),0xffed53)
    const beam=shape(helpers,new T.CylinderGeometry(.024,.043,4.1,7),0xfff798)
    beam.rotation.z=1.39
    updates.push((t,hit)=>{
      laser.getWorldPosition(star.position)
      star.position.z+=.14
      star.scale.set(.34+2.6*t,1+2*t,.79)
      star.rotation.z=3*t
      star.visible=t<.31
      beam.visible=t>.21&&t<.31
      beam.position.copy(star.position).add(new T.Vector3(-2.01,.36,0))
      a.rotation.z+=.58*sin(PI*ease(t,.11,.39))
    })
  }
  if(beat.hero==='Monkey D. Luffy'&&!beat.authored&&['punch','push','rise','spin'].includes(strike)){
    const both=strike==='push'||strike==='rise'
    for(const dir of both?[-1,1]:[1]){
      const arm=a.getObjectByName(dir<0?'Left shoulder':'Right shoulder')
      const extend=group(),origin=new T.Vector3(),end=new T.Vector3()
      const forearm=shape(extend,new T.CylinderGeometry(.062,.065,1,9),0xf7b484)
      const glove=shape(extend,new T.SphereGeometry(.129,10,8),strike==='spin'?0xd4423c:0xffb48a)
      const up=new T.Vector3(0,1,0)
      updates.push((t,hit,back)=>{
        const ready=ease(t,.23,.365)*(1-ease(t,.82,.955))
        extend.visible=ready>.5;arm.visible=!extend.visible
        if(!extend.visible)return
        arm.getWorldPosition(origin)
        const volley=strike==='rise'?.17*sin(t*49+dir):0
        const reach=ease(t,.34,.546)-back*.69
        const height=strike==='rise'?.47+.51*reach:enemy==='Buggy'?.13:.49
        end.set(lerp(origin.x+.34,.98+volley,reach),lerp(origin.y-.12,height+volley+dir*.127,reach),.48+dir*.13)
        glove.position.copy(end)
        forearm.position.copy(origin).lerp(end,.5)
        forearm.scale.y=origin.distanceTo(end)
        forearm.quaternion.setFromUnitVectors(up,end.sub(origin).normalize())
        contact.set(.83,height,2)
      })
    }
  }
  if(costume==='map-room'){
    const debris=[]
    for(let i=0;i<7;i++){
      const plank=solidSet(helpers,cleanup,s=>{
        s.box(0,0,0,.66,1.93,.11,i%2?0xa35d33:0xc07d4a)
        s.box(0,.39,.07,.45,.87,.02,0xffe6aa)
        for(let j=0;j<4;j++)s.box(-.05,.51+j*.13,.09,.28,.024,.024,0x927c66)
        s.box(0,1.94,0,.69,.083,.32,0x704128)
      })
      debris.push(plank)
    }
    updates.push((t,hit,back,recoil)=>{
      for(const [i,plank] of debris.entries()){
        plank.rotation.z=-.48*(i-3)*recoil
        plank.position.set((i-3)*(.675+.51*recoil),-1.32+2*sin(PI*recoil+i*.07)*recoil-1.71*recoil,-1.54)
      }
      b.position.y-=1.29*recoil
    })
  }
  return (t,hit,back,recoil)=>{
    contact.set(.61,strike==='kick'?.61:.28,2)
    for(const update of updates)update(t,hit,back,recoil)
    return contact
  }
}

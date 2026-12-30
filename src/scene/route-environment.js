import * as T from 'three'
import {outfitAt} from '../data/wardrobe.js'
import {journey} from '../data/places.js'
import {elders} from '../data/playback.js'
import {buildModel} from './models.js'

const {smoothstep:ease}=T.MathUtils
const {sin,cos,PI}=Math
const teal=0x9feaff,fire=0xff7228

// Only the foreground copy changes. The globe, chart and inspector share
// geometry, so deforming one of their meshes would also change later visits.
export function environmentScene({stop,kind},{group,shape,actor,ring,cleanup}){
  const root=group(),updates=[]
  root.name=kind
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
  const island=buildModel(journey[stop])
  root.add(island)
  cleanup.push(()=>island.traverse(o=>o.geometry?.dispose()))
  const egg=stop===33,duel=kind==='duel'
  island.rotation.x=.38
  island.scale.setScalar(egg?1.62:duel?2.54:stop===20?1.51:[12,29,30,32].includes(stop)?1.85:2.17)
  island.position.set(0,egg?-.98:duel?-.78:-1,-4)
  const shade=shape(root,new T.PlaneGeometry(10,6),0x071832,.8)
  shade.position.z=-10
  shade.material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
      'diffuseColor.a *= 1.0-smoothstep(.22,.50,length(vUv-.5));\n#include <opaque_fragment>')
  }
  shade.material.defines={USE_UV:1}
  function orb(parent,color,r,opacity=1){
    return shape(parent,new T.SphereGeometry(r,14,9),color,opacity)
  }
  function cast(name,key,height,x,y,yaw=0){
    const a=actor(name,key,height,stop)
    a.name=name
    a.position.set(x,y,0)
    a.rotation.y=yaw
    updates.push(t=>a.userData.pose(t))
    return a
  }
  function strand(parent,points,color,radius,opacity=1){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    return shape(parent,new T.TubeGeometry(curve,points.length*3,radius,5,false),color,opacity)
  }
  function pulse(x,y,start,color){
    const wave=ring(root,color,.018)
    wave.position.set(x,y,2)
    updates.push(t=>{
      const f=ease(t,start,start+.39)
      wave.scale.setScalar(.05+f*4.8)
      wave.material.opacity=.93*(1-f)
      wave.visible=t>=start&&f<1
    })
  }
  function lightning(start){
    const arcs=group(root)
    arcs.position.z=1.5
    many(10,i=>{
      const a=i*PI/5
      const points=many(9,j=>{
        const angle=a+.15*sin(i*7+j*3.51)
        return [j*.59*cos(angle),j*.41*sin(angle),0]
      })
      strand(arcs,points,0xee1746,.054)
      strand(arcs,points,0x151022,.034).position.z=.048
    })
    updates.push(t=>{
      arcs.scale.setScalar(ease(t,start,start+.17))
      arcs.rotation.z=.044*sin(t*47)
      arcs.visible=t>=start&&t<start+.32
    })
    pulse(0,0,start,0xffd0a6)
    pulse(0,0,start+.09,0xff384a)
  }

  if(duel){
    const ice=cast('Kuzan','ice',2.24,-2.14,-.11,.82)
    const magma=cast('Sakazuki','magma',2.34,2.14,-.06,-.82)
    const floor=island.children[0],neutral=floor.geometry.attributes.color.clone()
    const gray=new T.Color(0x887961)
    for(let i=0;i<neutral.count;i++)neutral.setXYZ(i,gray.r,gray.g,gray.b)
    const lowland=floor.geometry.attributes.position.clone()
    for(let i=0;i<lowland.count;i++)lowland.setY(i,Math.min(.18,lowland.getY(i)))
    floor.geometry.morphAttributes.position=[lowland]
    floor.geometry.morphAttributes.color=[neutral]
    floor.updateMorphTargets()
    island.rotation.y=-.67
    updates.push(t=>{
      const hit=ease(t,.06,.36),settle=ease(t,.48,.96)
      floor.morphTargetInfluences[0]=1-ease(t,.24,.71)
      island.scale.y=1.04+1.5*ease(t,.29,.88)
      for(const [i,a] of [ice,magma].entries()){
        a.position.x=(i?1:-1)*(2.33-hit*.94+settle*1.1)
        a.rotation.z=(i?1:-1)*(.35*hit-.49*settle)
        a.scale.setScalar(1-.29*settle)
      }
    })
    for(const side of [-1,1])many(28,i=>{
      const hot=side>0
      const shard=shape(root,new T.ConeGeometry(.15,.83,6),hot?(i%2?fire:0xffcb40):(i%2?teal:0x4193fa),.94)
      updates.push(t=>{
        const f=(t*2.7+i*.618)%1,spread=ease(t,.29,.85)
        shard.position.set(side*(1.72*(1-f)+spread*(.43+.94*sin(i)**2)),.36*sin(i*3.8)+f*f*spread*1.97-.26*spread,1)
        shard.rotation.z=side*1.57*(1-spread)+.28*sin(i)
        shard.scale.setScalar(sin(f*PI)*ease(t,0,.15))
      })
    })
    pulse(0,0,.31,0xffebb5)
  }else if(egg){
    const release=kind==='haki'
    const slots=[[-2.76,-.77,1.73],[-2.19,1.52,1.93],[.14,1.43,1.71],[2.74,-.71,1.79],[2.25,1.31,1.46]]
    for(const [i,[name,form]] of elders.entries()){
      if(release&&form==='itsumade')continue
      const [x,y,size]=slots[i],a=cast(name,form,size,x,y,-x*.19)
      const seal=group(root)
      seal.position.set(x,y-size*(form==='itsumade'?.52:.41),-1.2)
      seal.rotation.x=1.12
      ring(seal,0xff1839,.052)
      ring(seal,0x200f27,.094).scale.setScalar(.88)
      const star=many(6,j=>[.78*sin(j*PI*.8),.78*cos(j*PI*.8),0])
      strand(seal,star,0xff6163,.032)
      const saturn=form==='gyuki'
      const human=release&&saturn?cast(name,'base',1.45,x,y,.61):null
      updates.push(t=>{
        const appear=release?1:ease(t,.01+i*.046,.24+i*.046)
        const leave=release?ease(t,.54,.79):form==='itsumade'?ease(t,.76,.98):0
        a.position.y=y-(1-appear)*.66+leave*(saturn?0:3.3)+(form==='itsumade'?.22+.12*sin(13*t):0)
        a.scale.setScalar(appear*(1-leave))
        if(human)human.scale.setScalar(leave)
        seal.scale.setScalar(appear*(1-leave)*(.85+.07*sin(t*15+i)))
        seal.rotation.z=t*1.6
      })
    }
    if(release){
      const emet=cast('Emet','base',2.69,0,-.45)
      const knot=shape(root,new T.TorusKnotGeometry(.19,.035,56,6),0xffcf6f)
      knot.position.set(0,-.28,1.31)
      lightning(.39)
      updates.push(t=>{
        knot.rotation.y=3*t
        knot.scale.setScalar(1-ease(t,.27,.43))
        emet.rotation.z=-.22*ease(t,.69,.97)
        emet.position.y=-.45-.33*ease(t,.72,1)
        island.position.x=.1*sin(t*113)*sin(PI*ease(t,.39,.87))
      })
    }
  }else if(kind==='cage'||kind==='release'){
    const cage=group(root)
    cage.position.y=-1.52
    many(28,i=>{
      const a=i*PI/14
      strand(cage,many(8,j=>{
        const b=j*PI/14
        return [3.39*cos(a)*sin(b),3.76*cos(b),3.39*sin(a)*sin(b)]
      }),0xfff0fc,.012,.81)
    })
    updates.push(t=>{
      const fall=kind==='release'?ease(t,.14,.91):0
      cage.scale.y=1-fall
      cage.scale.x=cage.scale.z=kind==='release'?.78:1.26-.48*ease(t,0,1)
      cage.rotation.y=.18*t
      cage.visible=fall<.99
    })
  }else if(['lagoon','iceAge','wave'].includes(kind)){
    const ice=kind==='iceAge'
    const rider=ice?cast('Kuzan','ice',1.83,0,.12):kind==='wave'?cast('Charlotte Linlin','hunger',1.72,0,0):null
    if(ice)pulse(0,0,.34,teal)
    for(const side of ice?[-1,1]:[1]){
      const wall=group(root)
      const crest=x=>1.15+.47*cos(x*.68)+.096*sin(5*x)+.052*cos(x*9)
      const surface=new T.PlaneGeometry(6.6,1,56,16)
      const pos=surface.attributes.position
      const color=new T.BufferAttribute(new Float32Array(pos.count*3),3)
      const deep=new T.Color(0x085398),foam=new T.Color(0xa6f8ff)
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),v=pos.getY(i)+.5
        pos.setXYZ(i,x+.24*sin(v*PI),v*crest(x),.65*(v-.5)**2+.26*v**6)
        const c=deep.clone().lerp(foam,.04+v**3*.83+.06*cos(x*13+v*5))
        color.setXYZ(i,c.r,c.g,c.b)
      }
      surface.setAttribute('color',color)
      const water=shape(wall,surface,0xffffff,.94)
      water.material.vertexColors=true
      water.material.side=T.DoubleSide
      many(44,i=>{
        const x=(i-21.5)*.154
        const lip=orb(wall,0xe5ffff,.13+.06*sin(i*7))
        lip.position.set(x,crest(x),.44)
        lip.scale.set(1.47,1,1)
        const spray=orb(wall,teal,.046)
        const frost=ice?shape(wall,new T.ConeGeometry(.15,.83,5),i%2?teal:0x75b9ff):null
        if(frost)frost.position.set(x,crest(x)*.68,.37)
        updates.push(t=>{
          const freeze=ice?ease(t,.28+Math.abs(x)*.08,.54+Math.abs(x)*.08):0
          if(frost)frost.scale.setScalar(freeze*(.75+.46*sin(i)))
          lip.position.y=crest(x)+.055*sin(i+17*t)*(1-freeze)
          const age=(i*.618+t*2)%1
          spray.position.set(x-.18*age,crest(x)+age*(1-age)*1.3,.54+.2*age)
          spray.scale.setScalar(sin(age*PI)*(1-freeze))
        })
      })
      if(ice)wall.rotation.y=side*1.14
      updates.push(t=>{
        const surge=ease(t,0,ice?.39:.65)
        wall.position.set(ice?side*(3.52-surge):0,-1.82,ice?-.56:1.29)
        wall.scale.y=.16+surge*(ice?1.62:1.14)
        if(rider&&!ice)rider.position.set(0,-1.14+1.63*wall.scale.y,2.52)
      })
    }
  }else if(kind==='bombard'||kind==='quake'){
    const quake=kind==='quake'
    if(quake)cast('Edward Newgate','base',2.65,-1.87,-.09,.86)
    if(quake){
      pulse(-.84,.49,.21,teal)
      const ground=island.children[0]
      const fault=ground.geometry.attributes.position.clone()
      // Move whole triangles to either side of the fault to open a gap.
      for(let j=0;j<fault.count;j+=3){
        const side=Math.sign(fault.getX(j)+fault.getX(j+1)+fault.getX(j+2))
        for(let k=j;k<j+3;k++)fault.setX(k,fault.getX(k)+side*.115)
      }
      ground.geometry.morphAttributes.position=[fault]
      ground.updateMorphTargets()
      const cracks=group(root)
      cracks.position.set(-.84,.49,1)
      many(8,i=>strand(cracks,many(9,j=>[j*.51*cos(i*.79)+.13*sin(j*4),j*.39*sin(i*.79),0]),0xe2fcff,.023))
      updates.push(t=>{
        cracks.scale.setScalar(ease(t,.18,.52))
        ground.morphTargetInfluences[0]=ease(t,.28,.84)
        island.rotation.z=-.16*ease(t,.33,.79)
        island.position.x=.18*sin(t*67)*sin(PI*t)
      })
    }else many(10,i=>{
      const shell=orb(root,0x251920,.092)
      const flame=orb(root,i%2?fire:0xffdf6c,.48,.91)
      const x=sin(i*4.03)*1.62,y=.37*cos(i*2)-.35
      updates.push(t=>{
        const f=(t+i*.38)%1
        shell.position.set(x+(i%2?1:-1)*4*(1-f),y+3.9*(1-f*f),.03)
        flame.position.set(x,y+f*.79,.09)
        flame.scale.setScalar(sin(PI*f))
        flame.material.opacity=1-f
      })
    })
  }else weather()
  function weather(){
    const split=kind==='split',dawn=kind==='dawn',sun=kind==='sun'
    const petals=kind==='blossoms',rain=kind==='rain',shower=kind==='shower'
    const sky=orb(root,split?0xfffaeb:0xffcd6e,.68)
    sky.position.set(dawn?-1.77:sun?1.69:0,1.56,-7)
    sky.visible=split||sun||dawn
    if(split){
      const luffy=cast('Monkey D. Luffy',outfitAt('Monkey D. Luffy',stop),1.89,-2,-.55,1.14)
      const kaido=cast('Kaido','hybrid',2.52,2,-.26,-1.12)
      lightning(.29)
      updates.push(t=>{
        const strike=ease(t,.05,.33)-.66*ease(t,.51,.86)
        luffy.position.x=-2.16+1.39*strike
        luffy.position.y=-.55+.58*strike
        kaido.position.x=2.28-1.17*strike
        kaido.rotation.z=.31*strike
        luffy.rotation.z=-.42*strike
      })
    }
    if(split||sun||dawn||rain){
      many(24,i=>{
        const cloud=orb(root,rain?0x536e87:0x31304e,.54)
        cloud.scale.set(1.47,.56+.52*sin(i*4)**2,1)
        updates.push(t=>{
          const clear=rain?0:ease(t,.21,.76)
          cloud.position.set((i%2?1:-1)*(.25*(i%12)+4.8*clear),1.53+.31*sin(i*2.7+t),-5.8+i*.031)
        })
      })
      updates.push(t=>{shade.material.opacity=.94-.53*ease(t,.27,.87)})
    }
    if(petals||rain||shower||dawn)many(92,i=>{
      const drop=orb(root,petals?(i%2?0xff87c0:0xffd7ea):dawn?0x21172c:teal,.052,.86)
      const x=sin(i*79)*3.54
      drop.scale.set(petals?1.52:.37,dawn?4:petals?.72:3.65,1)
      updates.push(t=>{
        const age=(i*.618+t*(petals?.81:rain?2.52:1.31))%1
        drop.position.set(shower?x*age:petals?x+.32*sin(t*8+i):x,
          shower?-1.5+14*age*(1-age):2.32-4.62*age,.54+cos(i))
        drop.rotation.z=petals?i+t*5:shower?-Math.atan2(x,14-28*age):dawn?-.84:-.16
        drop.material.opacity=sin(PI*age)*(dawn?1-t:1)
      })
    })
  }
  return t=>{for(const update of updates)update(t)}
}

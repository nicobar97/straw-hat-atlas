import {outfitIdle} from './characters/crew/outfit-idle.js'
import {lookFor} from '../data/wardrobe.js'
import {castIdle} from './characters/cast-idle.js'
import {crewIdle} from './characters/crew/crew-idle.js'
import {crew as crewModels} from './characters/crew/index.js'
import {luffyIdle} from './characters/crew/luffy-idle.js'
import {characterIdle} from './characters/idle.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {createCharacter,disposeCharacter} from './characters/index.js'
import {time} from './tide.js'

import {miniatureScale} from '../data/character-heights.js'
import {crewAt,merryStart,sunnyStart,vesselName} from '../data/crew.js'
const figures=new Map()
const paint=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide})

function bake(source,joints){
  const parts=[]
  source.updateMatrixWorld(true)
  source.traverse(o=>{
    if(!o.isMesh||!o.visible)return
    const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
    for(const key of Object.keys(g.attributes))if(!['position','normal','color'].includes(key))g.deleteAttribute(key)
    if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
    if(!g.attributes.normal)g.computeVertexNormals()
    const colors=new Float32Array(g.attributes.position.count*3)
    for(let i=0;i<colors.length;i+=3)o.material.color.toArray(colors,i)
    g.setAttribute('color',new T.BufferAttribute(colors,3))
    // Morph targets share the shin's local coordinates. Keep them separate
    // on land, and bake only the rest surface for single-draw deck figures.
    if(o.name==='Gear 2 shin'){
      if(joints){
        for(const target of g.morphAttributes.position)target.applyMatrix4(o.matrixWorld)
        const normal=new T.Matrix3().getNormalMatrix(o.matrixWorld)
        for(const target of g.morphAttributes.normal)target.applyNormalMatrix(normal)
        joints.set(o,[g])
        return
      }
      g.morphAttributes={}
    }
    if(joints){
      for(let node=o.parent;node&&node!==source;node=node.parent){
        if(!['Head','Portrait','Leopard tail'].includes(node.name))continue
        if(!joints.has(node))joints.set(node,[])
        joints.get(node).push(g)
        return
      }
    }
    parts.push(g)
  })
  if(!parts.length&&joints){
    for(const group of joints.values())parts.push(...group)
    joints.clear()
  }
  return mergeGeometries(parts)
}

// One draw per deck figure. Keep articulated parts separate for close-ups
// on land, preserving their original pivots in the normalized model.
export function placeCharacter(parent,name,x,y,z,height,yaw=0,appearance='base',articulated=false,stop,deck=false){
  const key=name+'|'+appearance+(name==='Roronoa Zoro'?'|'+stop:'')+(articulated?'|joints':'')+(deck?'|deck':'')
  if(!figures.has(key)){
    const source=createCharacter(name,appearance,articulated||deck,stop)
    const joints=new Map()
    const geometry=bake(source,articulated?joints:null)
    geometry.computeBoundingBox()
    const box=geometry.boundingBox.clone()
    const parts=Array.from(joints,([node,geometries])=>{
      const joint=geometries.length===1?geometries[0]:mergeGeometries(geometries)
      joint.computeBoundingBox()
      box.union(joint.boundingBox)
      const pivot=node.getWorldPosition(new T.Vector3())
      joint.translate(-pivot.x,-pivot.y,-pivot.z)
      return {name:node.name,geometry:joint,pivot}
    })
    const center=box.getCenter(new T.Vector3()),s=1/(box.max.y-box.min.y)
    geometry.translate(-center.x,-box.min.y,-center.z).scale(s,s,s)
    center.y=box.min.y
    for(const part of parts){
      part.geometry.scale(s,s,s)
      for(const target of part.geometry.morphAttributes.position??[]){
        target.applyMatrix4(new T.Matrix4().makeTranslation(-part.pivot.x,-part.pivot.y,-part.pivot.z))
        target.applyMatrix4(new T.Matrix4().makeScale(s,s,s))
      }
      part.pivot.sub(center).multiplyScalar(s)
    }
    // Bound the detailed geometry cache while visiting many islands.
    if(figures.size>=20){
      const oldest=figures.keys().next().value
      const old=figures.get(oldest)
      old.geometry.dispose()
      for(const part of old.parts)part.geometry.dispose()
      figures.delete(oldest)
    }
    figures.set(key,{geometry,parts,span:Math.max(box.max.x-box.min.x,box.max.z-box.min.z)*s})
    disposeCharacter(source)
  }
  const {geometry,parts,span}=figures.get(key)
  const actor=new T.Mesh(geometry,paint)
  for(const part of parts){
    const joint=new T.Mesh(part.geometry,paint)
    joint.name=part.name
    joint.position.copy(part.pivot)
    joint.castShadow=true
    actor.add(joint)
  }
  actor.userData.span=span
  actor.userData.appearance=appearance
  actor.name=name;actor.position.set(x,y,z);actor.rotation.y=yaw;actor.scale.setScalar(height)
  const look=lookFor(name,appearance)
  if(name==='Monkey D. Luffy')actor.animations.push(luffyIdle(actor,(look?.power??appearance)==='g2'?'g2':'base'))
  else if(crewModels[name])actor.animations.push(crewIdle(actor,name,'base'))
  else actor.animations.push(castIdle(actor,name,look?.power??appearance))
  if(look&&crewModels[name])outfitIdle(actor,name,look)
  parent.add(actor)
  return actor
}

const ships=new Map()
function ship(stop){
  const sunny=stop>=sunnyStart
  const name=vesselName(stop)
  if(ships.has(name))return ships.get(name).clone()
  const root=new T.Group()
  root.name=vesselName(stop)
  const cream=0xfff1cf,gold=0xffb526,wood=0x713720,red=0xc43223,ink=0x18202d
  function add(g,c,x,y,z){
    const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,side:T.DoubleSide}))
    m.position.set(x,y,z);root.add(m);return m
  }
  const ball=(x,y,z,r,c)=>add(new T.SphereGeometry(r,14,10),c,x,y,z)
  const bar=(x,y,z,w,h,d,c)=>add(new T.BoxGeometry(w,h,d),c,x,y,z)
  const brass=0xe68b22,blue=0x205276,white=0xfffdf2
  function beam(a,b,r,c){
    const from=new T.Vector3(...a),delta=new T.Vector3(...b).sub(from)
    const m=add(new T.CylinderGeometry(r,r,delta.length(),8),c,...from.addScaledVector(delta,.5))
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())
  }
  // Hull stations run from the transom to the stem. Lift the trim at both ends.
  const stations=[[-.99,.23,.09],[-.81,.36,.056],[-.55,.44,.012],[0,.49,0],[.45,.45,.008],[.73,.34,.04],[.94,.17,.115],[1.04,0,.16]]
  function band(y0,r0,y1,r1,c,lift=true,baseLift=lift){
    const vertices=[],indices=[]
    const edge=[...stations,...stations.slice(0,-1).reverse().map(([x,z,h])=>[x,-z,h])]
    edge.forEach(([x,z,h],i)=>{
      vertices.push(x*r0,y0+(baseLift?h:0),z*r0,x*r1,y1+(lift?h:0),z*r1)
      const a=2*i,b=(a+2)%(2*edge.length)
      indices.push(a,b,a+1,b,b+1,a+1)
    })
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    g.setIndex(indices);g.computeVertexNormals()
    add(g,c,0,0,0)
  }
  band(-.13,0,-.13,.68,wood,true,false)
  band(-.13,.68,.015,.88,wood)
  band(.015,.88,.205,1,sunny?red:0xa3552b)
  band(.055,.918,.08,.936,sunny?cream:wood)
  band(.205,1,.245,1.015,sunny?gold:cream)
  band(.245,1.015,.273,1,wood)
  band(.273,1,.273,0,sunny?0x83bc52:0xecad66,false)
  band(.273,1,.273,1,wood,true,false)
  if(stop<merryStart){
    for(const side of [-1,1]){
      beam([.18,.39,side*.13],[-.65,.06,side*.83],.022,wood)
      const blade=bar(-.67,.05,side*.85,.35,.035,.115,0xdb9149)
      blade.rotation.set(0,side*.7,.35)
    }
    for(const x of [-.7,-.32])bar(x,.3,0,.15,.06,.71,0x965328)
    const boat=new T.Mesh(bake(root),paint)
    boat.name=name
    root.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})
    ships.set(name,boat)
    return boat.clone()
  }
  for(const side of [-1,1]){
    let last
    for(const [x,z,h] of stations.slice(0,-1)){
      const top=[x,.385+h,z*side]
      beam([x,.26+h,z*side],top,.013,wood)
      if(last)beam(last,top,.016,cream)
      last=top
    }
    for(const x of [-.65,-.38,0,.38,.65]){
      const z=side*(.463-.29*x*x),y=.15+.072*x*x
      const hatch=sunny&&x===0
      for(const [depth,r,c] of [[0,hatch?.156:.054,hatch?wood:gold],[.012,hatch?.13:.038,hatch?gold:ink],[.024,hatch?.095:.026,hatch?red:blue]]){
        add(new T.CylinderGeometry(r,r,.028,24),c,x,y,z+side*depth).rotation.x=Math.PI/2
      }
      if(hatch)add(new T.TorusGeometry(.056,.013,6,20),cream,x,y,z+side*.044)
    }
  }
  bar(-.735,.39,0,.37,.24,.52,cream)
  bar(-.735,.515,0,.43,.05,.59,sunny?red:wood)
  for(const z of [-.265,.265])for(const x of [-.84,-.73,-.62]){
    bar(x,.44,z,.096,.105,.018,wood)
    bar(x,.44,z*1.04,.074,.08,.018,blue)
  }
  if(sunny){
    for(const [x,r,c] of [[-1,.21,red],[-1.045,.17,gold],[-1.09,.12,ink]])
      add(new T.CylinderGeometry(r,r,.06,24),c,x,.24,0).rotation.z=Math.PI/2
  }
  const cloth=new T.Group()
  function rig(x,z,bottom,top,width,striped){
    beam([x,.27,z],[x,top+.23,z],.024,wood)
    for(const y of [bottom,top])beam([x-width*.55,y,z],[x+width*.55,y,z],.019,wood)
    for(const sign of [-1,1]){
      beam([x,top+.15,z],[x+sign*width*.51,top,z],.006,wood)
      beam([x+sign*width*.5,top,z],[x+sign*width*.5,bottom,z],.006,wood)
    }
    const n=striped?7:1
    for(let j=0;j<n;j++){
      const g=new T.PlaneGeometry(width/n,top-bottom,striped?3:24,18),p=g.attributes.position
      for(let i=0;i<p.count;i++){
        const u=p.getX(i)/width+(j+.5)/n-.5,v=p.getY(i)/(top-bottom)
        p.setXYZ(i,u*width*(.96+.08*v),p.getY(i)+width*.15*u*u,width*.14*(1-4*v*v)*(1-2*u*u))
      }
      g.computeVertexNormals()
      const panel=add(g,striped&&j%2===0?(sunny?red:0x55a78c):cream,x,(bottom+top)/2,z)
      if(!striped)cloth.add(panel)
    }
    ball(x,top+.23,z,.032,gold)
  }
  // Layer the insignia on both faces of the billowed sail.
  function emblem(x,y,z,s,side){
    const start=root.children.length
    const dot=(u,v,d,r,c)=>ball(x+s*u,y+s*v,z+side*d*s,r*s,c).scale.z=.16
    const stripe=(v,d,w,h,c)=>bar(x,y+v*s,z+side*d*s,w*s,h*s,.012*s,c)
    for(const sign of [-1,1]){
      add(new T.BoxGeometry(.5*s,.036*s,.012*s,24),ink,x,y,z).rotation.z=sign*.63
      for(const end of [-1,1])for(const offset of [-.016,.016])
        dot(end*.202+offset,end*sign*.148-sign*offset,.004,.03,ink)
    }
    dot(0,0,.014,.146,ink);dot(0,0,.03,.13,white)
    for(const u of [-.061,.061])dot(u,.009,.054,.037,ink)
    dot(0,-.04,.056,.014,ink)
    stripe(-.076,.054,.152,.012,ink)
    for(const u of [-1,0,1])stripe(-.095,.055,.01,.04,ink).position.x+=u*.041*s
    dot(0,.098,.036,.113,gold)
    stripe(.104,.061,.226,.03,red);stripe(.078,.062,.34,.025,brass)
    // Wrap the artwork around the canvas so it stays flush in profile.
    if(s===1)for(const m of root.children.slice(start)){
      m.updateMatrix()
      const g=m.geometry.applyMatrix4(m.matrix),p=g.attributes.position
      for(let i=0;i<p.count;i++){
        const v=(p.getY(i)-1.165)/.69,u=(p.getX(i)-x)/(1.08*(.96+.08*v))
        const surface=1.08*.14*(1-4*v*v)*(1-2*u*u)
        p.setZ(i,surface+side*.006+(p.getZ(i)-z)*.24)
      }
      g.computeVertexNormals()
      cloth.add(m)
      m.position.setScalar(0);m.rotation.set(0,0,0);m.scale.setScalar(1)
    }
  }
  // Set the mainsail, yards and painted emblem across the beam, billowing toward the bow.
  const mastX=-.035,mainStart=root.children.length
  rig(0,0,.82,1.51,1.08,false)
  for(const side of [-1,1])emblem(0,1.15,0,1,side)
  const sail=new T.Mesh(bake(cloth),paint)
  sail.name='Mainsail'
  cloth.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})
  for(const part of [...root.children.slice(mainStart),sail]){
    part.position.applyAxisAngle(T.Object3D.DEFAULT_UP,Math.PI/2)
    part.position.x+=mastX
    part.rotateOnWorldAxis(T.Object3D.DEFAULT_UP,Math.PI/2)
  }
  rig(-.89,-.21,1.08,1.35,.37,true)
  for(const sign of [-1,1])beam([mastX,1.58,0],[sign*.93,.43,-.14],.007,wood)
  const flag=new T.Group()
  for(const side of [-1,1]){
    const start=root.children.length
    emblem(.165,0,side*.012,.31,side)
    flag.add(...root.children.slice(start))
  }
  flag.add(add(new T.BoxGeometry(.33,.16,.018,32,5),ink,.165,0,0))
  const banner=new T.Mesh(bake(flag),paint)
  banner.name='Jolly Roger'
  banner.position.set(mastX,1.65,0)
  flag.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})
  if(sunny){
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6
      const ray=add(new T.ConeGeometry(.102,.19,6),i%2?red:0xff6023,1,.528+.22*Math.cos(a),.22*Math.sin(a))
      ray.rotation.x=a
    }
    ball(1.055,.528,0,.219,gold)
    for(const side of [-1,1]){
      ball(1.08,.68,side*.15,.073,gold)
      ball(1.124,.68,side*.16,.046,brass)
      ball(1.236,.476,side*.056,.071,cream)
    }
    ball(1.259,.432,0,.044,ink)
    ball(1.299,.509,0,.033,ink)
  }else{
    beam([.88,.26,0],[1.04,.55,0],.106,cream)
    ball(1.04,.55,0,.18,cream)
    ball(1.19,.488,0,.126,cream).scale.set(1,.79,1.15)
    for(const side of [-1,1]){
      ball(1.298,.506,side*.052,.014,wood)
      const points=[]
      for(let i=0;i<=36;i++){
        const a=i*.21,r=.122-i*.0027
        points.push(new T.Vector3(.967+r*Math.cos(a),.604+r*Math.sin(a),side*(.139+i*.0016)))
      }
      add(new T.TubeGeometry(new T.CatmullRomCurve3(points),36,.034,8),0xb77736,0,0,0)
      ball(.96,.51,side*.18,.052,cream).scale.z=1.65
    }
  }
  for(const side of [-1,1]){
    const x=sunny?1.235:1.174,y=sunny?.58:.577,z=side*(sunny?.108:.111)
    ball(x,y,z,.034,ink)
    ball(x+.023,y+.014,z+side*.012,.01,white)
  }
  const vessel=new T.Mesh(bake(root),paint)
  vessel.add(banner,sail)
  vessel.name=root.name
  root.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})
  ships.set(name,vessel)
  return vessel.clone()
}

// The viewer shares this geometry with the map. Keep each voyage independent
// of the cached ship and deform the cloth and its insignia together.
function windCloth(flag,main=false){
  if(!flag)return ()=>{}
  const rest=flag.geometry.attributes.position
  const geometry=flag.geometry=flag.geometry.clone()
  const pos=geometry.attributes.position.setUsage(T.DynamicDrawUsage)
  geometry.attributes.normal.setUsage(T.DynamicDrawUsage)
  let lastTime,lastSpeed
  return (t,speed)=>{
    if(lastTime===t&&lastSpeed===speed)return
    lastTime=t;lastSpeed=speed
    const gust=.75+.15*Math.sin(2.4*t)+.55*speed
    for(let i=0;i<pos.count;i++){
      if(main){
        const x=rest.getX(i),y=rest.getY(i)
        // Follow the curved seams at the yards, leaving both edges fixed.
        const v=(y-1.165)/.69,u=x/(1.08*(.96+.08*v))
        const weight=Math.max(0,1-4*((y-1.165-.162*u*u)/.69)**2)
        const swell=.035*Math.sin(2.6*t)+.014*Math.sin(5*t-6*u+3*v)+.065*speed
        pos.setZ(i,rest.getZ(i)+weight*swell)
        continue
      }
      const x=rest.getX(i),u=T.MathUtils.clamp(x/.33,0,1)
      const phase=7.8*u-6*t
      const wave=Math.sin(phase)+.23*Math.sin(phase*2+2*t)
      pos.setXYZ(i,x-.018*u*gust,rest.getY(i)+u*gust*.018*Math.cos(phase),
        rest.getZ(i)+u*gust*.049*wave)
    }
    pos.needsUpdate=true
    geometry.computeVertexNormals()
  }
}

// These crossings begin with a powered escape, including Egghead to Elbaf.
export {usesBurst} from '../data/playback.js'

function coupDeBurst(root){
  const jet=new T.Group()
  jet.name='Coup de Burst'
  jet.position.set(-1.12,.24,0)
  root.add(jet)
  const ring=new T.TorusGeometry(1,.055,6,40),air=new T.SphereGeometry(1,10,6)
  const white=new T.MeshBasicMaterial({color:0xf5ffff})
  const blue=new T.MeshBasicMaterial({color:0x79deff})
  for(let i=0;i<18;i++){
    const puff=new T.Mesh(i<3?ring:air,i%3?white:blue)
    if(i<3)puff.rotation.y=Math.PI/2
    jet.add(puff)
  }
  function fire(p){
    jet.visible=p>0&&p<.72
    if(!jet.visible){jet.scale.setScalar(0);return}
    jet.scale.setScalar(Math.min(1,p*16,(.72-p)*6))
    jet.children.forEach((puff,i)=>{
      const age=T.MathUtils.clamp((p-.045*(i%3))/.58,0,1)
      const radius=.08+.46*age,angle=i*2.4
      if(i<3){
        puff.position.x=-1.24*age
        puff.scale.setScalar(radius*Math.sin(Math.PI*age))
      }else{
        const r=radius*(i%5)/5
        puff.position.set(-age*(.8+.06*i),r*Math.sin(angle),r*Math.cos(angle))
        puff.scale.set(.16+.22*age,.065,.065).multiplyScalar(Math.sin(Math.PI*age))
      }
    })
  }
  return {fire,dispose(){ring.dispose();air.dispose();white.dispose();blue.dispose()}}
}

export function voyage(stop,progress=()=>1,launch=false,members=crewAt(stop),deck=false){
  const root=new T.Group(),crew=new T.Group()
  const vessel=ship(stop)
  root.add(vessel,crew)
  const slots=[[.67,.17],[.37,.28],[.1,.29],[-.18,.29],[-.47,.24],[.54,.28],[-.72,.17],[.26,-.04],[-.66,-.09],[-.4,-.23]]
  for(const {name,slot:i,appearance,height} of members){
    const [x,z]=slots[i]
    placeCharacter(crew,name,x,x<-.6?.54:.273,z,.36*miniatureScale(height),.28-x*.36,appearance,false,stop,deck)
  }
  const idles=crew.children.map((actor,i)=>characterIdle(actor,i*2.4))
  const flag=vessel.getObjectByName('Jolly Roger')
  const sail=vessel.getObjectByName('Mainsail')
  const flutter=windCloth(flag),billow=windCloth(sail,true)
  const burst=stop>=sunnyStart?coupDeBurst(root):null
  function tick(motion,p=progress(),powered=launch){
    const t=motion?time.value:0
    const speed=motion?4*p*(1-p):0
    root.rotation.set(
      .038*Math.sin(t*1.3)+speed*.105*Math.sin(p*2*Math.PI),
      speed*.12*Math.sin(p*Math.PI),
      .025*Math.sin(t*1.6)+speed*(.065+.034*Math.sin(p*4*Math.PI)))
    root.position.y=.017*Math.sin(t*2)+speed*(.035+.028*Math.sin(p*4*Math.PI))
    for(const idle of idles)idle(motion?t:null)
    const firing=motion&&powered&&burst&&p>0&&p<1
    burst?.fire(firing?p:0)
    if(firing){
      root.position.y+=.46*speed
      root.rotation.z+=.28*Math.sin(2*Math.PI*p)
    }
    flutter(t,speed)
    billow(t,speed)
  }
  tick(true,1)
  return {root,tick,crew,title:vessel.name,
    dispose(){flag?.geometry.dispose();sail?.geometry.dispose();burst?.dispose()}}
}

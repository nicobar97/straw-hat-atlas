import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {createCharacter,disposeCharacter,mountEffects} from './characters/index.js'
import {characterIdle} from './characters/idle.js'
import {playbackShipScale} from '../data/playback.js'
import {environmentScene} from './route-environment.js'
import {fleetModel} from './ships/index.js'

const {smoothstep,clamp}=T.MathUtils
const pi=Math.PI
const foam=0xc5faff
const colors=[0xff641b,0xffaa29,0xffde68]

// A single costume may contain hundreds of separate pieces. Combine only
// rigid siblings of the same material, leaving joints and clip targets intact.
function batchCostume(body){
  const targets=new Set(body.animations.flatMap(clip=>clip.tracks.map(track=>track.name.split('.')[0])))
  const batches=[]
  body.traverse(parent=>{
    if(parent.children.length<3||parent.name==='Lower body')return
    const groups=new Map()
    for(const piece of parent.children){
      if(!piece.isMesh||piece.name||piece.children.length||!piece.visible||
         targets.has(piece.uuid)||piece.morphTargetInfluences||piece.material.transparent||
         piece.scale.x*piece.scale.y*piece.scale.z<=0)continue
      const geometry=piece.geometry
      if(!geometry.index||!geometry.attributes.normal||geometry.attributes.color)continue
      const group=groups.get(piece.material)??[]
      group.push(piece)
      groups.set(piece.material,group)
    }
    for(const pieces of groups.values())if(pieces.length>=3)batches.push(pieces)
  })
  for(const pieces of batches){
    const {parent,material}=pieces[0]
    const merged=mergeGeometries(pieces.map(piece=>{
      piece.updateMatrix()
      const geometry=piece.geometry.clone()
      for(const key of Object.keys(geometry.attributes))if(key!=='position'&&key!=='normal')geometry.deleteAttribute(key)
      return geometry.applyMatrix4(piece.matrix)
    }))
    parent.remove(...pieces)
    parent.add(new T.Mesh(merged,material))
  }
}

// A single foreground pass shares the atlas renderer. Its origin is the
// projected position of the moving vessel, independent of the map scale.
export function routeStage(){
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,80)
  camera.position.z=30
  const sun=new T.DirectionalLight(0xfff4df,2.1)
  sun.position.set(-4,7,5)
  scene.add(sun,new T.HemisphereLight(0xfffaff,0xacc5ee,1.95))
  let active,animate,cleanup=[]
  function reset(){
    for(const release of cleanup)release()
    cleanup=[]
    active=animate=null
  }
  function group(parent=scene){
    const g=new T.Group()
    parent.add(g)
    if(parent===scene)cleanup.push(()=>g.removeFromParent())
    return g
  }
  function shape(parent,geometry,color,opacity=1){
    const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1}))
    parent.add(mesh)
    cleanup.push(()=>{geometry.dispose();mesh.material.dispose()})
    return mesh
  }
  function ring(parent,color,r=.035){
    return shape(parent,new T.TorusGeometry(1,r,6,40),color,.85)
  }
  function actor(name,key,height,stop){
    const root=group(),body=createCharacter(name,key,true,stop)
    batchCostume(body)
    const box=new T.Box3().setFromObject(body,true),size=box.getSize(new T.Vector3())
    const scale=height/Math.max(size.y,size.x*.74,size.z*.71)
    const pivot=group(root)
    pivot.scale.setScalar(scale)
    pivot.position.y=-height*.5-box.min.y*scale
    pivot.add(body)
    const idle=characterIdle(body),fx=mountEffects(scene,body)
    cleanup.push(()=>{fx.dispose();disposeCharacter(body)})
    root.userData.pose=t=>{idle(t*(body.animations[0]?.duration??2));fx.update(t*2.4)}
    return root
  }

  // Older outfits share a static lower body. Pivot just the striking
  // leg around its hip without replacing the trousers or footwear.
  function kickingLeg(root){
    const authored=root.getObjectByName('Kick')
    if(authored)return authored
    const lower=root.getObjectByName('Lower body')
    if(!lower)return
    const limbs=lower.children.filter(node=>{
      const center=new T.Box3().setFromObject(node,true).getCenter(new T.Vector3())
      return lower.worldToLocal(center).x>.09
    })
    const pivot=group(lower)
    pivot.position.set(.21,3.94,0)
    for(const limb of limbs)pivot.attach(limb)
    return pivot
  }
  function fight(beat){
    const {hero,appearance,stop,enemy,strike}=beat
    const a=actor(hero,appearance,2.65,stop),b=actor(enemy,beat.defender,2.52,stop)
    const swords=hero==='Roronoa Zoro',kick=strike==='kick'
    const shade=shape(scene,new T.CircleGeometry(1,64),0x071932,.61)
    shade.scale.set(3.82,2.25,1)
    shade.position.z=-5
    const floor=shape(scene,new T.CircleGeometry(1,64),0x01202c,.6)
    floor.scale.set(2.94,.286,1)
    floor.position.set(0,-1.32,-3)
    cleanup.push(()=>{shade.removeFromParent();floor.removeFromParent()})
    const flash=group(),shock=ring(flash,0xfff8cf)
    const streaks=Array.from({length:13},(_,i)=>{
      const ray=shape(flash,new T.ConeGeometry(.062,.86,5),i%2?0xffbe47:0xfff9d1)
      const angle=i*2.4
      ray.rotation.z=angle
      ray.position.set(-Math.sin(angle),Math.cos(angle),0)
      return ray
    })
    const slash=group()
    if(swords||kick||strike==='spin'){
      for(let i=0;i<(swords?3:1);i++){
        const arc=shape(slash,new T.TorusGeometry(1.13+i*.11,.027,6,42,pi*1.35),kick?0xffb837:foam,.88)
        arc.rotation.x=.74+i*.109
      }
    }
    const burst=strike==='barrage'||strike==='rise'
    // Named techniques already animate the joints in their own local axes.
    const shoulder=beat.authored?null:a.getObjectByName(swords?'Sword shoulder':'Right shoulder')
    const initial=shoulder?.rotation.clone()
    const other=!beat.authored&&(strike==='push'||strike==='rise')?a.getObjectByName('Left shoulder'):null
    const otherAngle=other?.rotation.x
    const joint=kick&&!beat.authored?kickingLeg(a):null
    const angle=joint?.rotation.z
    return t=>{
      const hit=smoothstep(t,.29,.55),recover=smoothstep(t,.66,.97)
      const recoil=smoothstep(t,.54,.93),wind=Math.sin(pi*clamp(t/.46,0,1))
      const reach=hit-recover*.58,arc=Math.sin(pi*clamp((t-.23)/.56,0,1))
      const volley=burst?Math.sin(54*t)*arc:0
      a.position.set(-1.63-.23*wind+reach*1.28+volley*.14,
        strike==='drop'?1.31*wind-.17*reach:kick?.53*arc:.16*arc,0)
      a.rotation.set(strike==='head'?.65*reach:0,.68+(beat.authored?.38*arc:0)+(strike==='spin'?2*pi*hit:.45*wind),
        strike==='drop'?-1.03*reach:kick?.44*arc:.17*wind-.21*reach)
      b.position.set(1.08+recoil*1.16,.52*Math.sin(pi*recoil)+(strike==='rise'?recoil*.76:0),-.35)
      b.rotation.set(0,-.69,-recoil*(strike==='throw'?pi*1.4:.94))
      a.userData.pose(t)
      b.userData.pose(t)
      if(shoulder){
        shoulder.rotation.copy(initial)
        shoulder.rotation.x-=reach*(swords?1.17:1.55)+volley*.39
        shoulder.rotation.y+=swords?reach*1.52:0
      }
      if(other)other.rotation.x=otherAngle-1.6*reach-volley*.4
      if(joint)joint.rotation.z=angle?angle+.44*arc:1.75*arc
      if(strike==='grip'){
        b.position.x-=.4*arc
        b.position.y-=.53*recoil
      }
      const impact=clamp((t-.49)/.29,0,1)
      flash.visible=impact>0&&impact<1
      flash.position.set(.56,.22,2)
      flash.scale.setScalar(.23+impact*1.13)
      shock.material.opacity=1-impact
      for(const ray of streaks)ray.scale.y=Math.sin(pi*impact)
      slash.position.set(-.42,.09,1.6)
      slash.rotation.z=.76-hit*2.5
      slash.scale.setScalar(arc)
    }
  }

  function separation(trip,order){
    const kuma=actor('Bartholomew Kuma','base',3.31,21)
    kuma.position.set(-2.27,.13,-1)
    kuma.rotation.y=.71
    // Luffy is the last to disappear.
    const crew=order.map((name,i)=>{
      const source=trip.crew.getObjectByName(name)
      const copy=source.clone(),wave=ring(scene,foam)
      const mount=group()
      mount.add(copy)
      copy.position.set(0,0,0)
      copy.scale.setScalar(.87)
      cleanup.push(()=>wave.removeFromParent())
      const x=-1.05+i%5*.91,y=i<5?-.98:.06
      return t=>{
        const f=clamp((t-.095-i*.085)/.19,0,1)
        mount.position.set(x+f*f*(x+1)*1.32,y+f*f*4.3,0)
        mount.scale.setScalar(1-f*f)
        wave.position.set(x,y+.39,.51)
        wave.scale.setScalar(f*.79)
        wave.material.opacity=1-f
      }
    })
    return t=>{kuma.userData.pose(t);crew.forEach(update=>update(t))}
  }

  function train(){
    const root=group()
    const box=(x,y,w,h,c)=>{
      const m=shape(root,new T.BoxGeometry(w,h,.57),c)
      m.position.set(x,y,0)
    }
    root.scale.setScalar(playbackShipScale)
    box(-.12,0,2.84,.59,0x284959)
    box(-.91,.54,.91,.58,0xb44930)
    box(-.91,.91,1.15,.16,0x202c37)
    box(.73,.521,.31,.59,0x253444)
    box(.73,.846,.45,.17,0xe29d4b)
    box(.02,-.31,3.31,.14,0xcc4426)
    for(let i=0;i<5;i++){
      const wheel=ring(root,0xffcb74,.217)
      wheel.position.set(-1.19+i*.59,-.34,.34)
      wheel.scale.setScalar(.213)
    }
    const steam=Array.from({length:7},()=>shape(root,new T.SphereGeometry(.22,8,6),0xffffff,.64))
    return t=>steam.forEach((v,i)=>{
      const p=(t*3+i/7)%1
      v.position.set(.73-p*2,.878+Math.sqrt(p),0)
      v.scale.setScalar(.31+p)
      v.material.opacity=1-p
    })
  }

  function prepare(beat,trip,west){
    const {kind,stop,transport}=beat
    if(beat.environment)return environmentScene(beat,{group,shape,actor,ring,cleanup})
    if(kind==='fight')return fight(beat)
    if(kind==='scatter')return separation(trip,beat.order)
    if(kind==='training'){
      const master=actor('Silvers Rayleigh','base',2.93,stop)
      const student=actor('Monkey D. Luffy','look-training',2.51,stop)
      const pulse=ring(master,foam)
      master.position.x=-1.38;master.rotation.y=.78
      student.position.x=1.38;student.rotation.y=-.78
      return t=>{
        master.userData.pose(t);student.userData.pose(t)
        const f=t*2%1
        pulse.scale.setScalar(3*f);pulse.material.opacity=1-f
        student.rotation.z=-Math.sin(t*4*pi)*.18
      }
    }
    if(transport==='train')return train()
    if(transport==='paw'||(stop===22&&kind==='visit')){
      const luffy=actor('Monkey D. Luffy','look-grove',1.8,stop)
      const wave=ring(luffy,foam)
      return t=>{luffy.rotation.z=-t*pi*.6;luffy.userData.pose(t);wave.scale.setScalar(1.1+.12*Math.sin(t*22))}
    }
    const alternate=transport??({23:'marine-battleship',24:'polar-tang',25:'perfume-yuda'})[stop]
    const vessel=alternate&&fleetModel('ship-'+alternate,[])
    const carrier=group()
    if(vessel){
      const size=new T.Box3().setFromObject(vessel.root).getSize(new T.Vector3())
      carrier.scale.setScalar(3.2/Math.max(size.x,size.y,size.z))
      carrier.rotation.set(.26,-.38,0)
      carrier.add(vessel.root)
      cleanup.push(()=>vessel.dispose())
    }else{
      const parent=trip.root.parent
      carrier.add(trip.root)
      carrier.rotation.set(.24,-.39,0)
      cleanup.push(()=>{parent.add(trip.root);trip.crew.visible=true;for(const m of trip.crew.children)m.visible=true;trip.tick(false,1,false)})
    }
    carrier.scale.multiplyScalar(playbackShipScale)
    if(west)carrier.rotation.y=pi-carrier.rotation.y
    const gates=kind==='gate'?[-1,1].map(side=>{
      const gate=shape(carrier,new T.BoxGeometry(2.37,4.7,.32),0x385771)
      gate.position.set(side*1.18,.75,-1.1)
      for(let j=0;j<4;j++){
        const bar=shape(gate,new T.BoxGeometry(.061,4.68,.041),0x8094a4)
        bar.position.set(-.94+j*.62,0,.18)
      }
      return gate
    }):[]
    if(kind==='descent'){
      const balloon=shape(carrier,new T.SphereGeometry(.69,24,16),0xef8072)
      balloon.position.set(0,2.25,0)
      for(const s of [-1,1]){
        const eye=shape(balloon,new T.SphereGeometry(.085,10,8),0x1f2233)
        eye.position.set(s*.23,.08,.641)
        const rope=shape(carrier,new T.CylinderGeometry(.013,.013,1.58,6),0xf0d68e)
        rope.position.set(s*.571,1.069,0)
        rope.rotation.z=s*.27
      }
    }
    const burn=kind==='farewell'
    const flames=burn?Array.from({length:34},(_,i)=>shape(carrier,new T.ConeGeometry(.146,1,7),colors[i%3],.93)):[]
    const bubble=kind==='dive'||kind==='surface'||stop===26&&kind==='sail'||stop===27&&kind==='visit'
    const shell=bubble?shape(carrier,new T.SphereGeometry(1.62,28,18),foam,.23):null
    if(shell)shell.position.y=.56
    const wake=Array.from({length:4},()=>ring(carrier,foam,.023))
    if(burn)trip.crew.visible=false
    const spray=kind==='sky'||kind==='falls'||beat.burst
    const mist=spray?Array.from({length:26},()=>shape(carrier,new T.SphereGeometry(.09,7,5),foam,.72)):[]
    const bolt=kind==='storm'?shape(carrier,new T.ConeGeometry(.166,3.4,4),0xffec8d):null
    return t=>{
      const sail=kind==='sail'||kind==='escape'
      if(vessel)vessel.tick(true)
      else trip.tick(true,kind==='escape'?t:sail?(beat.burst?Math.min(1,t*2.1):t):1,beat.burst)
      const rise=smoothstep(t,.08,.91)
      for(const [i,gate] of gates.entries())gate.position.x=(i?1:-1)*(1.18+rise*1.86)
      carrier.position.y=-.19+(kind==='sky'||kind==='surface'?1.39*rise:
        kind==='descent'?-.59*rise:kind==='dive'||kind==='falls'?1.19*(1-rise):
        kind==='current'?Math.sin(t*pi):burn?-.39*rise:0)
      carrier.position.x=kind==='launch'?-2*(1-rise):kind==='escape'?(west?-1:1)*3*rise:0
      if(kind==='reunion')trip.crew.children.forEach((member,i)=>{
        member.visible=t>.035+i*.084
      })
      carrier.rotation.z=kind==='storm'?.21*Math.sin(t*18):burn?-.16*rise:0
      for(const [i,fire] of flames.entries()){
        const heat=smoothstep(t+.09,i*.006,.34+i*.006)
        const height=heat*(.79+.31*Math.sin(t*19+i))*(1+i%4*.19)
        fire.position.set(Math.sin(i*2.41)*.89,.16+height/2,.27+Math.cos(i*3)*.233)
        fire.scale.set(heat,height,heat)
        fire.rotation.z=.19*Math.sin(i+t*13)
      }
      if(bolt){
        bolt.visible=t>.2&&t<.31||t>.49&&t<.59
        bolt.position.set(-1.39,1.17,0)
        bolt.rotation.z=-2.71
      }
      mist.forEach((drop,i)=>{
        const age=(t*2+i*.283)%1
        drop.position.set(sail?-1-age*1.92:Math.sin(i*3.71)*.81,
          sail?.21-age*age:-age*2.7,.39*Math.cos(i))
        drop.scale.set(.6+age,1+age*2,.71)
        drop.material.opacity=(1-age)*(sail?1-smoothstep(t,.22,.52):1)
      })
      wake.forEach((wave,i)=>{
        const age=(t*2+i/4)%1
        wave.rotation.x=pi/2
        wave.scale.set(1.14+age,.67+age,1)
        wave.position.set(sail?-age*1.11:0,kind==='sky'?-age*1.51:0,0)
        wave.material.opacity=(1-age)*.69
      })
    }
  }
  return {reset,draw(renderer,beat,t,w,h,cx,cy,unit,trip,west=false){
    if(beat!==active){reset();animate=prepare(beat,trip,west);active=beat}
    animate(t)
    Object.assign(camera,{left:-cx/unit,right:(w-cx)/unit,top:cy/unit,bottom:(cy-h)/unit})
    camera.updateProjectionMatrix()
    const clear=renderer.autoClear
    try{
      renderer.autoClear=false
      renderer.clearDepth()
      renderer.render(scene,camera)
    }finally{renderer.autoClear=clear}
  }}
}

import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {createCharacter,disposeCharacter,mountEffects} from './characters/index.js'
import {combatMotion} from './combat-motion.js'
import {battleSet} from './battle-set.js'
import {battleDress} from './characters/battle-dress.js'
import {characterIdle} from './characters/idle.js'
import {playbackShipScale} from '../data/playback.js'
import {crewAt} from '../data/crew.js'
import {voyage} from './voyage.js'
import {environmentScene} from './route-environment.js'
import {storyScene} from './story/index.js'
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
  let active,animate,cleanup=[],effects=[]
  function reset(){
    for(const release of cleanup)release()
    cleanup=[]
    effects=[]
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
  function actor(name,key,height,stop,costume){
    const root=group(),body=createCharacter(name,key,true,stop,costume)
    battleDress(body,costume)
    root.name=name
    root.userData.appearance=key
    root.userData.costume=costume
    batchCostume(body)
    const box=new T.Box3().setFromObject(body,true),size=box.getSize(new T.Vector3())
    const scale=height/Math.max(size.y,size.x*.74,size.z*.71)
    const pivot=group(root)
    pivot.scale.setScalar(scale)
    pivot.position.y=-height*.5-box.min.y*scale
    pivot.add(body)
    const idle=characterIdle(body),fx=mountEffects(scene,body)
    cleanup.push(()=>{fx.dispose();disposeCharacter(body)})
    // Finalize emitters after all scripted offsets, rotations and joints.
    // Sampling them in the middle of a pose left fire behind moving hands.
    let seconds=0
    root.userData.pose=t=>{idle(t*(body.animations[0]?.duration??2));seconds=t*2.4}
    effects.push(()=>fx.update(seconds))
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
    const size={dragon:3.4,hybrid:3.11,awakened:2.99,amaru:3.18,asgard:3.3,inflate:3.23,stone:3.3,spider:3.25}
    const a=actor(hero,appearance,2.65,stop)
    const height=size[beat.defender]??(enemy==='Kaido'?3.26:2.52)
    const b=actor(enemy,beat.defender,height,stop,beat.costume)
    const swords=hero==='Roronoa Zoro'||hero==='Dracule Mihawk',kick=strike==='kick'
    const stage=battleSet(beat,{group,shape,cleanup})
    const action=combatMotion(beat,a,b,{shape,group,cleanup})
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
      for(let i=0;i<(hero==='Roronoa Zoro'?3:1);i++){
        const arc=shape(slash,new T.TorusGeometry(1.13+i*.11,.027,6,42,pi*1.35),kick?0xffb837:foam,.88)
        arc.rotation.x=.74+i*.109
      }
    }
    const burst=strike==='barrage'||strike==='rise'
    // Named techniques already animate the joints in their own local axes.
    const shoulder=beat.authored?null:a.getObjectByName(swords?'Sword shoulder':'Right shoulder')??a.getObjectByName('Shoulder')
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
        strike==='drop'?1.31*wind-.17*reach:kick?.38*arc:.08*arc,0)
      a.rotation.set(strike==='head'?.65*reach:0,.68+(beat.authored?.38*arc:0)+(strike==='spin'?2*pi*hit:.45*wind),
        strike==='drop'?-1.03*reach:kick?.44*arc:.17*wind-.21*reach)
      b.position.set(1.08+recoil*1.16,height*.5-1.32+.36*Math.sin(pi*recoil)+(strike==='rise'?recoil*.76:0),-.35)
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
      const point=action(t,hit,recover,recoil)
      stage(a,b,t)
      const impact=clamp((t-(beat.costume==='iron-net'?.671:.507))/.25,0,1)
      flash.visible=impact>0&&impact<1
      flash.position.copy(point)
      flash.scale.setScalar(.23+impact*1.13)
      shock.material.opacity=1-impact
      for(const ray of streaks)ray.scale.y=Math.sin(pi*impact)
      slash.position.set(hero==='Dracule Mihawk'?.19:-.42,.09,1.6)
      slash.rotation.z=.76-hit*2.5
      slash.visible=arc>.34
      slash.scale.setScalar(arc)
    }
  }

  function separation(trip,order){
    const kuma=actor('Bartholomew Kuma','base',3.31,21,'warlord')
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

  function prepare(beat,trip,west){
    const {kind,stop,transport}=beat
    if(beat.story)return storyScene(beat,{group,shape,actor,ring,cleanup})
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
    // Rocketman is drawn in world space with the rails.
    if(transport==='train'||kind==='sky')return ()=>{}
    if(transport==='paw'||(stop===22&&kind==='visit')){
      const luffy=actor('Monkey D. Luffy','look-grove',1.8,stop)
      const wave=ring(luffy,foam)
      return t=>{luffy.rotation.z=-t*pi*.6;luffy.userData.pose(t);wave.scale.setScalar(1.1+.12*Math.sin(t*22))}
    }
    const alternate=transport??({23:'marine-battleship',24:'polar-tang',25:'perfume-yuda'})[stop]
    // At Syrup Village the new ship is still in the yard. The other
    // arrivals use the correct vessel but haven't met the new recruits.
    const vessel=stop===4&&kind==='visit'?voyage(3):alternate&&fleetModel('ship-'+alternate,[])
    const carrier=group()
    if(vessel){
      const size=new T.Box3().setFromObject(vessel.root).getSize(new T.Vector3())
      carrier.scale.setScalar(3.2/Math.max(size.x,size.y,size.z))
      carrier.rotation.set(.26,-.38,0)
      carrier.add(vessel.root)
      cleanup.push(()=>vessel.dispose())
    }else{
      const parent=trip.root.parent
      if(stop===19&&kind==='launch')trip.crew.getObjectByName('Usopp').visible=false
      if(stop&&kind==='visit'){
        const aboard=new Set(crewAt(stop,{arrival:true}).map(m=>m.name))
        for(const m of trip.crew.children)m.visible=aboard.has(m.name)
      }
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
    // Keep the coating around the hull through the descent and passage.
    // Rising bubbles take the place of a surface wake below the waves.
    const veil=bubble?shape(group(),new T.PlaneGeometry(80,60),0x075078,.001):null
    if(veil)veil.position.z=-6
    const bubbles=bubble?Array.from({length:28},(_,i)=>{
      const bead=ring(group(),i%3?0x98f1ff:0xffffff,.112)
      bead.name='Rising air'
      return bead
    }):[]
    const moving=kind==='sail'||kind==='current'||kind==='escape'
    const wake=Array.from({length:moving?12:4},(_,i)=>{
      if(!moving)return ring(carrier,foam,.023)
      const wave=shape(carrier,new T.SphereGeometry(1,9,5),foam,.75)
      wave.rotation.y=(i%2?1:-1)*.31
      return wave
    })
    if(burn)trip.crew.visible=false
    const rapids=kind==='current'
    const spray=rapids||kind==='falls'||beat.burst
    const mist=spray?Array.from({length:26},()=>shape(carrier,new T.SphereGeometry(.09,7,5),foam,.72)):[]
    const bolt=kind==='storm'?shape(carrier,new T.ConeGeometry(.166,3.4,4),0xffec8d):null
    return (t,heading)=>{
      const sail=kind==='sail'||kind==='escape'
      if(vessel)vessel.tick(true)
      else trip.tick(true,kind==='escape'?t:sail?(beat.burst?Math.min(1,t*2.1):t):1,beat.burst)
      const rise=smoothstep(t,.08,.91)
      for(const [i,gate] of gates.entries())gate.position.x=(i?1:-1)*(1.18+rise*1.86)
      carrier.position.y=-.19+(kind==='surface'?1.39*rise:
        kind==='descent'?-.59*rise:kind==='dive'||kind==='falls'?1.19*(1-rise):
        burn?-.39*rise:0)
      carrier.position.x=kind==='launch'?-2*(1-rise):kind==='escape'?(west?-1:1)*3*rise:0
      if(kind==='reunion')trip.crew.children.forEach((member,i)=>{
        member.visible=t>.035+i*.084
      })
      carrier.rotation.z=kind==='storm'?.21*Math.sin(t*18):burn?-.16*rise:0
      if(heading){
        // Steer around the vertical axis. A screen-space roll would flip
        // the Merry upside down on the southwest-facing inlet.
        carrier.position.y=0
        carrier.rotation.set(heading.tilt,heading.yaw,heading.pitch)
      }
      if(shell){
        const depth=heading?.depth??0
        const waterline=Math.sin(pi*depth)
        const seal=kind==='surface'?smoothstep(depth,0,.24):1
        shell.scale.setScalar(seal)
        shell.material.opacity=.165*seal
        veil.material.opacity=waterline**6
        veil.visible=waterline>.21
        carrier.position.y+=(kind==='dive'?-.45:kind==='surface'?.45:0)*waterline
        for(const [i,bead] of bubbles.entries()){
          const age=(i*.382+t*beat.duration*.00047)%1
          const radius=.019+.046*(.5+.5*Math.sin(i*17))
          bead.position.set((i%2?1:-1)*(.77+.24*(i%9))+.088*Math.sin(i+age*7),
            -1.86+4.074*age,.721)
          bead.scale.setScalar(radius*(.57+age))
          bead.material.opacity=depth*.82*Math.sin(pi*age)
        }
      }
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
        const age=(t*(rapids?8:2)+i*.283)%1
        if(rapids){
          drop.position.set(.56-age*2.35,.04+.42*Math.sin(age*pi),(i%2?1:-1)*(.31+age*.49))
          drop.scale.set(1.7,.58,.7)
          drop.material.opacity=1-age
          return
        }
        drop.position.set(sail?-1-age*1.92:Math.sin(i*3.71)*.81,
          sail?.21-age*age:-age*2.7,.39*Math.cos(i))
        drop.scale.set(.6+age,1+age*2,.71)
        drop.material.opacity=(1-age)*(sail?1-smoothstep(t,.22,.52):1)
      })
      wake.forEach((wave,i)=>{
        wave.visible=!(heading?.depth>.1)
        if(moving){
          const age=(t*beat.duration/1100+i*.418)%1
          wave.position.set(.66-3.23*age,.024,(i%2?1:-1)*(.34+age*(rapids?.59:1.04)))
          wave.scale.set(.19+age*.42,.026,.067+age*.033)
          wave.material.opacity=.86*(1-age)
          return
        }
        const age=(t*2+i/4)%1
        wave.rotation.x=pi/2
        wave.scale.set(1.14+age,.67+age,1)
        wave.position.set(0,0,0)
        wave.material.opacity=(1-age)*.69
      })
    }
  }
  return {reset,draw(renderer,beat,t,w,h,cx,cy,unit,trip,west=false,heading){
    if(beat!==active){reset();animate=prepare(beat,trip,west);active=beat}
    animate(t,heading)
    for(const sync of effects)sync()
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

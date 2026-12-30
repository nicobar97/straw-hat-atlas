import {treasureModel} from '../scene/treasures.js'
import * as T from 'three'
import {createCharacter,disposeCharacter} from '../scene/characters/index.js'
import {fleetModel} from '../scene/ships/index.js'
import {voyage} from '../scene/voyage.js'
import {animalModels,surfaceMotion} from '../scene/wildlife.js'
import {buildModel} from '../scene/models.js'
import {mountEffects} from '../scene/characters/effects.js'
import {characterIdle} from '../scene/characters/idle.js'
import {time} from '../scene/tide.js'
import {addLife,animateModel,disposeModel} from '../scene/island-life.js'

// Only the surfacing portion is modeled. A small water plane marks the cut.
const water=new T.MeshStandardMaterial({color:0x1289aa,roughness:.36,side:T.DoubleSide})
const foam=new T.MeshBasicMaterial({color:0x8be4e6,side:T.DoubleSide})
function animalStudy(key){
  const group=new T.Group(),body=animalModels[key]()
  // Sink the unfinished underside into the base even when viewed from below.
  const positions=body.geometry.attributes.position
  for(let i=0;i<positions.count;i++){
    if(positions.getY(i)<-2)positions.setY(i,-2)
  }
  group.scale.setScalar(.018)
  const pool=new T.Mesh(new T.CylinderGeometry(63,61,3,80),water)
  pool.position.y=-1.5
  const wake=new T.Group()
  group.add(pool,body,wake)
  for(let i=0;i<8;i++){
    const arc=new T.RingGeometry(54+i%3*2,55+i%3*2,16,1,i*Math.PI/4,.48)
    arc.rotateX(-Math.PI/2).translate(0,.15,0)
    wake.add(new T.Mesh(arc,foam))
  }
  const spray=key==='whale'?body.children[0]:null
  group.userData.surface=seconds=>{
    const phase=seconds*.95
    surfaceMotion(body,spray,phase)
    body.rotation.y=.085*Math.sin(.65*phase)
    const pulse=1+.04*Math.sin(phase-.9)
    wake.scale.set(pulse,1,pulse)
    wake.rotation.y=.07*Math.cos(phase)
  }
  return group
}

// Keep the interactive study and the saved previews in the same light and pose.
export function modelScene(){
  const scene=new T.Scene()
  const sun=new T.DirectionalLight(0xffefd7,2.52)
  sun.position.set(-4,7,3)
  const back=new T.DirectionalLight(0xadeeff,1.58)
  back.position.set(1,2,-4)
  scene.add(sun,back,new T.HemisphereLight(0xe4f6ff,0xd3c2b9,1.59))
  const camera=new T.OrthographicCamera(-1,1,1,-1,.01,100)
  const target=new T.Vector3(), size=new T.Vector3()
  let mesh, fx, id, detailed, character, form, trip,visit

  function clear(){
    if(!mesh) return
    fx?.dispose()
    fx=null
    scene.remove(mesh)
    if(trip){trip.dispose();trip=null}
    else if(character)disposeCharacter(mesh)
    else disposeModel(mesh)
    mesh=null
  }

  function show(place,detail,angle,turntable=false,still=false){
    if(!mesh || id!==place.id || visit!==place.visit || form!==place.form || detailed!==detail){
      clear()
      form=place.form
      character=place.character
      trip=place.crewStop!=null?voyage(place.crewStop):fleetModel(place.id)
      mesh=place.kind?treasureModel(place):trip?trip.root:character?createCharacter(character,form):place.model?animalStudy(place.model):buildModel(place,detail)
      scene.add(mesh)
      if(character&&!trip)fx=mountEffects(scene,mesh)
      id=place.id
      visit=place.visit
      detailed=detail
    }
    if(mesh.userData.fixedBackdrop)turntable=false
    const direction=trip
      ? ({front:place.crewStop!=null?[.54,.36,1]:[.78,.44,1],dock:[1,.43,1],overhead:[0,1,.001],back:[-.58,.38,-1],overview:[0,.16,1]})[angle]
      : place.kind==='fruit'&&place.style
      ? ({front:[0,.13,1],overhead:[0,1,.001],back:[0,.13,-1],overview:[1,.32,.4]})[angle]
      : character
      ? ({front:[0,.09,1],overhead:[0,1,.001],back:[0,.09,-1],overview:[1,.1,0]})[angle]
      : place.model
      ? ({front:[1,.34,.58],overhead:[0,1,.001],back:[-1,.42,-.6],overview:[.04,.26,1]})[angle]
      : angle==='overhead' ? [0,1,.001] : angle==='back' ? [-.58,.42,-1] : [.36,id===8 ? 1.65 : .61,1]
    camera.zoom=1
    camera.position.set(...direction).setLength(10)
    camera.lookAt(0,0,0)
    camera.updateMatrixWorld()
    // Fit actual vertices in camera space so tall landmarks and cutaways stay visible.
    mesh.updateMatrixWorld()
    const bounds=new T.Box3(), point=new T.Vector3()
    const elevation=new T.Vector3(...direction).normalize().y
    const horizontal=Math.sqrt(1-elevation*elevation)
    const parts=[]
    if(trip||character||place.model||place.kind)mesh.traverse(obj=>{if(obj.isMesh)parts.push(obj)})
    else parts.push(...mesh.children)
    for(const obj of parts){
      if(!obj.isMesh || obj.userData.life) continue
      const mat=turntable ? obj.matrixWorld : new T.Matrix4().multiplyMatrices(camera.matrixWorldInverse,obj.matrixWorld)
      const pos=obj.geometry.attributes.position
      for(let i=0;i<pos.count;i++){
        point.fromBufferAttribute(pos,i).applyMatrix4(mat)
        if(!turntable){
          bounds.expandByPoint(point)
          continue
        }
        // Project the whole circle swept out by each vertex during a revolution.
        const r=Math.sqrt(point.x*point.x+point.z*point.z), y=point.y*horizontal
        bounds.expandByPoint(point.set(-r,y-r*elevation,0))
        bounds.expandByPoint(point.set(r,y+r*elevation,0))
      }
    }
    bounds.getSize(size)
    if(!(size.y>0 && Number.isFinite(size.x+size.y))) throw new Error('Empty or invalid model '+place.name)
    bounds.getCenter(target)
    if(turntable) target.y/=horizontal
    else target.applyMatrix4(camera.matrixWorld)
    // Bound the extra room for wisps in stills so a long trail cannot
    // dwarf the subject. Playback retains the full effect envelope.
    if(fx){
      const limit=still?Math.max(size.x,size.y)*1.18:Infinity
      const view=turntable?null:camera
      size.x=Math.max(size.x,Math.min(limit,fx.width(target,view)))
      size.y=Math.max(size.y,Math.min(limit,fx.sparkHeight(target,view)))
    }
    // Large attacks can extend beyond the normal orbit and near plane.
    if(character&&!still){
      const sweep=mesh.userData.motionRadius
      if(sweep){
        target.x=target.z=0
        size.x=Math.max(size.x,2*sweep)
        size.y=Math.max(size.y,horizontal*7.5+2*sweep*elevation)
      }
      size.multiplyScalar(mesh.userData.motionMargin??1)
    }
    if(character)camera.position.setLength(Math.max(10,size.length()*.92))
    camera.position.add(target)
    return mesh
  }

  function fit(aspect,padding=.55){
    const h=Math.max(size.y,size.x/aspect)*padding, w=h*aspect
    Object.assign(camera,{left:-w,right:w,top:h,bottom:-h})
    camera.updateProjectionMatrix()
  }

  // Set up motion only for interactive displays. Captures keep the rest pose.
  function playback(){
    if(trip)return progress=>trip.tick(true,progress,progress!=null)
    if(character||mesh.userData.surface){
      const update=character?characterIdle(mesh):mesh.userData.surface
      return ()=>{update(time.value);fx?.update(time.value)}
    }
    addLife(mesh,id,visit?.id)
    return ()=>animateModel(mesh)
  }

  return {scene,camera,target,show,fit,clear,playback}
}

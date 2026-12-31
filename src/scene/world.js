import {routeStage} from './route-stage.js'
import {course,anchorage,sunnyBerths} from '../data/course.js'
import {routeTrack} from './route-track.js'
import {W,H} from '../data/chart.js'
import * as T from 'three'
import {extraIslands,siteWidth,chartTilt} from './tide.js'
import {places,journey} from '../data/places.js'
import {addLife,animateModel,disposeModel} from './island-life.js'
import {wildlife} from './wildlife.js'
import {strangeSeas} from './strange-seas.js'
import {archipelago} from './archipelago.js'
import {blueSeas} from './blue-seas.js'
import {seaTrain} from './sea-train.js'
import {knockUpStream} from './knock-up.js'
import {passages} from './passages.js'
import {ridge,mountainRun} from './ridge.js'
import {buildModel,modelId} from './models.js'
import {addHarbor,fitHarbor,behindIsland,pickVessel} from './ships/harbor.js'
import {voyage,usesBurst} from './voyage.js'
import {ocean} from './ocean.js'
import {below,submergeIsland,undersea} from './undersea.js'
export {W,H}
export const wrap=x=>((x+1800)%3600+3600)%3600-1800
const pi=Math.PI
// The two close berths sit within a ship length of the island pin. Use a
// smaller overview vessel there and ease its size along the crossing.
const shipScale=p=>sunnyBerths[p.id]?siteWidth(p)*.3:17

// Keep the ship out of the label below each island. Use the north or west
// shore where a neighbouring island or sea creature occupies the east side.
function offshore(p){
  if(sunnyBerths[p.id])return anchorage(p,siteWidth)
  const distance=siteWidth(p)+25
  if([3,4,7,18,22,23,24,28].includes(p.id))return {id:p.id,x:p.x,y:p.y-distance}
  const side=[0,13,21,25,26].includes(p.id)?-1:1
  const dx=distance/Math.cos(p.y*pi/H)
  return {id:p.id,x:p.x+side*dx,y:p.y+10}
}

export function makeWorld(canvas,shipButton,createButton){
  if(!canvas.getContext('webgl2',{alpha:true,antialias:true}))return null
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  // The world and the journey foreground are two passes of one map frame.
  renderer.info.autoReset=false
  let frames=0
  if(import.meta.env?.PROD)renderer.debug.checkShaderErrors=false
  // Limit the offscreen pixel budget for the animated layer. HTML and type retain full device resolution.
  const scene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,.01,10)
  const perspective=new T.PerspectiveCamera(36,1,.0005,120)
  let camera=ortho
  camera.position.z=4
  const world=new T.Group(),flat=new T.Group()
  const orbit=new T.Group()
  orbit.add(world);scene.add(orbit,flat)
  const berth=new T.Group(),deck=new T.Group()
  berth.add(deck)
  let trip,port,origin,departure,track,chartTrack
  let stage
  let playing
  // Keep the two coasts in full detail throughout the crossing. Harbor
  // buttons and a second copy of the crew belong only to manual inspection.
  const shores=new Map()
  function detailRoute(ids){
    for(const [id,mesh] of shores){
      if(ids.includes(id)&&mesh.parent.parent===(view.globe?world:flat))continue
      mesh.parent.children[0].visible=true
      mesh.removeFromParent()
      disposeModel(mesh)
      shores.delete(id)
    }
    for(const id of ids){
      if(shores.has(id))continue
      const model=models.find(m=>m.p.id===modelId(id))
      if(!model)continue
      const site=view.globe?model.globeSite:model.chartSite
      const mesh=buildModel(model.p,true)
      if(id===27)submergeIsland(mesh)
      if(view.globe)mesh.rotation.x=pi/2
      else{
        mesh.matrixAutoUpdate=false
        mesh.matrix.copy(site.children[0].matrix)
      }
      site.children[0].visible=false
      site.add(mesh)
      shores.set(id,mesh)
    }
  }
  function stopTracking(){
    stage?.reset()
    detailRoute([])
    playing=null
    departure=undefined
  }
  let globeRun,chartRun,chartMountain
  function follow(beat,progress,unit,wide,globe=view.globe){
    if(playing?.beat!==beat||playing.globe!==globe){
      playing=routeTrack(beat,globe,()=>{
        if(globe)return globeRun??=mountainRun(mountain.geometry,false)
        maps??=buildChart()
        return chartRun??=mountainRun(chartMountain.geometry,true)
      })
    }
    Object.assign(playing,{progress,unit,wide})
    return playing.at(progress)
  }
  function sail(p){
    if(port?.id===p.id)return trip
    if(playing){stage?.reset();playing=null}
    trip?.dispose()
    deck.clear()
    const destination=offshore(p)
    origin=port||destination
    port=destination
    track=course(origin,port)
    const onChart=p=>sunnyBerths[p.id]?anchorage(places[p.id],siteWidth,false):p
    chartTrack=sunnyBerths[origin.id]||sunnyBerths[port.id]?course(onChart(origin),onChart(port)):track
    trip=voyage(p.id,sailingProgress,usesBurst(origin.id,p.id),undefined,true)
    departure=performance.now()
    deck.add(trip.root)
    return trip
  }
  function sailingProgress(){
    return view.motion&&origin!==port&&departure!==undefined
      ?T.MathUtils.smoothstep(performance.now()-departure,0,usesBurst(origin.id,port.id)?1450:650):1
  }
  function positionShip(){
    if(!trip)return
    // The local group has its own correctly scaled ship for this visit.
    berth.visible=!focused&&!playing
    if(focused||playing)return
    const progress=sailingProgress()
    const {x,y}=(view.globe?track:chartTrack).at(progress)
    const size=T.MathUtils.lerp(shipScale(origin),shipScale(port),progress)
    if(view.globe){
      if(berth.parent!==world)world.add(berth)
      berth.rotation.set(y*pi/H,x*pi/1800,0,'YXZ')
      berth.position.set(0,0,T.MathUtils.lerp(1.003,1,view.closeBlend)).applyQuaternion(berth.quaternion)
      berth.scale.setScalar(size/536)
    }else{
      if(berth.parent!==flat)flat.add(berth)
      berth.rotation.set(0,0,0)
      berth.position.set(wrap(x-view.x),view.y-y,4)
      berth.scale.setScalar(size)
    }
    // Fade out the overview tilt so the mast follows the sea normal up close.
    const tilt=view.globe?T.MathUtils.lerp(.76,pi/2,view.closeBlend):chartTilt
    deck.rotation.set(tilt,sunnyBerths[port.id]?.[2]??-.32,0)
    trip.tick(view.motion,progress)
  }
  const traffic=passages(world,flat)
  const railway=seaTrain(world,flat)
  const stream=knockUpStream(world,flat)
  const seaLife=wildlife(world,flat)
  const view={x:0,y:0,zoom:1,globe:true,closeBlend:0}
  const mountain=ridge('globe')
  const models=places.filter(p=>p.id!==8&&modelId(p.id)===p.id).map(p=>{
    const obj=buildModel(p)
    const globeSite=new T.Group(),chartSite=new T.Group()
    const lon=p.x*pi/1800,lat=p.y*pi/H
    globeSite.userData.place=chartSite.userData.place=p.id
    globeSite.rotation.set(lat,lon,0,'YXZ')
    globeSite.position.set(0,0,1).applyQuaternion(globeSite.quaternion)
    const width=siteWidth(p),scale=width/536
    const {coasts}=obj.userData
    // Set the beach at the height of the sphere one island radius from center.
    const height=p.id===62?.109:coasts.length?Math.sqrt(1-scale*scale)-1:0
    globeSite.position.multiplyScalar(1+height)
    // Local Y follows the surface normal. Z runs south along the meridian.
    obj.rotation.x=pi/2;globeSite.add(obj)
    world.add(globeSite);flat.add(chartSite)
    globeSite.scale.setScalar(scale)
    chartSite.scale.setScalar(width)
    // A peak can still silhouette against the sky after its shore passes
    // the horizon. Cull only when the whole island fits behind the ocean.
    globeSite.updateMatrixWorld()
    const bounds=new T.Box3().setFromObject(obj)
    const radius=bounds.getBoundingSphere(new T.Sphere()).radius+bounds.getCenter(new T.Vector3()).distanceTo(globeSite.position)
    const horizon=-Math.sqrt(Math.max(0,globeSite.position.lengthSq()-Math.max(0,1-radius)**2))
    return {p,coasts,globeSite,chartSite,horizon}
  })
  const seas=blueSeas(world,flat)
  const islets=archipelago(world,flat)
  const mysteries=strangeSeas(world,flat)
  const surf=seas.surf.concat(islets.surf)
  const trench=undersea(world,flat)
  const water=ocean(false,models,surf)
  water.layers.enable(below)
  world.add(water,mountain)
  let maps,chartWater
  function buildChart(){
    for(const {globeSite,chartSite} of models){
      const model=globeSite.children[0].clone()
      // Keep the oblique silhouette but make local Y=0 coplanar with the chart.
      model.matrixAutoUpdate=false
      model.matrix.set(1,0,0,0, 0,Math.cos(chartTilt),-Math.sin(chartTilt),0, 0,1,0,0, 0,0,0,1)
      chartSite.add(model)
    }
    const plane=ocean(true,models,surf),a=ridge('flat'),b=ridge('flat',1)
    chartMountain=a
    chartWater=plane.material.uniforms.submerged
    plane.layers.enable(below)
    return [-1,0,1].map(i=>{
      const m=new T.Group(),edge=b.clone()
      edge.position.x=W/2;m.add(plane.clone(),a.clone(),edge);flat.add(m)
      return m
    })
  }
  // Reverse Mountain is part of the continuous Red Line. Give the channel
  // a local frame for its ship even when wheel zoom leaves the voyage elsewhere.
  const channel=new T.Group()
  channel.rotation.set(places[8].y*pi/H,places[8].x*pi/1800,0,'YXZ')
  channel.position.set(0,0,1).applyQuaternion(channel.quaternion)
  channel.scale.setScalar(.165)
  world.add(channel)
  // One detached visit can pass from the preview to the globe, or survive
  // a zoom reversal. Visit IDs distinguish return trips to the same island.
  let focused=null,spare=null
  function retainIsland(visit,mesh){
    if(visit===8||focused?.visit===visit||spare?.visit===visit)return false
    if(spare)disposeModel(spare.mesh)
    spare={visit,mesh}
    return true
  }
  // For a direct tap there may be no panel preview. Build the terrain,
  // residents and harbor on separate approach frames. A cancelled approach
  // leaves at most one detached model, with no active buttons or animations.
  function prepareIsland(visit){
    if(visit<0||visit===8||focused?.visit===visit)return
    if(spare?.visit!==visit){
      const next=models.find(m=>m.p.id===modelId(visit))
      if(!next)return
      retainIsland(visit,buildModel(next.p,true))
      spare.phase=1
    }else if(spare.phase===1){
      addLife(spare.mesh,modelId(visit),visit)
      spare.phase=2
    }else if(spare.phase===2){
      addHarbor(spare.mesh,visit)
      spare.phase=0
    }
  }
  function highResolution(visit){
    if(focused?.visit===visit||!focused&&visit<0)return
    if(focused){
      for(const {button} of focused.targets)button.remove()
      focused.mesh.removeFromParent()
      if(focused.overview)focused.overview.visible=true
      const old=focused
      focused=null
      if(spare?.visit===visit||!retainIsland(old.visit,old.mesh))disposeModel(old.mesh)
    }
    const next=models.find(m=>m.p.id===modelId(visit))
    if(!next&&visit!==8)return
    const globeSite=next?.globeSite??channel
    const overview=next?.globeSite.children[0]
    while(spare?.visit===visit&&spare.phase)prepareIsland(visit)
    const reuse=spare?.visit===visit
    const mesh=reuse?spare.mesh:next?buildModel(next.p,true):new T.Group()
    let harbor
    if(reuse){
      spare=null
      harbor=mesh.children.find(node=>node.userData.life==='harbor')
      fitHarbor(harbor,globeSite.scale.x)
    }else{
      if(next)addLife(mesh,next.p.id,visit)
      harbor=addHarbor(mesh,visit,globeSite.scale.x)
    }
    // Include the harbor, cast and weather when descending in free orbit.
    // A cached island can already have all three attached.
    if(visit===27)submergeIsland(mesh)
    if(next)overview.visible=false
    mesh.rotation.x=pi/2
    globeSite.add(mesh)
    const targets=[]
    if(createButton&&harbor)for(const mount of harbor.children){
      const {ship}=mount.userData
      if(ship.crewStop==null)targets.push({mount,button:createButton(ship,places[visit])})
    }
    focused={visit,mesh,globeSite,overview,targets,harbor,localVoyage:harbor?.userData.voyage}
  }
  const light=new T.DirectionalLight(0xffeed9,2.38)
  light.position.set(-2,4,3)
  light.castShadow=true
  light.shadow.mapSize.set(1024,1024)
  Object.assign(light.shadow.camera,{left:-.24,right:.24,top:.24,bottom:-.24,near:.1,far:12})
  light.shadow.bias=-.00015;light.shadow.normalBias=.0008
  light.target.position.set(0,0,1);scene.add(light.target)
  renderer.shadowMap.type=T.PCFShadowMap
  const bounce=new T.DirectionalLight(0xade6ff,1.3);bounce.position.set(4,1,-2)
  const skyLight=new T.HemisphereLight(0xfffbef,0xacc5ec,1.77)
  for(const lamp of [light,bounce,skyLight])lamp.layers.enable(below)
  scene.add(light,bounce,skyLight)
  const halo=new T.Mesh(new T.SphereGeometry(1.09,128,64),new T.ShaderMaterial({
    side:T.BackSide,transparent:true,depthWrite:false,
    vertexShader:'varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 n;void main(){float a=abs(normalize(n).z);gl_FragColor=vec4(.27,.79,1.,pow(smoothstep(.0,.445,a),3.)*.63);}'
  }))
  scene.add(halo)
  // Compile the island lighting variants after the first globe paint.
  // Three gathers lights and shader keys synchronously, then polls the
  // parallel compiler. Restore the overview settings before the next draw.
  function warmIsland(){
    if(!canvas.isConnected||focused||playing||!world.visible||
      !renderer.extensions.has('KHR_parallel_shader_compile'))return
    const fog=scene.fog,shadows=renderer.shadowMap.enabled
    try{
      scene.fog=new T.Fog(0x9bd3e9,1,2)
      renderer.shadowMap.enabled=true
      renderer.compileAsync(scene,perspective)
    }finally{
      renderer.shadowMap.enabled=shadows
      scene.fog=fog
      water.material.needsUpdate=true
    }
  }
  requestAnimationFrame(()=>requestAnimationFrame(warmIsland))
  const ray=new T.Raycaster(),pointer=new T.Vector2()
  const shipCenter=new T.Vector3(),normal=new T.Vector3()
  let width,height
  function visibleVoyage(){
    if(!focused)return trip
    return focused.visit===port?.id?focused.localVoyage:null
  }
  function projectShip(ambient){
    if(!shipButton)return
    if(focused)for(const target of focused.targets){
      const {button,mount}=target
      // Only camera input changes which berths are obscured by terrain.
      if(!ambient){
        shipCenter.set(0,.68,0).applyMatrix4(mount.matrixWorld)
        const distance=shipCenter.distanceTo(camera.position)
        ray.setFromCamera(shipCenter.project(camera),camera)
        target.obscured=behindIsland(ray,focused.harbor,distance)
      }
      if(target.obscured){button.hidden=true;continue}
      projectButton(button,mount.children[0],view.radius*focused.globeSite.scale.x*mount.scale.x)
    }
    const active=visibleVoyage()
    if(!active){shipButton.hidden=true;return}
    const radius=focused?view.radius*focused.globeSite.scale.x*active.root.parent.scale.x
      :(view.globe?view.radius:view.scale)*berth.scale.x
    projectButton(shipButton,active.root,radius)
  }
  function projectButton(button,root,radius){
    // Project the moving deck with the same camera as the globe or flat chart.
    shipCenter.set(0,.68,0).applyMatrix4(root.matrixWorld)
    normal.set(0,0,1).transformDirection(focused?.globeSite.matrixWorld??berth.matrixWorld)
    const facing=camera.isPerspectiveCamera?normal.dot(camera.position)-normal.dot(shipCenter):normal.z
    shipCenter.project(camera)
    const {x,y,z}=shipCenter
    button.hidden=facing<=0||Math.abs(x)>1||Math.abs(y)>1||Math.abs(z)>1
    if(button.hidden)return
    const diameter=Math.max(30,Math.min(96,Math.round(radius*2.7)))
    button.style.width=diameter+'px'
    button.style.transform=`translate(${Math.round((1+x)*width/2)}px,${Math.round((1-y)*height/2)}px) translate(-50%,-50%)`
  }
  function onShip(px,py){
    const active=visibleVoyage()
    pointer.set(px*2/width-1,1-py*2/height)
    ray.setFromCamera(pointer,camera)
    if(focused)return pickVessel(ray,focused.harbor)
    if(!active||shipButton?.hidden)return false
    return ray.intersectObjects([active.root.children[0],active.crew],true).length>0
  }
  const clickable=[]
  function pick(px,py){
    pointer.set(px*2/canvas.clientWidth-1,1-py*2/canvas.clientHeight)
    ray.setFromCamera(pointer,camera)
    const result=ray.intersectObjects(clickable,true)[0]
    if(!result)return -1
    let node=result.object
    while(node&&node.userData.place==null)node=node.parent
    return node?.userData.place??-1
  }
  // A GPU completion signal regularly arrives one refresh late on tablets.
  // Leave one frame of overlap for interaction and playback. Ambient motion
  // can wait for the newest frame and should never delay a gesture.
  let previousFence=null,latestFence=null
  // Keep the map and foreground at the same 2x density as the labels
  // on Retina tablets, including a full 2816 × 2064 iPad Pro display.
  // Limit oversized desktop buffers, never change resolution mid-scene.
  function resize(w,h,dpr){
    const ratio=Math.min(dpr,Math.sqrt(6291456/(w*h)))
    renderer.setDrawingBufferSize(w,h,ratio)
  }
  const gl=renderer.getContext()
  const pending=fence=>!!fence&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED
  const busy=()=>pending(previousFence)
  function render(ambient=false){
    if(ambient?pending(latestFence):playing&&view.motion&&busy())return
    if(previousFence)gl.deleteSync(previousFence)
    previousFence=latestFence
    positionShip()
    seas.draw(view)
    islets.draw(view)
    mysteries(view)
    railway(view,playing)
    stream(view,playing)
    traffic(view)
    seaLife(view)
    for(const {globeSite,chartSite} of models){
      const site=world.visible?globeSite:chartSite
      if(site.visible)animateModel(site.children.at(-1))
    }
    if(focused?.globeSite===channel)animateModel(focused.mesh)
    renderer.info.reset()
    if(camera.layers.isEnabled(below))trench(view)
    renderer.render(scene,camera)
    if(playing){
      const {beat,progress,unit}=playing
      stage??=routeStage()
      stage.draw(renderer,beat,progress,width,height,view.cx,view.cy,unit,trip,playing.west,playing.heading)
      if(shipButton)shipButton.hidden=true
    }else projectShip(ambient)
    latestFence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
    frames++
  }
  return {
    pick,sail,onShip,follow,stopTracking,busy,retainIsland,prepareIsland,
    get frames(){return frames},
    get renderStats(){return renderer.info.render},
    get port(){return port},
    get inHarbor(){return !!focused},
    riverLift(x,inlet){
      globeRun??=mountainRun(mountain.geometry,false)
      return globeRun.liftAt(x,inlet)
    },
    tick:()=>render(true),
    radius(id){return models.find(m=>m.p.id===modelId(id))?.globeSite.scale.x||.165},
    resize,
    draw(w,h,cx,cy,r,x,y,globe,scale,options,selected,nav){
      width=w;height=h
      Object.assign(view,{x,y,cx,cy,radius:r,scale,extra:options.extra&&!options.safe,zoom:playing?6:globe?nav.zoom:1,globe,motion:options.motion,wildlife:options.wildlife})
      const chosen=places[selected]
      // A searched location stays visible even when the optional layer is off.
      const showSelected=!options.extra&&chosen?.extra
      extraIslands.value.set(options.extra?1:0,showSelected?chosen.x/W:0,
        showSelected?-chosen.y/H:0,showSelected?siteWidth(chosen):0)
      const t=!globe?0:playing?1:T.MathUtils.smoothstep(nav.zoom,2.7,5.2)
      view.closeBlend=t
      const site=modelId(nav.target)
      // Zoom is exponential. Spread orbit rotation over the approach in
      // log space, independent of the shorter lens and detail transition.
      const tilt=site>=0&&globe&&!playing
        ?T.MathUtils.smoothstep(Math.log(nav.zoom),Math.log(2.7),Math.log(Math.min(10,nav.landingZoom||5.2))):t
      scene.fog=null
      const submerged=playing?.depth??(site===27?t:0)
      water.material.uniforms.submerged.value=submerged
      canvas.closest('main')?.classList.toggle('submerged',submerged>.5)
      const close=t>.1&&site>=0
      highResolution(close?nav.target:-1)
      if(renderer.shadowMap.enabled!==close){
        renderer.shadowMap.enabled=close
        water.material.needsUpdate=true
      }
      mountain.receiveShadow=true;mountain.castShadow=close&&site===8
      // The mountain extends beyond the island-sized shadow frustum.
      // Keep its edge out of the visible rapids when orbiting the summit.
      const shadowZoom=mountain.castShadow?.3:1
      if(light.shadow.camera.zoom!==shadowZoom){
        light.shadow.camera.zoom=shadowZoom
        light.shadow.camera.updateProjectionMatrix()
      }
      const anchor=site===8?.145:site===62?.109:0
      // Frame Elbaf around the Sun World village, between the roots and canopy.
      const halfHeight=site===8||site<0?0:(models.find(m=>m.p.id===site)?.globeSite.scale.x||0)*(site===34?.92:.4)
      const lift=playing?(playing.lift??0):(nav.landmarkLift??(anchor+halfHeight))*tilt
      if(playing)orbit.rotation.set(-.79+(playing.beat.kind==='sky'?-.13:.24)*playing.wide,0,0)
      else orbit.rotation.set(-nav.tilt*tilt,0,nav.yaw*tilt,'XYZ')
      orbit.position.set(0,0,-1-lift).applyQuaternion(orbit.quaternion)
      orbit.position.z+=1
      camera=t>.004?perspective:ortho
      camera.layers.set(submerged>=.5?below:0)
      const size=globe?r:scale
      if(camera===perspective){
        camera.fov=Math.max(.45,36*t);camera.aspect=w/h
        camera.position.z=1+h/(2*r*Math.tan(camera.fov*pi/360))
        const dist=camera.position.z-1
        // At the start of the perspective blend the camera is far from the unit sphere.
        // Enclose the actual scene so depth precision stays stable as the lens narrows.
        camera.near=Math.max(.002,dist-.48)
        camera.far=dist+3.6
        camera.setViewOffset(w,h,playing?w*.5-cx:nav.panX*t,h*.5-cy+nav.panY*t,w,h)
        // Avoid compiling a transient fog-only shader between globe and
        // harbor. At this distance the fog range still exceeds the globe.
        if(close||playing)scene.fog=new T.Fog(new T.Color(0x9bd3e9).lerp(new T.Color(0x046080),submerged),dist+.065,dist+(.528-.342*submerged)/t)
      }else{
      camera.position.z=globe?4:1000
      camera.near=globe?1:500
      Object.assign(camera,{left:-cx/size,right:(w-cx)/size,top:cy/size,bottom:(cy-h)/size,far:globe?10:2300})
      camera.updateProjectionMatrix()
      }
      light.position.set(-2,globe?4:1.6,globe?3:6)
      world.visible=globe;halo.visible=globe&&t<.1;flat.visible=!globe
      world.rotation.set(-y*pi/H,-x*pi/1800,-.21*(1-tilt),'ZXY')
      if(!globe)(maps??=buildChart()).forEach((m,i)=>m.position.set((i-1)*W-x,y,0))
      if(chartWater)chartWater.value=submerged
      if(playing){
        const id=playing.beat.stop
        detailRoute(journey[id+1]?[id,id+1]:[id])
      }
      clickable.length=0
      for(const {p,globeSite,chartSite,horizon} of models){
        const enabled=!p.extra||options.extra||modelId(selected)===p.id
        if(globe){
          const d=globeSite.position.clone().applyQuaternion(world.quaternion).z
          globeSite.visible=enabled&&d>horizon&&(!close||site===p.id||d>.86)
          if(globeSite.visible&&d>0)clickable.push(globeSite)
        }else{
          chartSite.visible=enabled
          if(enabled)clickable.push(chartSite)
          chartSite.position.set(wrap(p.x-x),y-p.y,p.id===62?59:0)
        }
      }
      render()
    }
  }
}

import {refreshView,zoomSteps} from './motion.js'
import * as T from 'three'
import {poolSurface} from '../scene/ocean.js'
import {poolShelf,poolRadius} from '../scene/tide.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {addLife,animateModel,disposeModel} from '../scene/island-life.js'
import {buildModel,modelId} from '../scene/models.js'
import {placeName,t} from '../i18n/index.js'
import {addHarbor,pickVessel} from '../scene/ships/harbor.js'
import {islandPicker} from './island-picker.js'

export function inspector(canvas,retainIsland){
  let ship,picker,fence,harbor,pending
  const ray=new T.Raycaster()
  let surface,renderer,controls,model,container,scene,camera,fit,place
  const size=new T.Vector3(),center=new T.Vector3()
  const resize=new ResizeObserver(()=>frame(false))
  let observeFrame=0
  function observeAfterMount(el){
    // Let the dock and panel settle before WebKit delivers the nested
    // observer's initial size. frame(true) paints the first view immediately.
    observeFrame=requestAnimationFrame(()=>{
      observeFrame=requestAnimationFrame(()=>resize.observe(el))
    })
  }
  function draw(ambient=false){
    if(!container||!renderer)return
    // Let input redraw immediately. Skip idle frames when the GPU is still
    // drawing the last one alongside the globe.
    const gl=renderer.getContext()
    if(fence){
      if(ambient===true&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return
      gl.deleteSync(fence)
    }
    if(ship)ship.tick()
    else animateModel(model)
    renderer.render(scene,camera)
    fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
  }
  function frame(reset){
    if(!container||!container.clientWidth)return
    const w=container.clientWidth,h=container.clientHeight
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    renderer.setSize(w,h,false)
    if(reset||!fit){
      const bound=new T.Box3()
      for(const obj of model.children)if(!obj.userData.life)bound.expandByObject(obj)
      if(ship)bound.set(new T.Vector3(-1.25,0,-.55),new T.Vector3(1.25,1.75,.55))
      bound.getSize(size);bound.getCenter(center)
      fit=Math.max(Math.hypot(size.x,size.z)*.77/camera.aspect,size.y+size.z*.38,size.x*.81)*1.82
      // Include the front rim of the water beneath the ship in its initial framing.
      center.y*=ship?.42:.78
      if(ship)fit*=1.1
      // Frame the near edge of the harbor above the viewer controls.
      if(model.getObjectByName('Harbor'))fit=Math.max(fit,4.52,4.54/camera.aspect)
      if(!ship&&place.id===8)fit*=1.22
      camera.position.copy(center).addScaledVector((!ship&&place.id===8?new T.Vector3(.36,1.52,.46):new T.Vector3(.36,.61,1)).normalize(),fit)
      controls.target.copy(center)
      controls.minDistance=.54;controls.maxDistance=fit*2.35;controls.update()
    }
    draw()
  }
  function setup(){
    renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
    if(import.meta.env?.PROD)renderer.debug.checkShaderErrors=false
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=T.PCFShadowMap
    scene=new T.Scene()
    camera=new T.PerspectiveCamera(42,1,.03,50)
    controls=new OrbitControls(camera,renderer.domElement)
    controls.minPolarAngle=.02;controls.maxPolarAngle=Math.PI*.493
    controls.addEventListener('start',zoom.cancel)
    controls.enablePan=false;controls.addEventListener('change',draw)
    renderer.domElement.tabIndex=0
    const sun=new T.DirectionalLight(0xffefd7,2.52)
    sun.position.set(-4,7,3)
    sun.castShadow=true
    Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:.1,far:16})
    sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.008;sun.shadow.bias=-.0002
    const back=new T.DirectionalLight(0xadeeff,1.58);back.position.set(1,2,-4)
    scene.add(sun,back,new T.HemisphereLight(0xe4f6ff,0xd3c2b9,1.59))
    surface=poolSurface();scene.add(surface)
    const pool=new T.Mesh(new T.CylinderGeometry(poolRadius,1.54,.12,128),new T.MeshStandardMaterial({color:0x087da6,roughness:.36}))
    pool.position.y=-.062;pool.receiveShadow=true;scene.add(pool)
    for(const [r,y,t,c] of [[1.584,-.004,.012,0x78dde4],[1.566,-.072,.013,0xffc15d]]){
      const ring=new T.Mesh(new T.TorusGeometry(r,t,8,128),new T.MeshStandardMaterial({color:c}))
      ring.rotation.x=Math.PI/2;ring.position.y=y;scene.add(ring)
    }
  }
  function detach(){
    pending=null
    zoom.cancel()
    picker?.remove()
    picker=null
    harbor=null
    if(renderer)renderer.domElement.style.cursor=''
    cancelAnimationFrame(observeFrame)
    resize.disconnect()
    if(!renderer)return
    if(fence){renderer.getContext().deleteSync(fence);fence=null}
    renderer.domElement.remove();container=null
    if(model){
      surface.material.uniforms.depthMap.value.dispose()
      scene.remove(model)
      if(ship)ship=null
      else if(!retainIsland?.(place.id,model))disposeModel(model)
      model=null
    }
  }
  function mount(el,p,preview){
    if(!renderer)setup()
    detach()
    container=el;place=p
    ship=preview
    model=ship?.root||buildModel(place,true)
    surface.material.uniforms.mountainPool.value=!ship&&place.id===8
    surface.material.uniforms.depthMap.value=poolShelf(model.userData.coasts||[])
    scene.add(model)
    el.prepend(renderer.domElement)
    refreshView(renderer.domElement)
    renderer.domElement.setAttribute('aria-label',t('{name} 3D model',{name:ship?.title||placeName(place)})+'. '+t('Drag to orbit and scroll to zoom.'))
    if(ship){
      el.dataset.model=ship.title
      delete el.dataset.triangles
      observeAfterMount(el);frame(true);return
    }
    el.dataset.model=String(modelId(place.id))
    el.dataset.triangles=String((model.children.at(-1).geometry.index?.count??model.children.at(-1).geometry.attributes.position.count)/3)
    observeAfterMount(el)
    addLife(model,modelId(place.id),place.id)
    harbor=addHarbor(model,place.id)
    frame(true)
    picker=islandPicker(renderer.domElement,model,place,controls,draw)
    draw()
  }
  const zoom=zoomSteps(factor=>{
    if(!model)return
    camera.position.sub(controls.target).multiplyScalar(factor).add(controls.target)
    controls.update()
    draw()
  })
  function shipAt(e){
    if(!harbor)return
    const {left,top,width,height}=renderer.domElement.getBoundingClientRect()
    ray.setFromCamera({x:2*(e.clientX-left)/width-1,y:1-2*(e.clientY-top)/height},camera)
    return pickVessel(ray,harbor)
  }
  return {mount,detach,shipAt,
    defer(el,p){pending=()=>mount(el,p)},
    reveal(){pending?.()},
    tick:()=>draw(true),reset(){
    zoom.cancel()
    picker?.reset()
    frame(true)
  },zoom:zoom.step}
}

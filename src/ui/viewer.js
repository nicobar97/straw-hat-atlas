import * as T from 'three'
import {poolSurface} from '../scene/ocean.js'
import {poolShelf,poolRadius} from '../scene/tide.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {addLife,animateModel,disposeModel} from '../scene/island-life.js'
import {buildModel,modelId} from '../scene/models.js'
import {placeName,t} from '../i18n/index.js'

export function inspector(canvas){
  let surface,renderer,controls,model,container,scene,camera,fit,place
  const size=new T.Vector3(),center=new T.Vector3()
  const resize=new ResizeObserver(()=>frame(false))
  function draw(){if(container&&renderer){animateModel(model);renderer.render(scene,camera)}}
  function frame(reset){
    if(!container||!container.clientWidth)return
    const w=container.clientWidth,h=container.clientHeight
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    renderer.setSize(w,h,false)
    if(reset||!fit){
      const bound=new T.Box3()
      for(const obj of model.children)if(!obj.userData.life)bound.expandByObject(obj)
      bound.getSize(size);bound.getCenter(center)
      fit=Math.max(Math.hypot(size.x,size.z)*.77/camera.aspect,size.y+size.z*.38,size.x*.81)*1.82
      center.y*=.78
      if(place.id===8)fit*=1.22
      camera.position.copy(center).addScaledVector((place.id===8?new T.Vector3(.36,1.52,.46):new T.Vector3(.36,.61,1)).normalize(),fit)
      controls.target.copy(center)
      controls.minDistance=.54;controls.maxDistance=fit*2.35;controls.update()
    }
    draw()
  }
  function setup(){
    renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=T.PCFShadowMap
    scene=new T.Scene()
    camera=new T.PerspectiveCamera(42,1,.03,50)
    controls=new OrbitControls(camera,renderer.domElement)
    controls.minPolarAngle=.02;controls.maxPolarAngle=Math.PI*.493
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
    resize.disconnect()
    if(!renderer)return
    renderer.domElement.remove();container=null
    if(model){
      surface.material.uniforms.depthMap.value.dispose()
      scene.remove(model)
      disposeModel(model)
      model=null
    }
  }
  function mount(el,p){
    if(!renderer)setup()
    detach()
    container=el;place=p
    model=buildModel(place,true)
    surface.material.uniforms.depthMap.value=poolShelf(model.userData.coasts||[])
    scene.add(model)
    el.prepend(renderer.domElement)
    renderer.domElement.setAttribute('aria-label',t('{name} 3D model',{name:placeName(place)})+'. '+t('Drag to orbit and scroll to zoom.'))
    el.dataset.model=String(modelId(place.id))
    el.dataset.triangles=String((model.children.at(-1).geometry.index?.count??model.children.at(-1).geometry.attributes.position.count)/3)
    resize.observe(el)
    frame(true)
    addLife(model,modelId(place.id));draw()
  }
  return {mount,detach,tick:draw,reset:()=>frame(true),zoom:v=>{if(model){camera.position.sub(controls.target).multiplyScalar(v).add(controls.target);controls.update();draw()}}}
}

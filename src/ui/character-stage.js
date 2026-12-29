import {heightGuide} from './height-guide.js'
import {refreshView,zoomSteps} from './motion.js'
import {
  Box3, DirectionalLight, HemisphereLight, OrthographicCamera, Scene, Vector3, WebGLRenderer,
  CircleGeometry, Mesh, MeshBasicMaterial
} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {mountEffects} from '../scene/characters/effects.js'
import {playIdle} from './character-playback.js'
import {createConquerorsHaki} from '../scene/conquerors-haki.js'
import {createCharacter,disposeCharacter} from '../scene/characters/index.js'

export function createCharacterStage(canvas,motion=true){
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context)return null
  const renderer=new WebGLRenderer({canvas,context})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  const scene=new Scene()
  const camera=new OrthographicCamera(-2,2,2,-2,.1,80)
  const controls=new OrbitControls(camera,canvas)
  controls.minZoom=.65
  controls.maxZoom=6
  controls.screenSpacePanning=true
  scene.add(new HemisphereLight(0xfffaff,0xffd0b4,1.52))
  function light(color,power,x,y,z){
    const l=new DirectionalLight(color,power)
    l.position.set(x,y,z)
    scene.add(l)
  }
  light(0xffecd4,2.13,4,7,5)
  light(0xc9ebff,1.12,-6,2,4)
  light(0xffefcb,2.79,-2,4,-4)
  const shadows=[]
  for(let i=1;i<=9;i++){
    const disk=new Mesh(new CircleGeometry(.057*i+.51,64),new MeshBasicMaterial({
      color:0x05121d,transparent:true,opacity:.073,depthWrite:false
    }))
    disk.rotation.x=-Math.PI/2
    shadows.push(disk)
    scene.add(disk)
  }
  const guide=heightGuide(canvas,camera,()=>{fit();draw()})
  let figure,fx,size,padding,haki,seconds=null
  function draw(){
    if(!figure||context.isContextLost())return
    fx?.update(seconds)
    if(haki?.root.visible)haki.update(seconds,camera,camera.right/camera.top)
    renderer.render(scene,camera)
    guide.draw()
  }
  function setConquerorsHaki(enabled){
    if(enabled&&!haki){
      haki=createConquerorsHaki()
      scene.add(haki.root)
    }
    if(!haki)return
    haki.root.position.set(0,0,0)
    haki.follow(figure)
    haki.root.visible=enabled
    if(size)haki.root.scale.setScalar(size.y)
  }
  function fit(){
    const {clientWidth:w,clientHeight:h}=canvas
    if(!size||!w||!h)return
    if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))
      renderer.setSize(w,h,false)
    const aspect=w/h
    const sweep=motion?figure.userData.motionRadius:0
    const radius=padding*Math.max(size.y,sparkHeight,Math.max(size.x,size.z)/aspect,
      sweep?Math.max(size.y*1.46,2*sweep/aspect):0)
    camera.left=-radius*aspect
    camera.right=-camera.left
    camera.top=radius
    camera.bottom=-radius
    camera.updateProjectionMatrix()
    guide.fit()
  }
  function view(angle='default'){
    zoom.cancel()
    refreshView(canvas)
    controls.target.set(0,size.y*.49,0)
    camera.zoom=1
    const offset=new Vector3(angle==='default'?6:0,2.38,angle==='back'?-18:18)
    camera.position.copy(controls.target).add(offset.setLength(Math.max(offset.length(),size.length())))
    camera.updateProjectionMatrix()
    if(!controls.update())draw()
  }
  let stopIdle,sparkHeight=0
  function show(name,form,{conquerorsHaki=false,stop,compare=true}={}){
    stopIdle?.()
    seconds=null
    fx?.dispose()
    if(figure)disposeCharacter(figure)
    figure=createCharacter(name,form)
    // Leave room for the wide backswing and keep the lead foot clear of the controls.
    padding=figure.getObjectByName('Elephant Gun')?.63:.56*(figure.userData.motionMargin??1)
    scene.add(figure)
    const bounds=new Box3().setFromObject(figure,true)
    size=bounds.getSize(new Vector3())
    const center=bounds.getCenter(new Vector3())
    if(motion&&figure.userData.motionRadius)center.x=center.z=0
    figure.position.set(-center.x,-bounds.min.y,-center.z)
    guide.show(figure,compare?name:null,form,stop)
    fx=mountEffects(scene,figure)
    const focus=new Vector3(0,size.y/2,0)
    size.x=Math.max(size.x,fx.width(focus))
    sparkHeight=fx.sparkHeight(focus)
    setConquerorsHaki(conquerorsHaki)
    for(const disk of shadows)disk.position.set(-center.x,0,-center.z)
    fit()
    view()
    if(motion)stopIdle=playIdle(figure,time=>{seconds=time;draw()})
  }
  const zoom=zoomSteps(factor=>{
    camera.zoom=Math.max(controls.minZoom,Math.min(controls.maxZoom,camera.zoom*factor))
    camera.updateProjectionMatrix()
    draw()
  })
  controls.addEventListener('start',zoom.cancel)
  const observer=new ResizeObserver(()=>{fit();draw()})
  observer.observe(canvas)
  controls.addEventListener('change',draw)
  canvas.addEventListener('webglcontextrestored',draw)
  return {show,view,zoom:zoom.step,setConquerorsHaki(enabled){setConquerorsHaki(enabled);draw()},dispose(){
    stopIdle?.()
    zoom.cancel()
    observer.disconnect()
    guide.dispose()
    controls.dispose()
    canvas.removeEventListener('webglcontextrestored',draw)
    haki?.dispose()
    fx?.dispose()
    if(figure)disposeCharacter(figure)
    disposeCharacter(scene)
    renderer.dispose()
  }}
}

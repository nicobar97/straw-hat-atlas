import {
  Box3, DirectionalLight, HemisphereLight, OrthographicCamera, Scene, Vector3, WebGLRenderer,
  CircleGeometry, Mesh, MeshBasicMaterial
} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {createCharacter,disposeCharacter} from '../scene/characters/index.js'

export function createCharacterStage(canvas){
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
  let figure,size
  const draw=()=>{if(figure&&!context.isContextLost())renderer.render(scene,camera)}
  function fit(){
    const {clientWidth:w,clientHeight:h}=canvas
    if(!size||!w||!h)return
    if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))
      renderer.setSize(w,h,false)
    const aspect=w/h
    const radius=.56*Math.max(size.y,Math.max(size.x,size.z)/aspect)
    camera.left=-radius*aspect
    camera.right=-camera.left
    camera.top=radius
    camera.bottom=-radius
    camera.updateProjectionMatrix()
  }
  function view(angle='default'){
    controls.target.set(0,size.y*.49,0)
    camera.zoom=1
    camera.position.copy(controls.target).add(new Vector3(angle==='default'?6:0,2.38,angle==='back'?-18:18))
    camera.updateProjectionMatrix()
    if(!controls.update())draw()
  }
  function show(name){
    if(figure)disposeCharacter(figure)
    figure=createCharacter(name)
    scene.add(figure)
    const bounds=new Box3().setFromObject(figure,true)
    size=bounds.getSize(new Vector3())
    const center=bounds.getCenter(new Vector3())
    figure.position.set(-center.x,-bounds.min.y,-center.z)
    for(const disk of shadows)disk.position.set(-center.x,0,-center.z)
    fit()
    view()
  }
  function zoom(factor){
    camera.zoom=Math.max(controls.minZoom,Math.min(controls.maxZoom,camera.zoom*factor))
    camera.updateProjectionMatrix()
    draw()
  }
  const observer=new ResizeObserver(()=>{fit();draw()})
  observer.observe(canvas)
  controls.addEventListener('change',draw)
  canvas.addEventListener('webglcontextrestored',draw)
  return {show,view,zoom,dispose(){
    observer.disconnect()
    controls.dispose()
    canvas.removeEventListener('webglcontextrestored',draw)
    if(figure)disposeCharacter(figure)
    disposeCharacter(scene)
    renderer.dispose()
  }}
}

import {WebGLRenderer} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {addLife,animateModel} from '../src/scene/island-life.js'
import {time} from '../src/scene/tide.js'
import {modelScene} from './model-scene.js'
import {placeName,t} from '../src/i18n/index.js'

export function createViewer(canvas,motion){
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context) return null

  const renderer=new WebGLRenderer({canvas,context})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  const study=modelScene()
  const controls=new OrbitControls(study.camera,canvas)
  controls.enablePan=false
  controls.minZoom=.5
  controls.maxZoom=8
  controls.autoRotateSpeed=.9
  let model,siteId,frame,last
  let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
  let visible=false

  function draw(){
    animateModel(model)
    renderer.render(study.scene,study.camera)
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=canvas
    if(!w || !h) return
    renderer.setSize(w,h,false)
    study.fit(w/h,.57)
    draw()
  }
  function tick(now){
    const dt=last ? Math.min((now-last)/1000,.1) : 0
    last=now
    time.value+=dt
    controls.update(dt)
    draw()
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=0
    motion.textContent=playing?'Ⅱ  '+t('Pause'):'▶  '+t('Play')
    motion.setAttribute('aria-label',t(playing?'Pause animation':'Play animation'))
    if(playing && visible && !document.hidden && !context.isContextLost())
      frame=requestAnimationFrame(tick)
  }
  motion.onclick=()=>{
    playing=!playing
    controls.autoRotate=playing
    sync()
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    sync()
  }).observe(canvas)
  document.addEventListener('visibilitychange',sync)
  new ResizeObserver(resize).observe(canvas)
  // Keep the chosen angle steady during manual inspection, with local effects still running.
  controls.addEventListener('start',()=>{controls.autoRotate=false})
  controls.addEventListener('change',()=>{if(!playing) draw()})

  return function show(place,angle){
    sync()
    if(context.isContextLost()) return false
    controls.autoRotate=playing && siteId!==place.id && angle!=='overhead'
    const next=study.show(place,angle!=='overview',angle,controls.autoRotate)
    if(next!==model){
      model=next
      if(!place.model&&!place.character)addLife(model,place.id)
    }
    siteId=place.id
    controls.target.copy(study.target)
    canvas.hidden=false
    controls.update(0)
    resize()
    canvas.dataset.model=place.id
    canvas.setAttribute('aria-label',t('{name} 3D model',{name:place.label??placeName(place)}))
    return true
  }
}

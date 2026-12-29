import {heightGuide} from '../ui/height-guide.js'
import {refreshView} from '../ui/motion.js'
import {createConquerorsHaki} from '../scene/conquerors-haki.js'
import {Box3,WebGLRenderer} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {time} from '../scene/tide.js'
import {modelScene} from './model-scene.js'
import {placeName,t} from '../i18n/index.js'
import {islandPicker} from '../ui/island-picker.js'

export function createViewer(canvas,motion,previews,hakiButton){
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context) return null

  const renderer=new WebGLRenderer({canvas,context})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  const study=modelScene()
  const guide=heightGuide(canvas,study.camera,resize)
  const controls=new OrbitControls(study.camera,canvas)
  controls.enablePan=false
  controls.minZoom=.5
  controls.maxZoom=8
  controls.autoRotateSpeed=.9
  let model,idle,siteId,frame,last,picker
  let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
  let visible=false,launchTime
  const burst=document.querySelector('#burst')
  burst.onclick=()=>{
    launchTime=time.value
    playing=true
    controls.autoRotate=false
    sync()
  }
  function animate(t){
    const p=launchTime==null?undefined:Math.min(1,(t-launchTime)/1.65)
    idle(p)
    if(p!=null){
      // Leave space for the air jet and the launch arc without changing user zoom.
      study.fit(canvas.clientWidth/canvas.clientHeight,.57+.31*Math.sin(Math.PI*Math.sqrt(p)))
      if(p===1)launchTime=null
    }
  }

  let haki,hakiOwner
  function clearHaki(){
    haki?.dispose()
    haki=null
    hakiOwner=null
    if(hakiButton){
      hakiButton.hidden=true
      hakiButton.setAttribute('aria-pressed','false')
    }
  }
  function positionHaki(){
    haki.follow(model)
    const box=new Box3().setFromObject(model,true)
    box.getCenter(haki.root.position)
    haki.root.position.y=box.min.y
    haki.root.scale.setScalar(box.max.y-box.min.y)
  }
  if(hakiButton){
    hakiButton.title=t('Toggle Conqueror’s Haki effect')
    hakiButton.setAttribute('aria-label',hakiButton.title)
    hakiButton.onclick=()=>{
      if(!hakiOwner)return
      if(haki){
        haki.dispose()
        haki=null
      }else{
        haki=createConquerorsHaki()
        study.scene.add(haki.root)
        positionHaki()
      }
      hakiButton.setAttribute('aria-pressed',String(!!haki))
      draw()
    }
  }
  function draw(){
    haki?.update(time.value,study.camera,study.camera.right/study.camera.top)
    renderer.render(study.scene,study.camera)
    guide.draw()
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=canvas
    if(!w || !h) return
    renderer.setSize(w,h,false)
    study.fit(w/h,.57)
    guide.fit()
    draw()
  }
  function tick(now){
    const dt=last ? Math.min((now-last)/1000,.1) : 0
    last=now
    time.value+=dt
    if(!previews?.overlay){
      animate(time.value)
      controls.update(dt)
      draw()
    }
    previews?.draw(now)
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=0
    motion.textContent=playing?'Ⅱ  '+t('Pause'):'▶  '+t('Play')
    motion.setAttribute('aria-label',t(playing?'Pause animation':'Play animation'))
    if(previews)previews.playing=playing
    previews?.queueStills?.()
    const active=previews?.overlay?previews.animating:playing&&visible
    if(active && !document.hidden && !context.isContextLost())
      frame=requestAnimationFrame(tick)
  }
  if(previews)previews.sync=sync
  motion.onclick=()=>{
    playing=!playing
    controls.autoRotate=playing&&!model?.userData.fixedBackdrop
    sync()
  }
  const visibility=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    sync()
  })
  visibility.observe(canvas)
  document.addEventListener('visibilitychange',sync)
  const size=new ResizeObserver(resize)
  size.observe(canvas)
  // Keep the chosen angle steady during manual inspection, with local effects still running.
  controls.addEventListener('start',()=>{controls.autoRotate=false})
  controls.addEventListener('change',()=>{if(!playing) draw()})

  function show(place,angle){
    picker?.reset()
    launchTime=null
    burst.hidden=place.id!=='ship-thousand-sunny'
    sync()
    if(context.isContextLost()) return false
    controls.autoRotate=playing && siteId!==place.id && angle!=='overhead'
    const next=study.show(place,angle!=='overview',angle,controls.autoRotate)
    if(next.userData.fixedBackdrop)controls.autoRotate=false
    if(next!==model){
      model=next
      guide.show(model,place.character,place.form)
      idle=study.playback()
      picker?.remove()
      picker=islandPicker(canvas,model,place.visit??place,controls,()=>{idle();draw()})
      if(playing||(!place.character&&!place.model&&place.crewStop==null))idle()
    }
    if(hakiButton){
      const eligible=place.character&&place.stats?.haki?.types.includes('Conqueror’s')
      if(!eligible||hakiOwner!==place.character)clearHaki()
      if(eligible){
        hakiOwner=place.character
        hakiButton.hidden=false
        if(haki)positionHaki()
      }
    }
    siteId=place.id
    controls.target.copy(study.target)
    canvas.hidden=false
    refreshView(canvas)
    controls.update(0)
    resize()
    canvas.dataset.model=place.id
    canvas.setAttribute('aria-label',t('{name} 3D model',{name:place.label??placeName(place)}))
    return true
  }
  show.clearHaki=clearHaki
  show.dispose=()=>{
    cancelAnimationFrame(frame)
    visibility.disconnect()
    size.disconnect()
    document.removeEventListener('visibilitychange',sync)
    motion.onclick=burst.onclick=null
    if(hakiButton)hakiButton.onclick=null
    if(previews)previews.sync=null
    picker?.remove()
    clearHaki()
    guide.dispose()
    study.clear()
    controls.dispose()
    renderer.dispose()
  }
  return show
}

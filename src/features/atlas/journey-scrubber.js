import {Vector3,WebGLRenderer} from 'three'
import {journey,modelId} from '../../data/places.js'
import {placeName,t} from '../../i18n/index.js'
import {modelScene} from '../../viewer/model-scene.js'

export function bindJourneyScrubber(dock,{pause,options,hiddenStop,visit}){
  const rail=dock.querySelector('#scrub'),peek=dock.querySelector('#peek')
  const canvas=peek.querySelector('canvas'),axis=new Vector3(0,1,0)
  const last=journey.length-1
  rail.style.setProperty('--legs',last)
  rail.setAttribute('aria-valuemax',journey.length)
  let bookmark=0,index=0,pointer=null,timer,delta=0,frame=0
  let renderer,study,shown,update,direction

  function position(i){
    index=Math.max(0,Math.min(last,i))
    rail.style.setProperty('--progress',index/last*100+'%')
    rail.setAttribute('aria-valuenow',index+1)
    rail.setAttribute('aria-valuetext',hiddenStop(journey[index])?t('Next stop'):placeName(journey[index]))
  }
  function sync(id){
    bookmark=id
    if(!rail.classList.contains('moving'))position(id)
  }

  // Build only the last model requested per frame, even on high-rate trackpads.
  function render(now){
    frame=0
    if(hiddenStop(journey[index]))return
    if(!renderer){
      const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
      if(!context){canvas.hidden=true;return}
      renderer=new WebGLRenderer({canvas,context})
      renderer.setSize(380,280,false)
      study=modelScene()
    }
    const {camera,target}=study
    if(shown!==index){
      const visit=journey[index]
      study.show({...journey[modelId(index)],visit},true,'front')
      update=study.playback()
      direction=camera.position.clone().sub(target)
      study.fit(190/140,.59)
      shown=index
    }
    camera.position.copy(direction).applyAxisAngle(axis,options.motion ? .23*Math.sin(now*.0015) : 0).add(target)
    camera.lookAt(target)
    update()
    renderer.render(study.scene,camera)
    if(options.motion)frame=requestAnimationFrame(render)
  }

  function preview(i){
    if(!rail.classList.contains('moving'))pause()
    position(i)
    rail.classList.add('moving')
    const place=journey[index],locked=hiddenStop(place)
    peek.style.setProperty('--at',rail.offsetLeft+rail.clientWidth*index/last+'px')
    peek.querySelector('span').textContent=String(index+1).padStart(2,'0')+(locked?'':' · '+t(place.region))
    peek.querySelector('strong').textContent=rail.getAttribute('aria-valuetext')
    canvas.hidden=locked
    peek.classList.add('open')
    if(!frame)frame=requestAnimationFrame(render)
  }
  function finish(commit){
    clearTimeout(timer)
    pointer=null
    delta=0
    cancelAnimationFrame(frame)
    frame=0
    study?.clear()
    shown=direction=update=undefined
    peek.classList.remove('open')
    rail.classList.remove('moving')
    const id=index
    if(!commit||hiddenStop(journey[id]))position(bookmark)
    if(commit)visit(id)
  }
  const cancel=()=>finish(false)
  function settle(){
    clearTimeout(timer)
    timer=setTimeout(()=>finish(true),340)
  }
  function scrub(e){
    const rect=rail.getBoundingClientRect()
    preview(Math.round((e.clientX-rect.left)/rect.width*last))
  }
  rail.onpointerdown=e=>{
    if(e.button||!e.isPrimary)return
    clearTimeout(timer)
    pointer=e.pointerId
    rail.setPointerCapture(pointer)
    scrub(e)
  }
  rail.onpointermove=e=>{if(pointer===e.pointerId)scrub(e)}
  rail.onpointerup=e=>{
    if(pointer!==e.pointerId)return
    scrub(e)
    finish(true)
  }
  rail.onlostpointercapture=rail.onpointercancel=e=>{if(pointer===e.pointerId)cancel()}
  dock.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey||pointer!==null)return
    e.preventDefault()
    const amount=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
    delta+=amount*(e.deltaMode?24:1)
    if(Math.abs(delta)>=70){
      preview(index+Math.sign(delta))
      delta=0
    }
    if(rail.classList.contains('moving'))settle()
  },{passive:false})
  rail.onkeydown=e=>{
    const value={ArrowLeft:index-1,ArrowRight:index+1,ArrowUp:index+1,ArrowDown:index-1,Home:0,End:last}[e.key]
    if(value==null||e.metaKey||e.ctrlKey||e.altKey)return
    e.preventDefault()
    e.stopPropagation()
    preview(value)
    settle()
  }
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&rail.classList.contains('moving')){
      e.stopPropagation()
      cancel()
    }
  },true)
  dock.addEventListener('pointerdown',e=>{
    if(!rail.contains(e.target)&&rail.classList.contains('moving'))cancel()
  },true)
  return {sync,cancel}
}

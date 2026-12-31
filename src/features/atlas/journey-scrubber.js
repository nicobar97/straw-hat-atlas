import {Vector3,WebGLRenderer} from 'three'
import {journey,modelId} from '../../data/places.js'
import {placeName,t} from '../../i18n/index.js'
import {thumbnail} from '../../viewer/thumbnail.js'
import {modelScene} from '../../viewer/model-scene.js'

export function bindJourneyScrubber(dock,{pause,options,hiddenStop,visit}){
  const rail=dock.querySelector('#scrub'),peek=dock.querySelector('#peek')
  const canvas=peek.querySelector('canvas'),axis=new Vector3(0,1,0)
  const last=journey.length-1
  rail.style.setProperty('--legs',last)
  rail.setAttribute('aria-valuemax',journey.length)
  let bookmark=0,index=0,pointer=null,timer,delta=0,frame=0
  let renderer,study,shown,update,direction,loadTimer,gesture
  const strip=peek.querySelector('.islands'),tiles=new Map()
  const limit=i=>Math.max(0,Math.min(last,i))
  const moving=()=>rail.classList.contains('moving')

  function position(i){
    index=limit(i)
    rail.style.setProperty('--progress',index/last*100+'%')
    rail.setAttribute('aria-valuenow',index+1)
    rail.setAttribute('aria-valuetext',hiddenStop(journey[index])?t('Next stop'):placeName(journey[index]))
  }
  function sync(id){
    bookmark=id
    if(!rail.classList.contains('moving'))position(id)
  }

  // Keep the focused stop centered even at the ends. Reuse keyed tiles
  // so a neighbor can slide into focus without reloading its image.
  function slide(value){
    for(const [id,tile] of tiles){
      if(Math.abs(id-index)>2||hiddenStop(journey[id])){
        tile.remove()
        tiles.delete(id)
      }
    }
    for(let id=limit(index-2);id<=limit(index+2);id++){
      if(hiddenStop(journey[id]))continue
      if(!tiles.has(id)){
        const tile=thumbnail({key:String(modelId(id))},'eager')
        tile.dataset.stop=id
        tiles.set(id,tile)
        strip.append(tile)
      }
      const tile=tiles.get(id),offset=id-value,distance=Math.min(1,Math.abs(offset))
      tile.style.setProperty('--offset',offset)
      tile.style.setProperty('--size',1-.41*distance)
      tile.style.setProperty('--alpha',Math.abs(offset)>1.35?0:1-.32*distance)
      tile.classList.toggle('focus',id===index)
    }
  }

  // Let fast swipes use the atlas thumbnails. Only build a live model
  // when the user rests on a stop.
  function render(now){
    frame=0
    if(hiddenStop(journey[index]))return
    if(!renderer){
      const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
      if(!context)return
      renderer=new WebGLRenderer({canvas,context})
      renderer.setSize(378,324,false)
      study=modelScene()
    }
    const {camera,target}=study
    if(shown!==index){
      const visit=journey[index]
      study.show({...journey[modelId(index)],visit},true,'front')
      update=study.playback()
      direction=camera.position.clone().sub(target)
      study.fit(7/6,.59)
      shown=index
    }
    camera.position.copy(direction).applyAxisAngle(axis,options.motion ? .23*Math.sin(now*.0015) : 0).add(target)
    camera.lookAt(target)
    update()
    renderer.render(study.scene,camera)
    peek.classList.add('live')
    if(options.motion)frame=requestAnimationFrame(render)
  }

  function preview(value){
    const opening=!moving()
    if(opening)pause()
    const previous=index
    value=limit(value)
    position(Math.round(value))
    rail.classList.add('moving')
    rail.style.setProperty('--progress',value/last*100+'%')
    const shifted=Math.abs(value-index)>.08
    slide(shifted?value:index)
    if(opening||index!==previous){
      const place=journey[index],locked=hiddenStop(place)
      peek.querySelector('small').textContent=String(index+1).padStart(2,'0')+(locked?'':' · '+t(place.region))
      peek.querySelector('strong').textContent=rail.getAttribute('aria-valuetext')
      peek.classList.remove('arriving')
      peek.classList.add('open')
    }
    if(opening||index!==previous||shifted){
      peek.classList.remove('live')
      clearTimeout(loadTimer)
      cancelAnimationFrame(frame)
      if(!hiddenStop(journey[index]))loadTimer=setTimeout(()=>{
        slide(index)
        frame=requestAnimationFrame(render)
      },130)
    }
  }
  function finish(commit){
    clearTimeout(timer)
    clearTimeout(loadTimer)
    pointer=null
    delta=0
    cancelAnimationFrame(frame)
    frame=0
    study?.clear()
    shown=direction=update=undefined
    peek.classList.toggle('arriving',commit)
    peek.classList.remove('open')
    rail.classList.remove('moving')
    const id=index
    position(commit&&!hiddenStop(journey[id])?id:bookmark)
    if(commit)visit(id)
  }
  const cancel=()=>finish(false)
  function settle(){
    clearTimeout(timer)
    timer=setTimeout(()=>finish(true),340)
  }

  function drag(e){
    const {start,x,width,left,carousel}=gesture
    const dx=e.clientX-x
    if(Math.abs(dx)>4)gesture.moved=true
    if(carousel){
      preview(start-dx/(width*.312))
    }else{
      if(!gesture.moved&&gesture.thumb)return preview(start)
      const value=(e.clientX-left)/width*last
      preview(Math.round(value)+(value-Math.round(value))*.35)
    }
  }
  for(const surface of [rail,peek]){
    surface.onpointerdown=e=>{
      if(e.button||!e.isPrimary||pointer!==null)return
      clearTimeout(timer)
      pointer=e.pointerId
      surface.setPointerCapture(pointer)
      const {width,left}=surface.getBoundingClientRect()
      gesture={
        start:index,x:e.clientX,width,left,carousel:surface===peek,
        thumb:Math.abs(e.clientX-left-width*index/last)<width/(2*last),moved:false,open:moving()
      }
      if(surface===rail)drag(e)
    }
    surface.onpointermove=e=>{if(pointer===e.pointerId)drag(e)}
    surface.onpointerup=e=>{
      if(pointer!==e.pointerId)return
      drag(e)
      pointer=null
      const {carousel,moved,start,open,x,width,left}=gesture
      if(!moved&&carousel){
        const side=(x-left)/width-.5
        if(Math.abs(side)>.19)preview(start+Math.sign(side))
      }else if(!moved&&!open&&index===start){
        // Tapping the current stop opens a larger swipe surface on phones.
        preview(index)
        return
      }
      slide(index)
      finish(true)
    }
    surface.onlostpointercapture=surface.onpointercancel=e=>{if(pointer===e.pointerId)cancel()}
  }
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
    if(pointer!==null)return
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault()
      if(moving())finish(true)
      else preview(index)
      return
    }
    const value={ArrowLeft:index-1,ArrowRight:index+1,ArrowUp:index+1,ArrowDown:index-1,Home:0,End:last}[e.key]
    if(value==null||e.metaKey||e.ctrlKey||e.altKey)return
    e.preventDefault()
    e.stopPropagation()
    preview(value)
    settle()
  }
  window.addEventListener('blur',()=>{if(moving())cancel()})
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&rail.classList.contains('moving')){
      e.stopPropagation()
      cancel()
    }
  },true)
  document.addEventListener('pointerdown',e=>{
    if(pointer===null&&moving()&&!rail.contains(e.target)&&!peek.contains(e.target))cancel()
  },true)
  return {sync,cancel}
}

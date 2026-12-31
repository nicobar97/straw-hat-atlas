import {createElement,Play,Pause} from 'lucide'
import {thumbnail} from './thumbnail.js'
import {previewRenderer} from './render.js'
import {time} from '../scene/tide.js'
import {t} from '../i18n/index.js'

// One WebGL surface serves the rail, the open picker and the preview gallery.
// A selected card and the large portrait can share a single rendered pose.
export function createAppearanceMotion(track){
  const models=new WeakMap()
  const visible=new Set()
  const targets=new Map()
  let render,last=0,overlay,playing,control,previewTime=0
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting)visible.add(entry.target)
      else visible.delete(entry.target)
    }
    if(!visible.size)render?.([])
    else queueStills()
    if(!track)motion.sync()
  })

  function picture(id,character,appearance,loading='eager'){
    const form=appearance==='base'?undefined:appearance
    const key=form?id+'-'+form:id
    const parent=key.split('~')[0].replace(/-base$/,'')
    const tile=thumbnail({key:parent},loading)
    models.set(tile,{key,id,character,form})
    return tile
  }
  function refresh(){
    observer.disconnect()
    observer.takeRecords()
    visible.clear()
    targets.clear()
    if(!overlay&&!track)return
    for(const tile of (overlay??track).querySelectorAll('.tile'))observer.observe(tile)
  }
  function present(key,surface,width,height){
    for(const tile of targets.get(key).tiles){
      let frame=tile.querySelector('canvas')
      if(!frame){
        frame=document.createElement('canvas')
        frame.setAttribute('aria-hidden','true')
        tile.append(frame)
      }
      const w=tile.closest('.ap-portrait')?width:Math.min(width,252)
      if(frame.width!==w){frame.width=w;frame.height=w*6/7}
      const ctx=frame.getContext('2d')
      ctx.globalCompositeOperation='copy'
      ctx.drawImage(surface,0,surface.height-height,width,height,0,0,frame.width,frame.height)
    }
  }
  // Move thumbnails have no baked sprite. In paused galleries draw just
  // those tiles once, even when a menu opens after playback has stopped.
  let pending
  function queueStills(){
    if(!track||pending||render===null||(overlay?playing:motion.playing))return
    if(![...visible].some(needsStill))return
    pending=requestAnimationFrame(now=>{
      pending=null
      if(overlay?playing:motion.playing)return
      draw(now,true)
      queueStills()
    })
  }
  function needsStill(tile){
    return tile.isConnected&&models.get(tile)?.form?.includes('~')&&!tile.querySelector('canvas')
  }
  function draw(now,stills=false){
    if(!visible.size||now-last<(overlay?32:65))return
    last=now
    if(render===undefined)render=previewRenderer(document.createElement('canvas'),present,560)
    if(!render){
      if(control)control.hidden=true
      return
    }
    targets.clear()
    for(const tile of visible){
      if(stills&&!needsStill(tile))continue
      const model=models.get(tile)
      if(!model||!tile.isConnected)continue
      if(!track&&!playing&&tile.querySelector('canvas'))continue
      let item=targets.get(model.key)
      if(!item){
        item={...model,tiles:[],previewWidth:overlay?252:168}
        targets.set(model.key,item)
      }
      item.tiles.push(tile)
      if(tile.closest('.ap-portrait')){
        item.priority=true
        item.previewWidth=560
      }
    }
    const items=[...targets.values()]
    if(track||motion.sharedClock)return render(items)
    // Independent menus must not advance the underlying island or globe clock.
    const worldTime=time.value
    time.value=previewTime
    try{
      render(items,playing?now:undefined)
    }finally{
      previewTime=time.value
      time.value=worldTime
    }
  }
  function reset(){
    cancelAnimationFrame(pending)
    pending=null
    observer.disconnect()
    observer.takeRecords()
    visible.clear()
    targets.clear()
    render?.([])
  }
  function detach(){
    if(!overlay)return
    overlay=null
    control=null
    reset()
    refresh()
    motion.sync?.()
  }
  function attach(dialog,button){
    reset()
    overlay=dialog
    control=button
    button.hidden=!motion.sync||render===null
    playing=motion.playing??!matchMedia('(prefers-reduced-motion: reduce)').matches
    function update(){
      const action=t(playing?'Pause animation':'Play animation')
      button.setAttribute('aria-label',action)
      button.title=action
      button.replaceChildren(createElement(playing?Pause:Play))
      motion.sync?.()
      queueStills()
    }
    button.onclick=()=>{playing=!playing;update()}
    if(dialog instanceof HTMLDialogElement)dialog.addEventListener('close',()=>{if(dialog===overlay)detach()},{once:true})
    refresh()
    update()
  }
  const motion={picture,attach,refresh,draw,queueStills,
    get overlay(){return overlay},
    get animating(){return playing},
    clear(){
      overlay?.close?.()
      detach()
      reset()
    }
  }
  // A standalone menu has no carousel viewer to drive its frames.
  if(!track){
    let frame
    // Without a parent viewer, render each visible tile once even when
    // reduced motion is on. The renderer spreads new models across frames.
    function needsFrame(){
      return overlay&&visible.size&&!control.hidden&&(playing||motion.playing==null&&
        [...visible].some(tile=>tile.isConnected&&models.has(tile)&&!tile.querySelector('canvas')))
    }
    function tick(now){
      motion.draw(now)
      if(needsFrame())frame=requestAnimationFrame(tick)
    }
    motion.sync=()=>{
      cancelAnimationFrame(frame)
      if(needsFrame())frame=requestAnimationFrame(tick)
    }
  }
  return motion
}

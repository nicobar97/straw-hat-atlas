export function animateCards(cards,dialog,unavailable){
  const visible=new Map(),items=new Map()
  let worker,render,frame,playing=false,busy=false

  function present(key,image){
    const tile=visible.get(key)
    if(!tile||!playing||dialog.open)return
    let canvas=tile.querySelector('canvas')
    if(!canvas){
      canvas=document.createElement('canvas')
      canvas.width=image.width
      canvas.height=image.height
      canvas.setAttribute('aria-hidden','true')
      tile.append(canvas)
    }
    const ctx=canvas.getContext('2d')
    ctx.globalCompositeOperation='copy'
    ctx.drawImage(image,0,0)
  }

  // Never queue a second batch while the renderer is still working.
  function schedule(){
    if(!frame&&!busy&&playing&&!dialog.open&&!document.hidden&&visible.size){
      frame=requestAnimationFrame(tick)
    }
  }
  function tick(now){
    frame=null
    if(!playing||dialog.open||document.hidden||!visible.size)return
    const batch=Array.from(visible.values(),tile=>items.get(tile))
    if(worker){
      busy=true
      worker.postMessage({items:batch,now})
    }else if(render){
      render(batch,now)
      schedule()
    }
  }
  async function fallback(){
    worker?.terminate()
    worker=null
    busy=false
    const {previewRenderer}=await import('./render.js')
    render=previewRenderer(document.createElement('canvas'),present)
    if(!render){
      observer.disconnect()
      unavailable()
      return
    }
    schedule()
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target:tile,isIntersecting} of entries){
      const {key}=items.get(tile)
      if(isIntersecting)visible.set(key,tile)
      else{
        tile.querySelector('canvas')?.remove()
        visible.delete(key)
      }
    }
    if(!visible.size||!playing){
      worker?.postMessage({items:[],clear:true})
      render?.([])
    }
    schedule()
  })
  for(const [item,{card}] of cards){
    const tile=card.querySelector('.tile')
    const {key,id,name,character,form,model,crewStop,kind,style}=item
    items.set(tile,{key,id,name,character,form,model,crewStop,kind,style})
    observer.observe(tile)
  }
  if(typeof OffscreenCanvas!=='undefined'&&typeof Worker!=='undefined'){
    worker=new Worker(new URL('./preview-worker.js',import.meta.url),{type:'module'})
    worker.onerror=fallback
    worker.onmessage=({data})=>{
      if(data.unsupported)return fallback()
      if(data.done){
        busy=false
        schedule()
      }else{
        present(data.key,data.image)
        data.image.close()
      }
    }
  }else fallback()

  document.addEventListener('visibilitychange',schedule)
  dialog.addEventListener('close',schedule)
  return enabled=>{
    playing=enabled
    schedule()
  }
}

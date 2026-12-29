// Keep the article readable while the public island viewer loads.
let preview,stopPreview
export async function showMiniature(visit){
  const mount=document.createElement('div')
  mount.className='miniature'
  document.querySelector('.lore .account').after(mount)
  if(!preview){
    const canvas=document.createElement('canvas')
    if(!canvas.getContext('webgl2',{alpha:true,antialias:true})){
      mount.remove()
      return
    }
    const {inspector}=await import('../../ui/viewer.js')
    if(!mount.isConnected)return
    preview=inspector(canvas)
  }
  preview.mount(mount,visit)
  const {time}=await import('../../scene/tide.js')
  if(!mount.isConnected)return
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false,last=0,frame
  function tick(now){
    if(now-last>32){
      time.value+=Math.min(.1,(now-last)/1000)
      preview.tick()
      last=now
    }
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    if(visible&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick)
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observer.observe(mount)
  reduced.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
  stopPreview=()=>{
    observer.disconnect()
    cancelAnimationFrame(frame)
    reduced.removeEventListener('change',sync)
    document.removeEventListener('visibilitychange',sync)
  }
}

export function stopMiniature(){
  stopPreview?.()
  stopPreview=null
  preview?.detach()
  document.querySelector('.miniature')?.remove()
}

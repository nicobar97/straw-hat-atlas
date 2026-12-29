import {characterIdle} from '../scene/characters/idle.js'

export function playIdle(figure,draw){
  const idle=characterIdle(figure)
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  let seconds=0
  let frame,last
  function tick(now){
    if(last!==undefined)seconds+=Math.min((now-last)/1000,.1)
    idle(seconds)
    last=now
    draw(seconds)
    frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=undefined
    if(motion.matches){
      idle(null)
      draw(null)
    }else if(!document.hidden){
      frame=requestAnimationFrame(tick)
    }
  }
  motion.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
  sync()
  return ()=>{
    cancelAnimationFrame(frame)
    motion.removeEventListener('change',sync)
    document.removeEventListener('visibilitychange',sync)
    idle(null)
  }
}

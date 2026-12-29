// Only animate the controls and results that changed. Never snapshot the globe.
const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
const running=new Map()
const easing='cubic-bezier(.2,.8,.25,1)'

function play(node,frames,duration,delay=0){
  if(!node?.animate||reduced?.matches||!node.isConnected||node.hidden)return
  running.get(node)?.cancel()
  const animation=node.animate(frames,{duration,delay,easing,fill:'backwards'})
  running.set(node,animation)
  animation.onfinish=animation.oncancel=()=>{
    if(running.get(node)===animation)running.delete(node)
  }
  return animation
}
reduced?.addEventListener('change',()=>{
  if(reduced.matches)for(const animation of running.values())animation.finish()
})

export function reveal(node,delay=0){
  play(node,[{opacity:.35,translate:'0 7px'},{opacity:1,translate:'0 0'}],220,delay)
}

export function refreshView(node){
  play(node,[{opacity:.5,scale:.98},{opacity:1,scale:1}],220)
}

// Bound the work even when search returns hundreds of cards.
export function cascade(container,limit=6){
  if(!container||reduced?.matches)return
  let i=0
  for(const child of container.children){
    if(child.hidden)continue
    reveal(child,i*22)
    if(++i===limit)break
  }
}

// Keep the real dialog in the top layer until its brief exit finishes.
// Cancelling an exit (for example by reopening a panel) cancels its callback.
export function dismiss(node,done=()=>node.close()){
  const animation=play(node,[{opacity:1,scale:1},{opacity:0,translate:'0 6px',scale:.985}],125)
  if(!animation)return done()
  animation.finished.then(done,()=>{})
}

export function enableDismiss(dialog){
  dialog.oncancel=event=>{
    event.preventDefault()
    dismiss(dialog)
  }
}

// A quick tap or keyboard activation can be shorter than a painted :active state.
globalThis.document?.addEventListener('click',event=>{
  const control=event.target.closest?.('button:enabled,a[href],input[type=checkbox]')
  if(!control||control.id==='mapShip'||reduced?.matches)return
  const icon=control.querySelector(':scope > svg')
  const target=icon??control
  if(running.has(target))return
  play(target,[{scale:icon ? .82 : .97},{scale:1}],160)
},true)

// Accumulate rapid button presses while leaving wheel and pinch input direct.
export function zoomSteps(apply){
  let frame,remaining=1
  function cancel(){
    cancelAnimationFrame(frame)
    remaining=1
  }
  function step(factor){
    const target=remaining*factor
    cancel()
    if(reduced?.matches)return apply(target)
    remaining=target
    const start=performance.now()
    function tick(now){
      const progress=reduced?.matches?1:Math.min(1,Math.max(0,(now-start)/190))
      const next=target**((1-progress)**3)
      const delta=remaining/next
      remaining=next
      if(delta!==1)apply(delta)
      if(progress<1)frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
  }
  return {step,cancel}
}

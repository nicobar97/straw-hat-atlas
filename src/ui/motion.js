// Only animate the controls and results that changed. Never snapshot the globe.
const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
const running=new Map()
const moves=new Map()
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
  if(!reduced.matches)return
  for(const animation of running.values())animation.finish()
  for(const animation of moves.values())animation.finish()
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
  if(node.hasAttribute('data-closing'))return
  const animation=play(node,[{opacity:1,scale:1},{opacity:0,translate:'0 6px',scale:.985}],125)
  if(!animation)return done()
  const modal=node.tagName==='DIALOG'
  if(modal)node.setAttribute('data-closing','')
  animation.finished.then(()=>{
    node.removeAttribute('data-closing')
    if(!modal||node.open&&node.isConnected)done()
  },()=>node.removeAttribute('data-closing'))
}

export function enableDismiss(dialog){
  dialog.oncancel=event=>{
    event.preventDefault()
    dismiss(dialog)
  }
}

// A quick tap or keyboard activation can be shorter than a painted :active state.
globalThis.document?.addEventListener('click',event=>{
  const control=event.target.closest?.('button:enabled,a[href],input[type=checkbox],summary')
  if(!control||control.id==='mapShip'||reduced?.matches)return
  const icon=control.querySelector(':scope > svg')
  const target=icon??control
  if(running.has(target))return
  play(target,[{scale:icon ? .82 : .97},{scale:1}],160)
},true)

// Native fields also change through keyboard shortcuts and accessibility actions.
globalThis.document?.addEventListener('change',event=>{
  const field=event.target
  if(field.matches?.('select:not([aria-hidden=true],#language)'))refreshView(field)
  if(field.matches?.('input[type=radio]'))refreshView(field.closest('label')?.querySelector('svg'))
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

// Capture only the controls or visible cards that can move during a synchronous
// update. Measure the final layout in one batch before starting any animation.
export function captureLayout(nodes){
  if(reduced?.matches)return ()=>{}
  const before=new Map()
  for(const node of nodes){
    if(!node?.isConnected||node.hidden)continue
    const rect=node.getBoundingClientRect()
    if(rect.width&&rect.height&&rect.bottom>0&&rect.top<innerHeight)before.set(node,rect)
  }
  return ()=>{
    if(reduced?.matches)return
    for(const node of before.keys())moves.get(node)?.cancel()
    const changes=[]
    for(const [node,old] of before){
      if(!node.isConnected||node.hidden)continue
      const rect=node.getBoundingClientRect()
      if(!rect.width||!rect.height||rect.bottom<=0||rect.top>=innerHeight)continue
      const x=old.left-rect.left+(old.width-rect.width)/2
      const y=old.top-rect.top+(old.height-rect.height)/2
      const scale=old.width/rect.width
      if(Math.abs(x)+Math.abs(y)<1&&Math.abs(scale-1)<.01)continue
      // Distant reorders fade in place instead of crossing unrelated controls.
      const far=Math.abs(x)>innerWidth*.45||Math.abs(y)>innerHeight*.45
      const start=far?{opacity:.3,translate:'0 8px'}:{
        translate:x+'px '+y+'px',scale:Math.min(1.45,Math.max(.7,scale))
      }
      changes.push([node,start])
    }
    for(const [node,start] of changes){
      const animation=node.animate([start,{}],{duration:245,easing})
      moves.set(node,animation)
      animation.onfinish=animation.oncancel=()=>{
        if(moves.get(node)===animation)moves.delete(node)
      }
    }
  }
}

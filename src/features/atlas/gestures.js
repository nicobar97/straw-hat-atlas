export function bindGestures(map,mapShip,{onStart,onHover,onDrag,onRelease,onTap,selectShip,zoomBy,target}){
  const pointers=new Map()
  let drag=false,origin,prevDistance
  const distance=()=>Math.hypot(...['clientX','clientY'].map(k=>[...pointers.values()][0][k]-[...pointers.values()][1][k]))
  map.onpointerdown=e=>{
    onStart()
    e.currentTarget.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);origin=e
    drag=pointers.size>1
    if(drag)prevDistance=distance()
  }
  map.onpointermove=e=>{
    const last=pointers.get(e.pointerId)
    if(!last){
      onHover(e)
      return
    }
    pointers.set(e.pointerId,e)
    if(pointers.size>1){
      const now=distance()
      const pts=[...pointers.values()]
      const mid={clientX:(pts[0].clientX+pts[1].clientX)/2,clientY:(pts[0].clientY+pts[1].clientY)/2}
      zoomBy(now/Math.max(1,prevDistance),target(mid));prevDistance=now;return
    }
    if(Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)>4)drag=true
    if(!drag)return
    onDrag(e,e.clientX-last.clientX,e.clientY-last.clientY,e.timeStamp-last.timeStamp)
  }
  map.onpointerup=e=>{
    if(!pointers.delete(e.pointerId))return
    map.style.cursor='grab'
    if(drag&&!pointers.size)onRelease(e)
    if(e.currentTarget!==map)return
    if(!drag)onTap(e)
  }
  map.onpointercancel=e=>pointers.delete(e.pointerId)
  map.oncontextmenu=e=>e.preventDefault()
  map.onwheel=e=>{
    e.preventDefault()
    const n=Math.exp(Math.max(-.5,Math.min(.5,-e.deltaY*(e.ctrlKey?.009:.0022))))
    zoomBy(n,n>1?target(e):-1)
  }
  function bindShip(button,select){
    for(const key of ['onpointerdown','onpointermove','onpointerup','onpointercancel','onwheel'])button[key]=map[key]
    button.onclick=e=>{if(!e.detail||!drag)select(e)}
  }
  bindShip(mapShip,selectShip)
  return bindShip
}

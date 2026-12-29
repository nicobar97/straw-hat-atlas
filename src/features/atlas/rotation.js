// Track screen velocity in CSS pixels per millisecond, independent of event rate.
export function globeRotation(){
  let vx=0,vy=0,lastMove=0
  function reset(){
    vx=vy=lastMove=0
  }
  const gain=speed=>1+Math.min(1,Math.max(0,speed-.25))
  function drag(dx,dy,elapsed,now){
    const dt=Math.max(1,elapsed)
    if(dt>80||dx*vx+dy*vy<0)reset()
    const blend=1-Math.exp(-dt/32)
    vx+=(dx/dt-vx)*blend
    vy+=(dy/dt-vy)*blend
    lastMove=now
    return gain(Math.hypot(vx,vy))
  }
  function release(now,start=now){
    const speed=Math.hypot(vx,vy)
    const pause=Math.max(0,now-lastMove-24)
    if(pause>=80||speed<=.15)return
    // Carry the drag speed through release. Ease out gentle stops and cap hard flicks.
    const launch=Math.min(4,speed*gain(speed))*Math.min(1,(speed-.15)/.2)*(1-pause/80)
    const stopSpeed=.015
    if(launch<=stopSpeed)return
    const factor=launch/speed
    const x=vx*factor,y=vy*factor
    // Integrate exponential decay between frames so slower displays travel as far.
    const decay=620
    const end=stopSpeed/launch
    let remaining=1
    return time=>{
      const next=Math.max(end,Math.exp(-Math.max(0,time-start)/decay))
      const dt=decay*(remaining-next)
      remaining=next
      return {dx:x*dt,dy:y*dt,done:next===end}
    }
  }
  return {reset,drag,release}
}

import {AnimationMixer} from 'three'

// Sample from the rest pose so pausing or seeking never accumulates drift.
export function characterIdle(figure,phase=0){
  const clip=figure.animations.find(item=>item.name.toLowerCase()==='idle')
  if(clip){
    const mixer=new AnimationMixer(figure)
    const action=mixer.clipAction(clip)
    return seconds=>{
      if(seconds==null)action.stop()
      else{
        action.play()
        mixer.setTime(seconds)
      }
    }
  }

  const height=figure.scale.y,yaw=figure.rotation.y
  const head=figure.getObjectByName('Head')??figure.getObjectByName('Portrait')
  const tail=figure.getObjectByName('Leopard tail')
  const rest=head?.rotation.clone()
  const alert=figure.name==='Rob Lucci'
  return seconds=>{
    if(seconds==null){
      figure.scale.y=height
      figure.rotation.y=yaw
      if(head)head.rotation.copy(rest)
      if(tail)tail.rotation.set(0,0,0)
      return
    }
    const cycle=seconds*1.85+phase
    figure.scale.y=height*(1+.009*Math.sin(cycle))
    figure.rotation.y=yaw+.027*Math.sin(cycle*.5)
    if(tail){
      tail.rotation.y=.34*Math.sin(cycle*.91)
      tail.rotation.z=.16*Math.sin(cycle*1.82-.65)
    }
    if(head){
      head.rotation.y=rest.y+(alert?.23:.12)*Math.sin(cycle*.63)
      head.rotation.x=rest.x+.04*Math.sin(cycle+.4)+(alert?.12:0)*Math.max(0,Math.cos(cycle*.63))**5
    }
  }
}

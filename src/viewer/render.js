import {Vector3,WebGLRenderer} from 'three'
import {modelScene} from './model-scene.js'
import {time} from '../scene/tide.js'

// Reuse one WebGL context across every card. Only visible models stay in memory.
export function previewRenderer(surface,present,width=336){
  const context=surface.getContext('webgl2',{alpha:true,antialias:true})
  if(!context)return null
  const renderer=new WebGLRenderer({canvas:surface,context})
  renderer.setSize(width,width*6/7,false)
  const scenes=new Map()
  const axis=new Vector3(0,1,0)
  let last,fence,cursor=0

  function prepare(item){
    const study=modelScene()
    const model=study.show(item,true,'front')
    study.fit(7/6,item.form ? .60 : .56)
    const update=study.playback()
    const {camera,target}=study
    const direction=camera.position.clone().sub(target)
    return {
      draw(size){
        update()
        // A shallow orbit shows depth even on rigid figures and quiet islands.
        const yaw=model.userData.fixedBackdrop?0:(item.character ? .25 : .35)*Math.sin(time.value*.68)
        camera.position.copy(direction).applyAxisAngle(axis,yaw).add(target)
        camera.lookAt(target)
        const height=size*6/7
        renderer.setViewport(0,0,size,height)
        renderer.render(study.scene,camera)
        present(item.key,surface,size,height)
      },
      clear:study.clear
    }
  }

  return (items,now)=>{
    for(const [key,scene] of scenes){
      if(items.some(item=>item.key===key))continue
      scene.clear()
      scenes.delete(key)
    }
    if(!items.length||context.isContextLost())return
    if(fence){
      if(context.clientWaitSync(fence,0,0)===context.TIMEOUT_EXPIRED)return
      context.deleteSync(fence)
    }
    // Embedded previews can share the clock advanced by the main viewer.
    if(now!=null){
      if(last)time.value+=Math.min(.15,(now-last)/1000)
      last=now
    }
    // Spread construction and drawing over frames, especially on slower devices.
    const start=performance.now()
    function draw(item){
      let scene=scenes.get(item.key)
      if(!scene){
        scene=prepare(item)
        scenes.set(item.key,scene)
      }
      scene.draw(item.previewWidth??width)
    }
    // Keep the large preview responsive while the other thumbnails rotate.
    const portrait=items.find(item=>item.priority)
    if(portrait)draw(portrait)
    for(let i=0;i<items.length;i++){
      const item=items[cursor++%items.length]
      if(item===portrait)continue
      draw(item)
      if(performance.now()-start>7)break
    }
    fence=context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE,0)
    context.flush()
  }
}

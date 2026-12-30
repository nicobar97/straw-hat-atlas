// Exercise the actual GPU path, including the terrain morph shaders, without
// waiting for a full voyage or loading a second renderer alongside the map.
import {WebGLRenderer} from 'three'
import {routeStage} from '../src/scene/route-stage.js'
import {journey} from '../src/data/places.js'
import {playbackAt} from '../src/data/playback.js'

export function renderEvents(){
  const renderer=new WebGLRenderer({antialias:true})
  const stage=routeStage(),samples={}
  renderer.setSize(520,336)
  renderer.setClearColor(0x1c5881)
  try{
    for(const beat of journey.flatMap((_,i)=>playbackAt(i)).filter(b=>b.environment)){
      for(const t of [.1,.5,.92]){
        renderer.clear()
        stage.draw(renderer,beat,t,520,336,260,168,60)
        const gl=renderer.getContext()
        if(gl.getError()!==gl.NO_ERROR)throw new Error('Render failed at '+beat.kind)
        if(t===.5)samples[beat.kind]=renderer.domElement.toDataURL('image/jpeg')
      }
    }
  }finally{stage.reset();renderer.dispose()}
  return samples
}

// Development-only orthographic reference views. No ambient weather or motion.
import * as T from 'three'
import {modelScene} from '../model-scene.js'

const renderer = new T.WebGLRenderer({antialias:true, alpha:true})
renderer.setSize(840, 720)
const study = modelScene()

export function render(place, detail, angle) {
  study.show(place,detail,angle,false,true)
  study.fit(840/720)
  renderer.render(study.scene,study.camera)
  study.clear()
  return renderer.domElement.toDataURL()
}

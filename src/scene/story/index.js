import {storyStage} from './stage.js'
import {marineford} from './marineford.js'

export function storyScene(beat,api){
  const scene=storyStage(beat,api)
  marineford(beat.kind,scene)
  return scene.animate
}

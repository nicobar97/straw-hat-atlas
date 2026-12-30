import {storyStage} from './stage.js'
import {marineford} from './marineford.js'
import {eastBlue} from './east-blue.js'

export function storyScene(beat,api){
  const scene=storyStage(beat,api)
  if(beat.stop<8)eastBlue(beat.kind,scene)
  else marineford(beat.kind,scene)
  return scene.animate
}

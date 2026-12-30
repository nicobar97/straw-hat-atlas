import {storyStage} from './stage.js'
import {marineford} from './marineford.js'
import {eastBlue} from './east-blue.js'
import {paradise} from './paradise.js'

export function storyScene(beat,api){
  const scene=storyStage(beat,api)
  if(beat.stop<8)eastBlue(beat.kind,scene)
  else if(beat.stop<=16)paradise(beat.kind,scene)
  else marineford(beat.kind,scene)
  return scene.animate
}

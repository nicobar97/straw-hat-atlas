import {storyStage} from './stage.js'
import {marineford} from './marineford.js'
import {eastBlue} from './east-blue.js'
import {paradise} from './paradise.js'
import {escape} from './escape.js'
import {separation} from './separation.js'

export function storyScene(beat,api){
  const scene=storyStage(beat,api)
  if(beat.stop<8)eastBlue(beat.kind,scene)
  else if(beat.stop<=16)paradise(beat.kind,scene)
  else if(beat.stop<=20)escape(beat.kind,scene)
  else if(beat.stop===24)marineford(beat.kind,scene)
  else separation(beat.kind,scene)
  return scene.animate
}

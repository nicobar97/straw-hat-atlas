import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {formsFor} from '../src/data/transformations.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'
import {characterIdle} from '../src/scene/characters/idle.js'

const name='Monkey D. Luffy'
for(const form of ['base',...Object.keys(formsFor(name))]){
  const figure=createCharacter(name,form)
  const [clip]=figure.animations
  assert.ok(clip.validate(),form)
  const idle=characterIdle(figure)
  const pose=()=>{
    figure.updateMatrixWorld()
    const result=[]
    figure.traverse(node=>{if(node.isMesh)result.push(...node.matrixWorld.elements)})
    return result
  }
  const rest=pose()
  idle(0)
  const start=pose()
  idle(clip.duration*.41)
  assert.notDeepEqual(pose(),start,form)
  idle(clip.duration)
  assert.deepEqual(pose(),start,form)
  idle(null)
  assert.deepEqual(pose(),rest,form)
  disposeCharacter(figure)
}

// Elephant Gun must drive forward without pulling the feet off the deck
// or scaling the fist with the stretching sleeve.
const third=createCharacter(name,'g3')
const play=characterIdle(third)
const fist=third.getObjectByName('Armament')
const sleeve=third.getObjectByName('Sleeve')
const legs=third.getObjectByName('Lower body')
const reach=fist.position.z
third.updateMatrixWorld()
const planted=legs.matrixWorld.clone()
function sample(phase){
  play(phase*third.animations[0].duration)
  third.updateMatrixWorld()
  assert(legs.matrixWorld.equals(planted))
  assert.deepEqual(fist.scale.toArray(),[1,1,1])
  assert(Math.abs(fist.position.z-reach*sleeve.scale.z)<1e-5,'Cuff separated from wrist')
  return fist.getWorldPosition(new Vector3())
}
const extended=sample(0),drawn=sample(.55),impact=sample(.625)
assert(extended.distanceTo(impact)<1e-5)
assert(impact.z-drawn.z>1.5 && drawn.x-impact.x>1,'Punch must travel forward and across')
assert(sample(.715).z<impact.z,'Missing recoil')
assert(sample(.55).equals(drawn),'Seeking changed the pose')
play(null)
disposeCharacter(third)

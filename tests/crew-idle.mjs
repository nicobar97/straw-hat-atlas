import assert from 'node:assert/strict'
import {Group} from 'three'
import {appearancesFor} from '../src/data/wardrobe.js'
import {crew} from '../src/scene/characters/crew/index.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'
import {characterIdle} from '../src/scene/characters/idle.js'
import {placeCharacter} from '../src/scene/voyage.js'

const motions=new Map()
function check(root,label){
  const [clip]=root.animations
  assert.equal(root.animations.length,1,label)
  assert.equal(clip.name,'Idle',label)
  assert.ok(clip.validate(),label)
  for(const track of clip.tracks){
    const delta=track.values.at(-1)-track.values[0]
    // A rotating attack can end one or more full turns from the start.
    const turns=track.name.includes('.rotation[')?Math.round(delta/(2*Math.PI)):0
    assert(Math.abs(delta-turns*2*Math.PI)<1e-5,label)
  }
  if(!root.isMesh){
    const signature=JSON.stringify(clip.tracks.map(track=>[
      track.name.split('.')[1],...Array.from(track.values,value=>Math.round((value-track.values[0])*10000))
    ]))
    assert(!motions.has(signature),label+' repeats '+motions.get(signature))
    motions.set(signature,label)
  }
  const play=characterIdle(root)
  function pose(t){
    if(t!==undefined)play(t)
    root.updateMatrixWorld(true)
    const result=[]
    root.traverse(o=>{if(o.isMesh)result.push(...o.matrixWorld.elements)})
    assert(result.every(Number.isFinite),label)
    return result
  }
  const rest=pose(),start=pose(0),motion=pose(.37*clip.duration)
  assert.notDeepEqual(motion,start,label)
  assert.deepEqual(pose(clip.duration),start,label)
  assert.deepEqual(pose(.37*clip.duration),motion,label)
  assert.deepEqual(pose(null),rest,label)
}

let count=0
for(const name of Object.keys(crew)){
  for(const form of ['base',...Object.keys(appearancesFor(name))]){
    const figure=createCharacter(name,form)
    check(figure,name+' '+form)
    disposeCharacter(figure)
    count++
  }
  for(const detailed of [false,true]){
    const actor=placeCharacter(new Group(),name,1,2,3,.36,.25,'base',detailed)
    check(actor,name+' miniature')
    if(!detailed)assert.equal(actor.children.length,0)
  }
}
console.log(count,'crew appearances plus deck and island miniatures checked')

// Weapons must follow the raised hand through the entire gesture.
for(const [name,joint,prop] of [['Usopp','Raised arm','Slingshot'],['Roronoa Zoro','Sword shoulder','Katana']]){
  const model=createCharacter(name)
  const arm=model.getObjectByName(joint)
  assert(arm.getObjectByName('Hand'))
  assert(arm.getObjectByName(prop))
  const play=characterIdle(model)
  play(0)
  const start=arm.quaternion.clone()
  play(model.animations[0].duration*.43)
  assert(arm.quaternion.angleTo(start)>.1)
  play(null)
  disposeCharacter(model)
}

for(const detailed of [false,true]){
  const actor=placeCharacter(new Group(),'Monkey D. Luffy',1,2,3,.4,.6,'look-lobby-g2',detailed)
  check(actor,'Gear 2 miniature')
  const shins=actor.getObjectsByProperty('name','Gear 2 shin')
  assert.equal(shins.length,detailed?2:0)
  characterIdle(actor)(.5)
  for(const shin of shins)assert(shin.morphTargetInfluences.some(weight=>weight>.5))
}

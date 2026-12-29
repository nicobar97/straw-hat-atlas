import {effectSources} from '../src/scene/characters/effects.js'
import assert from 'node:assert/strict'
import {Group} from 'three'
import {formsFor} from '../src/data/transformations.js'
import {choreography} from '../src/scene/characters/choreography.js'
import {crew} from '../src/scene/characters/crew/index.js'
import {designs} from '../src/scene/characters/designs.js'
import {characterIdle} from '../src/scene/characters/idle.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'
import {placeCharacter} from '../src/scene/voyage.js'

const cast=Object.keys(designs).filter(name=>!crew[name])
assert.deepEqual(new Set(Object.keys(choreography)),new Set(cast))
const routines=new Set(),motion=new Set()
function verify(root,label){
  assert.equal(root.animations.length,1,label)
  const [clip]=root.animations
  assert.equal(clip.name,'Idle',label)
  assert(clip.validate(),label)
  const channels=new Set()
  for(const track of clip.tracks){
    assert(!channels.has(track.name),label)
    channels.add(track.name)
    assert.equal(track.values[0],track.values.at(-1),label)
    const target=root.getObjectByProperty('uuid',track.name.split('.')[0])
    assert(target?.getObjectByProperty('isMesh',true)||effectSources(target).length,label+' empty joint '+target?.name)
  }
  const play=characterIdle(root)
  function pose(phase){
    if(phase!==undefined)play(phase===null?null:phase*clip.duration)
    root.updateMatrixWorld(true)
    const result=[]
    root.traverse(node=>{if(node.isMesh)result.push(...node.matrixWorld.elements)})
    assert(result.every(Number.isFinite),label)
    return result
  }
  const rest=pose(),start=pose(0),first=pose(.23),second=pose(.71)
  assert.notDeepEqual(first,start,label)
  assert.notDeepEqual(second,start,label)
  assert.notDeepEqual(first,second,label)
  assert.deepEqual(pose(.23),first,label)
  assert.deepEqual(pose(1),start,label)
  assert.deepEqual(pose(null),rest,label)
  return clip
}

for(const name of cast){
  const forms=['base',...Object.keys(formsFor(name))]
  assert.deepEqual(new Set(Object.keys(choreography[name])),new Set(forms),name)
  for(const form of forms){
    const label=name+' / '+form
    const routine=choreography[name][form]
    assert(!routines.has(routine),label)
    routines.add(routine)
    const root=createCharacter(name,form)
    const clip=verify(root,label)
    // Reject the same animation played at another speed or under another UUID.
    const signature=JSON.stringify(clip.tracks.map(track=>[
      track.name.split('.')[1],...Array.from(track.values,v=>Math.round((v-track.values[0])*1000))
    ]))
    assert(!motion.has(signature),label)
    motion.add(signature)
    if(routine.includes('kick')){
      const hip=root.getObjectByName('Kicking hip')
      const lift=clip.tracks.find(track=>track.name===hip.uuid+'.rotation[x]')
      assert(Math.min(...lift.values)<-1,label)
    }
    disposeCharacter(root)
  }
}
for(const [name,form] of [['Kaido','hybrid'],['Rob Lucci','awakened'],['Bon Clay','copy'],['Laboon','base'],['Shanks','base']]){
  for(const articulated of [false,true]){
    const actor=placeCharacter(new Group(),name,1,2,3,.32,.6,form,articulated)
    actor.scale.setScalar(.24)
    verify(actor,name+' miniature')
    if(!articulated)assert.equal(actor.children.length,0)
  }
}
console.log(cast.length,'characters,',motion.size,'unique animations, 10 miniature checks')

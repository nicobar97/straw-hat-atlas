import assert from 'node:assert/strict'
import {Box3,Vector3} from 'three'
import {gearShapes} from '../src/data/gear-shapes.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'
import {characterIdle} from '../src/scene/characters/idle.js'
import {effectSources} from '../src/scene/characters/effects.js'

const signatures=new Set()
const widths={}
for(const {key} of gearShapes){
  const figure=createCharacter('Monkey D. Luffy',key)
  const clip=figure.animations.find(c=>c.name==='Idle')
  assert(clip?.validate()&&clip.duration>0,key)
  const signature=JSON.stringify(clip.tracks.map(track=>[track.name.split('.').slice(1),...track.values]))
  assert(!signatures.has(signature),'Repeated motion '+key)
  signatures.add(signature)
  const play=characterIdle(figure)
  function pose(seconds){
    play(seconds)
    figure.updateMatrixWorld(true)
    const result=[]
    figure.traverse(o=>{if(o.isMesh)result.push(...o.matrixWorld.elements)})
    assert(result.every(Number.isFinite),key)
    return result
  }
  const rest=pose(null),first=pose(.36*clip.duration)
  assert.notDeepEqual(first,rest,key)
  pose(.73*clip.duration)
  assert.deepEqual(pose(.36*clip.duration),first,key+' seek')
  const reset=pose(null)
  assert(reset.every((v,i)=>Math.abs(v-rest[i])<1e-6),key+' reset')
  if(key==='kingkong'||key==='bajrang'){
    const fist=figure.getObjectByName('Clenched fist')
    widths[key]=new Box3().setFromObject(fist,true).getSize(new Vector3()).x
    if(key==='bajrang'){
      fist.traverse(o=>{
        if(o.isMesh)assert(o.material.color.b>o.material.color.r,'Bajrang Gun uses blue Haki')
      })
      const head=figure.getObjectByName('Portrait')
      for(let i=0;i<24;i++){
        play(clip.duration*i/24)
        figure.updateMatrixWorld(true)
        const palm=new Box3().setFromObject(fist,true)
        assert(palm.min.y>new Box3().setFromObject(head,true).max.y,'Bajrang fist obscures Luffy')
      }
    }
  }
  if(['thor','bajrang','feralbolt','lightning'].includes(key)){
    const arcs=effectSources(figure).flatMap(e=>e.sources).filter(e=>e.kind==='bolt')
    assert(arcs.length&&arcs.every(a=>a.target?.every(Number.isFinite)),key)
  }
  if(key==='feral')assert(!figure.getObjectByName('Cloud shield'))
  if(key==='feralbolt'){
    const shield=figure.getObjectByName('Cloud shield')
    const hand=shield.parent.getObjectByName('Hand')
    const has=(root,kind)=>effectSources(root).some(e=>e.sources.some(s=>s.kind===kind))
    assert(has(shield,'cloud'))
    assert(!has(shield.parent,'bolt'))
    for(let i=0;i<24;i++){
      play(clip.duration*i/24)
      assert(shield.getWorldPosition(new Vector3()).distanceTo(hand.getWorldPosition(new Vector3()))<1e-6,'Cloud shield lost grip')
    }
  }
  if(key==='runner'){
    const wheel=figure.getObjectByName('Leg wheel')
    const dust=figure.getObjectByName('Road dust')
    assert.equal(figure.getObjectsByProperty('name','Leg wheel').length,1)
    assert.equal(figure.getObjectsByProperty('name','Footwear').length,0)
    const hub=wheel.getWorldPosition(new Vector3())
    const fixed=dust.matrixWorld.clone()
    const puff=dust.getObjectByName('Dust puff')
    const start=puff.position.z
    for(let i=0;i<48;i++){
      play(clip.duration*i/48)
      figure.updateMatrixWorld(true)
      assert(dust.matrixWorld.equals(fixed))
      assert(dust.children.every(p=>p.position.z<0),'Dust must trail behind the wheel')
      if(i===6)assert(Math.abs(puff.position.z-start)>.1)
      assert(wheel.getWorldPosition(new Vector3()).distanceTo(hub)<1e-6)
      assert(Math.abs(wheel.rotation.x-4*Math.PI*i/48)<1e-5)
      const bounds=new Box3().setFromObject(wheel,true)
      assert(Math.abs(bounds.min.y)<.015,'Wheel lost ground contact at '+i)
      assert(bounds.max.y>figure.getObjectByName('Waist').getWorldPosition(new Vector3()).y)
    }
  }
  if(key==='silhouette'){
    const moon=figure.getObjectByName('Moon')
    const profile=figure.getObjectByName('Nika profile')
    assert.equal(profile.rotation.y,-Math.PI/2)
    assert.equal(moon.parent,figure)
    const still=moon.matrixWorld.clone()
    const head=figure.getObjectByName('Portrait')
    const rest=head.matrixWorld.clone()
    pose(clip.duration*.17)
    assert(moon.matrixWorld.equals(still))
    assert(!head.matrixWorld.equals(rest))
  }
  if(key==='aged')assert(figure.getObjectByName('Tongue'))
  disposeCharacter(figure)
}
assert(widths.bajrang>4*widths.kingkong)
console.log(signatures.size,'distinct gear motions, fist widths',widths)

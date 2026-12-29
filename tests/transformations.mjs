import {effectSources} from '../src/scene/characters/effects.js'
import assert from 'node:assert/strict'
import {Box3} from 'three'
import {detailsFor,formsFor,pendingFor,transformationNames} from '../src/data/transformations.js'
import {designs} from '../src/scene/characters/designs.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'

function signature(model){
  model.updateMatrixWorld(true)
  const meshes=[]
  model.traverse(o=>{
    if(o.isMesh)meshes.push([o.geometry.attributes.position.count,o.material.color.getHex(),
      o.material.opacity,...o.matrixWorld.elements.map(x=>Math.round(x*1e5))])
  })
  return JSON.stringify([meshes,effectSources(model).map(e=>e.sources)])
}

let ready=0,pending=0
for(const name of transformationNames){
  assert(Object.hasOwn(designs,name),name)
  const forms=formsFor(name)
  const labels=[...Object.values(forms),...pendingFor(name)]
  assert.equal(new Set(labels).size,labels.length,name)
  pending+=pendingFor(name).length
  const base=createCharacter(name)
  const signatures=new Set([signature(base)])
  disposeCharacter(base)
  for(const key of Object.keys(forms)){
    const info=detailsFor(name,key)
    assert.equal(info.label,forms[key])
    assert(info.description,name+' '+key)
    if(name==='Monkey D. Luffy')assert(info.arc)
    const model=createCharacter(name,key)
    const fingerprint=signature(model)
    assert(!signatures.has(fingerprint),'Duplicate appearance '+name+' '+key)
    signatures.add(fingerprint)
    const box=new Box3().setFromObject(model,true)
    assert(!box.isEmpty()&&Number.isFinite(box.min.length()+box.max.length()),name+' '+key)
    if(name==='Jewelry Bonney'&&key==='elder'){
      const stick=new Box3().setFromObject(model.getObjectByName('Walking stick'),true)
      const feet=new Box3().setFromObject(model.getObjectByName('Legs'),true)
      assert(Math.abs(stick.min.y-feet.min.y)<.025,'Cane must reach the floor')
      const hands=[]
      model.traverse(o=>{if(o.name==='Hand')hands.push(new Box3().setFromObject(o,true))})
      assert(hands.some(box=>box.intersectsBox(stick)),'Cane must touch a hand')
    }
    if(name==='Rob Lucci'&&key!=='beast'){
      assert(model.getObjectByName('Head'))
      assert.equal(model.children.filter(o=>o.name==='Spotted forearm').length,2)
      assert(!model.getObjectByName('Arms'),'Remove the suit arms in leopard forms')
    }
    disposeCharacter(model)
    ready++
  }
}
assert.throws(()=>createCharacter('Shanks','g5'),RangeError)
console.log({ready,pending,unclassified:Object.keys(designs).length-transformationNames.length})

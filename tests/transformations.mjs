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
    if(['battle','karma','overdose','restored','amaru','buddha'].includes(key)||(name==='Bepo'&&key==='sulong')){
      assert(model.getObjectByName('Power torso'),name)
      assert(!model.getObjectByName('Jacket and arms'),name)
      for(const group of ['Power arm','Hand'])assert.equal(model.getObjectsByProperty('name',group).length,name==='Ikaros Much'?8:2,name+' '+group)
      assert(Math.abs(box.min.y)<.03,name+' stance')
    }
    if(['gigante','colossus','juice','inflate'].includes(key))assert(model.getObjectByName('Scale reference'),name)
    if(name==='Hyouzou'&&key==='overdose'){
      assert.equal(model.getObjectsByProperty('name','Tentacle').length,6)
      assert.equal(model.getObjectsByProperty('name','Poison sword').length,8)
    }
    if((key==='hybrid'||key==='awakened')&&name!=='Rob Lucci'){
      assert(model.getObjectByName('Hybrid body'),name)
      assert(!model.getObjectByName('Transformation'),name+' must not overlay a human')
      const winged=['King','Marco','Pell'].includes(name)
      assert.equal(model.getObjectsByProperty('name','Forelimb').length,winged?0:2,name)
      assert(Math.abs(box.min.y)<.03,name+' stance')
    }
    if(['spider','gyuki','anaconda','cobra'].includes(key)){
      assert(!model.getObjectByName('Foot'),name+' must not have human feet')
      assert(Math.abs(box.min.y)<.03,name+' lower body must reach the ground')
    }
    if(name==='Imu'&&key==='devil'){
      const pole=new Box3().setFromObject(model.getObjectByName('Polearm'),true)
      const grip=new Box3().setFromObject(model.getObjectByName('Hand'),true)
      assert(pole.intersectsBox(grip)&&Math.abs(pole.min.y)<.01)
    }
    if(name==='Loki'&&key==='beast')assert(model.getObjectByName('Wing roots'))
    if(key==='reversi'){
      assert(model.getObjectByName('Wings'))
      assert.equal(model.getObjectsByProperty('name','Demon horn').length,name==='Rocks D. Xebec'?0:2)
      assert.equal(model.getObjectsByProperty('name','Fang').length,name==='Gunko'?0:4)
      if(name==='Gunko')assert.equal(model.getObjectByName('Trident').parent.name,'Hand')
    }
    if(key==='punk'){
      assert(model.getObjectByName('Scrap skull'))
      assert.equal(model.getObjectsByProperty('name','Steel fist').length,2)
    }
    if(name==='Kaku'&&key!=='beast'){
      assert.equal(!!model.getObjectByName('Cloud mantle'),key==='awakened')
    }
    if(key==='island'||key==='stone'){
      assert(!model.getObjectByName('Tailoring'),name)
      assert(Math.abs(box.min.y)<.01,name)
    }
    if(key==='sulong'&&name!=='Bepo'){
      const charged=effectSources(model).filter(({node,sources})=>node.name==='Hand'&&sources.some(e=>e.kind==='bolt'))
      assert.equal(charged.length,2,name)
    }
    if(key==='gigante'){
      assert(model.getObjectByName('Robin at ground level'))
      const upper=new Box3().setFromObject(model.getObjectByName('Upper body'),true)
      assert(upper.min.y>=0,'Giant hands must clear the floor')
    }
    if(key==='demonio'){
      assert(!model.getObjectByName('Sunglass lens'))
      for(const group of ['Portrait','Lower body','Upper body']){
        model.getObjectByName(group).traverse(o=>{
          if(o.isMesh)assert.notEqual(o.material.color.getHex(),0xffd0ad,group+' still has human skin')
        })
      }
    }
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

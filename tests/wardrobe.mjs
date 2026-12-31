import {effectSources} from '../src/scene/characters/effects.js'
import assert from 'node:assert/strict'
import {Box3} from 'three'
import {crewAt} from '../src/data/crew.js'
import {appearancesFor,lookFor,outfitAt,outfitOptions,storyAppearance} from '../src/data/wardrobe.js'
import {formsFor} from '../src/data/transformations.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'

let total=0,pairs=0
for(const {name} of crewAt(34)){
  const signatures=new Map()
  const labels=appearancesFor(name)
  assert.equal(new Set(Object.values(labels)).size,Object.keys(labels).length)
  const rows=outfitOptions(name)
  assert.deepEqual(rows.flatMap(row=>[...row.forms.values()]).sort(),['base',...Object.keys(labels)].sort())
  for(const row of rows){
    assert.equal(row.forms.get('base'),row.key)
    if(row.key==='base')continue
    for(const [power,key] of row.forms){
      const look=lookFor(name,key)
      assert.equal(look.power,power)
      assert.equal('look-'+look.id,row.key)
    }
  }
  const eras=new Set()
  for(const key of ['base',...Object.keys(labels)]){
    const look=lookFor(name,key)
    if(look){
      eras.add(look.early)
      assert.ok(lookFor(name,'look-'+look.id))
      if(look.power!=='base'){
        assert.ok(formsFor(name)[look.power])
        pairs++
      }
      total++
    }
    const root=createCharacter(name,key)
    const box=new Box3().setFromObject(root,true)
    assert.ok(!box.isEmpty()&&Number.isFinite(box.min.length()+box.max.length()),name+' '+key)
    if(name==='Sanji'&&key==='look-wano')assert(Math.abs(box.min.y)<.03,'Kimono should clear the floor')
    const shapes=[]
    root.traverse(o=>{
      if(!o.isMesh)return
      const pos=o.geometry.attributes.position
      shapes.push([pos.count,o.material.color.getHex(),pos.getY(0),pos.getX(1),pos.getZ(pos.count-1),...o.matrixWorld.elements])
    })
    const sig=JSON.stringify([shapes,effectSources(root).map(e=>e.sources)])
    assert.ok(!signatures.has(sig),name+' duplicate '+key+' and '+signatures.get(sig))
    signatures.set(sig,key)
    if(name==='Sanji'&&['ifrit','diable'].includes(look?.power??key)){
      const leg=root.getObjectByName('Striking leg')
      assert(leg&&leg.parent.name==='Kick',key)
      assert(effectSources(leg).some(e=>e.sources.some(s=>s.kind==='fire')),key)
      assert.equal(effectSources(leg).some(e=>e.sources.some(s=>s.kind==='bolt')),(look?.power??key)==='ifrit')
    }
    if((look?.power??key)==='asura'){
      const bodies=root.getObjectsByProperty('name','Asura torso')
      assert.equal(bodies.length,3,key)
      for(const body of bodies){
        assert.equal(body.getObjectsByProperty('name','Asura arm').length,2,key)
        assert.equal(body.getObjectsByProperty('name','Katana').length,3,key)
        assert.ok(body.getObjectByName('Bite')?.getObjectByName('Katana'),key)
      }
    }
    disposeCharacter(root)
  }
  assert.equal(eras.size,2,name)
  console.log(name,signatures.size)
}
for(let stop=0;stop<35;stop++)for(const {name,forms} of crewAt(stop)){
  for(const power of ['base',...forms.map(row=>row[0])]){
    const key=outfitAt(name,stop,power)
    const look=lookFor(name,key)
    if(look){
      assert.equal(look.early,stop<26)
      assert.equal(look.power,power)
      assert.ok(look.stop<=stop,name+' '+stop+' '+key)
    }else assert.equal(key,power)
    if(stop<26&&power==='base')assert.ok(look,name)
  }
}
assert.equal(outfitAt('Monkey D. Luffy',18,'g3'),'look-lobby-g3')
assert.equal(outfitAt('Nami',21),'look-grove')
assert.equal(outfitAt('Nami',26),'base')
assert.equal(outfitAt('Sanji',32,'ifrit'),'look-raid-ifrit')
assert.throws(()=>createCharacter('Monkey D. Luffy','look-lobby-g5'),RangeError)
assert.throws(()=>createCharacter('Nami','look-raid-ifrit'),RangeError)
console.log({total,pairs,outfits:total-pairs})
assert.equal(storyAppearance('Nico Robin',{name:'Ohara',id:35}),'look-child')
assert.equal(storyAppearance('Brook',{name:'Twin Cape',id:9}),'look-living')
assert.equal(storyAppearance('Usopp',{name:'Boin Archipelago',id:57}),'look-training')
assert.equal(storyAppearance('Shanks',{name:'Foosha Village',id:0}),'base')

// A stop may reuse another stop's outfit without duplicating a gallery entry.
for(const [name,stops] of Object.entries({
  Crocodile:{13:'alabasta',23:'prison'},'Caesar Clown':{31:'gastino'},'Dracule Mihawk':{56:'farm'},
  Buggy:{2:'east',3:'east',7:'east',23:'prison',24:'war'},
  Koby:{1:'shells',19:'cadet',24:'cadet'},
  'Trafalgar Law':{21:'east',22:'east',24:'east',28:'punk',29:'rosa',32:'wano',37:'child',39:'child',40:'child',41:'child'},
  'Gol D. Roger':{7:'execution',46:'young'},Bepo:{32:'wano'},
  'Mr. 9':{},Wapol:{62:'king'},Charlos:{62:'home'},
  Inuarashi:{17:'voyage',32:'raid'},Nekomamushi:{17:'voyage',32:'raid'},
  'Gecko Moria':{24:'ford'},Pica:{39:'family',40:'family'},
  Hannyabal:{},Jabra:{},Blueno:{17:'bar'},Sakazuki:{24:'admiral',28:'admiral',35:'ohara'},'Jaygarcia Saturn':{62:'council'},
  Hatchan:{6:'arlong'},Smoker:{7:'east',13:'east',24:'east'},
  Tashigi:{7:'east',13:'east',24:'east'},
  Kaku:{17:'dock',18:'cp9'},'Rob Lucci':{17:'dock',18:'cp9'}
})){
  const signatures=new Set()
  for(const [id,outfit] of Object.entries(stops))assert.equal(storyAppearance(name,{id:+id}),'look-'+outfit)
  assert.equal(storyAppearance(name,{id:33}),'base')
  for(const row of outfitOptions(name)){
    for(const [power,key] of row.forms){
      if(row.key==='base'&&power!=='base')continue
      const model=createCharacter(name,key)
      const bounds=new Box3().setFromObject(model,true)
      assert.ok(Number.isFinite(bounds.min.y)&&Math.abs(bounds.min.y)<.04,name+' '+key+' '+bounds.min.y)
      assert.ok(model.animations.length)
      const meshes=[]
      model.traverse(o=>{if(o.isMesh)meshes.push([o.material.color.getHex(),o.geometry.attributes.position.count,...o.matrixWorld.elements])})
      const signature=JSON.stringify([meshes,effectSources(model).map(e=>e.sources)])
      assert(!signatures.has(signature),name+' duplicate '+key)
      signatures.add(signature)
      if(name==='Buggy'){
        assert.equal(model.getObjectsByProperty('name','Throwing knife').length,['look-east','look-war'].includes(row.key)?6:0)
        if(power==='chop')assert(model.getObjectByName('Head').position.y>7)
      }
      disposeCharacter(model)
    }
  }
}

assert.equal(storyAppearance('Jabra',{id:18}),'base')
assert.equal(storyAppearance('Blueno',{id:18}),'base')
assert.equal(storyAppearance('Hannyabal',{id:23}),'base')

// Stop-dependent equipment must be inspectable outside the original scene.
for(const [name,form,stop,variant] of [
  ['Roronoa Zoro','look-east',5,'wado'],
  ['Roronoa Zoro','look-east',7,'loguetown'],
  ['Roronoa Zoro','base',26,'shusui-set'],
  ['Chouchou','base',2,'guard'],
  ['Laboon','base',9,'unpainted']
]){
  function signature(model){
    const geometry=[]
    model.updateMatrixWorld(true)
    model.traverseVisible(node=>{
      if(node.isMesh)geometry.push([node.material.color.getHex(),node.geometry.attributes.position.count,...node.matrixWorld.elements])
    })
    disposeCharacter(model)
    return JSON.stringify(geometry)
  }
  const gallery=signature(createCharacter(name,form+'~scene-'+variant))
  assert.ok(gallery===signature(createCharacter(name,form,false,stop)),name+' '+variant+' differs from scene')
  assert.ok(gallery!==signature(createCharacter(name,form)),name+' '+variant+' duplicates default')
}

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

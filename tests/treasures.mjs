import assert from 'node:assert/strict'
import {possessions,devilFruits,swords} from '../src/data/treasures.js'
import {islandCast} from '../src/data/island-cast.js'
import {places} from '../src/data/places.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'
import {characterStats} from '../src/data/character-stats.js'
import {models} from '../src/catalog/models.js'

const local=(name,id)=>islandCast(places[id]).find(person=>person.name===name)
const names=items=>items.map(item=>item.name)
const teach='Marshall D. Teach',zoro='Roronoa Zoro'
assert.deepEqual(local('Sabo',55).fruits,[])
assert.deepEqual(names(local('Sabo',29).fruits),['Mera Mera no Mi'])
assert.deepEqual(names(local(teach,23).fruits),['Yami Yami no Mi'])
for(const id of [24,65])assert.deepEqual(names(local(teach,id).fruits).sort(),['Gura Gura no Mi','Yami Yami no Mi'])
assert.deepEqual(names(characterStats.get('Portgas D. Ace').fruits),['Mera Mera no Mi'])
assert.deepEqual(names(local('Kozuki Oden',32).swords),['Enma','Ame no Habakiri'])
for(const [stop,extra] of [[5,[]],[7,['Sandai Kitetsu','Yubashiri']],[18,['Sandai Kitetsu']],[20,['Sandai Kitetsu','Shusui']],[32,['Sandai Kitetsu','Enma']]]){
  const expected=['Wado Ichimonji',...extra].sort()
  assert.deepEqual(names(possessions(zoro,stop).swords).sort(),expected)
  const actor=createCharacter(zoro,'base',false,stop)
  const weapons=[]
  actor.traverse(node=>{if(node.userData.weapon)weapons.push(node.userData.weapon)})
  assert.deepEqual(weapons.sort(),expected)
  disposeCharacter(actor)
}
for(const item of [...devilFruits,...swords]){
  assert.equal(models.filter(model=>model.key===item.id).length,item.textOnly?0:1)
  assert.ok(item.history.every(h=>h.owner&&h.start<h.end))
}
console.log(devilFruits.length,'fruits and',swords.length,'swords passed')

// Exercise every published silhouette, including both users of the SMILE model.
const {treasureModel}=await import('../src/scene/treasures.js')
const {Box3,Vector3}=await import('three')
const studies=devilFruits.filter(item=>item.style)
assert.ok(studies.length>=43)
for(const item of studies){
  const root=treasureModel(item)
  const size=new Box3().setFromObject(root).getSize(new Vector3())
  assert.ok(size.toArray().every(n=>Number.isFinite(n)&&n>.2),item.name)
  if(item.style==='hito'){
    const measure=name=>new Box3().setFromObject(root.getObjectByName(name))
    const cap=measure('Cap'),stalk=measure('Stalk'),sprout=measure('Sprout')
    assert.ok(cap.intersectsBox(stalk)&&cap.intersectsBox(sprout))
    assert.ok(cap.max.x>1.6*stalk.max.x&&sprout.max.y>cap.max.y)
  }
  root.traverse(node=>node.geometry?.dispose())
}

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
  assert.equal(models.filter(model=>model.key===item.id).length,1)
  assert.ok(item.history.every(h=>h.owner&&h.start<h.end))
}
console.log(devilFruits.length,'fruits and',swords.length,'swords passed')

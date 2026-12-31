import assert from 'node:assert/strict'
import {collections,models} from '../src/catalog/models.js'
import {filterModels} from '../src/features/models/filter.js'
import {readFilters} from '../src/features/models/route.js'
import {referenceRoute} from '../src/features/references/route.js'
import {modelId} from '../src/data/places.js'

const all=filterModels({})
assert.deepEqual(all.groups.flatMap(group=>group.entries),models)
assert.equal(all.counts[''],collections.length)
assert.equal(filterModels({q:'xyzxyzxyz'}).total,0)
assert.equal(filterModels({q:'Whitebeard'}).groups[0].base.name,'Edward Newgate')
for(const wardrobe of ['outfits','early','late','pairs']){
  const {groups,counts,total}=filterModels({type:'people',wardrobe})
  assert.equal(groups.length,counts.people)
  assert.equal(counts[''],collections.length)
  assert.ok(total>0&&groups.every(group=>group.entries.length>0))
}
for(const q of ['','Loki','Luffy Enies Lobby','xyzxyzxyz']){
  const {appearances}=filterModels({type:'people',q})
  for(const wardrobe of ['outfits','early','late','forms','scenes','shapes']){
    assert.equal(appearances[wardrobe],filterModels({type:'people',q,wardrobe}).total,q+' '+wardrobe)
  }
}
const legacy=readFilters(new URL('https://example.test/models/?type=forms#person-monkeydluffy-g5'))
assert.equal(legacy.type,'people')
assert.equal(filterModels({type:'people',wardrobe:'pairs',q:'Luffy Enies Lobby'}).total,9)
for(const [first,second] of [[17,19],[21,26]]){
  const route=id=>referenceRoute(undefined,new URL('https://example.test/reference/#'+id)).visit
  assert.equal(route(second).id,second)
  assert.equal(modelId(route(second).id),route(first).id)
}
console.log('Catalog order, search, counts, wardrobe filters, legacy links and return visits passed')

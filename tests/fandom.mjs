import assert from 'node:assert/strict'
import fandom from '../src/catalog/fandom.json' with {type:'json'}
import {cast,groups} from '../src/catalog/index.js'
import {lore} from '../src/data/lore.js'
import {modelId,places} from '../src/data/places.js'
import {characterHeight} from '../src/data/character-heights.js'
import {characterFor} from '../src/data/lore-search.js'
import {citations,hakiCitations,wikiRecord} from '../src/catalog/wiki.js'
import {profileFor} from '../reference/tools/form-review.js'
import {possessions} from '../src/data/treasures.js'

function check(url){
  const u=new URL(url)
  assert.equal(u.origin,'https://onepiece.fandom.com')
  assert.match(u.pathname,/^\/wiki\/.+/)
}
for(const {sources} of Object.values(lore)){
  assert.equal(sources.length,new Set(sources).size)
  for(const url of sources){
    check(url)
    assert.ok(Number(new URL(url).searchParams.get('oldid'))>0)
  }
}
const entries=[...groups.people.items,...groups.regions.items,...groups.animals.items,...places.filter(p=>p.id===modelId(p.id)),...groups.ships.items,...groups.swords.items,...groups.fruits.items]
assert.equal(new Set(entries.map(e=>e.id)).size,entries.length)
assert.deepEqual(new Set(Object.keys(fandom)),new Set(entries.map(e=>String(e.id))))
const revisions=new Map()
for(const entry of entries){
  const record=wikiRecord(entry)
  assert.ok(record?.revision>0,entry.name)
  assert.ok(Number.isSafeInteger(record.revision))
  for(const [rev,title] of [[record.revision,record.title],[record.boxRevision,record.infobox]]){
    if(!title)continue
    assert.ok(!/[?#]/.test(title)&&title===title.trim(),title)
    if(revisions.has(rev))assert.equal(revisions.get(rev),title)
    revisions.set(rev,title)
  }
  if(entry.model)assert.equal(record.title,'Chapter '+entry.chapter)
  for(const {start,end,owner} of entry.history??[]){
    assert.ok(owner&&start>=0&&start<end&&places[start]&&(end===Infinity||places[end]),entry.name)
  }
  if(record.infobox)assert.ok(record.boxRevision>0)
  if(record.context)assert.equal(record.chapter,undefined)
  if(record.chapter!=null)assert.ok(Number.isInteger(record.chapter)&&record.chapter>=0)
  if(record.birthday)assert.equal(new Date('2000-'+record.birthday).toISOString().slice(5,10),record.birthday)
  const links=[...citations(entry).keys()]
  assert.equal(links.length,record.infobox?2:1)
  for(const link of links)assert.ok(Number(new URL(link).searchParams.get('oldid'))>0)
  links.forEach(check)
  for(const [url] of hakiCitations(entry)){
    check(url)
    assert.ok(Number(new URL(url).searchParams.get('oldid'))>0)
  }
  if(entry.character)assert.equal(profileFor(entry.name),links[0].split('?')[0])
}
const sword=name=>groups.swords.items.find(s=>s.name===name)
assert.equal(sword('Shusui').relations.find(h=>h.owner==='Ryuma').relation,'Temporary use')
assert.equal(sword('Shusui').relations[0].owner,'Shimotsuki Ryuma')
assert.equal(sword('Enma').relations[0].owner,'Shimotsuki Kozaburo')
assert.equal(sword('Gram').relations.find(h=>h.owner==='Sommers').relation,'Granted access')
assert.ok(!possessions('Sommers').swords.includes(sword('Gram')))
const nika=groups.fruits.items.find(f=>f.alias==='Gomu Gomu no Mi')
assert.equal(nika.relations[0].owner,'Joy Boy')
assert.equal(nika.relations[0].relation,'Past holders')
assert.ok(!possessions('S-Hawk').fruits.some(f=>f.name==='Supa Supa no Mi'))
assert.equal(wikiRecord(sword('Ace')).title,'Ace (Sword)')
assert.equal(wikiRecord(sword('Gram')).title,'Gram (Sword)')
assert.equal(sword('Gram').study,'Saber')
assert.equal(wikiRecord(cast.get('Kiwi')).birthday,'09-01')
assert.equal(wikiRecord(cast.get('Mozu')).birthday,'01-07')
assert.equal(characterFor('Polo Marco'),'Marco')
assert.equal(characterHeight('Kumadori').cm,338)
assert.equal(characterHeight('Zunesha').estimated,true)
assert.equal(characterHeight('Kozuki Momonosuke','adult').estimated,false)
assert.equal(characterHeight('Kozuki Momonosuke','dragon').estimated,true)
assert.equal(characterHeight('Portgas D. Ace','base',0).cm,103)
assert.equal(characterHeight('Sabo','base',0).cm,100)
assert.equal(cast.get('Inazuma').stats.bounty.minimum,100_000_000)
assert.equal(cast.get('Doc Q').stats.bounty.minimum,72_000_000)
assert.equal(cast.get('Helmeppo').stats.crossGuild.amount,100000000)
assert.equal(cast.get('Sentomaru').stats.crossGuild.amount,500000000)
assert.equal(cast.get('Vander Decken IX').stats.bounty.status,'unknown')
assert.deepEqual(cast.get('Helmeppo').stats.haki.types,['Armament'])
for(const name of ['Hyogoro','Topman Warcury'])assert.ok(cast.get(name).stats.haki.types.includes('Observation'))
assert.match(possessions('Prince Grus').fruits[0].study,/^Unknown type/)
assert.equal(possessions('Dr. Vegapunk').fruits[0].name,'Nomi Nomi no Mi')
assert.equal(possessions('Dr. Vegapunk').fruits[0].history[0].end,34)
console.log(entries.length,'Fandom records, profile links, chapter sources and corrections OK')

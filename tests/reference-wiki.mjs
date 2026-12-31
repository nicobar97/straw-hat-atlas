import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'
import {topics,citations,islandNotes} from '../src/catalog/wiki.js'
import {collections} from '../src/catalog/models.js'
import {cast} from '../src/catalog/index.js'
import {moves} from '../src/data/moves.js'
import {places,modelId} from '../src/data/places.js'

const ids=new Set()
const models=new Set(collections.flatMap(c=>c.entries.map(e=>e.key)))
for(const {items} of Object.values(topics))for(const item of items){
  assert.ok(!ids.has(item.id),item.id)
  ids.add(item.id)
  if(item.owner){
    assert.ok(models.has(item.owner.id+'-'+item.form),item.id)
    assert.ok(item.note||item.stop,item.id)
    assert.ok(citations(item.owner).size,item.id)
  }else assert.ok(item.members.length&&item.appearances.length)
}
for(const [name,rows] of moves)for(const {key,parent} of rows)
  assert.ok(ids.has('techniques-'+cast.get(name).id+'-'+parent+'~'+key),name+' '+key)
for(const p of places)assert.ok(islandNotes[modelId(p.id)],p.name)

if(process.argv.includes('--data')){
  console.log(ids.size,'wiki entries and model links OK')
  process.exit(0)
}
const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
for(const [engine,width] of [[chromium,1340],[webkit,390]]){
  const browser=await engine.launch()
  try{
    const p=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'})
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url())
    await p.goto(new URL('/reference/#groups',base).href)
    await p.click('#connections a[href="#person-monkeydluffy"]')
    await p.click('#connections a[href="#forms-person-monkeydluffy-g4"]')
    await p.waitForSelector('canvas[data-form="g4"]')
    await fits()
    await p.click('#connections a[href$="g4~move-kong-gun"]')
    await p.waitForSelector('canvas[data-form="g4~move-kong-gun"]')
    assert.match(await p.innerText('#field-notes'),/compressed forearm/)
    await p.selectOption('#filter','person-monkeydluffy')
    await p.fill('#query','Kong Gun')
    assert.ok(await p.locator('#entries a[aria-current]').count())
    await fits()
    await p.goBack()
    await p.waitForSelector('canvas[data-form="g4"]')
    for(const section of ['scenes','outfits']){
      if(await p.isVisible('#browse'))await p.click('#browse')
      await p.click('[data-section="'+section+'"]')
      await p.waitForSelector('canvas[data-form="'+topics[section].start.form+'"]')
      await fits()
    }
    await p.goto(new URL('/reference/#19',base).href)
    await p.waitForSelector('#field-notes p')
    assert.match(await p.innerText('#field-notes'),/Dock 1/)
    assert.equal(await p.locator('#connections a[href^="#outfits-"]').count(),topics.outfits.items.filter(x=>x.stop?.id===19).length)
    await fits()
    assert.deepEqual(errors,[])
    console.log(engine.name(),ids.size,'wiki entries and model links OK')
  }finally{await browser.close()}
}

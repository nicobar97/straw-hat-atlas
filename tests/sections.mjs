import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'
import {seaLife} from '../src/data/wildlife.js'
import {characterGroups} from '../src/data/character-groups.js'
import {lore} from '../src/data/lore.js'
import {places} from '../src/data/places.js'

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
const cast=new Set(Object.values(lore).flatMap(l=>[...l.characters??[],...l.connections??[]]))
const allGroups=Object.values(characterGroups).flatMap(groups=>Object.entries(groups))
const groupedNames=new Set(allGroups.flatMap(([,names])=>names))
assert.equal(new Set(allGroups.map(([label])=>label)).size,allGroups.length)
for(const [label,names] of allGroups)assert.equal(new Set(names).size,names.length,label)
for(const [engine,width] of [[chromium,1340],[webkit,390]]){
  const browser=await engine.launch()
  try{
    const p=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'})
    const errors=[]
    p.on('pageerror',err=>errors.push(err.message))
    p.on('response',res=>{if(res.status()>=400)errors.push(res.url())})
    const section=async key=>{
      const selector='[data-section="'+key+'"]'
      await p.click(selector)
      await p.waitForSelector(selector+'[aria-current]')
    }
    const entry=id=>p.click('nav [href="#'+id+'"]')
    const model=id=>p.waitForSelector('.stage canvas[data-model="'+id+'"]')
    const count=()=>p.locator('nav a').count()
    const title=()=>p.innerText('h1')
    const fits=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)
    await p.goto(new URL('/reference/#animals',base).href)
    await model('animal-striped')
    const animals=await count()
    assert.ok(await fits())
    await p.selectOption('#filter','kings')
    assert.equal(await count(),4)
    await p.selectOption('#filter','sea')
    assert.equal(await count(),seaLife.length)
    for(const a of seaLife){
      await entry(a.id)
      await model(a.id)
      assert.equal(await title(),a.name)
      assert.equal(await p.getAttribute('#open','href'),'/?animal='+a.model)
      assert.ok(await fits())
    }
    await p.click('[data-view=overview]')
    assert.equal(await p.innerText('[data-view=overview]'),'Side')
    await p.selectOption('#filter','named')
    await entry('animal-laboon')
    await model('animal-laboon')
    await section('people')
    await model('person-monkeydluffy')
    assert.equal(await count()+animals-seaLife.length,cast.size)
    assert.deepEqual(new Set(await p.locator('nav a').allTextContents()),groupedNames)
    await p.locator('#memberships [data-group="Straw Hats"]').click()
    assert.equal(await p.inputValue('#category'),'Pirates')
    assert.deepEqual(await p.locator('nav a').allTextContents(),characterGroups.Pirates['Straw Hats'])
    await entry('person-nami')
    await model('person-nami')
    assert.equal(await count(),10)
    await p.selectOption('#category','Generations')
    await p.selectOption('#subgroup','Old Generation')
    await model('person-goldroger')
    assert.equal(await count(),characterGroups.Generations['Old Generation'].length)
    await p.selectOption('#subgroup','Worst Generation')
    await model('person-monkeydluffy')
    assert.equal(await count(),12)
    await p.selectOption('#filter','East Blue')
    assert.ok(await count()>0&&await count()<12)
    await p.locator('#memberships [data-group="Worst Generation"]').click()
    assert.equal(await count(),groupedNames.size)
    await p.fill('#query','Straw Hats')
    assert.equal(await count(),10)
    await p.fill('#query','Corazón')
    await p.keyboard.press('Enter')
    await model('person-donquixoterosinante')
    assert.ok(await fits())
    await section('regions')
    assert.equal(await count(),new Set(places.map(p=>p.region)).size)
    await entry('region-calmbelt')
    await p.click('#connections [href="#animal-hooded"]')
    await model('animal-hooded')
    await p.click('#connections [href="#8"]')
    await p.waitForSelector('h1:text("Reverse Mountain")')
    assert.equal(await title(),'Reverse Mountain')
    assert.ok(await p.isVisible('.lore'))
    await section('animals')
    await p.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        return type==='webgl2'?null:get.call(this,type,...args)
      }
    })
    await p.reload()
    await p.waitForSelector('#model')
    for(const angle of ['front','overhead','back','overview']){
      await p.click('[data-view="'+angle+'"]')
      await p.locator('#model').evaluate(img=>img.decode())
      assert.match(await p.getAttribute('#model','src'),new RegExp('animal-striped-'+angle))
    }
    await section('people')
    assert.ok(await p.isVisible('#connections a'))
    assert.deepEqual(errors,[])
    console.log(engine.name(),'sections, models, links and fallback previews OK')
  }finally{await browser.close()}
}

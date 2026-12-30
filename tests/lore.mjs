import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'
import {places,modelId} from '../src/data/places.js'
import {lore} from '../src/data/lore.js'
import {matchPlace} from '../src/data/lore-search.js'

assert.deepEqual(Object.keys(lore).sort(),places.map(p=>p.name).sort())
const cast=new Set(), sources=new Set()
for(const place of places){
  const entry=lore[place.name]
  const {title,reading,characters=[],connections=[],events}=entry
  assert.ok(title && reading && events.length && events.every(s=>s.trim()),place.name)
  const people=[...characters,...connections]
  assert.ok(people.length && people.length===new Set(people).size,place.name)
  for(const name of people){
    assert.ok(name.trim()===name && matchPlace(place,name),name)
    cast.add(name)
  }
  assert.ok(entry.sources.length,place.name)
  for(const url of entry.sources){
    assert.match(url,/^https:\/\/one-?piecewiki\.(org|com)\/(locations|arcs|chapters|wiki)\//)
    sources.add(url)
  }
}
const results=q=>places.filter(p=>matchPlace(p,q)).map(p=>p.name)
assert.deepEqual(results('Corazón'),results('Donquixote Rosinante'))
assert.deepEqual(results('Koby'),['Shells Town','Back to Water 7','Marineford','Hachinosu'])
assert(!results('Ace').includes('Fish-Man Island'))
assert(!results('Roronoa Zoro').includes('Whole Cake Island'))
assert(results('Aqua Laguna').includes('Water 7'))
assert(!lore['Rubeck Island'].characters)
console.log(places.length,'entries,',cast.size,'characters,',sources.size,'sources')

const base=process.env.ATLAS_URL || 'http://127.0.0.1:4187/'
for(const engine of [chromium,webkit]){
  const browser=await engine.launch()
  try{
    const options={viewport:engine===webkit?{width:390,height:844}:{width:1320,height:840},reducedMotion:'reduce'}
    let p=await browser.newPage(options)
    const errors=[]
    p.on('pageerror',err=>errors.push(err.message))
    p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
    // Exercise both readers on devices without WebGL. The atlas and catalog
    // suites cover the live models.
    await p.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        return type==='webgl2'?null:get.call(this,type,...args)
      }
    })
    await p.goto(new URL('/reference#19',base).href)
    const headline=p.locator('.lore h3')
    assert.equal(await headline.innerText(),lore['Back to Water 7'].title)
    assert.equal(await p.locator('nav a').count(),new Set(places.map(p=>modelId(p.id))).size)
    await p.click('#visits [href="#17"]')
    await p.waitForSelector('.lore h3:text("A ship beyond repair")')
    await p.fill('#query','Koby')
    await p.click('nav [href="#19"]')
    await p.waitForSelector('.lore h3:text("The first flight")')
    await p.click('#open')
    await p.click('#read')
    await p.waitForSelector('.lore .cast')
    assert.equal(await p.locator('.island-ships a').count(),0)
    assert.equal(await headline.innerText(),lore['Back to Water 7'].title)
    await p.locator('.cast button').getByText('Koby').click()
    assert.equal(await p.inputValue('#query'),'Koby')
    assert.equal(await p.locator('.scroll button').count(),4)
    await p.fill('#query','Rubeck')
    await p.keyboard.press('Enter')
    await p.click('#read')
    assert.match(await p.locator('.cast h4').innerText(),/related characters/i)
    assert.equal(await p.locator('.island-ships').count(),0)
    assert.equal(await p.locator('.citations a').count(),2)
    await p.click('.wiki')
    await p.waitForSelector('.lore h3:text("The exchange")')
    await p.locator('.cast button').getByText('Trafalgar Law').click()
    assert.equal(await p.inputValue('#query'),'Trafalgar Law')
    assert.match(await p.locator('nav [href="#42"]').innerText(),/Related/)
    await p.click('nav [href="#65"]')
    await p.waitForSelector('.lore h3:text("Polar Tang")')
    assert.deepEqual(await p.locator('.lore .island-ships a').allTextContents(),['Polar Tang'])
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await p.goto(new URL('/?place=34',base).href)
    const ships='.island-ships a'
    await p.waitForSelector('.detail > '+ships)
    assert.deepEqual(await p.locator(ships).allTextContents(),['Thousand Sunny','Great Eirik'])
    await p.click('#read')
    await p.waitForSelector('.lore '+ships)
    assert.deepEqual(await p.locator(ships).allTextContents(),['Thousand Sunny','Great Eirik'])
    await p.close()
    // Use a fresh context with WebGL enabled for the interactive island.
    p=await browser.newPage(options)
    p.on('pageerror',err=>errors.push(err.message))
    p.on('response',resp=>{if(resp.status()>=400)errors.push(resp.url())})
    await p.goto(new URL('/reference/#18',base).href)
    const picker=p.locator('.island-picker select')
    await picker.waitFor()
    assert.equal(await picker.inputValue(),'Rob Lucci|hybrid')
    assert.equal(await picker.locator('option[value="Rob Lucci|awakened"]').count(),0)
    await picker.selectOption('Rob Lucci|beast')
    assert.equal(await p.getAttribute('.island-picker button','aria-pressed'),'true')
    await p.click('.island-picker button')
    await p.click('[data-figure="Rob Lucci"]')
    assert.equal(await p.inputValue('.figure-visit'),'18')
    assert.equal(await p.inputValue('.figure-viewer .form-picker'),'hybrid')
    assert.equal(await p.locator('.figure-viewer option[value="awakened"]').count(),0)
    await p.selectOption('.figure-visit','33')
    assert.equal(await p.inputValue('.figure-viewer .form-picker'),'awakened')
    assert.deepEqual(await p.locator('.figure-info .character-stats dt:text-is("Haki") + dd span').allTextContents(),['Observation','Armament'])
    await p.keyboard.press('Escape')
    await p.goto(new URL('/reference/#33',base).href)
    const luffy=p.locator('[data-character="Monkey D. Luffy"]')
    await p.fill('.cast-search input','Luffy')
    assert.equal(await p.locator('.island-person:visible').count(),1)
    await p.emulateMedia({reducedMotion:'no-preference'})
    await luffy.locator('.cast-preview').click()
    await p.waitForSelector('.ap-card')
    const portrait=p.locator('.ap-portrait canvas')
    await portrait.waitFor()
    assert.equal(await portrait.evaluate(canvas=>canvas.width),560)
    assert.equal(await p.getAttribute('.ap-motion','aria-label'),'Pause animation')
    const first=await portrait.evaluate(canvas=>canvas.toDataURL())
    await p.waitForFunction(image=>document.querySelector('.ap-portrait canvas').toDataURL()!==image,first)
    await p.click('.ap-motion')
    const paused=await portrait.evaluate(canvas=>canvas.toDataURL())
    await p.waitForTimeout(150)
    assert.equal(await portrait.evaluate(canvas=>canvas.toDataURL()),paused)
    await p.emulateMedia({reducedMotion:'reduce'})
    assert.equal(await p.innerText('.ap-visit'),'Egghead · 16')
    assert.equal(await p.locator('.ap-card').count(),16)
    assert.equal(await p.locator('.ap-card:has-text("Jump Rope")').count(),0)
    await p.click('.ap-options button:text("Gear 5")')
    assert.equal(await p.locator('.ap-card').count(),12)
    await p.click('.ap-card:has-text("Baseballer")')
    await p.click('.ap-apply')
    await p.waitForSelector('.figure-viewer canvas[data-form="look-egg-baseball"]')
    assert.equal(await p.inputValue('.figure-viewer .form-picker'),'look-egg-g5')
    assert.equal(await p.locator('.figure-viewer option[value="look-egg-rope"]').count(),0)
    await p.click('.figure-fields .form-heading .picker-value')
    await p.click('.appearance-menu [aria-label="Gear 4"]')
    await p.click('.figure-fields .shape-heading .picker-value')
    await p.click('.appearance-menu [aria-label="Snakeman"]')
    await p.click('.figure-fields .open-preview')
    await portrait.waitFor()
    assert.equal(await p.getAttribute('.ap-motion','aria-label'),'Play animation')
    assert.match(await p.innerText('.ap-card[aria-pressed=true]'),/Snakeman/)
    await p.keyboard.press('Escape')
    await p.keyboard.press('Escape')
    await p.fill('.cast-search input','')
    await p.click('.cast-changes')
    assert.ok(await p.isVisible('[data-character="Rob Lucci"] .new-stat'))
    assert.ok(await p.isHidden('[data-character="Nami"]'))
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    assert.deepEqual(errors,[])
    console.log(engine.name(),'wiki and map OK')
  }finally{await browser.close()}
}

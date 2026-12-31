import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'
import {transformationNames,formsFor} from '../src/data/transformations.js'
import {messages} from '../src/i18n/messages.js'
import {readFileSync} from 'node:fs'
import {topics,islandNotes} from '../src/catalog/wiki.js'
import {shipNotes} from '../src/catalog/ship-notes.js'
import {models} from '../src/catalog/models.js'
import {groups,cast,memberships} from '../src/catalog/index.js'
import {studiesFor} from '../src/data/transformations.js'
import {gearShapes} from '../src/data/gear-shapes.js'
import {japaneseNames,placeNames} from '../src/i18n/names.js'
import {journey} from '../src/data/places.js'
import {playbackAt} from '../src/data/playback.js'
import {landmarks} from '../src/data/sea-chart.js'
import {journeyNames} from '../src/i18n/journey.js'
import {landmarkNames} from '../src/i18n/landmarks.js'

const notes=new Set([
  ...Object.values(islandNotes),...Object.values(shipNotes),
  ...Object.values(topics).flatMap(topic=>topic.items.map(item=>item.note)),
  ...transformationNames.flatMap(name=>studiesFor(name).map(row=>row.description))
].filter(Boolean))
const locales=['it','fr','es','de','ja']
for(const locale of locales){
  const translations=JSON.parse(readFileSync(new URL(`../src/i18n/notes/${locale}.json`,import.meta.url)))
  for(const note of notes){
    const text=translations[note]
    assert(text?.trim()&&text===text.trim()&&text!==note,`${locale}: ${note}`)
  }
}
for(const name of cast.keys())assert(japaneseNames.has(name),name)
function checkLabel(label){
  if(!label||placeNames.has(label))return
  const row=messages.get(label)
  if(!row&&label.includes(' · '))return label.split(' · ').forEach(checkLabel)
  if(!row&&label.endsWith(' hybrid'))return checkLabel(label.slice(0,-7))
  assert.equal(row?.length,locales.length,label)
  assert(row.every(value=>value.trim()===value&&value.length),label)
}
for(const model of models)checkLabel(model.originalTitle)
for(const shape of gearShapes)checkLabel(shape.label)
for(const group of Object.values(groups)){
  checkLabel(group.title)
  for(const item of group.items)checkLabel(item.study)
}
for(const group of new Set([...memberships.values()].flat())){
  checkLabel(group.category)
  checkLabel(group.label)
}
console.log(notes.size,'model notes checked in',locales.length,'languages')

const beats=journey.flatMap(p=>playbackAt(p.id))
const atlasRows=[...journeyNames,...landmarkNames]
assert.equal(new Set(atlasRows.map(([name])=>name)).size,atlasRows.length,'Unique atlas translation keys')
const atlasLabels=new Set(['Unconfirmed location',...beats.map(b=>b.label).filter(Boolean),
  ...landmarks.flatMap(p=>[p.name,p.region])])
for(const name of atlasLabels){
  const row=messages.get(name)
  assert.equal(row?.length,5,name)
  assert(row.every(value=>value.trim()&&value===value.trim()),name)
}
for(const beat of beats.filter(b=>b.kind==='fight')){
  for(const name of [beat.hero,beat.opponent])assert(japaneseNames.has(name),name)
}

const labels=new Set(transformationNames.flatMap(name=>Object.values(formsFor(name))))
for(const label of labels){
  const translations=messages.get(label.replace(/ hybrid$/,''))
  assert.equal(translations?.length,5,label)
  assert(translations.every(Boolean),label)
}
assert(messages.get('{animal} hybrid').every(text=>text.includes('{animal}')))
for(const name of transformationNames)assert(japaneseNames.has(name),name)

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
const tankman={
  it:'a pancia piena',fr:'repu',es:'atiborrado',de:'pappsatt',ja:'満腹バージョン',en:'Stuffed'
}
for(const [engine,width] of [[chromium,1440],[webkit,390]]){
  const browser=await engine.launch()
  try{
    const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'})
    page.setDefaultTimeout(15000)
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    const $=selector=>page.locator(selector)
    const sample=topics.forms.items.find(item=>item.note)
    for(const lang of locales){
      await page.goto(new URL('/reference/?lang='+lang+'#'+sample.id,base).href)
      const note=$('#field-notes p > span[lang="'+lang+'"]').first()
      const translations=JSON.parse(readFileSync(new URL(`../src/i18n/notes/${lang}.json`,import.meta.url)))
      assert.equal(await note.textContent(),translations[sample.note])
    }
    await page.goto(new URL('/reference/?lang=en#person-monkeydluffy',base).href)
    await $('.form-picker').selectOption('g4')
    await $('.shape-heading .picker-value').click()
    await $('.appearance-menu [aria-label=Tankman]').click()
    for(const lang of Object.keys(tankman)){
      const switching=page.waitForURL(url=>url.searchParams.get('lang')===lang)
      if(engine===chromium&&lang==='it'){
        await $('#language').click()
        await $('#language option[lang=it]').click()
      }else await $('#language').selectOption(lang)
      await switching
      await $('.stage > canvas[data-form=tankman]').waitFor()
      assert.equal(await $('html').getAttribute('lang'),lang)
      if(lang==='it'){
        assert.equal(await $('#theme-toggle').getAttribute('aria-label'),'Modalità scura')
        await $('#theme-toggle').click()
        assert.equal(await $('#theme-toggle').getAttribute('title'),'Passa alla modalità chiara')
        await $('#theme-toggle').click()
      }
      assert.equal(await $('.locale span').getAttribute('lang'),lang)
      assert.equal(await $('#language').inputValue(),lang)
      assert.equal(await page.evaluate(()=>localStorage.getItem('atlas-language')),lang)
      const title=await $('.form-heading .picker-value span').innerText()
      assert.equal(title,lang==='ja'?'ギア4':'Gear 4')
      assert.equal(await $('.shape-heading .picker-value span').innerText(),lang==='ja'?'タンクマン':'Tankman')
      assert.equal(await $('.form-track [aria-pressed=true]').getAttribute('aria-label'),title)
      assert.equal(await $('.form-picker option:checked').innerText(),title)
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    }
    await $('.form-picker').selectOption('base')
    await $('#language').selectOption('it')
    await page.waitForURL(url=>url.searchParams.get('lang')==='it'&&!url.searchParams.has('form'))
    await $('.stage > canvas[data-form=base]').waitFor()
    await $('#models-link').click()
    const card=$('[href="#person-monkeydluffy-tankman"]')
    // Variants appear when the query matches in the default subject view.
    await $('#grid .card').first().waitFor()
    for(const query of ['pancia piena','Stuffed']){
      await $('#query').fill(query)
      await page.waitForSelector('[href="#person-monkeydluffy-tankman"].match')
      assert((await card.innerText()).includes(tankman.it))
    }
    await card.click()
    assert((await $('#name').innerText()).includes(tankman.it))
    await page.goto(new URL('/?lang=it&place=24&scene=ace',base).href)
    const cue=$('.route-cue[data-event=ace]')
    await cue.waitFor()
    assert.equal(await cue.textContent(),'Ace fa da scudo a Luffy contro Sakazuki')
    assert((await $('.scene-picker option[value="ace"]').innerText()).includes(await cue.textContent()))
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.goto(new URL('/?lang=ja&place=32&scene=redroc',base).href)
    await $('.route-cue[data-event=fight]').waitFor()
    assert.match(await $('.route-cue').textContent(),/カイドウ.*業火拳銃・流桜/)
    assert.equal(new URL(page.url()).searchParams.get('scene'),'redroc')
    const phone=await browser.newPage({viewport:{width:390,height:810},hasTouch:true,isMobile:true})
    await phone.goto(new URL('/?lang=it',base).href)
    await phone.tap('#mapSettings')
    const picker=phone.locator('.phone-tools #language')
    await picker.waitFor()
    assert.notEqual(await picker.evaluate(el=>getComputedStyle(el).appearance),'base-select')
    assert.equal(await picker.locator('option').count(),6)
    await Promise.all([
      phone.waitForURL(url=>url.searchParams.get('lang')==='ja'),
      picker.selectOption('ja')
    ])
    await phone.tap('#mapSettings')
    assert.equal(await picker.inputValue(),'ja')
    assert.equal(await phone.locator('.phone-tools .locale span').innerText(),'日本語')
    await phone.close()
    assert.deepEqual(errors,[])
    console.log(engine.name(),labels.size,'distinct form names, language switching and search OK')
  }finally{await browser.close()}
}

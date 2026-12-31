import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {collections} from '../src/catalog/models.js'

const base=process.env.ATLAS_URL||'http://localhost:4220'
const browser=await chromium.launch({args:['--disable-webgl']})
try{
  const page=await browser.newPage({viewport:{width:320,height:740},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.setDefaultTimeout(30000)
  const open=async(path,ready)=>{
    await page.goto(new URL(path,base).href,{waitUntil:'domcontentloaded'})
    await page.waitForSelector(ready)
    await page.evaluate(()=>document.fonts.ready)
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path)
  }
  for(const lang of ['en','it','fr','es','de','ja']){
    await open('/reference/?lang='+lang+'#19','.account p')
    const bottom=await page.evaluate(()=>{
      const node=document.querySelector('.account p').firstChild
      const first=new Intl.Segmenter(document.documentElement.lang,{granularity:'sentence'}).segment(node.data)[Symbol.iterator]().next().value
      const range=document.createRange()
      range.setStart(node,0)
      range.setEnd(node,first.segment.trimEnd().length)
      return range.getBoundingClientRect().bottom
    })
    console.log(lang,'return visit, first sentence ends at',Math.round(bottom))
    assert.ok(bottom<740,lang)
    assert.equal(await page.getAttribute('.visit-links a:last-child','href'),'#20')
  }
  await open('/reference/?lang=en#17','.account p')
  assert.equal(await page.getAttribute('.visit-links a:last-child','href'),'#18')
  await page.fill('#query','Ace')
  for(const id of ['sword-ace','person-portgasdace'])assert.ok(await page.locator('#other-results [href="#'+id+'"]').count(),id)
  await page.fill('#query','xyzxyzxyz')
  await page.click('#other-results button')
  assert.equal(new URL(page.url()).hash,'#17')
  await page.fill('#query','Kong Gun')
  await page.click('#other-results a[href$="g4~move-kong-gun"]')
  await page.waitForSelector('#filter option[value="person-monkeydluffy"]',{state:'attached'})
  await page.selectOption('#filter','person-monkeydluffy')
  await page.reload()
  await page.waitForSelector('#entries a[aria-current]')
  assert.equal(await page.inputValue('#filter'),'person-monkeydluffy')
  assert.equal(await page.inputValue('#query'),'Kong Gun')
  await open('/reference/?form=look-lobby-g3#person-monkeydluffy','#open')
  assert.match(await page.getAttribute('#open','href'),/place=18/)
  await open('/reference/?visit=19&form=look-lobby-g3#person-monkeydluffy','#open')
  assert.match(await page.getAttribute('#open','href'),/place=19/)
  await open('/reference/?visit=999&form=bad#person-monkeydluffy','#open')
  assert.equal(new URL(page.url()).search,'')
  await open('/reference/#sword-enma','#connections')
  assert.match(await page.innerText('#connections'),/Shimotsuki Kozaburo/)
  assert.equal(await page.locator('#connections [href="#person-roronoazoro"]').count(),1)
  await open('/reference/?through=0#person-monkeydluffy','main p')
  assert.equal(await page.locator('#entries a').count(),1)
  await page.fill('#query','Gear 5')
  assert.equal(await page.locator('#entries a,.character-stats').count(),0)
  await page.click('main a')
  await page.waitForSelector('.account')
  await page.goBack()
  await page.waitForSelector('main > p')
  await open('/models/','#grid .card')
  assert.equal(await page.locator('.card').count(),collections.length)
  assert.ok((await page.locator('.character').nth(1).boundingBox()).y<740)
  await page.fill('#query','Kong Gun')
  const titles=await page.locator('.card strong').allTextContents()
  assert.ok(titles.length&&titles.every(title=>title.includes('Kong Gun')))
  await page.locator('.card').first().click()
  await page.click('#compare')
  await page.click('#next')
  assert.equal(await page.locator('#pair figure img').count(),2)
  assert.equal(new Set(await page.locator('#pair figcaption').allTextContents()).size,2)
  assert.deepEqual(errors,[])
  console.log('Search, saved filters, visit links, limited reading, matching models and saved previews OK')
}finally{await browser.close()}

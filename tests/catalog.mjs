import {strict as assert} from 'node:assert'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {chromium,webkit} from 'playwright'
import {places} from '../src/data/places.js'
import {modelId} from '../src/scene/models.js'

const temp=mkdtempSync('reference/.work-test-')
const sources=JSON.parse(readFileSync('reference/sources.json'))
const sites=places.filter(p=>p.id===modelId(p.id))
const cli=(...args)=>execFileSync(process.execPath,['reference/tools/catalog.mjs',...args],{
  env:{...process.env,ATLAS_TEST_DB:join(temp,'test.sqlite')},encoding:'utf8'
})
try {
  console.log(cli('check'))
  assert.match(cli('show','Back to Water 7'),/^17 Water 7/)
  assert.match(cli('show','26'),/^21 Sabaody/)
  const queue=()=>JSON.parse(cli('queue','test'))
  assert.deepEqual(queue().map(item=>item.id),sites.map(p=>p.id))
  cli('record','19','test','done','test only')
  cli('record','26','test','blocked','test only')
  assert.equal(queue().length,sites.length-1)
  assert.equal(queue().find(p=>p.id===21).status,'blocked')
  assert.equal(JSON.parse(cli('queue','next')).length,sites.length)
} finally {rmSync(temp,{recursive:true,force:true})}

for(const engine of [chromium,webkit]) {
  const browser=await engine.launch()
  try {
    const page=await browser.newPage({viewport:engine===webkit?{width:390,height:844}:{width:1320,height:840}})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400) errors.push(r.url())})
    await page.goto('http://127.0.0.1:4187/reference/#19')
    await page.locator('#model').waitFor()
    assert.equal(await page.locator('h1').innerText(),'Water 7')
    assert.equal(await page.locator('nav a').count(),sites.length)
    await page.click('[data-view="overhead"]')
    assert.match(await page.locator('#model').getAttribute('src'),/17-overhead/)
    await page.locator('.strip button').last().click()
    await page.click('.plate')
    await page.locator('dialog').waitFor()
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({state:'hidden'})
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.fill('#query','Foosha')
    await page.locator('nav a').first().click()
    await page.waitForSelector('h1:text("Foosha Village")')
    await page.fill('#query','')
    await page.selectOption('#filter','gaps')
    const gaps=sites.filter(p=>!sources.some(s=>s.id===p.id && s.kind!=='context'))
    assert.equal(await page.locator('nav a').count(),gaps.length)
    const missing=gaps.find(p=>!sources.some(s=>s.id===p.id))
    if(missing){
      await page.locator('nav a[href="#'+missing.id+'"]').click()
      await page.locator('#missing').waitFor()
    }
    const files=[...sources.map(s=>'images/'+s.file),...sites.flatMap(p=>
      ['front','back','overhead','overview'].map(angle=>'models/'+p.id+'-'+angle+'.png'))]
    await page.evaluate(async files=>{
      for(let i=0;i<files.length;i+=8) await Promise.all(files.slice(i,i+8).map(async file=>{
        const img=new Image()
        img.src=file
        await img.decode()
        if(!img.naturalWidth) throw new Error(file)
      }))
    },files)
    assert.deepEqual(errors,[])
    console.log(engine.name(),files.length,'images and gallery controls OK')
  } finally {await browser.close()}
}

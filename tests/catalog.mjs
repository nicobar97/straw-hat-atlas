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
    const page=await browser.newPage({reducedMotion:'no-preference',viewport:engine===webkit?{width:390,height:844}:{width:1320,height:840}})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400) errors.push(r.url())})
    const url=(process.env.ATLAS_URL||'http://127.0.0.1:4187')+'/reference/#19'
    await page.goto(url)
    const canvas=page.locator('.stage canvas')
    await canvas.waitFor()
    assert.equal(await canvas.getAttribute('data-model'),'17')
    assert.equal(await page.locator('h1').innerText(),'Water 7')
    assert.equal(await page.locator('nav a').count(),sites.length)
    const moving=await canvas.screenshot()
    await page.waitForTimeout(300)
    assert(!moving.equals(await canvas.screenshot()))
    await page.getByRole('button',{name:'Pause animation'}).click()
    // The overlaid play button is inside the canvas screenshot. Wait for
    // its press transition before comparing two paused model frames.
    await page.locator('#motion').evaluate(button=>Promise.all(
      button.getAnimations().map(animation=>animation.finished.catch(()=>{}))
    ))
    const front=await canvas.screenshot()
    await page.waitForTimeout(180)
    assert(front.equals(await canvas.screenshot()))
    const box=await canvas.boundingBox()
    await page.mouse.move(box.x+box.width/2,box.y+box.height/2)
    await page.mouse.down()
    await page.mouse.move(box.x+box.width*.75,box.y+box.height*.4,{steps:4})
    await page.mouse.up()
    const rotated=await canvas.screenshot()
    assert(!front.equals(rotated))
    await page.mouse.wheel(0,-120)
    assert(!rotated.equals(await canvas.screenshot()))
    for(const angle of ['overhead','back','overview']){
      await page.click('[data-view="'+angle+'"]')
      assert(!front.equals(await canvas.screenshot()))
    }
    await page.click('#expand')
    await page.locator('dialog canvas').waitFor()
    assert((await canvas.boundingBox()).width>box.width)
    await page.getByRole('button',{name:'Play animation'}).click()
    const enlarged=await canvas.screenshot()
    await page.waitForTimeout(250)
    assert(!enlarged.equals(await canvas.screenshot()))
    await page.keyboard.press('Escape')
    await page.locator('section canvas').waitFor()
    await page.click('[data-view="front"]')
    await page.locator('.strip button').last().click()
    await page.click('.plate')
    await page.locator('dialog').waitFor()
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({state:'hidden'})
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.fill('#query','Foosha')
    await page.locator('nav a').first().click()
    await page.waitForSelector('h1:text("Foosha Village")')
    assert.equal(await canvas.getAttribute('data-model'),'0')
    await page.fill('#query','')
    // Sample the frame immediately after drawing, before WebGL clears its buffer.
    const rendered=await page.evaluate(async ids=>{
      const sample=document.createElement('canvas')
      sample.width=sample.height=32
      const ctx=sample.getContext('2d',{willReadFrequently:true})
      const canvas=document.querySelector('.stage canvas')
      const results=[]
      for(const id of ids){
        if(location.hash!=='#'+id){
          const changed=new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}))
          location.hash=id
          await changed
        }
        document.querySelector('[data-view="front"]').click()
        ctx.clearRect(0,0,32,32)
        ctx.drawImage(canvas,0,0,32,32)
        if(!ctx.getImageData(0,0,32,32).data.some(v=>v)) throw Error('Blank model '+id)
        results.push(Number(canvas.dataset.model))
      }
      return results
    },places.map(p=>p.id))
    assert.deepEqual(rendered,places.map(p=>modelId(p.id)))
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
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.goto(url)
    await page.reload()
    await page.getByRole('button',{name:'Play animation'}).waitFor()
    const still=await canvas.screenshot()
    await page.waitForTimeout(200)
    assert(still.equals(await canvas.screenshot()))
    await page.addInitScript(()=>{
      const getContext=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        return type==='webgl2'?null:getContext.call(this,type,...args)
      }
    })
    await page.reload()
    await page.locator('#model').waitFor()
    await page.click('[data-view="overhead"]')
    assert.match(await page.locator('#model').getAttribute('src'),/17-overhead/)
    assert.deepEqual(errors,[])
    console.log(engine.name(),sites.length,'models,',files.length,'images and gallery controls OK')
  } finally {await browser.close()}
}

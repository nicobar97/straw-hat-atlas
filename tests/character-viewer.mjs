import {strict as assert} from 'node:assert'
import {chromium,webkit} from 'playwright'
import {designs} from '../src/scene/characters/designs.js'

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
for(const [engine,width,height] of [[chromium,1320,880],[webkit,390,844]]){
  const browser=await engine.launch()
  try{
    const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    page.setDefaultTimeout(15000)
    await page.goto(new URL('/reference/#0',base).href)
    await page.locator('[data-figure="Monkey D. Luffy"]').click()
    const modal=page.locator('.figure-viewer')
    const title=modal.locator('#figure-title')
    assert.equal(await title.innerText(),'Monkey D. Luffy')
    assert((await modal.locator('.figure-number').innerText()).endsWith('/ '+Object.keys(designs).length))
    assert(await modal.evaluate(el=>el.scrollWidth<=el.clientWidth))
    const live=await modal.locator('canvas').evaluate(canvas=>!!canvas.getContext('webgl2'))
    if(live){
      const canvas=modal.locator('canvas')
      const first=await canvas.screenshot()
      await modal.locator('[data-angle=back]').click()
      assert(!first.equals(await canvas.screenshot()))
      await modal.locator('[data-zoom="1.25"]').click()
      await modal.locator('[data-angle=front]').click()
    }else assert(await modal.locator('.figure-error').isVisible())
    await modal.locator('.figure-next').click()
    assert.equal(await title.innerText(),'Shanks')
    await modal.locator('select').selectOption('Straw Hats')
    assert.equal(await title.innerText(),'Monkey D. Luffy')
    await modal.locator('.figure-next').click()
    assert.equal(await title.innerText(),'Roronoa Zoro')
    assert.equal(await modal.locator('.figure-number').innerText(),'002 / 10')
    await modal.locator('select').selectOption('')
    await modal.locator('input').fill('Corazón')
    await page.keyboard.press('Enter')
    assert.equal(await title.innerText(),'Donquixote Rosinante')
    await modal.locator('input').fill('Laboon')
    await modal.locator('.figure-results button').first().click()
    assert.equal(await title.innerText(),'Laboon')
    await modal.locator('.figure-places').click()
    assert.equal(await page.inputValue('#query'),'Laboon')
    await modal.waitFor({state:'detached'})
    await page.goto(new URL('/?place=0',base).href)
    await page.click('#read')
    await page.locator('[data-figure="Shanks"]').click()
    assert.equal(await title.innerText(),'Shanks')
    await page.keyboard.press('Escape')
    await modal.waitFor({state:'detached'})
    assert(await page.locator('.lore').isVisible())
    assert.deepEqual(errors,[])
    console.log(engine.name(),live?'3D':'WebGL fallback','OK')
  }finally{await browser.close()}
}

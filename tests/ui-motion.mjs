import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
for(const engine of [chromium,webkit]){
  const browser=await engine.launch()
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference'})
    page.setDefaultTimeout(20000)
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    const go=path=>page.goto(new URL(path,base).href)
    const animated=async (button,target,expected=true)=>{
      const count=await page.locator(button).evaluate((el,selector)=>{
        el.click()
        return document.querySelector(selector).getAnimations().length
      },target)
      assert.equal(count>0,expected,button+' → '+target)
    }
    await go('/?place=29')
    await page.waitForSelector('#panel.story')
    await animated('#sheet','#sheet')
    await animated('#read','#panel .detail')
    await animated('#close','#panel')
    await page.waitForSelector('#panel',{state:'hidden'})
    await animated('#layers','#panel')
    await page.evaluate(()=>{
      document.querySelector('#close').click()
      document.querySelector('#search').click()
    })
    await page.waitForTimeout(300)
    assert.ok(await page.isVisible('#query'))
    await page.keyboard.press('Escape')
    await page.waitForSelector('#panel',{state:'hidden'})
    await page.click('#ship')
    await page.click('.crew-list button:first-child')
    await animated('#travel .outfit-heading .picker-value','.appearance-menu')
    await page.keyboard.press('Escape')
    await page.waitForSelector('.appearance-menu',{state:'detached'})
    assert.ok(await page.isVisible('#travel'))
    await go('/reference/#19')
    await page.waitForSelector('#entries a')
    await animated('#browse','#sections')
    await animated('#browse','#entries')
    await animated('#full-list','#entries')
    await page.click('#theme-toggle')
    await go('/models/')
    await page.waitForSelector('#grid .card')
    await page.waitForSelector('#grid [data-in-view]')
    await animated('#grid-out','#grid-reset span')
    await animated('#grid-reset','#grid-reset span')
    await animated('[data-type=people]','#result-count')
    await animated('#compact','#grid > :first-child')
    await page.click('.character:first-child .card')
    await page.waitForSelector('dialog canvas[data-model]')
    await animated('#compare','#pair')
    await animated('#compare','.model-dialog .stage')
    await animated('#next','dialog .heading > div')
    await page.keyboard.press('Escape')
    await page.waitForSelector('dialog',{state:'hidden'})
    await page.emulateMedia({reducedMotion:'reduce'})
    await animated('#grid-out','#grid-reset span',false)
    await animated('[data-type=ships]','#result-count',false)
    await animated('[data-type=people]','#grid > :first-child',false)
    assert.deepEqual(errors,[])
    console.log(engine.name(),'UI motion, interrupted exits, nested menus and reduced motion OK')
  }finally{await browser.close()}
}

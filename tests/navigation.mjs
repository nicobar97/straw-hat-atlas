import {chromium,webkit} from 'playwright'
import assert from 'node:assert/strict'

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
for(const [engine,width,motion] of [[chromium,1280,'no-preference'],[webkit,390,'reduce']]){
  const browser=await engine.launch()
  try{
    const page=await browser.newPage({viewport:{width,height:844},reducedMotion:motion})
    page.setDefaultTimeout(25000)
    const errors=[],documents=[]
    page.on('pageerror',error=>errors.push(error.message))
    page.on('request',req=>{if(req.isNavigationRequest())documents.push(req.url())})
    await page.goto(new URL('/models/?lang=it',base).href)
    await page.waitForSelector('.card')
    const header=await page.locator('.masthead').elementHandle()
    const tab=async (id,selector)=>{
      await page.click('#'+id)
      await page.waitForSelector(selector)
      assert.ok(await header.evaluate(el=>el===document.querySelector('.masthead')))
      assert.equal(await page.getAttribute('#'+id,'aria-current'),'page')
      assert.equal(await page.locator('.pages [aria-current]').count(),1)
      assert.equal(await page.inputValue('#language'),'it')
    }
    await page.fill('#query','Luffy')
    await page.click('#theme-toggle')
    await tab('references','#entries a')
    assert.equal(await page.getAttribute('html','data-theme'),'dark')
    await page.click('#entries [href="#17"]')
    await page.click('#visits [href="#19"]')
    await page.waitForSelector('#visits [href="#19"][aria-current]')
    await tab('atlas-link','#panel.story')
    await page.click('#close')
    await page.click('#flat')
    await tab('models-link','.card')
    assert.equal(await page.inputValue('#query'),'Luffy')
    await page.fill('#query','Nami')
    await page.goBack()
    await page.waitForSelector('#flat[aria-pressed=true]')
    await page.goForward()
    await page.waitForSelector('.card')
    assert.equal(await page.inputValue('#query'),'Nami')
    await tab('references','#visits [href="#19"][aria-current]')
    await tab('atlas-link','#flat[aria-pressed=true]')
    await page.keyboard.press('/')
    await page.waitForSelector('#panel #query:focus')
    assert.equal(documents.length,1,documents.join(', '))
    assert.deepEqual(errors,[])
    console.log(engine.name(),'one document, persistent header, filters, theme, return visit, projection, history and shortcuts OK')
  }finally{await browser.close()}
}

import assert from 'node:assert/strict'
import {webkit,chromium} from 'playwright'

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
for(const engine of [webkit,chromium]){
  const browser=await engine.launch({args:engine===chromium?['--enable-unsafe-swiftshader']:[]})
  try{
    const page=await browser.newPage({viewport:{width:393,height:852},colorScheme:'dark',reducedMotion:'reduce'})
    page.setDefaultTimeout(9000)
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    const waitForModel=id=>page.waitForSelector('canvas[data-model="'+id+'"]')
    const open=async id=>{
      await page.goto(new URL('/models/#'+id,base).href)
      await waitForModel(id)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    }
    const fruit=page.locator('.stage-fruits a')
    for(const [person,key] of [['monkeydluffy','hito-hito-no-mi-nika'],['tonytonychopper','hito-hito-no-mi'],['marshalldteach','gura-gura-no-mi']]){
      await open('person-'+person)
      assert.equal(await fruit.count(),person==='marshalldteach'?2:1)
      const preview=page.locator('.stage-fruits a[href="#fruit-'+key+'"]')
      await preview.locator('img').evaluate(img=>img.decode())
      if(process.env.FRUIT_SHOTS)await page.screenshot({path:process.env.FRUIT_SHOTS+'/'+engine.name()+person+'.png'})
      await preview.click()
      await waitForModel('fruit-'+key)
      if(process.env.FRUIT_SHOTS)await page.screenshot({path:process.env.FRUIT_SHOTS+'/'+engine.name()+key+'.png'})
      assert.equal(await fruit.count(),0)
      await page.click('dialog .character-stats a[href="#person-'+person+'"]')
      await waitForModel('person-'+person)
    }
    await page.goto(new URL('/models/?type=fruits&q=Chopper',base).href)
    await page.click('.fruit-card a[href="#person-tonytonychopper"]')
    await waitForModel('person-tonytonychopper')
    await page.click('dialog .character-stats a[href="#fruit-hito-hito-no-mi"]')
    await waitForModel('fruit-hito-hito-no-mi')
    await page.goto(new URL('/reference/#fruit-mera-mera-no-mi',base).href)
    await waitForModel('fruit-mera-mera-no-mi')
    await page.click('#connections a[href="#person-sabo"]')
    await waitForModel('person-sabo')
    await page.click('.character-stats a[href="#fruit-mera-mera-no-mi"]')
    await waitForModel('fruit-mera-mera-no-mi')
    assert.deepEqual(errors,[])
    console.log(engine.name(),'fruit links passed')
  }finally{await browser.close()}
}

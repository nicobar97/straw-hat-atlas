import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
function luminance(rgb){
  return rgb.match(/\d+/g).reduce((sum,channel,i)=>{
    const x=Number(channel)/255
    return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
  },.05)
}

for(const engine of [chromium,webkit]){
  const browser=await engine.launch()
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,colorScheme:'light',reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    for(const [path,ready,targets] of [
      ['models/','.card','#animate,#filters button,#wardrobe,.model-views label,#grid-zoom button'],
      ['reference/','#entries a','#filter,#sections a,#open'],
      ['','#stop:not(:empty)','#modes button,#layers,#zoom button,#list,#ship,#play,#next']
    ]){
      await page.setViewportSize({width:390,height:844})
      await page.goto(new URL(path+'?lang=de',base).href,{waitUntil:'domcontentloaded'})
      const gutter=await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--gutter').trim())
      assert.ok(gutter,`Shared stylesheet missing on ${page.url()}`)
      await page.waitForSelector(ready)
      await page.evaluate(()=>document.fonts.ready)
      for(const width of [320,390,1280]){
        await page.setViewportSize({width,height:844})
        const browse=page.locator('#browse')
        if(await browse.isVisible()&&await browse.getAttribute('aria-expanded')==='false')await browse.click()
        const issues=await page.evaluate(targets=>{
          const issues=[]
          if(document.documentElement.scrollWidth>innerWidth)issues.push('horizontal page overflow')
          const rect=s=>document.querySelector(s).getBoundingClientRect()
          if(rect('.pages').right>rect('.actions').left||rect('.brand').right>rect('.pages').left)issues.push('navigation overlap')
          for(const el of document.querySelectorAll(targets+',.pages a,.locale,.ui-field,#theme-toggle')){
            if(el.closest('[hidden]'))continue
            const {width,height,left,right}=el.getBoundingClientRect()
            const key=el.id||el.className
            if(width<44||height<44)issues.push([key,width,height])
            if(!el.closest('#sections')&&(left<0||right>innerWidth))issues.push([key,'outside viewport'])
            if(el.matches('.ui-field,.ui-filter,.ui-icon')&&getComputedStyle(el).borderRadius!=='12px')issues.push([key,'radius'])
          }
          return issues
        },targets)
        assert.deepEqual(issues,[],engine.name()+' /'+path+' '+width+'px '+JSON.stringify(issues))
      }
      if(!path)continue
      await page.keyboard.press('/')
      await page.waitForSelector('#query:focus')
      assert.equal(await page.locator('.ui-field:has(#query)').evaluate(el=>getComputedStyle(el).outlineWidth),'2px')
      for(const theme of ['light','dark']){
        if(theme==='dark')await page.click('#theme-toggle')
        assert.equal(await page.getAttribute('html','data-theme'),theme)
        const pair=await page.locator('.ui-filter:is([aria-current],[aria-pressed=true])').evaluate(el=>{
          const label=el.querySelector('span')||el
          return [getComputedStyle(el).backgroundColor,getComputedStyle(label).color,getComputedStyle(label).opacity]
        })
        assert.equal(pair[2],'1')
        const ratio=luminance(pair[0])/luminance(pair[1])
        assert.ok(Math.max(ratio,1/ratio)>=4.5,pair.join(' '))
      }
      await page.click('#theme-toggle')
      if(path==='models/'){
        await page.setViewportSize({width:390,height:844})
        const card=page.locator('#grid .card').first()
        await card.focus()
        await page.keyboard.press('Enter')
        await page.waitForSelector('.model-dialog[open] .form-carousel')
        await page.waitForSelector('#controls:not(:empty)')
        assert(await page.locator('.model-dialog').evaluate(dialog=>{
          const {bottom}=dialog.querySelector('.steps').getBoundingClientRect()
          return bottom<=dialog.getBoundingClientRect().bottom+1
        }),'Model navigation should fit below the viewer')
        await page.keyboard.press('Escape')
        await page.waitForSelector('.model-dialog',{state:'hidden'})
        assert(await card.evaluate(el=>el===document.activeElement),'Restore the selected card on close')
      }
      if(path==='reference/'){
        await page.fill('#query','zz-no-match-9999')
        await page.waitForSelector('#entries:empty',{state:'attached'})
        await page.getByRole('button',{name:'Filter löschen'}).click()
        await page.waitForSelector('#entries a')
        assert.equal(await page.inputValue('#query'),'')
      }
    }
    assert.deepEqual(errors,[])
    console.log(engine.name(),'touch targets, input focus, selected contrast, empty search and layout OK')
  }finally{await browser.close()}
}

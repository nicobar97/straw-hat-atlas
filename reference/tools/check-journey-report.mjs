import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'

// Verify the actual file on disk with network access disabled. The two
// archives are local inputs and are deliberately absent from public CI.
export async function checkReport(url,{original,implemented,regions,stops,charts}){
  for(const [engine,width] of [[chromium,1370],[webkit,390],[webkit,768],[chromium,320]]){
    const browser=await engine.launch()
    try{
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',hasTouch:width<500})
      const errors=[]
      page.on('pageerror',e=>errors.push(e.message))
      await page.route(/^https?:/,request=>{
        errors.push(request.request().url())
        return request.abort()
      })
      const $=selector=>page.locator(selector)
      const click=id=>$('#'+id).click()
      async function fits(){
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow at '+width)
      }
      await page.goto(url.href,{timeout:120000})
      assert.equal(await $('#stop option').count(),stops.length)
      assert.equal(await $('#region option').count(),regions.length)
      assert.equal(await $('#matrix tr').count(),implemented.fights)
      await fits()
      await $('#region').selectOption('2')
      await $('#ratio').focus()
      await page.keyboard.press('ArrowRight')
      assert.equal(await $('#ratio').inputValue(),'51')
      await $('#compare').evaluate(e=>e.scrollIntoView({block:'center'}))
      const box=await $('#compare').boundingBox()
      const x=f=>box.x+box.width*f,y=box.y+box.height/2
      await page.mouse.move(x(.30),y)
      await page.mouse.down()
      await page.mouse.move(x(.72),y,{steps:5})
      await page.mouse.up()
      assert(Math.abs(Number(await $('#ratio').inputValue())-72)<=1)
      await click('priorMap')
      await $('#reference').evaluate(e=>e.decode())
      assert.equal(await $('#leftLabel').innerText(),'Original atlas')
      await $('#lookup').fill('Red Roc')
      await $('#lookup').press('Enter')
      assert.match(await $('#title').innerText(),/Red Roc/)
      await click('flat')
      await $('#frames button').last().click()
      const frame=await $('#frame').evaluate(e=>e.src.slice(-120))
      await click('original')
      assert(await $('#noOriginal').isVisible())
      assert(!await $('#openScene').isVisible())
      await click('updated')
      assert.equal(await $('#frame').evaluate(e=>e.src.slice(-120)),frame)
      assert((await $('#openScene').getAttribute('href')).endsWith('?place=32&scene=redroc'))
      await click('large')
      await $('#zoom[open]').waitFor()
      await page.keyboard.press('Escape')
      await $('#zoom').waitFor({state:'hidden'})
      await fits()
      for(const [group,count] of [['new',implemented.fights-original.fights],['standard',implemented.standard],
        ['alt',implemented.fights-implemented.standard],['all',implemented.fights]]){
        await $('#group').selectOption(group)
        assert.equal(await $('#matrix tr').count(),count)
      }
      await $('#fightSearch').fill('Lucci')
      await $('#matrix tr:last-child button').click()
      assert.match(await $('#actors').textContent(),/Awakened leopard/)
      await click('original')
      assert.match(await $('#actors').textContent(),/Standard/)
      await fits()
      if(width===1370){
        const frames=[original,implemented].flatMap(d=>d.scenes.flatMap(b=>[...b.globe,...b.chart].map(f=>f.image)))
        const decoded=await page.evaluate(async({frames,maps})=>{
          async function check(image,width,height){
            const img=new Image()
            img.src=uri(image)
            await img.decode()
            if(img.naturalWidth!==width||img.naturalHeight!==height)throw Error('Incorrect size for '+image)
          }
          for(const image of maps)await check(image,4096,2085)
          const unique=new Set(frames),queue=[...unique]
          await Promise.all(Array.from({length:6},async()=>{
            while(queue.length)await check(queue.pop(),600,380)
          }))
          return unique.size
        },{frames,maps:Object.values(charts)})
        assert.equal(decoded,original.frames+implemented.frames)
        console.log('Decoded',decoded,'frames and all three comparison maps')
      }
      assert.deepEqual(errors,[])
      console.log(engine.name(),width,'offline comparison OK')
    }finally{await browser.close()}
  }
}

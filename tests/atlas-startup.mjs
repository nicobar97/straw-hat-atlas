import assert from 'node:assert/strict'
import {chromium,webkit} from 'playwright'

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
for(const engine of [webkit,chromium]){
  const browser=await engine.launch(engine===chromium&&process.platform==='darwin'
    ?{args:['--enable-gpu','--use-gl=angle','--use-angle=metal']}: {})
  try{
    const page=await browser.newPage({viewport:{width:1440,height:916},deviceScaleFactor:2})
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    await page.addInitScript(()=>{
      localStorage.setItem('atlas-v2',JSON.stringify({current:33,bookmark:33,globe:true,started:true}))
      const gl=WebGL2RenderingContext.prototype,submit=gl.fenceSync
      window.timing={}
      document.addEventListener('DOMContentLoaded',()=>window.timing.dom=performance.now())
      gl.fenceSync=function(...args){
        if(this.canvas.id==='globe'&&!window.timing.globe){
          const canvas=this.canvas
          window.timing.globe=performance.now()
          window.timing.size=[canvas.width,canvas.height]
          requestAnimationFrame(()=>{
            window.timing.visible=getComputedStyle(canvas).visibility==='visible'
            window.timing.previewAtFirstRefresh=!!document.querySelector('#viewer canvas')
          })
        }
        return submit.apply(this,args)
      }
    })
    for(const search of ['?lang=it','?lang=it&place=33']){
      await page.goto(new URL(search,base).href)
      await page.waitForSelector('html[data-ready] #atlas:not([inert])')
      await page.waitForFunction(()=>window.timing.visible!==undefined)
      const t=await page.evaluate(()=>window.timing)
      assert(t.visible)
      assert.deepEqual(t.size,[2880,1832])
      assert.equal(t.previewAtFirstRefresh,false)
      if(search.includes('place'))await page.waitForSelector('#viewer canvas')
      assert.equal(await page.innerText('#stop'),'Egghead')
      console.log(engine.name(),search,'DOM to globe submission',Math.round(t.globe-t.dom),'ms')
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
}

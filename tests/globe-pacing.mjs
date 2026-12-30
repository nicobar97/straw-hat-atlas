import assert from 'node:assert/strict'
import {webkit} from 'playwright'

// Drive the same amount of interaction time in every build. The number of
// mouse.move calls Playwright can enqueue is not a measure of display FPS.
const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
const browser=await webkit.launch()
try{
  const page=await browser.newPage({viewport:{width:1408,height:838},deviceScaleFactor:2,hasTouch:true})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.addInitScript(()=>{
    const gl=WebGL2RenderingContext.prototype,submit=gl.fenceSync,wait=gl.clientWaitSync
    const timestamps=new WeakMap()
    const sample=window.pacing={delay:0,frames:[],skips:0}
    gl.fenceSync=function(...args){
      const fence=submit.apply(this,args)
      if(this.canvas.id==='globe'&&fence){
        const now=performance.now()
        timestamps.set(fence,now)
        sample.frames.push(now)
      }
      return fence
    }
    gl.clientWaitSync=function(fence,...args){
      if(!timestamps.has(fence))return wait.call(this,fence,...args)
      // Simulate delayed completion reporting without ever forcing a GPU
      // command to report success before it has really finished.
      const status=performance.now()-timestamps.get(fence)<sample.delay
        ?this.TIMEOUT_EXPIRED:wait.call(this,fence,...args)
      if(status===this.TIMEOUT_EXPIRED)sample.skips++
      return status
    }
    document.addEventListener('pointerdown',e=>{sample.pointer=e.pointerId},true)
  })
  await page.goto(new URL('?lang=it&place=6',base).href)
  await page.locator('#close').click()
  await page.waitForTimeout(1200)
  // Sample the ambient clock separately. Camera gestures can look smooth
  // even when a fixed interval is dropping every other ocean animation.
  const ambient=await page.evaluate(async()=>{
    const sample=window.pacing
    sample.frames.length=0
    const start=performance.now()
    let callbacks=0
    while(performance.now()-start<1800){
      await new Promise(requestAnimationFrame)
      callbacks++
    }
    const seconds=(performance.now()-start)/1000
    const canvas=document.querySelector('#globe')
    return {callbacks:callbacks/seconds,submissions:sample.frames.length/seconds,
      width:canvas.width,height:canvas.height}
  })
  console.log('Ambient',ambient)
  assert.equal(ambient.width,2816)
  assert.equal(ambient.height,1676)
  assert(ambient.submissions>0)
  for(const delay of [0,21]){
    await page.mouse.move(640,350)
    await page.mouse.down()
    const result=await page.evaluate(delay=>new Promise(resolve=>{
      const map=document.querySelector('#map'),sample=window.pacing
      const start=performance.now()
      let ticks=0
      sample.frames.length=sample.skips=0
      sample.delay=delay
      function step(now){
        const t=now-start
        ticks++
        map.dispatchEvent(new PointerEvent('pointermove',{pointerId:sample.pointer,isPrimary:true,
          buttons:1,clientX:640+240*Math.sin(.0022*t),clientY:350+30*Math.sin(.003*t)}))
        if(t<3200)return requestAnimationFrame(step)
        const seconds=(performance.now()-start)/1000
        const fps=n=>Number((n/seconds).toFixed(1))
        const gaps=sample.frames.slice(1).map((v,i)=>v-sample.frames[i]).sort((a,b)=>a-b)
        resolve({delay,callbacks:fps(ticks),submissions:fps(sample.frames.length),
          p95:gaps[Math.floor(gaps.length*.95)],skips:sample.skips})
        sample.delay=0
      }
      requestAnimationFrame(step)
    }),delay)
    console.log(result)
    assert(result.submissions>0)
    await page.waitForTimeout(150)
    await page.mouse.up()
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}

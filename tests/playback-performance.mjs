import {webkit,chromium} from 'playwright'
import assert from 'node:assert/strict'

// Sample submissions at the renderer's end-of-frame fence. RAF callbacks
// alone overcount frames when a previous draw is still in flight.
const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
for(const engine of [webkit,chromium]){
  const metal=process.platform==='darwin'&&engine===chromium
  const browser=await engine.launch(metal?{args:['--enable-gpu','--use-gl=angle','--use-angle=metal']}:{})
  try{
    const page=await browser.newPage({viewport:{width:1408,height:838},deviceScaleFactor:2,hasTouch:true})
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    await page.addInitScript(()=>{
      const gl=WebGL2RenderingContext.prototype,frames=[]
      const submit=gl.fenceSync
      gl.fenceSync=function(...args){
        if(this.canvas.id==='globe'){
          const event=document.querySelector('.route-cue')?.dataset.event
          if(event)frames.push({t:performance.now(),event,width:this.drawingBufferWidth,height:this.drawingBufferHeight})
        }
        return submit.apply(this,args)
      }
      window.routeFrames=frames
    })
    await page.goto(new URL('?lang=it&place=6',base).href)
    await page.tap('#play')
    await page.waitForFunction(()=>window.routeFrames.filter(f=>f.event==='sail').length>=12,null,{timeout:90000})
    const {frames,gpu}=await page.evaluate(()=>{
      const gl=document.querySelector('#globe').getContext('webgl2')
      const ext=gl.getExtension('WEBGL_debug_renderer_info')
      return {frames:window.routeFrames,gpu:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}
    })
    assert(frames.every(f=>f.width===2816&&f.height===1676),'Retina resolution must hold throughout playback')
    console.log(engine.name(),gpu,'2816 × 1676')
    for(const event of ['visit','fight','sail']){
      const ms=frames.flatMap((f,i)=>i&&f.event===event&&frames[i-1].event===event?[f.t-frames[i-1].t]:[]).sort((a,b)=>a-b)
      assert(ms.length>0,event)
      const percentile=q=>ms[Math.floor(q*(ms.length-1))].toFixed(1)
      console.log(event,ms.length,'intervals, median',percentile(.5),'ms, p95',percentile(.95),'ms, worst',percentile(1),'ms')
    }
    await page.setViewportSize({width:1032,height:1408})
    await page.waitForFunction(()=>{
      const gl=document.querySelector('#globe').getContext('webgl2')
      return gl.drawingBufferWidth===2064&&gl.drawingBufferHeight===2816
    },null,{timeout:10000})
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
}

const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 for(const engine of [chromium,webkit]){
 const b=await engine.launch()
 try{
 const page=await b.newPage({viewport:{width:1172,height:708},deviceScaleFactor:2,reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 await page.goto(process.env.ATLAS_URL||'http://localhost:4187',{waitUntil:'networkidle'})
 await page.click('#list');await page.click('[data-id="8"]')
 await page.waitForTimeout(100)
 await page.click('#close')
 await page.click('#home')
 await page.waitForTimeout(100)
 const samples=await page.evaluate(async()=>{
    const wait=()=>new Promise(requestAnimationFrame)
    const chart=document.querySelector('#map'),view=document.querySelector('#globe')
    // Gesture paints are coalesced. Read the framebuffer in the same
    // refresh as the requested draw, before WebGL discards its contents.
    const gl=WebGL2RenderingContext.prototype,submit=gl.fenceSync
    let submitted=false
    gl.fenceSync=function(...args){
      if(this.canvas===view)submitted=true
      return submit.apply(this,args)
    }
    const scratch=document.createElement('canvas')
    scratch.width=260;scratch.height=370
    const ctx=scratch.getContext('2d',{willReadFrequently:true})
    let z=1.85
    const results=[]
    for(const next of [2.65,2.77,2.79,2.8,2.82,2.84,2.87,2.9,2.95,3,3.04,3.1,3.3,3.8,4.2,3.35,3.05,2.89,2.84,2.815,2.795,2.74,2.62]){
      await wait()
      submitted=false
      chart.dispatchEvent(new WheelEvent('wheel',{clientX:586,clientY:347,deltaY:-Math.log(next/z)/.0022,cancelable:true}))
      for(let i=0;i<30&&!submitted;i++)await wait()
      if(!submitted)throw Error('Missing zoom frame at '+next)
      z=next
      ctx.drawImage(view,view.width*.5-130,view.height*.49-185,260,370,0,0,260,370)
      const data=ctx.getImageData(0,0,260,370).data
      let red=0,isolated=0
      for(let j=1040;j<data.length-1040;j+=4){
        if(data[j]>data[j+2]+20)red++
        if(data[j+2]>data[j]+30&&data[j-4]>data[j-2]+20&&data[j+4]>data[j+6]+20)isolated++
      }
      results.push({z,red,isolated})
    }
    gl.fenceSync=submit
    return results
 })
 console.log(engine.name(), samples.length,'frames, minimum red pixels',Math.min(...samples.map(s=>s.red)), 'max isolated blue pixels',Math.max(...samples.map(s=>s.isolated)))
 assert.deepEqual(errors,[])
 for(const s of samples)if(s.z<=3.1)assert.ok(s.red>36000&&s.isolated<70,JSON.stringify(s))
 }finally{await b.close()}
 }
})().catch(err=>{console.error(err);process.exit(1)})

import {webkit} from 'playwright'
import assert from 'node:assert/strict'
const browser=await webkit.launch()
try{
  const page=await browser.newPage({viewport:{width:1408,height:838},deviceScaleFactor:2,hasTouch:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    const gl=WebGL2RenderingContext.prototype,submit=gl.fenceSync
    window.framesLog=[]
    gl.fenceSync=function(...args){
      if(this.canvas.id==='globe')window.framesLog.push(performance.now())
      return submit.apply(this,args)
    }
  })
  for(const id of [6,33]){
    await page.goto(new URL('?lang=it&place='+id,process.env.ATLAS_URL||'http://127.0.0.1:4187/').href)
    await page.waitForTimeout(1700)
    for(const button of ['land','backMap','land','backMap']){
      if(button==='land'&&!await page.locator('#land').isVisible()){
        await page.locator('#list').click()
        await page.locator('[data-id="'+id+'"]').first().click()
        await page.waitForTimeout(950)
      }
      const result=await page.evaluate(async button=>{
        const start=performance.now()
        window.framesLog=[start]
        document.getElementById(button).click()
        const duration=button==='land'?1180:930
        await new Promise(resolve=>setTimeout(resolve,duration+250))
        const gaps=window.framesLog.slice(1).map((t,i)=>[Math.round(t-window.framesLog[i]),Math.round(t-start)]).filter(([gap,t])=>t-gap<duration)
        gaps.sort((a,b)=>b[0]-a[0])
        return {count:gaps.length,p95:gaps[Math.floor(gaps.length*.05)]?.[0],worst:gaps.slice(0,3),local:!document.querySelector('#local').hidden}
      },button)
      console.log(id,button,JSON.stringify(result))
      assert.equal(result.local,button==='land')
      assert(result.count>1)
    }
    // Send two moving touch points through the real gesture handlers.
    // Synthetic pointer IDs cannot be captured by the browser.
    const pinch=await page.evaluate(async()=>{
      const map=document.querySelector('#map')
      const capture=map.setPointerCapture
      map.setPointerCapture=()=>{}
      const touch=(type,radius)=>{
        for(const side of [-1,1])map.dispatchEvent(new PointerEvent(type,{
          pointerId:side+3,pointerType:'touch',buttons:1,clientX:704+side*radius,clientY:411
        }))
      }
      const states=[]
      try{
        touch('pointerdown',45)
        for(const direction of [1,-1]){
          window.framesLog=[]
          for(let i=1;i<=40;i++){
            await new Promise(requestAnimationFrame)
            touch('pointermove',45*8**(direction===1?i/40:1-i/40))
          }
          await new Promise(resolve=>setTimeout(resolve,130))
          states.push({local:!document.querySelector('#local').hidden,draws:window.framesLog.length})
        }
        touch('pointerup',45)
      }finally{map.setPointerCapture=capture}
      return states
    })
    console.log(id,'pinch',pinch)
    assert.deepEqual(pinch.map(s=>s.local),[true,false])
    assert(pinch.every(s=>s.draws>1))
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}

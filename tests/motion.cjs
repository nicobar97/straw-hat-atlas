const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const base=process.env.ATLAS_URL||'http://localhost:4187/'
async function motion(engine){
  const browser=await engine.launch()
  try{
    const p=await browser.newPage({viewport:{width:810,height:640},reducedMotion:'reduce'})
    const errors=[]
    p.on('pageerror',err=>errors.push(err.message))
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    p.setDefaultTimeout(15000)
    await p.goto(base,{waitUntil:'networkidle'})
    const click=selector=>p.locator(selector).click()
    const changed=async selector=>{
      await p.mouse.move(8,10)
      await p.waitForTimeout(380)
      const a=await p.locator(selector).screenshot()
      await p.waitForTimeout(430)
      return !a.equals(await p.locator(selector).screenshot())
    }
    await click('#layers')
    const toggle='[data-key="motion"]'
    assert.equal(await p.isChecked(toggle),false)
    await click('#close')
    assert.equal(await changed('#globe'),false,'Reduced motion')
    await p.emulateMedia({reducedMotion:'no-preference'})
    assert.equal(await changed('#globe'),true,'Globe animation')
    await click('#log')
    await p.waitForTimeout(900)
    assert.equal(await changed('#viewer canvas'),true,'Foosha close-up')
    await click('#close')
    await click('#flat')
    assert.equal(await changed('#globe'),true,'Chart animation')
    await click('#layers');await click(toggle);assert.equal(await p.isChecked(toggle),false);await click('#close')
    assert.equal(await changed('#globe'),false,'World paused')
    await p.reload({waitUntil:'networkidle'})
    // Reload restores the linked Foosha story over the layer controls.
    await click('#panel.story #close')
    await click('#layers')
    assert.equal(await p.isChecked(toggle),false)
    assert.deepEqual(errors,[])
    console.log(engine.name(),'ambient motion, reduced motion and saved settings OK')
  }finally{await browser.close()}
}
;(async()=>{for(const e of [chromium,webkit])await motion(e)})().catch(err=>{console.error(err);process.exit(1)})

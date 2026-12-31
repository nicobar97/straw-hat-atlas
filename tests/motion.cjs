const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const base=process.env.ATLAS_URL||'http://localhost:4187/'

async function checkViewerResize(page){
  const initial=page.viewportSize()
  async function resizeTo(viewport){
    const oldHeight=await page.locator('#viewer').evaluate(el=>el.clientHeight)
    await page.setViewportSize(viewport)
    // The CSS box changes first. Wait for the WebGL buffer and dock to catch up.
    await page.waitForFunction(previous=>{
      const viewer=document.querySelector('#viewer')
      const canvas=viewer.querySelector('canvas')
      const ratio=Math.min(devicePixelRatio,2)
      const dockHeight=document.querySelector('#dock').offsetHeight
      return viewer.clientHeight>0 && viewer.clientHeight!==previous &&
        canvas.width===Math.floor(viewer.clientWidth*ratio) &&
        canvas.height===Math.floor(viewer.clientHeight*ratio) &&
        document.querySelector('#atlas').style.getPropertyValue('--dock-height')===dockHeight+'px'
    },oldHeight)
  }
  await page.click('#aboard')
  await resizeTo({width:390,height:844})
  // Replace the viewer before its deferred observation can start.
  await page.evaluate(()=>{
    for(const id of ['island','aboard','island'])document.getElementById(id).click()
  })
  await resizeTo(initial)
  assert.equal(await page.getAttribute('#viewer','data-model'),'0')
}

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
    const debug='[data-key="debug"]',tips='[data-key="tips"]'
    assert.equal(await p.isChecked(toggle),false)
    assert.equal(await p.isChecked(debug),false)
    assert.equal(await p.isChecked(tips),false)
    assert.equal(await p.isVisible('#debug'),false)
    assert.equal(await p.isVisible('#accelerationTip'),false)
    await click(tips)
    assert(await p.isVisible('#accelerationTip'))
    await click(debug)
    assert(await p.isVisible('#debug'))
    assert.match(await p.innerText('#drawCalls'),/[1-9]/)
    assert.match(await p.innerText('#triangles'),/[1-9]/)
    await p.waitForFunction(()=>document.querySelector('#fps').textContent==='0')
    await click('#close')
    assert.equal(await changed('#globe'),false,'Reduced motion')
    await p.emulateMedia({reducedMotion:'no-preference'})
    await p.waitForFunction(()=>Number(document.querySelector('#fps').textContent)>0)
    assert.match(await p.innerText('#frameTime'),/ ms$/)
    // Element screenshots include the live readout over the canvas.
    await click('#layers');await click(debug);await click('#close')
    assert.equal(await changed('#globe'),true,'Globe animation')
    await click('#log')
    await p.waitForTimeout(900)
    assert.equal(await changed('#viewer canvas'),true,'Foosha close-up')
    await checkViewerResize(p)
    await click('#close')
    await click('#flat')
    assert.equal(await changed('#globe'),true,'Chart animation')
    await click('#layers');await click(toggle);assert.equal(await p.isChecked(toggle),false);await click('#close')
    assert.equal(await changed('#globe'),false,'World paused')
    await click('#layers');await click(debug)
    await p.reload({waitUntil:'networkidle'})
    // Reload restores the linked Foosha story over the layer controls.
    await click('#panel.story #close')
    await click('#layers')
    assert.equal(await p.isChecked(toggle),false)
    assert(await p.isChecked(debug))
    assert(await p.isChecked(tips))
    await click(debug)
    await click(tips)
    assert.equal(await p.isVisible('#debug'),false)
    assert.equal(await p.isVisible('#accelerationTip'),false)
    assert.deepEqual(errors,[])
    console.log(engine.name(),'ambient motion, Foosha viewer resizing, reduced motion and saved settings OK')
  }finally{await browser.close()}
}
;(async()=>{for(const e of [chromium,webkit])await motion(e)})().catch(err=>{console.error(err);process.exit(1)})

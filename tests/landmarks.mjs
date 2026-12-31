import assert from 'node:assert/strict'
import {webkit,chromium} from 'playwright'
import {landmarksByView,landmarkForId,framingZoom} from '../src/scene/landmark-view.js'
import {places} from '../src/data/places.js'
import {Raycaster,Vector3} from 'three'
import {buildModel} from '../src/scene/models.js'
import {chartTilt,siteWidth} from '../src/scene/tide.js'
import {disposeModel} from '../src/scene/island-life.js'

assert.equal(new Set(landmarksByView.map(p=>p.key)).size,landmarksByView.length)
for(const p of landmarksByView){
  assert(p.id>=places.length)
  assert.equal(landmarkForId(p.id),p)
  assert.match(p.key,/^[a-z0-9-]+$/)
  for(const [globe,v] of [[true,p.globe],[false,p.chart]]){
    assert(Object.values(v).every(Number.isFinite),p.key)
    if(p.kind==='district')assert(places[v.parent],p.key)
    for(const [w,h] of [[378,820],[1200,725]]){
      const zoom=framingZoom(v,w,h,Math.min(w,h)*.338,globe)
      assert(zoom>(globe?3.1:1)&&zoom<=(globe?58:16))
    }
  }
}

// Kibi used to target the inside of the volcano. Check the actual ground
// under the camera and nearby relief on both meshes, independently of
// the coordinates used to build the province.
for(const detail of [false,true]){
  const port=places[32],model=buildModel(port,detail),r=siteWidth(port)
  const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0))
  const height=(x,z)=>{
    ray.ray.origin.set(x,2,z)
    return ray.intersectObject(model,true)[0]?.point.y
  }
  for(const [name,y] of Object.entries({Kibi:.755,Kuri:.741,Ringo:.717,Udon:.72,Hakumai:.736})){
    const p=landmarksByView.find(l=>l.name===name)
    const x=(p.chart.x-port.x)/r,z=((p.chart.y-port.y)/r+y*Math.cos(chartTilt))/Math.sin(chartTilt)
    const h=height(x,z)
    assert(h>.62&&h<.9,name+' must be on the province')
    if(name==='Kibi')assert(z<-.47&&h<.66,'Kibi valley north of the summit')
    const sample=[-.08,0,.08].flatMap(a=>[-.06,0,.06].map(b=>height(x+a,z+b)))
    assert(Math.max(...sample)>.69,name+' has a raised landmark')
  }
  disposeModel(model)
}

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
for(const engine of [webkit,chromium]){
  const browser=await engine.launch(engine===chromium?{args:['--disable-webgl']}: {})
  try{
    const page=await browser.newPage({viewport:{width:390,height:812},reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(base)
    await page.waitForSelector('#stop:not(:empty)')
    const bookmark=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('atlas-v2')).bookmark)
    let start=await bookmark()
    async function locate(query,key){
      await page.click('#search')
      await page.fill('#query',query)
      const first=page.locator('#directory-results button').first()
      assert.equal(await first.getAttribute('data-landmark'),key)
      await page.keyboard.press('Enter')
      await page.waitForURL(u=>u.searchParams.get('landmark')===key)
      await page.locator('#panel').waitFor({state:'hidden'})
      assert.equal(await bookmark(),start)
    }
    await locate('Rocketman','sea-train')
    if(engine===webkit){
      await page.waitForSelector('#placeName:visible')
      assert.equal(await page.textContent('#placeName'),'Sea Train')
      await page.click('#placeName')
      await page.click('[data-scene="sail"]')
      await page.waitForSelector('.route-cue[data-event="sail"]')
      assert.equal(new URL(page.url()).searchParams.get('place'),'17')
      assert.equal(new URL(page.url()).searchParams.has('landmark'),false)
      start=await bookmark()
      assert.equal(start,17,'Starting a journey from the station takes the crew to Water 7')
      await page.goBack()
      await page.waitForSelector('#placeName:visible')
      await page.click('#backMap')
      await page.waitForSelector('#local',{state:'hidden'})
      await locate('Lucy','corrida-colosseum')
      await page.click('#placeName')
      assert.equal(await page.locator('#panel.landmark [data-scene="corrida"]').count(),1)
      await page.click('#close')
      await page.click('#backMap')
      await page.waitForSelector('#local',{state:'hidden'})
      await page.click('#flat')
    }
    await locate('florian','florian-triangle')
    await page.reload()
    await page.waitForSelector('#stop:not(:empty)')
    assert.equal(await bookmark(),start)
    await page.click('#layers')
    await page.check('[data-key="safe"]')
    await page.click('#search')
    await page.fill('#query','Florian')
    assert.equal(await page.locator('[data-landmark]').count(),0)
    assert.equal(new URL(page.url()).searchParams.has('landmark'),false)
    await page.click('#close')
    await page.click('#layers')
    await page.uncheck('[data-key="safe"]')
    await page.goto(new URL('?lang=it',base).href)
    await page.waitForSelector('#stop:not(:empty)')
    if(engine===webkit)await page.click('#sphere')
    start=await bookmark()
    await locate('Stazione Blu','blue-station')
    if(engine===webkit){
      await page.click('#placeName')
      assert.equal(await page.textContent('#panel.landmark h2'),'Stazione Blu')
      await page.click('[data-scene="sail"]')
      await page.waitForSelector('.route-cue[data-event="sail"]')
      const link=new URL(page.url())
      assert.equal(link.searchParams.get('place'),'17')
      assert.equal(link.searchParams.get('lang'),'it')
      assert.equal(link.searchParams.get('scene'),'sail')
      assert.match(await page.textContent('.route-cue'),/Rocketman.*Enies Lobby/)
      await page.goBack()
      await page.waitForSelector('#placeName:visible')
      assert.equal(await page.textContent('#placeName'),'Stazione Blu')
    }
    assert.deepEqual(errors,[])
    console.log(engine.name(), 'landmark navigation, history, bookmark and hidden stops OK')
  }finally{await browser.close()}
}

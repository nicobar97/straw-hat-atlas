import assert from 'node:assert/strict'
import {mkdir,writeFile,rename} from 'node:fs/promises'
import {webkit} from 'playwright'
import {journey} from '../../src/data/places.js'
import {playbackAt,sceneKey} from '../../src/data/playback.js'

// Save local evidence only. Keep the 139-scene baseline and the downloaded
// comparison chart outside the web build and untouched by subsequent runs.
const [port,name='implemented']=process.argv.slice(2)
assert(/^[a-z0-9][a-z0-9_-]*$/i.test(name)&&name.toLowerCase()!=='original','Choose a new audit name')
const base=port?'http://127.0.0.1:'+port:process.env.ATLAS_URL||'http://127.0.0.1:4187/'
const dir=new URL('../.work/journey/'+name+'/',import.meta.url)
await mkdir(dir,{recursive:true})
const sampleAt=[.18,.5,.82]
const timeline=[],errors=[]
const browser=await webkit.launch()
try{
  const page=await browser.newPage()
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/route-test.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html>'}))
  await page.goto(new URL('/route-test.html',base).href)
  await page.evaluate(async sampleAt=>{
    const {makeWorld,wrap}=await import('/src/scene/world.js')
    const {journey}=await import('/src/data/places.js')
    const {playbackAt,routeFraming,sceneKey}=await import('/src/data/playback.js')
    const {time}=await import('/src/scene/tide.js')
    const {drawSky}=await import('/src/ui/sky.js')
    const canvas=document.createElement('canvas'),world=makeWorld(canvas)
    world.resize(600,380,1)
    const sky=document.createElement('canvas'),frame=document.createElement('canvas')
    sky.width=frame.width=600;sky.height=frame.height=380
    drawSky(sky.getContext('2d'),600,380,300,190,120)
    const composite=frame.getContext('2d')
    const gl=canvas.getContext('webgl2')
    const thumb=document.createElement('canvas')
    thumb.width=60;thumb.height=38
    const ctx=thumb.getContext('2d',{willReadFrequently:true})
    // A WebGL context can return a black image without a page exception.
    function contrast(){
      ctx.drawImage(canvas,0,0,60,38)
      const rgba=ctx.getImageData(0,0,60,38).data
      let sum=0,squares=0
      const n=rgba.length/4
      for(let j=0;j<rgba.length;j+=4){
        const l=(rgba[j]*.2126+rgba[j+1]*.7152+rgba[j+2]*.0722)*rgba[j+3]/255
        sum+=l;squares+=l*l
      }
      return Math.round(Math.sqrt(Math.max(0,squares/n-(sum/n)**2))*100)/100
    }
    let elapsed=0
    window.auditStop=(id,globe)=>{
      if(id===0)elapsed=0
      world.sail(journey[id])
      const beats=playbackAt(id)
      return beats.map((beat,i)=>{
        const frames=sampleAt.map(t=>{
          const wide=routeFraming(beats,i,t),s=3.72*(1-.55*wide)
          time.value=(elapsed+t*beat.duration)/1000
          const {x,y}=world.follow(beat,t,65,wide,globe)
          // Match the earlier comparison lens. Advance the clock by hand so
          // a busy GPU cannot skip a scene or reuse the preceding render.
          world.draw(600,380,300,190,536*s,wrap(x),y,globe,s,
            {motion:false,extra:true,wildlife:true},id,
            {target:-1,zoom:2.65,tilt:0,yaw:0,panX:0,panY:0})
          if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw new Error('WebGL at '+id+'/'+i+'/'+t)
          // Keep the globe's transparent horizon over the same sky as the app.
          composite.clearRect(0,0,600,380)
          if(globe)composite.drawImage(sky,0,0)
          composite.drawImage(canvas,0,0)
          return {x,y,t,contrast:contrast(),jpg:frame.toDataURL('image/jpeg',.9).split(',')[1]}
        })
        elapsed+=beat.duration
        return {...beat,key:sceneKey(beat),frames,globe}
      })
    }
  },sampleAt)
  for(const globe of [true,false])for(const {id,name} of journey){
    const scenes=await page.evaluate(([id,globe])=>window.auditStop(id,globe),[id,globe])
    assert.deepEqual(scenes.map(b=>b.key),playbackAt(id).map(sceneKey),name)
    for(const [j,beat] of scenes.entries()){
      assert.equal(beat.stop,id)
      assert.deepEqual(beat.frames.map(f=>f.t),sampleAt)
      for(const [k,f] of beat.frames.entries()){
        f.file=(globe?'g':'c')+id+'-'+j+'-'+k+'.jpg'
        assert(Number.isFinite(f.x+f.y+f.contrast)&&f.contrast>1,'Empty or invalid frame '+f.file)
        const jpg=Buffer.from(f.jpg,'base64')
        assert(jpg.length>2000&&jpg[0]===255&&jpg[1]===216,f.file)
        await writeFile(new URL(f.file,dir),jpg)
        delete f.jpg
      }
      timeline.push(beat)
    }
    console.log(globe?'Globe':'Chart',id,name,scenes.length,'scenes')
  }

  const scenes=timeline.length/2,frames=timeline.flatMap(b=>b.frames)
  assert.equal(new Set(frames.map(f=>f.file)).size,scenes*2*sampleAt.length)
  assert.equal(new Set(timeline.map(b=>b.stop+'/'+b.key)).size,scenes)
  await page.close()
  // Match the source sheet exactly. The live chart center is at 49% of the
  // viewport, so leave a small margin and crop symmetrically about that point.
  const chart=await browser.newPage({viewport:{width:4096,height:2150},reducedMotion:'reduce'})
  chart.on('pageerror',e=>errors.push(e.message))
  chart.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await chart.goto(new URL('/?lang=en',base).href)
  await chart.waitForSelector('#stop:not(:empty)')
  assert.equal(await chart.getAttribute('#sphere','aria-pressed'),'true')
  await chart.click('#flat')
  await chart.waitForSelector('#flat[aria-pressed="true"]')
  await chart.addStyleTag({content:'header, #atlas > :not(canvas){display:none!important}'})
  await chart.evaluate(async()=>{
    await document.fonts.ready
    dispatchEvent(new Event('resize'))
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
  })
  await chart.screenshot({path:new URL('atlas.jpg',dir).pathname,quality:94,
    clip:{x:0,y:11,width:4096,height:2085}})
  assert.deepEqual(errors,[])
  const counts={stops:journey.length,scenes,fights:timeline.filter(b=>b.globe&&b.kind==='fight').length,
    frames:frames.length,minContrast:Math.min(...frames.map(f=>f.contrast))}
  await writeFile(new URL('results.tmp',dir),JSON.stringify({counts,timeline,errors},null,2))
  await rename(new URL('results.tmp',dir),new URL('results.json',dir))
  console.log(counts)
}finally{await browser.close()}

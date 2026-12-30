import {webkit} from 'playwright'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {journey} from '../src/data/places.js'
import {playbackAt} from '../src/data/playback.js'
const browser=await webkit.launch()
try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text())})
  await page.route('**/route-test.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><title>Route test</title>'}))
  await page.goto(new URL('/route-test.html',process.env.ATLAS_URL||'http://127.0.0.1:4187').href)
  const samples=await page.evaluate(async()=> (await import('/tests/route-render.js')).renderEvents())
  assert.deepEqual(errors,[])
  const expected=journey.flatMap((_,i)=>playbackAt(i)).filter(b=>b.environment).map(b=>b.kind)
  assert.deepEqual(Object.keys(samples),expected)
  if(process.env.ATLAS_CAPTURE)for(const [event,data] of Object.entries(samples)){
    await writeFile(process.env.ATLAS_CAPTURE+'/'+event+'.jpg',Buffer.from(data.split(',')[1],'base64'))
  }
  console.log('WebKit rendered all',expected.length,'environment and story events')
}finally{await browser.close()}

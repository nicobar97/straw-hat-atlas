import {webkit} from 'playwright'
import assert from 'node:assert/strict'
const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
const browser=await webkit.launch()
try{
  const page=await browser.newPage({viewport:{width:1250,height:800},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  const cue=event=>page.waitForSelector('.route-cue[data-event="'+event+'"]')
  const capture=async name=>{
    if(process.env.ATLAS_CAPTURE)await page.screenshot({path:process.env.ATLAS_CAPTURE+'/'+name+'.jpg',quality:90})
  }
  await page.goto(new URL('?place=24&scene=ace',base).href)
  await cue('ace')
  const picker=page.getByRole('combobox',{name:'Play a scene'})
  await capture('ford')
  await page.getByRole('button',{name:'Next scene'}).click()
  await cue('brothers')
  await page.getByRole('button',{name:'Previous scene'}).click()
  await cue('ace')
  await page.getByRole('button',{name:'Replay scene'}).click()
  await cue('ace')
  await picker.selectOption('waxKey')
  await cue('waxKey')
  assert.equal(new URL(page.url()).searchParams.get('scene'),'waxKey')
  await page.locator('#play').click()
  await page.setViewportSize({width:360,height:720})
  await page.goto(new URL('?place=32',base).href)
  await picker.waitFor()
  await capture('pick')
  await picker.selectOption('redroc')
  await cue('fight')
  await capture('redroc')
  assert.equal(new URL(page.url()).searchParams.get('scene'),'redroc')
  const dimensions=await page.locator('.scene-picker').evaluate(el=>[el.clientWidth,el.scrollWidth])
  assert.equal(...dimensions)
  await page.locator('#play').click()
  await page.addInitScript(()=>{
    const memo=JSON.parse(localStorage.getItem('atlas-v2'))
    memo.options.safe=true
    memo.current=memo.bookmark=2
    localStorage.setItem('atlas-v2',JSON.stringify(memo))
  })
  await page.goto(new URL('?place=24&scene=ace',base).href)
  await page.waitForSelector('#panel.story')
  assert.equal(await picker.count(),0)
  assert.equal(await page.locator('.route-cue').count(),0)
  assert.equal(await page.locator('#stop').textContent(),'Orange Town')
  assert.deepEqual(errors,[])
  console.log('Scene links, picker, replay, mobile and spoiler gate OK')
}finally{await browser.close()}

import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const base=process.env.ATLAS_URL||'http://127.0.0.1:4187/'
const browser=await chromium.launch()
try{
  const page=await browser.newPage({reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.setDefaultTimeout(12000)
  for(const [id,parent,slug] of [
    ['shanks','base','divine-departure'],
    ['monkeydluffy','look-lobby','gum-gum-pistol'],
    ['trafalgarlaw','base','room-shambles'],
    ['tonytonychopper','look-raid-monster','baby-geezer'],
    ['roronoazoro','base','enma-drain'],
    ['hodyjones','overdose','energy-steroid-aftermath']
  ]){
    const value=parent+'~move-'+slug
    const hash='#person-'+id+'-'+value
    await page.goto(new URL('/models/'+hash,base).href)
    await page.waitForSelector('canvas[data-form="'+value+'"]')
    const picker=page.locator('.form-carousel .shape-picker')
    assert.equal(await picker.inputValue(),value)
    await picker.selectOption(parent)
    assert.equal(await page.locator('.stage > canvas').getAttribute('data-form'),parent)
    await picker.selectOption(value)
    assert.equal(new URL(page.url()).hash,hash)
    assert.equal(await page.locator('.stage > canvas').getAttribute('data-form'),value)
    await page.click('.shape-heading button:first-child')
    await page.locator('.form-track [aria-pressed=true] canvas').waitFor()
    assert.equal(await page.locator('.form-track [aria-pressed=true]').getAttribute('aria-label'),
      await picker.locator('option:checked').innerText())
  }
  assert.deepEqual(errors,[])
  console.log('Move deep links, switching, outfits and aftereffects OK')
}finally{await browser.close()}

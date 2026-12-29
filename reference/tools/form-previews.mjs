import {chromium} from 'playwright'
import {formsFor,transformationNames} from '../../src/data/transformations.js'
import {normalize} from '../../src/data/lore-search.js'
import {mkdir} from 'node:fs/promises'
const url=process.env.ATLAS_URL||'http://127.0.0.1:4187'
const dir='reference/.work/cast/'+process.env.PASS
if(!process.env.PASS)throw Error('Set PASS to a new directory name')
await mkdir(dir)
const browser=await chromium.launch()
try{
 const context=await browser.newContext({viewport:{width:720,height:800}})
 const catalog=await context.newPage()
 await catalog.goto(url+'/reference/tools/transformations.html')
 await catalog.waitForSelector('article')
 const targets=process.argv.slice(2)
 for(const name of targets.length?targets:transformationNames){
  const id=await catalog.evaluate(async slug=>{
    const {referenceEntry}=await import('/reference/sections.js')
    return (referenceEntry('person-'+slug)??referenceEntry('animal-'+slug)).id
  },normalize(name))
  for(const key of process.env.BASELINE?['base']:Object.keys(formsFor(name))){
    const page=await context.newPage()
    page.on('pageerror',err=>console.error(name,err.message))
    await page.goto(url+'/reference/?form='+key+'#'+id)
    if(key!=='base')await page.waitForSelector('canvas[data-form="'+key+'"]')
    await page.waitForSelector('canvas')
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
    await page.screenshot({path:dir+'/'+id+'-'+key+'.jpg'})
    await page.close()
    console.log(name,key)
  }
 }
}finally{await browser.close()}

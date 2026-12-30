// Run with the atlas dev server running. Pack 4 x 4 previews per request.
import {chromium} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import {models} from '../../models/catalog.js'

// Pass catalog keys to refresh only the sheets containing edited models.
const keys=new Set(process.argv.slice(2))
for(const key of keys)if(!models.some(item=>item.key===key))throw Error('Unknown model '+key)
const target=new URL('../../models/previews/',import.meta.url)
await mkdir(target,{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage()
  await page.routeWebSocket('**/*',()=>{})
  await page.goto(new URL('/reference/tools/blank.html',process.env.ATLAS_URL||'http://127.0.0.1:4187').href)
  await page.waitForFunction(()=>typeof window.renderAtlas==='function')
  const sheets=[]
  for(let i=0;i<models.length;i+=16){
    const batch=models.slice(i,i+16)
    if(keys.size&&!batch.some(item=>keys.has(item.key))){
      sheets.push(batch.map(item=>item.key))
      continue
    }
    const data=await page.evaluate(async batch=>{
      const sheet=document.createElement('canvas')
      sheet.width=4*364
      sheet.height=4*312
      const ctx=sheet.getContext('2d')
      ctx.imageSmoothingQuality='high'
      for(const [index,item] of batch.entries()){
        const img=new Image()
        img.src=window.renderAtlas(item,true,'front')
        await img.decode()
        ctx.drawImage(img,index%4*364,Math.floor(index/4)*312,364,312)
      }
      return sheet.toDataURL('image/webp',.86)
    },batch)
    await writeFile(new URL(sheets.length+'.webp',target),Buffer.from(data.split(',')[1],'base64'))
    sheets.push(batch.map(item=>item.key))
    console.log(i+batch.length,'/',models.length)
  }
  if(!keys.size)await writeFile(new URL('index.json',target),'[\n'+sheets.map(row=>JSON.stringify(row)).join(',\n')+'\n]\n')
}finally{
  await browser.close()
}

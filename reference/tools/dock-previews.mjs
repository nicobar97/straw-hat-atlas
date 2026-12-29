// Run with the atlas dev server running.
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
import {ships} from '../../src/catalog/ships.js'

const browser=await chromium.launch()
try{
  const page=await browser.newPage()
  await page.goto(new URL('/reference/tools/blank.html',process.env.ATLAS_URL||'http://127.0.0.1:4187').href)
  for(const ship of ships){
    const data=await page.evaluate(async ship=>{
      const img=new Image()
      img.src=window.renderAtlas(ship,true,'dock')
      await img.decode()
      const canvas=document.createElement('canvas')
      canvas.width=420
      canvas.height=360
      canvas.getContext('2d').drawImage(img,0,0,420,360)
      return canvas.toDataURL('image/webp',.94)
    },ship)
    await writeFile(new URL('../../public/icons/'+ship.id+'.webp',import.meta.url),Buffer.from(data.split(',')[1],'base64'))
  }
}finally{
  await browser.close()
}

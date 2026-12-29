import {chromium} from 'playwright'
import {mkdir, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {seaLife} from '../../src/data/wildlife.js'
import {places} from '../../src/data/places.js'
import {modelId} from '../../src/scene/models.js'

import {ships} from '../ships.js'

const args=process.argv.slice(2)
const ids = args.filter(id=>id!=='animals'&&id!=='ships').map(id => {
  if(ships.some(s=>s.id===id)||seaLife.some(a=>a.id===id))return id
  if (!places.some(p=>String(p.id)===id)) throw new Error('Expected an atlas or animal ID, received '+id)
  return modelId(Number(id))
})
const sites = places.filter(p=>p.id===modelId(p.id) && (!args.length || ids.includes(p.id)))
sites.push(...seaLife.filter(a=>!args.length || args.includes('animals') || ids.includes(a.id)))
sites.push(...ships.filter(s=>!args.length || args.includes('ships') || ids.includes(s.id)))
const target = fileURLToPath(new URL('../models/',import.meta.url))
await mkdir(target,{recursive:true})
const browser = await chromium.launch({args:['--enable-unsafe-swiftshader']})
try {
  const page = await browser.newPage()
  await page.routeWebSocket("**/*",()=>{})
  page.on('pageerror', e=>console.error(e.message))
  await page.goto('http://127.0.0.1:4187/reference/tools/blank.html')
  await page.waitForFunction(() => typeof window.renderAtlas === 'function')
  for (const site of sites) {
    for(const angle of ['front','overhead','back','overview']) {
      const png = await page.evaluate(([place,angle])=>window.renderAtlas(place,angle!=='overview',angle),[site,angle])
      await writeFile(join(target,site.id+'-'+angle+'.png'),Buffer.from(png.split(',')[1],'base64'))
    }
    console.log(site.id,site.name)
  }
} finally {
  await browser.close()
}

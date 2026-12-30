// Fresh stills for visual inspection. Never read or overwrite the public preview atlas.
import {chromium} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import {models} from '../../models/catalog.js'

const pass=process.argv[2]
if(!/^[a-z0-9][a-z0-9_-]*$/i.test(pass??''))throw Error('Provide a review folder name')
const keys=new Set(process.argv.slice(3))
const batch=keys.size?models.filter(m=>keys.has(m.key)):models
if(keys.size&&batch.length!==keys.size)throw Error('Unknown or duplicate catalog key')
const parent=new URL('../.work/',import.meta.url)
const folder=new URL(pass+'/',parent)
await mkdir(parent,{recursive:true})
await mkdir(folder)
const browser=await chromium.launch()
try{
  const page=await browser.newPage()
  await page.routeWebSocket('**/*',()=>{})
  await page.goto(new URL('/reference/tools/blank.html',process.env.ATLAS_URL||'http://127.0.0.1:4187').href)
  await page.evaluate(async()=>{
    const {WebGLRenderer}=await import('/node_modules/three/build/three.module.js')
    const {modelScene}=await import('/src/viewer/model-scene.js')
    const renderer=new WebGLRenderer({antialias:true})
    renderer.setSize(300,300)
    renderer.setClearColor(0x9ebdce)
    const study=modelScene()
    window.review=items=>{
      const sheet=document.createElement('canvas')
      sheet.width=1200
      sheet.height=158*Math.ceil(items.length/10)
      const ctx=sheet.getContext('2d')
      ctx.fillStyle='#153348'
      ctx.fillRect(0,0,sheet.width,sheet.height)
      ctx.fillStyle='white'
      ctx.imageSmoothingQuality='high'
      for(const [j,item] of items.entries()){
        const x=j%10*120,y=Math.floor(j/10)*158
        study.show(item,true,'front')
        study.fit(1)
        renderer.render(study.scene,study.camera)
        ctx.drawImage(renderer.domElement,x,y,120,120)
        const words=(item.label||item.name).split(' ')
        let line='',row=0
        for(const word of words){
          if(line&&row<2&&ctx.measureText(line+' '+word).width>116){
            ctx.fillText(line,x+2,y+131+row++*11,116)
            line=''
          }
          line+=(line?' ':'')+word
        }
        ctx.fillText(line,x+2,y+131+row*11,116)
        study.clear()
      }
      return sheet.toDataURL('image/jpeg',.94)
    }
  })
  const index=[]
  for(let i=0;i<batch.length;i+=100){
    const items=batch.slice(i,i+100)
    const file=String(i).padStart(4,'0')+'.jpg'
    const data=await page.evaluate(items=>window.review(items),items)
    await writeFile(new URL(file,folder),Buffer.from(data.split(',')[1],'base64'))
    items.forEach(({key,label,name},j)=>index.push({file,row:1+Math.floor(j/10),column:1+j%10,key,label:label||name}))
    await writeFile(new URL('index.json',folder),JSON.stringify(index,null,2))
    console.log(index.length,'/',batch.length)
  }
}finally{
  await browser.close()
}

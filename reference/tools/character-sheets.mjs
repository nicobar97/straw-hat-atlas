import {chromium} from 'playwright'
import fs from 'node:fs'
import {designs} from '../../src/scene/characters/designs.js'
const root='reference/.work/cast/'
fs.mkdirSync(root,{recursive:true})
const b=await chromium.launch()
try{
 const p=await b.newPage()
 const err=[]
 p.on('pageerror',e=>err.push(e.message))
 await p.route('**/character-check',r=>r.fulfill({contentType:'text/html',body:'<body style="margin:0"><canvas width="196" height="228"></canvas></body>'}))
 await p.goto(new URL('/character-check',process.env.ATLAS_URL||'http://127.0.0.1:4187/').href)
 await p.evaluate(async()=>{
  const {createCharacterStage}=await import('/src/ui/character-stage.js')
  const canvas=document.querySelector('canvas'),stage=createCharacterStage(canvas)
  if(!stage)throw Error('Missing WebGL2')
  window.sheet=names=>{
    const out=document.createElement('canvas')
    out.width=196*6;out.height=Math.ceil(names.length/6)*258
    const ctx=out.getContext('2d',{willReadFrequently:true})
    ctx.font='600 14px Arial';ctx.textAlign='center'
    names.forEach((name,i)=>{
      stage.show(name)
      const x=i%6*196,y=Math.floor(i/6)*258
      ctx.drawImage(canvas,x,y)
      // Fail on an empty canvas even if the labels and shadows render.
      const data=ctx.getImageData(x,y,196,228).data
      let filled=0
      for(let idx=3;idx<data.length;idx+=4)if(data[idx]>200)filled++
      if(filled<900)throw Error('Near empty '+name)
      ctx.fillStyle='#ffedcd'
      ctx.fillText(name,x+98,y+243,183)
    })
    ctx.globalCompositeOperation='destination-over'
    ctx.fillStyle='#214456';ctx.fillRect(0,0,out.width,out.height)
    return out.toDataURL('image/jpeg',.92).split(',')[1]
  }
 })
 const names=Object.keys(designs)
 for(let i=0;i<names.length;i+=36){
   const image=await p.evaluate(names=>window.sheet(names),names.slice(i,i+36))
   const file='figures-'+String(i/36+1).padStart(2,'0')+'.jpg'
   fs.writeFileSync(root+file,Buffer.from(image,'base64'))
   console.log(file,Math.min(i+36,names.length))
 }
 if(err.length)throw Error(err.join('\n'))
}finally{await b.close()}

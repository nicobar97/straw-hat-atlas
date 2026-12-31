import {appearancesFor} from '../../src/data/wardrobe.js'
import {formsFor} from '../../src/data/transformations.js'
import {chromium} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
import {characterFor} from '../../src/data/lore-search.js'

const names=process.argv.slice(2).map(query=>{
  const name=characterFor(query)
  if(!name)throw Error('Unknown character '+query)
  return name
})
if(!names.length)throw Error('Pass names or aliases, e.g. Luffy Zoro Sanji')
const variantsOnly=process.env.FORMS==='variants'
const folder='reference/.work/cast/'+(process.env.PASS||'study')
await mkdir(folder,{recursive:true})
const browser=await chromium.launch()
try{
  const page=await browser.newPage()
  await page.route('**/study-stage',r=>r.fulfill({contentType:'text/html',body:'<canvas></canvas>'}))
  await page.goto(new URL('/study-stage',process.env.ATLAS_URL||'http://127.0.0.1:4187').href)
  await page.evaluate(async()=>{
    const {createCharacter,disposeCharacter,mountEffects}=await import('/src/scene/characters/index.js')
    const {modelScene}=await import('/reference/model-scene.js')
    const {WebGLRenderer,Box3,Vector3}=await import('/node_modules/three/build/three.module.js')
    const {scene,camera}=modelScene()
    const canvas=document.querySelector('canvas'),renderer=new WebGLRenderer({canvas,antialias:true})
    renderer.setClearColor(0xacc4d0)
    window.inspectFigure=(name,width,height,close,key)=>{
      const out=document.createElement('canvas'),ctx=out.getContext('2d')
      out.width=width*4;out.height=height
      renderer.setSize(width,height)
      const model=createCharacter(name,key)
      scene.add(model)
      const fx=mountEffects(scene,model)
      for(const [i,yaw] of [0,.62,Math.PI/2,Math.PI+.36].entries()){
        model.rotation.y=-yaw
        const bounds=new Box3().setFromObject(model,true),size=bounds.getSize(new Vector3())
        const head=model.getObjectByName('Portrait')??model.getObjectByName('Head')??model.getObjectByName('Reindeer')
        const center=close&&head?head.getWorldPosition(new Vector3()):bounds.getCenter(new Vector3())
        const portrait=close&&head&&['Inuarashi','Nekomamushi','Gecko Moria','Chouchou','Shirahoshi','Blueno','Loki','King','Hannyabal','Queen'].includes(name)?new Box3().setFromObject(model.getObjectByName('Head')??head,true):null
        if(portrait)portrait.getCenter(center)
        if(close&&name==='Pica')center.y+=.077
        const h=close&&name==='Pica'?.397:portrait?Math.max(...portrait.getSize(new Vector3()).toArray().slice(0,2))*.54:close&&head?.parent ? .697*head.getWorldScale(new Vector3()).y : Math.max(size.y,size.x*height/width)*.533
        Object.assign(camera,{top:h,bottom:-h,left:-h*width/height,right:h*width/height})
        camera.position.copy(center).add(new Vector3(0,.7,15))
        camera.lookAt(center)
        camera.updateProjectionMatrix()
        fx.update(0)
        if(!close){
          const half=fx.width(center,camera)*.533
          if(half>camera.right){
            const scale=half/camera.right
            camera.left=-half
            camera.right=half
            camera.top*=scale
            camera.bottom*=scale
            camera.updateProjectionMatrix()
          }
        }
        renderer.render(scene,camera)
        ctx.drawImage(canvas,i*width,0)
      }
      fx.dispose()
      disposeCharacter(model)
      return out.toDataURL('image/jpeg',.965).split(',')[1]
    }
  })
  for(const name of names)for(const key of process.env.OUTFITS?['base',...Object.keys(appearancesFor(name)).filter(k=>k.startsWith('look-'))]:process.env.FORMS==='fourth'?['g4','tankman','snakeman']:variantsOnly?Object.keys(formsFor(name)):process.env.FORMS?['base',...Object.keys(formsFor(name))]:['base']){
    const data=await page.evaluate(([name,close,key])=>window.inspectFigure(name,418,close?418:796,close,key),[name,!!process.env.FACE,key])
    await writeFile(folder+'/'+name.replaceAll(' ','-')+(key==='base'?'':'-'+key)+'.jpg',Buffer.from(data,'base64'))
    console.log(name)
  }
}finally{await browser.close()}

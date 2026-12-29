import {previewRenderer} from './render.js'

const render=previewRenderer(new OffscreenCanvas(336,288),(key,surface)=>{
  const image=surface.transferToImageBitmap()
  postMessage({key,image},[image])
})
if(!render)postMessage({unsupported:true})
else onmessage=({data})=>{
  render(data.items,data.now)
  if(!data.clear)postMessage({done:true})
}

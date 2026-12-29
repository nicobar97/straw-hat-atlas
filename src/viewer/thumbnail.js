import sheets from '../../models/previews/index.json'

// Stable keys keep previews independent of localized names and sort order.
const images=import.meta.glob('../../models/previews/*.webp',{eager:true,import:'default'})
const tiles=new Map()
sheets.forEach((row,sheet)=>row.forEach((key,i)=>tiles.set(key,{sheet,i})))
export function thumbnail(item,loading='lazy'){
  const tile=document.createElement('span')
  tile.className='tile'
  const entry=tiles.get(item.key)
  if(entry){
    const {sheet,i}=entry
    const img=new Image()
    img.alt=''
    img.loading=loading
    img.src=images['../../models/previews/'+sheet+'.webp']
    img.style.left=-(i%4)*100+'%'
    img.style.top=-Math.floor(i/4)*100+'%'
    tile.append(img)
  }
  return tile
}

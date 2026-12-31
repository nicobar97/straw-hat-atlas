import {Box,createElement} from 'lucide'
import {shipsAt} from '../catalog/island-ships.js'
import {itemName,localizedHref,t} from '../i18n/index.js'
import './island-ships.css'

export function islandShips(place,selectShip){
  const sightings=shipsAt(place.id)
  if(!sightings.length)return null
  const section=document.createElement('section')
  section.className='island-ships'
  const heading=document.createElement('h4')
  heading.textContent=t('Ships')+' · '+sightings.length
  const grid=document.createElement('div')
  section.append(heading,grid)
  for(const {ship,note} of sightings){
    const link=document.createElement('a')
    link.href=localizedHref('/models/?type=ships#'+ship.id)
    link.title=t('{name} 3D model',{name:itemName(ship.name)})
    if(selectShip){
      link.title=itemName(ship.name)+' · '+t(ship.crewStop!=null?'Travel summary':'Deck crew')
      link.setAttribute('aria-haspopup','dialog')
      link.onclick=e=>{
        if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
        e.preventDefault()
        selectShip(ship,place)
      }
    }
    const image=new Image(70,60)
    image.alt=''
    image.loading='lazy'
    image.src='/icons/'+ship.id+'.webp'
    const label=document.createElement('span')
    label.textContent=itemName(ship.name)
    const details=[note,ship.study].filter(Boolean)
    if(details.length){
      const detail=document.createElement('span')
      detail.textContent=details.map(key=>t(key)).join(' · ')
      label.append(detail)
    }
    const icon=createElement(Box)
    icon.setAttribute('aria-hidden','true')
    link.append(image,label,icon)
    grid.append(link)
  }
  return section
}

import {reveal} from './motion.js'
import {moveFor} from '../data/shapes.js'
import {lookFor} from '../data/wardrobe.js'
import {possessions} from '../data/treasures.js'
import {thumbnail} from '../viewer/thumbnail.js'
import {createElement,Swords,Crown,Eye,Shield} from 'lucide'
import {itemName,characterName,locale,localizedHref,t} from '../i18n/index.js'
import {characterHeight} from '../data/character-heights.js'
import './character-stats.css'

const number=new Intl.NumberFormat(locale)
const berries=amount=>'฿ '+number.format(amount)
const icons={Observation:Eye,Armament:Shield,'Conqueror’s':Crown,
  'Future sight':Eye,'Advanced Armament':Shield,'Conqueror’s coating':Crown}

export function renderCharacterStats(list,stats,appearance=stats?.base){
  list.replaceChildren()
  list.hidden=!stats
  if(!stats)return
  if(list.isConnected)reveal(list)
  const {bounty,crossGuild,haki}=stats

  function field(label){
    const row=document.createElement('div')
    const term=document.createElement('dt')
    term.textContent=t(label)
    const value=document.createElement('dd')
    row.append(term,value)
    list.append(row)
    return value
  }

  if(bounty.status==='known'){
    const value=field('Last known bounty')
    value.textContent=berries(bounty.amount)
    if(stats.newBounty)value.classList.add('new-stat')
    if(bounty.sharedWith)value.append(' · '+t('Shared with {name}',{name:characterName(bounty.sharedWith)}))
  }else if(bounty.status==='unknown'){
    field('Bounty').textContent=bounty.minimum?'≥ '+berries(bounty.minimum):t('Amount unknown')
    if(bounty.previousAmount)field('Last known bounty').textContent=berries(bounty.previousAmount)
  }else if(!crossGuild){
    field('Bounty').textContent=t('None on record')
  }
  if(crossGuild){
    const value=field('Cross Guild bounty')
    value.textContent=(crossGuild.rankBased&&crossGuild.amount<=500e6?'≥ ':'')+berries(crossGuild.amount)
    if(crossGuild.rankBased)value.append(' · '+t('By rank'))
  }

  const {cm,estimated}=characterHeight(stats.name,appearance,stats.stop)
  const qualifier={'Baskerville':'Combined height','Sanjuan Wolf':'Maximum height'}
  const height=field(estimated?'Estimated height':qualifier[stats.name]??'Height')
  height.className='character-height'
  height.textContent=number.format(cm)+' cm'

  const move=moveFor(stats.name,appearance)
  const stop=stats.stop??move?.stop??lookFor(stats.name,move?.base??appearance)?.stop
  const equipment=stats.stop==null&&stop!=null?possessions(stats.name,stop):stats
  for(const [items,label] of [[equipment.fruits,'Devil Fruits'],[equipment.swords,'Swords']]){
    if(!items?.length)continue
    const row=field(label)
    for(const item of items){
      const fruit=item.kind==='fruit'
      const badge=document.createElement('a')
      badge.className=fruit&&!item.textOnly?'fruit-link':'equipment-link'
      badge.href=location.pathname==='/reference/'||location.pathname==='/models/'&&!item.textOnly?
        '#'+item.id:localizedHref('/reference/#'+item.id)
      const name=item.alias&&stop<32?item.alias:item.name
      if(!item.textOnly)badge.append(fruit?thumbnail({key:item.id}):createElement(Swords))
      badge.append(itemName(name))
      if(item.history.some(h=>h.owner===stats.name&&h.start&&h.start===stats.stop))badge.classList.add('new-stat')
      row.append(badge)
    }
  }

  const types=field('Haki')
  if(haki.status!=='known'){
    types.textContent=t(haki.status==='unknown'?'Type unknown':'None confirmed')
  }
  for(const type of [...haki.types,...(haki.techniques??[])]){
    const badge=document.createElement('span')
    const icon=createElement(icons[type])
    if(icons[type]===Crown)icon.classList.add('haki-crown')
    icon.setAttribute('aria-hidden','true')
    badge.append(icon,t(type))
    if(stats.newHaki?.includes(type))badge.classList.add('new-stat')
    types.append(badge)
  }
}

import {cascade,reveal} from '../../ui/motion.js'
import {journey} from '../../data/places.js'
import {normalize} from '../../data/lore-search.js'
import {placeCopy,placeName,localizedHref,t} from '../../i18n/index.js'

// Build a separate reading list. Never mount full profiles or their accessible
// labels in limited mode, even when a shared URL contains a future hash.
export function mountReader(value){
  const limit=/^\d+$/.test(value)&&journey[value]?Number(value):0
  const allowed=journey.slice(0,limit+1)
  const query=document.querySelector('#query')
  const main=document.querySelector('main')
  const aside=document.querySelector('aside')
  const list=document.createElement('nav')
  list.id='entries'
  const scope=document.createElement('h2')
  scope.textContent=t('Through this stop')+' · '+placeName(journey[limit])
  aside.replaceChildren(scope,list)
  query.value=''
  query.placeholder=query.ariaLabel=t('Locations')
  function render(){
    const hash=location.hash.slice(1)
    const stop=allowed.find(p=>String(p.id)===hash)??journey[limit]
    const links=allowed.filter(p=>normalize(placeName(p)).includes(normalize(query.value))).map(p=>{
      const a=document.createElement('a')
      a.href='#'+p.id
      a.textContent=placeName(p)
      if(p===stop)a.setAttribute('aria-current','page')
      return a
    })
    list.replaceChildren(...links)
    cascade(list)
    if(!links.length)list.textContent=t('No results')
    const title=document.createElement('h1'),body=document.createElement('p'),exit=document.createElement('a')
    title.textContent=placeName(stop)
    document.title=title.textContent+' · Straw Hat Atlas'
    body.textContent=placeCopy(stop).story??stop.story
    exit.href=localizedHref('/reference/#'+stop.id)
    exit.textContent=t('Full story')+' · '+t('Spoilers')+' ↗'
    if(main.querySelector('h1')?.textContent!==title.textContent)reveal(main)
    main.replaceChildren(title,body,exit)
    document.querySelector('#references').href=location.href
  }
  query.oninput=render
  query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)list.querySelector('a')?.click()}
  window.addEventListener('hashchange',()=>{if(list.isConnected)render()})
  render()
  return {leave(){},resume:render}
}

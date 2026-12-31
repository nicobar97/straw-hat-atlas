import {Group} from 'three'
import {localCrew,localVessel} from '../scene/ships/harbor.js'
import {shapePicker} from './shape-picker.js'
import {mainAppearance} from '../data/shapes.js'
import {cascade,dismiss,enableDismiss,reveal,refreshView} from './motion.js'
import {createIcons,ArrowLeft,BookOpen,ChevronRight,Crown,ExternalLink,Eye,MapPin,RotateCcw,Shield,Ship,Users,X} from 'lucide'
import {outfitAt,lookFor,sceneLooks} from '../data/wardrobe.js'
import {characterHeight} from '../data/character-heights.js'
import {crewAt,merryStart,vesselName} from '../data/crew.js'
import {cast} from '../catalog/index.js'
import {journey} from '../data/places.js'
import {storySource} from '../data/fandom.js'
import {chapter,lore} from '../data/lore.js'
import {itemName,characterName,formName,locale,localizedHref,placeName,t} from '../i18n/index.js'
import {escapeText,readingLabel} from './lore.js'
import {voyage} from '../scene/voyage.js'
import {thumbnail} from '../viewer/thumbnail.js'
import {createCharacterStage} from './character-stage.js'
import {appearanceSelect} from '../viewer/appearance-select.js'
import {createAppearanceMotion} from '../viewer/appearance-motion.js'
import './travel.css'

let outfitMotion

const number=new Intl.NumberFormat(locale)
const date=new Intl.DateTimeFormat(locale,{month:'short',day:'numeric',timeZone:'UTC'})
const amount=value=>`<span class="berries">${value?'฿ '+number.format(value):t('No bounty')}</span>`
const personKey=name=>cast.get(name).id
const portraitKey=(name,key)=>personKey(name)+(key==='base'?'':'-'+key)
const icons={ArrowLeft,BookOpen,ChevronRight,Crown,ExternalLink,Eye,MapPin,RotateCcw,Shield,Ship,Users,X}
const hakiIcons={Observation:'eye',Armament:'shield','Conqueror’s':'crown'}
function hakiTypes(member,compact=false){
  return member.haki.map(type=>{
    const icon=hakiIcons[type]
    return `<span class="haki-type ${icon}" title="${t(type)}" aria-label="${t(type)}">
      <i data-lucide="${icon}"></i>${compact?'':t(type)}</span>`
  }).join('')
}

function travelReferences(stop,member,key,total,appearance){
  const {reading,sources}=lore[stop.name]
  const link=(url,title,detail)=>`<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">
    <span>${escapeText(title)}<em>${escapeText(detail)}</em></span><i data-lucide="external-link"></i></a>`
  const placeLink=(id,label)=>{
    const place=journey[id]
    return link(localizedHref('/reference/#'+id),placeName(place),label+' · '+readingLabel(lore[place.name].reading))
  }
  const ship=vesselName(stop.id)
  const form=member?.forms.find(([id])=>id===key)
  const formQuery='?visit='+stop.id+(appearance&&appearance!=='base'?'&form='+encodeURIComponent(appearance):'')
  const entries=[link(localizedHref('/reference/#'+stop.id),placeName(stop),readingLabel(reading))]
  if(member){
    entries.push(link(localizedHref('/reference/'+formQuery+'#'+personKey(member.name)),
      characterName(member.name),form?formName(form[1]):t(member.role)))
    const milestones=new Map()
    function addStop(id,label){
      if(id==null||id===stop.id)return
      if(!milestones.has(id))milestones.set(id,[])
      milestones.get(id).push(label)
    }
    addStop(member.join,t('Joined'))
    if(form)addStop(form[2],formName(form[1]))
    addStop(member.posterStop,t('Bounty'))
    for(const [id,labels] of milestones)entries.push(placeLink(id,labels.join(' · ')))
  }else if(stop.id>=merryStart){
    entries.push(link(localizedHref('/reference/#ship-'+ship.toLowerCase().replace(' ','-')),itemName(ship),t('Ships')))
  }
  const references=[
    link(sources[0],placeName(stop),new URL(sources[0]).hostname),
    link(storySource('Straw Hat Pirates'),t('Crew'),'One Piece Wiki')
  ]
  for(const {chapter:n,types} of member?.hakiSources??[]){
    references.push(link(chapter(n),t('Haki')+' · '+types.map(type=>t(type)).join(' / '),t('Chapter {number}',{number:n})))
  }
  if(member?.bounty??total)references.push(link(storySource('Bounty'),t('Bounty history'),'One Piece Wiki'))
  return `<p>${t('Linked pages may reveal later events.')}</p>
    <small>Straw Hat Atlas</small>${entries.join('')}
    <small>${t('Sources')}</small>${references.join('')}`
}

export function openTravel(dialog,current,viewer,options,arrival=false){
  const $=q=>dialog.querySelector(q)
  const stop=journey[current],next=journey[current+1]
  const crew=crewAt(current,{arrival})
  const total=crew.reduce((sum,member)=>sum+member.bounty,0)
  dialog.classList.toggle('small-crew',crew.length<=5)
  dialog.innerHTML=`
    <div class="travel-bar">
      <h2 id="travelTitle"><i data-lucide="ship"></i>${t('Travel summary')}</h2>
      <button class="travel-refs" aria-controls="travelSources" aria-expanded="false">
        <i data-lucide="book-open"></i>${t('References')}</button>
      <button class="dismiss" autofocus aria-label="${t('Close')}"><i data-lucide="x"></i></button>
    </div>
    <div class="travel-body">
      <section class="travel-preview"></section>
      <section class="manifest">
        <div class="manifest-head">
          <div><small>${placeName(stop)}</small><h3>${t('Straw Hats')}</h3></div>
          <div><small>${t('Total bounty')}</small>${amount(total)}</div>
        </div>
        <div class="crew-list"></div>
      </section>
      <section id="travelSources" aria-label="${t('References')}" hidden></section>
    </div>`
  const preview=$('.travel-preview'),list=$('.crew-list')
  const canvas=document.createElement('canvas')
  const toggle=$('.travel-refs'),sources=$('#travelSources')
  let trip,stage,selected
  function updateReferences(){
    if(sources.hidden)return
    const {form,appearance}=$('.travel-stage').dataset
    sources.innerHTML=travelReferences(stop,selected,form,total,appearance)
    sources.scrollTop=0
    cascade(sources)
    createIcons({icons,root:sources})
  }
  function showReferences(open){
    toggle.setAttribute('aria-expanded',open)
    sources.hidden=!open
    $('.manifest').hidden=open
    updateReferences()
  }
  toggle.onclick=()=>showReferences(sources.hidden)
  dialog.oncancel=e=>{
    e.preventDefault()
    if(sources.hidden)return dismiss(dialog)
    showReferences(false)
    toggle.focus()
  }
  function clearPreview(keepStage=false){
    outfitMotion?.clear()
    if(trip){
      viewer.detach()
      trip.dispose()
      trip=null
    }
    if(!keepStage){
      stage?.dispose()
      stage=null
    }
    preview.replaceChildren()
  }
  function showShip(){
    clearPreview(crew.length===1)
    selected=null
    showReferences(false)
    dialog.classList.remove('profile')
    reveal(preview)
    for(const row of list.children)row.setAttribute('aria-pressed','false')
    const name=itemName(vesselName(current))
    preview.innerHTML=`
      <div class="travel-heading">
        <small><i data-lucide="users"></i>${current>=22&&current<=25?t('Separated crew'):t('{n} aboard',{n:crew.length})}</small>
        <h3>${name}</h3>
      </div>
      <div class="travel-stage"></div>
      <div class="travel-route">
        <small><i data-lucide="map-pin"></i>${t(stop.region)} <b>${current+1} / ${journey.length}</b></small>
        <h4>${placeName(stop)}</h4>
        <progress value="${current+1}" max="${journey.length}" aria-label="${t('Journey')}"></progress>
        <span>${next?options.safe?t('Next stop'):t('Next stop')+' · '+placeName(next):t('Final stop')}</span>
      </div>`
    const host=$('.travel-stage')
    if(viewer){
      trip=voyage(current,undefined,false,crew)
      viewer.mount(host,stop,{root:trip.root,title:name,tick:()=>trip.tick(options.motion)})
      resetControl(host,viewer.reset)
      // Share the profile stage with the single-member card.
      if(crew.length===1){
        const {name,appearance}=crew[0]
        stage??=createCharacterStage(canvas,options.motion)
        if(stage){
          list.querySelector('.tile').append(canvas)
          canvas.removeAttribute('aria-label')
          stage.show(name,appearance,{compare:false})
        }
      }
    }else{
      // The catalog's ship thumbnails include later recruits.
      host.classList.add('deck-portraits')
      for(const member of crew)host.append(thumbnail({key:portraitKey(member.name,member.appearance)}))
    }
    createIcons({icons,root:dialog})
  }
  function showMember(member,row){
    clearPreview(true)
    selected=member
    dialog.classList.add('profile')
    for(const button of list.children)button.setAttribute('aria-pressed',button===row)
    const {name,role,age,height,birthday,join,bounty}=member
    const forms=member.forms.map(([key,label])=>[key,formName(label)])
    const training=member.haki.length&&current<=25?t(current===25?'In training':'Instinctive'):''
    const stats=[
      ['Age',age],['Height',height+' cm'],['Birthday',date.format(new Date('2000-'+birthday))],
      ['Joined',placeName(journey[join])],
      ...member.fruits.map(item=>['Devil Fruits',`<a class="fruit-link" href="${localizedHref('/models/?type=fruits#'+item.id)}">${escapeText(itemName(current<32&&item.alias||item.name))}</a>`]),
      ...(member.swords.length?[['Swords',member.swords.map(item=>`<a class="equipment-link" href="${localizedHref('/reference/#'+item.id)}">${escapeText(itemName(item.name))}</a>`).join(' · ')]]:[])
    ]
    preview.innerHTML=`
      <button class="back-ship"><i data-lucide="arrow-left"></i>${itemName(vesselName(current))}</button>
      <div class="travel-heading">
        <small>${t(role)} · ${placeName(stop)}</small>
        <h3>${characterName(name)}</h3>${amount(bounty)}
      </div>
      <div class="travel-stage"></div>
      <dl>${stats.map(([label,value])=>`<div${label==='Height'?' class="profile-height"':''}><dt>${t(label)}</dt><dd>${value}</dd></div>`).join('')}</dl>
      <div class="crew-haki">
        <small>${t('Haki')}${training?' · '+training:''}</small>
        ${hakiTypes(member)||t('None confirmed')}
      </div>
      ${forms.length?`<div class="crew-forms"><small>${t('Transformations')}</small><div></div></div>`:''}`
    reveal(preview)
    const back=$('.back-ship')
    back.onclick=()=>{
      showShip()
      $('.travel-body').scrollTop=0
      row.focus({preventScroll:true})
    }
    const host=$('.travel-stage')
    if(viewer){
      host.append(canvas)
      stage??=createCharacterStage(canvas,options.motion)
      if(stage)resetControl(host,()=>stage.view())
    }
    const crown=$('.crew-haki .crown')
    let active=false
    if(crown&&stage){
      const toggle=document.createElement('button')
      toggle.className='haki-toggle'
      toggle.title=t('Toggle Conqueror’s Haki effect')
      toggle.setAttribute('aria-label',toggle.title)
      toggle.setAttribute('aria-pressed','false')
      crown.replaceWith(toggle)
      toggle.append(crown)
      toggle.onclick=()=>{
        active=!active
        toggle.setAttribute('aria-pressed',active)
        stage.setConquerorsHaki(active)
      }
    }
    outfitMotion??=createAppearanceMotion()
    outfitMotion.playing=!!options.motion
    outfitMotion.sharedClock=!!viewer&&options.motion
    const picker=appearanceSelect('Outfits','outfit',outfitMotion)
    const wardrobe=picker.select
    wardrobe.classList.add('crew-outfit')
    wardrobe.hidden=picker.tab.hidden=true
    picker.picture=option=>outfitMotion.picture(personKey(name),name,option.value)
    const shapes=shapePicker(outfitMotion)
    host.after(picker.box,shapes.box)
    function render(key,label,appearance=outfitAt(name,current,key)){
      shapes.update(name,appearance,value=>render(key,label,value),current)
      const parent=mainAppearance(name,appearance)
      const look=lookFor(name,parent)
      const title=characterName(name)+' · '+(look?.label??label)
      const choices=sceneLooks(name,current,key)
      if(look&&!choices.includes(look))choices.unshift(look)
      picker.box.hidden=!choices.length
      wardrobe.replaceChildren(...choices.map(a=>new Option(a.title,a.key)))
      wardrobe.value=parent
      if(choices.length)picker.sync(wardrobe)
      wardrobe.onchange=()=>render(key,label,wardrobe.value)
      host.dataset.appearance=appearance
      const {cm,estimated}=characterHeight(name,appearance,current)
      $('.profile-height dt').textContent=t(estimated?'Estimated height':'Height')
      $('.profile-height dd').textContent=number.format(cm)+' cm'
      if(stage){
        stage.show(name,appearance,{conquerorsHaki:active,stop:current})
        canvas.setAttribute('aria-label',t('{name} 3D model',{name:title}))
      }else{
        const tile=thumbnail({key:portraitKey(name,appearance)})
        tile.setAttribute('role','img')
        tile.setAttribute('aria-label',title)
        host.replaceChildren(tile)
      }
      refreshView(host)
      host.dataset.form=key
      updateReferences()
      for(const button of preview.querySelectorAll('[data-key]'))
        button.setAttribute('aria-pressed',button.dataset.key===key)
    }
    if(forms.length){
      for(const [key,label] of [['base',t('Base form')],...forms]){
        const button=document.createElement('button')
        button.dataset.key=key
        button.textContent=label
        button.onclick=()=>render(key,label)
        $('.crew-forms div').append(button)
      }
    }
    render('base',t('Base form'))
    createIcons({icons,root:preview})
    preview.scrollTop=0
    $('.travel-body').scrollTop=0
    back.focus({preventScroll:true})
  }
  for(const member of crew){
    const {name,role,bounty}=member
    const row=document.createElement('button')
    row.innerHTML=`<span>${characterName(name)}<em>${t(role)}${hakiTypes(member,true)}</em></span>
      ${amount(bounty)}<i data-lucide="chevron-right"></i>`
    row.prepend(thumbnail({key:portraitKey(name,member.appearance)}))
    row.onclick=()=>row.getAttribute('aria-pressed')==='true'?showShip():showMember(member,row)
    list.append(row)
  }
  showDialog(dialog,()=>clearPreview())
  cascade(list)
  showShip()
}

function resetControl(host,reset){
  const button=document.createElement('button')
  button.className='stage-reset'
  button.setAttribute('aria-label',t('Reset model'))
  button.innerHTML='<i data-lucide="rotate-ccw"></i>'
  button.onclick=reset
  host.append(button)
}

function showDialog(dialog,cleanup){
  const $=q=>dialog.querySelector(q)
  $('.dismiss').onclick=()=>dismiss(dialog)
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss(dialog)
  }
  dialog.onclose=()=>{
    cleanup()
    dialog.classList.remove('profile','small-crew')
    dialog.replaceChildren()
    dialog.onclose=dialog.onclick=dialog.oncancel=null
  }
  dialog.showModal()
}

export function openFleet(dialog,ship,place,viewer,search){
  const crew=localCrew(ship,place)
  dialog.classList.toggle('small-crew',crew.length<=5)
  dialog.innerHTML=`
    <div class="travel-bar">
      <h2 id="travelTitle"><i data-lucide="ship"></i>${t('Ships')}</h2>
      <a class="travel-refs" href="${localizedHref('/reference/#'+ship.id)}" target="_blank" rel="noopener">
        <i data-lucide="book-open"></i>${t('References')}</a>
      <button class="dismiss" autofocus aria-label="${t('Close')}"><i data-lucide="x"></i></button>
    </div>
    <div class="travel-body">
      <section class="travel-preview">
        <div class="travel-heading">
          <small><i data-lucide="map-pin"></i>${placeName(place)}</small>
          <h3>${itemName(ship.name)}</h3>
        </div>
        <div class="travel-stage"></div>
        <a class="travel-refs" href="${localizedHref('/models/?type=ships#'+ship.id)}">${t('{name} 3D model',{name:itemName(ship.name)})}<i data-lucide="chevron-right"></i></a>
      </section>
      <section class="manifest">
        <div class="manifest-head"><h3>${t('Deck crew')} · ${crew.length}</h3></div>
        <div class="crew-list"></div>
      </section>
    </div>`
  const list=dialog.querySelector('.crew-list'),host=dialog.querySelector('.travel-stage')
  for(const {name,appearance,bounty} of crew){
    const row=document.createElement('button')
    row.innerHTML=`<span>${characterName(name)}</span>
      ${bounty.status==='known'?amount(bounty.amount):''}<i data-lucide="chevron-right"></i>`
    row.prepend(thumbnail({key:portraitKey(name,appearance)}))
    row.onclick=async()=>{
      const {openCharacter}=await import('./character-viewer.js')
      if(row.isConnected&&dialog.open)openCharacter(name,search,place,appearance)
    }
    list.append(row)
  }
  if(!crew.length)list.innerHTML='<p>'+t('No crew members recorded here.')+'</p>'
  let vessel
  enableDismiss(dialog)
  showDialog(dialog,()=>{
    viewer?.detach()
    vessel?.dispose()
  })
  if(viewer){
    vessel=localVessel(ship,place)
    const root=new Group()
    const hull=vessel.root.children[0].geometry
    hull.computeBoundingBox()
    const {min,max}=hull.boundingBox
    const scale=Math.min(2.4/(max.x-min.x),1.65/(max.y-min.y*.4))
    root.scale.setScalar(scale)
    root.position.y=-min.y*scale*.4
    root.add(vessel.root)
    viewer.mount(host,place,{root,title:itemName(ship.name),tick:vessel.tick})
    resetControl(host,viewer.reset)
  }else host.textContent=t('Enable WebGL to explore this model.')
  createIcons({icons,root:dialog})
  cascade(list)
}

import {createElement,SlidersHorizontal,ChevronUp,X,Settings2} from 'lucide'
import {journey} from '../../data/places.js'
import {t} from '../../i18n/index.js'
import './preview.css'

const phone=matchMedia('(max-width:650px)')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
export function phoneLayout(){return phone.matches}
const $=selector=>document.querySelector(selector)

function button(id,label,icon){
  const element=document.createElement('button')
  element.id=id
  element.className='mobile-action'
  element.setAttribute('aria-label',t(label))
  element.append(createElement(icon))
  return element
}

// Reuse the actual controls and their state inside a modal bottom sheet.
// Placeholders return them to the desktop layout when the sheet closes.
function tools(trigger,title,nodes){
  const dialog=document.createElement('dialog')
  dialog.className='phone-tools'
  dialog.setAttribute('aria-label',t(title))
  const heading=document.createElement('h2')
  heading.textContent=t(title)
  const close=button(trigger.id+'Close','Close',X)
  heading.append(close)
  dialog.append(heading)
  trigger.setAttribute('aria-haspopup','dialog')
  trigger.onclick=()=>{
    const slots=nodes.map(node=>{
      const slot=document.createComment('mobile controls')
      node.replaceWith(slot)
      dialog.append(node)
      return slot
    })
    document.body.append(dialog)
    dialog.onclose=()=>{
      nodes.forEach((node,i)=>slots[i].replaceWith(node))
      dialog.remove()
    }
    dialog.showModal()
  }
  dialog.onclick=e=>{
    if(e.target===dialog&&e.clientY<dialog.getBoundingClientRect().top)dialog.close()
    if(e.target.closest('button,a'))dialog.close()
  }
  phone.addEventListener('change',()=>{if(dialog.open)dialog.close()})
}

export function mobileAtlas(reframe){
  const atlas=$('#atlas'),panel=$('#panel'),dock=$('#dock'),map=$('#map')
  atlas.classList.add('phone-atlas')
  const settings=button('mapSettings','Controls',Settings2)
  atlas.append(settings)
  tools(settings,'Controls',['#modes','#layers','#zoom','#compass','.locale'].map($))
  const toggle=button('dockToggle','Expand',ChevronUp)
  dock.prepend(toggle)
  const region=document.createElement('span')
  region.className='dock-region'
  $('#stop').after(region)
  const count=$('#progress')
  const syncRegion=()=>{
    const place=journey[parseInt(count.textContent,10)-1]
    if(place)region.textContent=t(place.region)
  }
  new MutationObserver(syncRegion).observe(count,{childList:true})
  syncRegion()
  function settle(node,top){
    if(reduced.matches||!phone.matches)return
    const dy=top-node.getBoundingClientRect().top
    if(Math.abs(dy)>1)node.animate([{translate:'0 '+dy+'px'},{translate:'0 0'}],{
      duration:270,easing:'cubic-bezier(.2,.8,.25,1)'
    })
  }
  function expand(open){
    if(open===dock.classList.contains('unfolded')&&toggle.hasAttribute('aria-expanded'))return
    const top=dock.getBoundingClientRect().top
    dock.classList.toggle('unfolded',open)
    toggle.setAttribute('aria-label',t(open?'Collapse':'Expand'))
    toggle.setAttribute('aria-expanded',open)
    settle(dock,top)
  }
  expand(false)
  toggle.onclick=()=>expand(!dock.classList.contains('unfolded'))
  let fade
  function explore(){
    if(!phone.matches)return
    expand(false)
    atlas.classList.add('exploring')
    clearTimeout(fade)
    fade=setTimeout(()=>atlas.classList.remove('exploring'),650)
  }
  map.addEventListener('pointermove',e=>{if(e.buttons)explore()})
  map.addEventListener('wheel',explore,{passive:true})
  const story=()=>panel.matches('.story:not(.expanded,.watch)')
  function snap(level){
    if(level<0){panel.querySelector('#close').click();return}
    const top=panel.getBoundingClientRect().top
    panel.classList.toggle('brief',level===0)
    panel.classList.toggle('full',level===2)
    if(!level&&panel.classList.contains('reading-story')){
      panel.querySelector('#overview').click()
      panel.classList.add('brief')
    }
    const control=panel.querySelector('#sheet')
    control.setAttribute('aria-expanded',level===2)
    control.textContent=t(level===2?'Collapse':'Expand')
    panel.querySelector('.detail').scrollTop=0
    panel.querySelector('.grab')?.setAttribute('aria-label',control.textContent)
    if(level!==2)reframe()
    settle(panel,top)
  }
  // The title and dock are drag surfaces. Keep native scrolling, orbit
  // gestures and the horizontal journey scrubber independent of them.
  function swipe(host,canStart,onStep){
    let start,dragged=false
    host.addEventListener('pointerdown',e=>{
      dragged=false
      if(!phone.matches||!e.isPrimary||e.button||!canStart(e.target))return
      start=e
    })
    host.addEventListener('pointermove',e=>{
      if(!start||start.pointerId!==e.pointerId)return
      const dy=e.clientY-start.clientY
      if(!dragged&&Math.abs(dy)<8)return
      if(!dragged)host.setPointerCapture(e.pointerId)
      dragged=true
      host.style.transform=host===panel?'translateY('+dy*.55+'px)':'translate(-50%,'+dy*.28+'px)'
    })
    function end(e){
      if(!start||start.pointerId!==e.pointerId)return
      const dy=e.clientY-start.clientY
      start=null
      if(!dragged)return
      host.style.transform=''
      if(e.type==='pointerup'&&Math.abs(dy)>26)onStep(dy)
    }
    host.addEventListener('pointerup',end)
    host.addEventListener('pointercancel',end)
    host.addEventListener('click',e=>{
      if(dragged&&e.detail){e.preventDefault();e.stopPropagation();dragged=false}
    },true)
  }
  swipe(dock,node=>!node.closest('#scrub,#peek'),dy=>expand(dy<0))
  swipe(panel,node=>story()&&node.closest('.top')&&!node.closest('#close'),dy=>{
    const level=panel.classList.contains('brief')?0:panel.classList.contains('full')?2:1
    snap(dy>innerHeight*.32?-1:Math.min(2,level-Math.sign(dy)))
  })
  panel.addEventListener('click',e=>{
    if(phone.matches&&story()&&e.target.closest('#sheet')){
      e.stopPropagation()
      snap(panel.classList.contains('full')?1:2)
    }
  },true)
  panel.addEventListener('click',e=>{
    if(!phone.matches||!story())return
    if(e.target.closest('#read'))snap(2)
    if(e.target.closest('#overview'))snap(1)
    if(e.target.closest('.top')&&!e.target.closest('button'))snap(panel.classList.contains('brief')?1:0)
  })
  new MutationObserver(()=>{
    if(panel.hidden)return
    expand(false)
    const top=panel.querySelector('.top')
    if(story()&&top&&!top.querySelector('.grab')){
      const grip=button('storyGrip','Expand',ChevronUp)
      grip.classList.add('grab')
      grip.onclick=()=>snap(panel.classList.contains('brief')||panel.classList.contains('full')?1:2)
      top.prepend(grip)
    }
  }).observe(panel,{childList:true})
  phone.addEventListener('change',()=>{
    expand(false)
    panel.classList.remove('brief')
  })
}

export function mobileReference(){
  const aside=$('#entries').closest('aside')
  aside.classList.add('phone-index')
  const section=$('.filters h2 span')
  const label=()=>{aside.dataset.section=section.textContent}
  label()
  new MutationObserver(label).observe(section,{childList:true})
  const filters=button('refFilters','Browse sections',SlidersHorizontal)
  $('.masthead .actions').append(filters)
  tools(filters,'Browse sections',[$('#sections'),$('.filters'),$('#people-filters')])
  const header=$('.masthead')
  let last=0
  window.addEventListener('scroll',()=>{
    if(!phone.matches||!aside.isConnected)return
    if(Math.abs(scrollY-last)<8&&scrollY>0)return
    header.classList.toggle('reading-down',scrollY>110&&scrollY>last)
    last=scrollY
  },{passive:true})
  filters.addEventListener('click',()=>header.classList.remove('reading-down'))
}

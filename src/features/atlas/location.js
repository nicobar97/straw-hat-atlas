import {crewAt,merryStart,sunnyStart,vesselName} from '../../data/crew.js'
import {lore} from '../../data/lore.js'
import {journey} from '../../data/places.js'
import {captureLayout,reveal,refreshView} from '../../ui/motion.js'
import {escapeText} from '../../ui/escape.js'
import {itemName,characterName,localizedHref,placeCopy,placeName,t} from '../../i18n/index.js'

const modelView=tips=>`<div id="viewer">${tips?`<span class="hint">${t('Drag to rotate · Scroll or pinch to zoom')}</span>`:''}
<div class="view-tools">
<button class="big" id="near" aria-label="${t('Zoom into model')}"><i data-lucide="plus"></i></button>
<button class="big" id="far" aria-label="${t('Zoom out of model')}"><i data-lucide="minus"></i></button>
<button class="big" id="resetModel" aria-label="${t('Reset model')}"><i data-lucide="rotate-ccw"></i></button>
<button id="expand"><span class="little">${t('Enlarge model')}</span><i class="little" data-lucide="maximize-2"></i><span class="big">${t('Back to story')}</span><i class="big" data-lucide="minimize-2"></i></button>
</div></div>`

export function showLocation(p,{panel,show,world,trip,pad,enter,selectShip,selectLocal,options,viewer,pause,directory,reading,watch,detour,commit}){
  const $=selector=>panel.querySelector(selector)
  const id=p.id
  const {story,hint}=placeCopy(p)
  const crew=p.extra?[]:crewAt(id)
  const joined=crew.filter(m=>id&&m.join===id).map(m=>t('{name} joins',{name:characterName(m.name)}))
  if(id===merryStart||id===sunnyStart)joined.push(itemName(vesselName(id)))
  if(id===26)joined.push(t('Crew reunited'))
  const count=t('{n} aboard',{n:crew.length})
  const status=id>=22&&id<=25?t('Separated crew'):count
  const region=t(p.region)+(p.extra?'':' · '+t('Stop {number}',{number:pad(id+1)}))
  show('story','<h2>'+placeName(p)+'</h2>',`
  ${detour&&!p.extra?`<button id="commit">${t('Continue from here')}</button>`:''}
  <div class="story-tabs">
  <button id="overview" aria-pressed="true">${t('Overview')}</button>
  <button id="read" aria-pressed="false"><i data-lucide="book-open"></i>${t('Story & characters')}</button>
  <button id="sheet" aria-expanded="false">${t('Expand')}</button>
  </div><div class="detail">
  <small>${region}<span class="chapters"></span>${id===journey.length-1?' · '+t('Latest mapped stop'):''}</small>
  <p class="lead">${escapeText(story)}</p>
  ${p.extra?'':`<button id="tripSummary">${joined.length?escapeText(joined.join(' · '))+' · ':''}${status} ›</button>`}
  ${trip?`<div class="view-choice"><button id="island" aria-pressed="true">${t('Island')}</button>
  <button id="aboard" aria-pressed="false">${t(trip.title)}</button></div>`:''}
  ${world?modelView(options.tips)+`<button class="surface" id="land"><i data-lucide="locate-fixed"></i>${t('Explore on map')}</button>`:''}
  ${hint?'<p class="meta">'+escapeText(hint)+'</p>':''}
  <article class="lore"></article>
  <a class="wiki" href="${localizedHref('/reference/#'+p.id)}">${t('View references ↗')}</a>
  <button class="surface" id="all"><i data-lucide="book-open"></i>${t(p.extra?'Browse locations':'Journey log')}</button></div>`)
  panel.classList.toggle('watch',watch)
  if($('#commit'))$('#commit').onclick=commit
  if($('#tripSummary'))$('#tripSummary').onclick=()=>selectShip()
  $('#sheet').onclick=()=>{
    const full=panel.classList.toggle('full')
    $('#sheet').setAttribute('aria-expanded',full)
    $('#sheet').textContent=t(full?'Collapse':'Expand')
    reveal($('#sheet'))
  }
  if(world){
    $('#land').onclick=()=>enter(id)
    if(trip){
      const button=$('#aboard')
      let root
      const preview={get root(){return root},title:t(trip.title),tick(){
        trip.tick(options.motion)
        const originals=[]
        trip.root.traverse(o=>originals.push(o))
        let i=0
        root.traverse(o=>{
          const source=originals[i++]
          o.visible=source.visible
          o.position.copy(source.position);o.quaternion.copy(source.quaternion);o.scale.copy(source.scale)
        })
      }}
      function display(aboard){
        button.setAttribute('aria-pressed',aboard)
        $('#island').setAttribute('aria-pressed',!aboard)
        if(aboard)root??=trip.root.clone()
        viewer.mount($('#viewer'),p,aboard?preview:null)
      }
      button.onclick=()=>display(true)
      $('#island').onclick=()=>display(false)
      if(watch)viewer.defer($('#viewer'),p)
      else display(false)
    }else viewer.mount($('#viewer'),p)
    const host=$('#viewer')
    const aboard=()=>$('#aboard')?.getAttribute('aria-pressed')==='true'
    let start
    host.onpointerdown=e=>{
      start=e.isPrimary&&e.button===0&&e.target.tagName==='CANVAS'?e:null
    }
    host.onpointercancel=()=>{start=null}
    host.onpointermove=e=>{
      if(start&&Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>5)start=null
      if(!e.buttons&&e.target.tagName==='CANVAS')e.target.style.cursor=aboard()||viewer.shipAt(e)?'pointer':''
    }
    host.onclick=e=>{
      if(!start||e.target.tagName!=='CANVAS')return
      start=null
      if(aboard())return selectShip()
      const ship=viewer.shipAt(e)
      if(ship)selectLocal(ship,p)
    }
    host.onkeydown=e=>{
      if(e.target.tagName==='CANVAS'&&aboard()&&(e.key==='Enter'||e.key===' ')){
        e.preventDefault()
        selectShip()
      }
    }
    $('#expand').onclick=()=>{
      pause()
      const settle=captureLayout([host])
      panel.classList.toggle('expanded')
      settle()
      refreshView(panel)
      requestAnimationFrame(viewer.reset)
    }
    $('#near').onclick=()=>viewer.zoom(.78)
    $('#far').onclick=()=>viewer.zoom(1.28)
    $('#resetModel').onclick=viewer.reset
  }
  const article=$('.lore')
  // Move the same list between tabs, keeping one set of links and images.
  let ships
  function placeShips(){
    if(!ships)return
    if(panel.classList.contains('reading-story'))article.querySelector('.people').before(ships)
    else article.before(ships)
  }
  import('../../ui/lore.js').then(({showLore,readingLabel})=>{
    if(!article.isConnected)return
    $('.chapters').textContent=' · '+readingLabel(lore[p.name].reading)
    showLore(article,p,name=>directory(false,name),selectLocal)
    ships=article.querySelector('.island-ships')
    placeShips()
  })
  for(const button of panel.querySelectorAll('.story-tabs button[aria-pressed]'))button.onclick=()=>{
    pause()
    const reading=button.id==='read'
    panel.classList.toggle('reading-story',reading)
    placeShips()
    $('#overview').setAttribute('aria-pressed',!reading)
    $('#read').setAttribute('aria-pressed',reading)
    $('.detail').scrollTop=0
    reveal($('.detail'))
  }
  if(reading)$('#read').click()
  $('#all').onclick=()=>directory(!p.extra)
}

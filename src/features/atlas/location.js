import {reveal,refreshView} from '../../ui/motion.js'
import {escapeText} from '../../ui/escape.js'
import {localizedHref,placeCopy,placeName,t} from '../../i18n/index.js'

const modelView=`<div id="viewer"><span class="hint">${t('Drag to rotate · Scroll or pinch to zoom')}</span>
<div class="view-tools">
<button class="big" id="near" aria-label="${t('Zoom into model')}"><i data-lucide="plus"></i></button>
<button class="big" id="far" aria-label="${t('Zoom out of model')}"><i data-lucide="minus"></i></button>
<button class="big" id="resetModel" aria-label="${t('Reset model')}"><i data-lucide="rotate-ccw"></i></button>
<button id="expand"><span class="little">${t('Explore in 3D')}</span><i class="little" data-lucide="maximize-2"></i><span class="big">${t('Back to story')}</span><i class="big" data-lucide="minimize-2"></i></button>
</div></div>`

export function showLocation(p,{panel,show,world,trip,pad,enter,selectShip,selectLocal,options,viewer,pause,directory}){
  const $=selector=>panel.querySelector(selector)
  const id=p.id
  const {story,hint}=placeCopy(p)
  show('story','<h2>'+placeName(p)+'</h2>',`<div class="story-tabs">
  <button id="overview" aria-pressed="true">${t('Overview')}</button>
  <button id="read" aria-pressed="false"><i data-lucide="book-open"></i>${t('Story & characters')}</button>
  </div><div class="detail">
  ${world?modelView:`<p>${t('Enable WebGL to explore this model.')}</p>`}
  ${trip?`<button class="surface" id="aboard" aria-pressed="true"></button>
  <button class="surface" id="tripSummary">${t('Travel summary')}</button>`:''}
  ${world?`<button class="gold" id="land"><i data-lucide="locate-fixed"></i>${t('Zoom to location')}</button>`:''}
  <small>${t(p.region)}${p.extra?'':' · '+t('Stop {number}',{number:pad(id+1)})}</small>
  <p>${escapeText(story)}</p>${hint?'<p class="meta">'+escapeText(hint)+'</p>':''}
  <article class="lore"></article>
  <a class="wiki" href="${localizedHref('/reference/#'+p.id)}">${t('View references ↗')}</a>
  <button class="surface" id="all"><i data-lucide="book-open"></i>${t(p.extra?'Browse locations':'Journey log')}</button></div>`)
  if(world){
    $('#land').onclick=()=>enter(id)
    if(trip){
      $('#tripSummary').onclick=selectShip
      const button=$('#aboard'),root=trip.root.clone()
      const preview={root,title:trip.title,tick(){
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
        button.textContent=aboard?placeName(p)+' ↔ '+trip.title+' · '+trip.crew.children.length:trip.title+' · '+trip.crew.children.length
        viewer.mount($('#viewer'),p,aboard?preview:null)
      }
      button.onclick=()=>display(button.getAttribute('aria-pressed')!=='true')
      display(true)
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
    $('#expand').onclick=()=>{pause();panel.classList.toggle('expanded');refreshView(panel);requestAnimationFrame(viewer.reset)}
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
  import('../../ui/lore.js').then(({showLore})=>{
    if(!article.isConnected)return
    showLore(article,p,name=>directory(false,name),selectLocal)
    ships=article.querySelector('.island-ships')
    placeShips()
  })
  for(const button of panel.querySelectorAll('.story-tabs button'))button.onclick=()=>{
    pause()
    const reading=button.id==='read'
    panel.classList.toggle('reading-story',reading)
    placeShips()
    $('#overview').setAttribute('aria-pressed',!reading)
    $('#read').setAttribute('aria-pressed',reading)
    $('.detail').scrollTop=0
    reveal($('.detail'))
  }
  $('#all').onclick=()=>directory(!p.extra)
}

import {makeWorld,wrap,W,H} from './scene/world.js'
import {createIcons,Map as MapIcon,Globe,Search,Layers,Play,Pause,SkipBack,SkipForward,Plus,Minus,LocateFixed,List,X,MapPin,BookOpen,Info,Maximize2,Minimize2,RotateCcw,Languages} from 'lucide'
const $=q=>document.querySelector(q),icons={Map:MapIcon,Globe,Search,Layers,Play,Pause,SkipBack,SkipForward,Plus,Minus,LocateFixed,List,X,MapPin,BookOpen,Info,Maximize2,Minimize2,RotateCcw,Languages}
createIcons({icons})
const map=$('#map'),g=map.getContext('2d'),sky=$('#sky'),bg=sky.getContext('2d')
let globe=true,x=95,y=-88,z=1,w,h,r,cx,cy,scale,dpr,baseRadius
import {modelId} from './scene/models.js'
import {inspector} from './ui/viewer.js'
import {drawSky} from './ui/sky.js'
import {overlay} from './ui/overlay.js'
import {habitats,seaLife} from './data/wildlife.js'
import {places,journey} from './data/places.js'
import {matchPlace,normalize as norm,characterFor,relatedOnly} from './data/lore-search.js'
import {escapeText,showLore} from './ui/lore.js'
import {loadContent,localizedHref,localizePage,placeCopy,placeName,t} from './i18n/index.js'

await loadContent()
localizePage(()=>{
  const url=new URL(location.href)
  if(panelType==='story'||places[selected].extra)url.searchParams.set('place',selected)
  else url.searchParams.delete('place')
  return url
})
$('.atlas-link').href=localizedHref('/')
const nav={target:-1,zoom:1,yaw:.38,tilt:.97,panX:0,panY:0}
let lock=-1
function resetOrbit(target=-1){
  lock=target;Object.assign(nav,{target,yaw:target===8?.83:.38,tilt:target===8?.5:.97,panX:0,panY:0})
}
import {time} from './scene/tide.js'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let selected=0,hover=-1,hits=[],options={route:true,names:true,regions:true,extra:true,wildlife:true,motion:!reduced.matches}
const world=makeWorld($('#globe')),viewer=inspector()
if(!world)globe=false
function resize(){
  w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio,2)
  for(const a of [map,sky]){a.width=w*dpr;a.height=h*dpr;a.getContext('2d').scale(dpr,dpr)}
  world?.resize(w,h,dpr)
  cx=w/2;cy=h*.49
  // Keep the compass ring clear of the header and journey controls.
  const availableRadius=Math.min(cy-$('header').offsetHeight,$('#dock').getBoundingClientRect().top-cy)
  baseRadius=Math.max(1,Math.min(w*.425,(availableRadius-12)/1.15))
  drawSky(bg,w,h,cx,cy,baseRadius)
  draw()
}
let lastDraw=0
function draw(){
  lastDraw=performance.now()
  g.clearRect(0,0,w,h)
  r=baseRadius*z;scale=Math.max(h/H,Math.min(w/1870,h/1230))*z
  sky.hidden=!globe
  sky.style.opacity=String(Math.min(1,Math.max(0,(4.68-z)/1.62)))
  if(!globe){
    scale=Math.max(scale,h/H,w/W);y=Math.max(-H/2+cy/scale,Math.min(H/2-(h-cy)/scale,y))
  }
  nav.zoom=z
  const local=globe&&z>3.1&&nav.target>=0
  $('#local').hidden=!local
  if(local)$('#placeName').textContent=placeName(places[nav.target])
  if(world)world.draw(w,h,cx,cy,r,x,y,globe,scale,options,selected,nav)
  else {
    g.fillStyle='#13507a';g.fillRect(0,0,w,h)
    g.lineWidth=scale*126;g.strokeStyle='#c45233'
    for(const lon of [0,1800]){
      const dx=cx+wrap(lon-x)*scale
      g.beginPath();g.moveTo(dx,0);g.lineTo(dx,h);g.stroke()
    }
  }
  if(globe&&z>=3.1){hits=[];return}
  g.globalAlpha=globe?Math.min(1,(3.1-z)/.6):1
  hits=overlay(g,{w,h,cx,cy,globe,x,y,r,scale,selected,options,hover,webgl:!!world})
  g.globalAlpha=1
}
document.fonts.ready.then(draw)

let current=0,timer,frame,panelType=''
const panel=$('#panel'),pad=n=>String(n).padStart(2,'0')
function save(){
  try{localStorage.setItem('atlas-v2',JSON.stringify({globe,current,options}))}catch{}
}
function mode(b){
  if(globe!==b&&current===0&&Math.abs(x-95)<5)y=b?-88:-127
  cancelAnimationFrame(frame);resetOrbit();globe=b&&!!world;z=1
  document.body.classList.toggle('chart',!globe)
  $('#sphere').setAttribute('aria-pressed',globe)
  $('#flat').setAttribute('aria-pressed',!globe)
  draw();save()
}
function fly(u,v,zoom){
  cancelAnimationFrame(frame)
  const start=performance.now(),ox=x,oy=y,oz=z,dx=wrap(u-x)
  const diving=zoom>3&&globe
  const rising=oz>3&&!diving
  const duration=diving?1180:rising?930:650
  function tick(now){
    const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-start)/duration)
    const m=t*t*(3-2*t)
    const q=diving?Math.min(1,t/.65):rising?Math.max(0,(t-.41)/.59):t
    const travel=q*q*(3-2*q)
    x=wrap(ox+dx*travel);y=oy+(v-oy)*travel;z=oz*(zoom/oz)**m
    if(t===1&&!diving)resetOrbit()
    draw()
    if(t<1)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
}
function enter(id){
  if(!world)return
  pause();hide()
  if(!globe)mode(true)
  selected=id;hover=-1
  const p=places[id]
  if(!p.extra)current=id
  update()
  resetOrbit(id)
  fly(p.x,p.y,idealZoom(id))
}
function idealZoom(id){
  const extent=Math.min(w,h)/baseRadius
  return Math.min(24,Math.max(4.85,extent*(id===8?.326:.26)/world.radius(id)))
}
function leave(){
  hide();pause()
  fly(x,y,1.25)
}
$('#backMap').onclick=leave
$('#placeName').onclick=()=>choose(nav.target)
function focusPlace(p){
  const narrow=w<571
  const zoom=globe?Math.max(narrow?2.45:1.85,Math.min(3,z)):Math.max(w<821?1.9:1.65,Math.min(3,z))
  fly(p.x+(w>=571&&w<1250&&!panel.hidden?(w<821?210:130):0),p.y+(narrow&&!panel.hidden?185:0),zoom)
}
function update(){
  $('#stop').textContent=placeName(journey[current])
  $('#progress').textContent=pad(current+1)+' / '+journey.length
  $('#references').href=localizedHref('/reference/#'+selected)
  $('#prev').disabled=current===0;$('#next').disabled=current===journey.length-1
  $('#play').innerHTML=timer?'<i data-lucide="pause"></i>':'<i data-lucide="play"></i>'
  $('#play').title=t(timer?'Pause journey':'Play journey')
  $('#play').setAttribute('aria-label',$('#play').title)
  createIcons({icons});save()
}
function pause(){clearInterval(timer);timer=null;update()}
function hide(){viewer.detach();panel.className='';panel.hidden=true;panelType='';panel.innerHTML=''}
function show(kind,heading,body){
  viewer.detach();panel.hidden=false;panel.className=panelType=kind
  panel.innerHTML=`<div class="top">${heading}<button id="close" title="${t('Close')}" aria-label="${t('Close')}"><i data-lucide="x"></i></button></div>${body}`
  $('#close').onclick=hide
  createIcons({icons})
}
const modelView=`<div id="viewer"><span class="hint">${t('Drag to rotate · Scroll or pinch to zoom')}</span>
<div class="view-tools">
<button class="big" id="near" aria-label="${t('Zoom into model')}"><i data-lucide="plus"></i></button>
<button class="big" id="far" aria-label="${t('Zoom out of model')}"><i data-lucide="minus"></i></button>
<button class="big" id="resetModel" aria-label="${t('Reset model')}"><i data-lucide="rotate-ccw"></i></button>
<button id="expand"><span class="little">${t('Explore in 3D')}</span><i class="little" data-lucide="maximize-2"></i><span class="big">${t('Back to story')}</span><i class="big" data-lucide="minimize-2"></i></button>
</div></div>`
function choose(id,details=true){
  const p=places[id]
  selected=id;hover=-1
  if(!p.extra)current=id
  if(details){
    const {story,hint}=placeCopy(p)
    show('story','<h2>'+placeName(p)+'</h2>',`<div class="story-tabs">
    <button id="overview" aria-pressed="true">${t('Overview')}</button>
    <button id="read" aria-pressed="false"><i data-lucide="book-open"></i>${t('Story & characters')}</button>
    </div><div class="detail">
    ${world?modelView:`<p>${t('Enable WebGL to explore this model.')}</p>`}
    ${world?`<button class="gold" id="land"><i data-lucide="locate-fixed"></i>${t('Zoom to location')}</button>`:''}
    <small>${t(p.region)}${p.extra?'':' · '+t('Stop {number}',{number:pad(id+1)})}</small>
    <p>${escapeText(story)}</p>${hint?'<p class="meta">'+escapeText(hint)+'</p>':''}
    <article class="lore"></article>
    <a class="wiki" href="${localizedHref('/reference/#'+p.id)}">${t('View references ↗')}</a>
    <button class="surface" id="all"><i data-lucide="book-open"></i>${t(p.extra?'Browse locations':'Journey log')}</button></div>`)
    if(world){
      $('#land').onclick=()=>enter(id)
      viewer.mount($('#viewer'),p)
      $('#expand').onclick=()=>{pause();panel.classList.toggle('expanded');requestAnimationFrame(viewer.reset)}
      $('#near').onclick=()=>viewer.zoom(.78)
      $('#far').onclick=()=>viewer.zoom(1.28)
      $('#resetModel').onclick=viewer.reset
    }
    showLore($('.lore'),p,name=>directory(false,name))
    for(const button of panel.querySelectorAll('.story-tabs button'))button.onclick=()=>{
      pause()
      const reading=button.id==='read'
      panel.classList.toggle('reading-story',reading)
      $('#overview').setAttribute('aria-pressed',!reading)
      $('#read').setAttribute('aria-pressed',reading)
      $('.detail').scrollTop=0
    }
    $('#all').onclick=()=>directory(!p.extra)
  }else hide()
  update();if(globe&&nav.target===p.id&&z>3.1)return;focusPlace(p)
}
function step(n){
  if(current+n>=journey.length||current+n<0){pause();return}
  choose(current+n,true)
  if(current===journey.length-1)pause()
}
$('#play').onclick=()=>{
  if(timer){pause();return}
  choose(current===journey.length-1?0:current,true)
  timer=setInterval(()=>step(1),7200);update()
}
$('#prev').onclick=()=>{pause();step(-1)}
$('#next').onclick=()=>{pause();step(1)}
$('#log').onclick=()=>{pause();choose(current)}
$('#home').onclick=()=>{pause();if(globe&&z>3)enter(selected);else focusPlace(places[selected])}
$('#compass').onclick=()=>{pause();hide();fly(95,globe?-88:-127,1)}
$('#flat').onclick=()=>{pause();hide();mode(false)}
$('#sphere').onclick=()=>{pause();hide();mode(true)}
function directory(route,initial=''){
  pause()
  if(panelType===(route?'route':'search'))return hide()
  show(route?'route':'search',route?`<h2>${t('Journey log')}</h2>`:`<i data-lucide="search"></i><input id="query" placeholder="${t('Islands, characters or events')}" aria-label="${t('Islands, characters or events')}" autocomplete="off">`,'<div class="scroll"></div>')
  function populate(q=''){
    const unknown=norm(q)
    const allBlue=['allblue',norm(t('All Blue'))].includes(unknown)
    if(allBlue||['laughtale','raftel',norm(t('Laugh Tale'))].includes(unknown)){
      const message=allBlue?'Sanji dreams of a sea where fish from all four Blues meet. Its position has yet to be confirmed.':'The final island has no confirmed coordinates. The Straw Hats need the four Road Poneglyphs to chart its position.'
      $('.scroll').innerHTML=`<div class="detail"><small>${t('Location unknown')}</small><h3>${t(allBlue?'All Blue':'Laugh Tale')}</h3><p>${t(message)}</p></div>`
      return
    }
    const person=characterFor(q)
    const filtered=route?journey:places.map(p=>({p,score:matchPlace(p,q)}))
      .filter(hit=>hit.score).sort((a,b)=>b.score-a.score).map(hit=>hit.p)
    $('.scroll').innerHTML=filtered.map(p=>`<button data-id="${p.id}" aria-current="${p.id===selected}">${route?'<span class="no">'+pad(p.id+1)+'</span>':''}<span class="symbol"><i data-lucide="map-pin"></i></span><span>${placeName(p)}<small>${t(p.region)}${relatedOnly(p,person)?' · '+t('Related'):''}</small></span></button>`).join('')||`<p style="padding:0 12px">${t('No matches. Try an island, sea or crew member.')}</p>`
    createIcons({icons})
    $('.scroll').onclick=e=>{const el=e.target.closest('button');if(el)choose(+el.dataset.id)}
  }
  populate(initial)
  if(!route){
    $('#query').value=initial
    $('#query').focus();$('#query').oninput=e=>populate(e.target.value)
    $('#query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('.scroll button')?.click()}
  }else $('.scroll button[aria-current="true"]')?.scrollIntoView({block:'center'})
}
$('#search').onclick=()=>directory(false)
$('#list').onclick=()=>directory(true)
$('#layers').onclick=()=>{
  if(panelType==='layers')return hide()
  pause()
  const layers={route:'Straw Hat route',names:'Location names',regions:'Seas and regions',extra:'Other islands'}
  if(world)layers.wildlife='Sea life'
  layers.motion='World animation'
  show('layers',`<h2>${t('Map layers')}</h2>`,`<div class="detail">
    ${Object.entries(layers).map(([k,v])=>`<label>${t(v)}<input type="checkbox" data-key="${k}" ${options[k]?'checked':''}></label>`).join('')}
    ${world?`<button class="surface" id="findLife"><i data-lucide="locate-fixed"></i>${t('Find sea life')}</button>`:''}
    <button class="surface" id="about"><i data-lucide="info"></i>${t('About this atlas')}</button></div>`)
  if(world)$('#findLife').onclick=()=>{
    show('wildlife',`<h2>${t('Find sea life')}</h2>`,`<div class="scroll">
      ${habitats.map(h=>`<button><span class="symbol"><i data-lucide="locate-fixed"></i></span>
        <span>${t(h.name)}<small>${t(h.waters)}</small></span></button>`).join('')}
    </div>`)
    panel.querySelectorAll('.scroll button').forEach((el,i)=>el.onclick=()=>{
      findAnimal(habitats[i])
    })
  }
  panel.querySelectorAll('input').forEach(el=>el.onchange=()=>{options[el.dataset.key]=el.checked;save();draw();syncClock()})
  $('#about').onclick=()=>$('#brand').click()
}
$('#brand').onclick=()=>{
  if(panelType==='about')return hide()
  pause()
  show('about','<h2>Straw Hat Atlas</h2>',`<div class="detail"><small>${t('One Piece fan tribute')}</small>
  <p>${t('Follow 35 stops from Foosha Village to Elbaf. The log includes story spoilers and follows Luffy when the crew splits up.')}</p>
  <h3>${t('Reading the chart')}</h3>
  <p>${t('The Red Line divides the Grand Line at Reverse Mountain and again at Mary Geoise. Fish-Man Island sits beneath that second crossing. The turquoise bands are the Calm Belts.')}</p>
  <p>${t('This fan reconstruction uses handcrafted 3D miniatures. Select any location to rotate its model or expand it for a closer look. Positions, scale and sailing paths are approximate. Laugh Tale’s location remains unknown.')}</p>
  <h3>${t('Navigation')}</h3><p>${t('Select an island on the globe or scroll over it to fly in. Drag to orbit, pinch or scroll to zoom, and Shift-drag to pan. Select its name to read the story. World view returns to the globe. The compass resets the view. Use / to search and the left and right keys to step through the voyage.')}</p>
  <small class="sep">${t('References')}</small>
  <a href="${localizedHref('/reference/')}">${t('Island wiki · Stories and characters')}</a>
  <a href="https://one-piece.com/story/index.html" target="_blank" rel="noopener">${t('Official story archive')}</a>
  <a href="https://one-piece.com/comics/73357/index.html" target="_blank" rel="noopener">${t('One Piece, volume 111')}</a>
  <a href="https://one-piecewiki.com/wiki/list-of-locations/" target="_blank" rel="noopener">${t('Location index')}</a>
  <a href="https://www.grandlinearchives.com/world/four-blues-and-the-red-line" target="_blank" rel="noopener">${t('Four Blues and Red Line geography')}</a>
  <p class="meta">${t('An unofficial tribute to Eiichiro Oda’s One Piece. Illustrations created for this atlas.')}</p></div>`)
}
function zoomBy(n,idUnderPointer=-1){
  cancelAnimationFrame(frame)
  if(!globe){z=Math.max(.55,Math.min(6,z*n));draw();return}
  if(n>1&&lock===-1){
    const id=idUnderPointer
    if(id!==-1)resetOrbit(id)
  }
  const old=z
  if(z*n>2.65&&lock===-1){
    const distance=p=>Math.hypot(wrap(x-p.x)*Math.cos(y*Math.PI/H),p.y-y)
    const nearest=places.filter(p=>!p.extra||options.extra).sort((a,b)=>distance(a)-distance(b))[0]
    resetOrbit(nearest.id)
  }
  const cap=lock>=0?Math.min(58,idealZoom(lock)*(lock===8?2.45:3.75)):3
  z=Math.max(.7,Math.min(cap,z*n))
  if(lock>=0&&n>1){
    const p=places[lock]
    const fraction=z>=3.35?1:Math.min(1,(z-old)/Math.max(.06,3.35-old)*1.6)
    x=wrap(x+wrap(p.x-x)*fraction);y+=(p.y-y)*fraction
    if(z>2.65&&selected!==lock){
      selected=lock;if(!p.extra)current=lock
      update()
    }
    if(z>3&&panelType==='story')hide()
  }
  if(n<1&&z<2.6)resetOrbit()
  if(z<3.1||n>1&&old<3.1){nav.panX=nav.panY=0}
  draw()
}
$('#plus').onclick=()=>zoomBy(1.3);$('#minus').onclick=()=>zoomBy(1/1.3)
const pointers=new Map()
let drag=false,origin,prevDistance
const distance=()=>Math.hypot(...['clientX','clientY'].map(k=>[...pointers.values()][0][k]-[...pointers.values()][1][k]))
function pick(e){
  const mesh=world?.pick(e.clientX,e.clientY)??-1
  if(mesh!==-1)return modelId(selected)===mesh?selected:mesh
  return hits.find(t=>Math.abs(t.x-e.clientX)<t.w&&Math.abs(t.y-e.clientY)<t.h)?.id??-1}
map.onpointerdown=e=>{
  cancelAnimationFrame(frame);pause()
  map.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);origin=e
  drag=pointers.size>1
  if(drag)prevDistance=distance()
}
map.onpointermove=e=>{
  const last=pointers.get(e.pointerId)
  if(!last){
    if(globe&&z>3)return
    const id=pick(e)
    if(id!==hover){hover=id;map.style.cursor=id<0?'grab':'pointer';draw()}
    return
  }
  pointers.set(e.pointerId,e)
  if(pointers.size>1){
    const now=distance()
    const pts=[...pointers.values()]
    const mid={clientX:(pts[0].clientX+pts[1].clientX)/2,clientY:(pts[0].clientY+pts[1].clientY)/2}
    zoomBy(now/Math.max(1,prevDistance),lock<0?pick(mid):-1);prevDistance=now;return
  }
  if(Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)>4)drag=true
  if(!drag)return
  hover=-1;map.style.cursor='grabbing'
  const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY
  if(globe&&z>3.1){
    if(e.shiftKey||e.buttons===2){
      nav.panX=Math.min(w*.75,Math.max(-w*.75,nav.panX-dx))
      nav.panY=Math.min(h*.75,Math.max(-h*.75,nav.panY-dy))
    }else{
      nav.yaw+=dx*.008
      nav.tilt=Math.max(.015,Math.min(1.405,nav.tilt-dy*.006))
    }
    draw();return
  }
  if(lock!==-1)resetOrbit()
  x=wrap(x-(globe?(.978*dx+.208*dy)/(r*Math.PI/1800*Math.max(.35,Math.cos(y*Math.PI/H))):dx/scale))
  y=Math.min(750,Math.max(-750,y-(globe?(.978*dy-.208*dx)/(r*Math.PI/H):dy/scale)))
  draw()
}
map.onpointerup=e=>{
  pointers.delete(e.pointerId);map.style.cursor='grab'
  if(!drag){const id=pick(e);if(globe&&z>3.1){hide();return}if(id>=0){if(globe)enter(id);else choose(id)}else hide()}
}
map.onpointercancel=e=>pointers.delete(e.pointerId)
map.oncontextmenu=e=>e.preventDefault()
map.onwheel=e=>{
  e.preventDefault()
  const n=Math.exp(Math.max(-.5,Math.min(.5,-e.deltaY*(e.ctrlKey?.009:.0022))))
  zoomBy(n,globe&&n>1&&lock<0?pick(e):-1)
}
document.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){if(panel.hidden&&globe&&z>3){leave();return}if(panel.classList.contains('expanded'))$('#expand').click();else hide();pause();return}
  if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return
  if(e.key==='/'){e.preventDefault();directory(false)}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){pause();step(e.key==='ArrowRight'?1:-1)}
  if(e.key==='+'||e.key==='=')zoomBy(1.25)
  if(e.key==='-')zoomBy(.8)
}
try{
  const memo=JSON.parse(localStorage.getItem('atlas-v2'))
  if(memo&&journey[memo.current]){
    current=selected=memo.current;globe=memo.globe;Object.assign(options,memo.options);if(reduced.matches)options.motion=false
    if(current){x=journey[current].x;y=journey[current].y}
  }
}catch{}
if(!world){$('#sphere').disabled=true;$('#sphere').title=t('WebGL unavailable in this browser')}
let ambientFrame,lastFrame=0,interval=1000/30-1
function animate(now){
  if(now-lastFrame>=interval){
    if(lastFrame)time.value+=Math.min(.1,(now-lastFrame)*.001)
    lastFrame=now
    if(now-lastDraw>17&&!panel.classList.contains('expanded'))world.tick()
    viewer.tick()
  }
  ambientFrame=requestAnimationFrame(animate)
}
function syncClock(){
  cancelAnimationFrame(ambientFrame)
  lastFrame=0
  if(world&&options.motion&&!document.hidden)ambientFrame=requestAnimationFrame(animate)
}
document.addEventListener('visibilitychange',syncClock)
reduced.addEventListener('change',()=>{
  options.motion=!reduced.matches
  const toggle=panel.querySelector('[data-key="motion"]')
  if(toggle)toggle.checked=options.motion
  syncClock()
})
window.onresize=resize;update();resize();mode(globe);syncClock()

function findAnimal(habitat){
  const {x,y}=habitat.sightings[0]
  options.wildlife=true
  hide();save();fly(x,y,globe?2.6:4.5)
}
const animalId=new URLSearchParams(location.search).get('animal')
const animal=seaLife.find(a=>a.model===animalId)
if(animal&&world)findAnimal(animal)
const deepLink=new URLSearchParams(location.search).get('place')
if(deepLink && places[deepLink]?.id===Number(deepLink))choose(Number(deepLink))

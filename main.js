import {makeWorld,texture,wrap,W,H} from './world.js'
import {createIcons,Map as MapIcon,Globe,Search,Layers,Play,Pause,SkipBack,SkipForward,Plus,Minus,LocateFixed,List,X,MapPin,BookOpen,Info} from 'lucide'
const $=q=>document.querySelector(q),icons={Map:MapIcon,Globe,Search,Layers,Play,Pause,SkipBack,SkipForward,Plus,Minus,LocateFixed,List,X,MapPin,BookOpen,Info}
createIcons({icons})
const map=$('#map'),g=map.getContext('2d'),sky=$('#sky'),bg=sky.getContext('2d')
let globe=true,x=95,y=-88,z=1,w,h,r,cx,cy,scale,dpr
import {overlay,loaded} from './overlay.js'
import {places,journey} from './places.js'
let selected=0,hover=-1,hits=[],options={route:true,names:true,regions:true,extra:true}
const img=new Image()
img.src='/sea.webp'
await img.decode()
const chart=texture(img), world=makeWorld($('#globe'),chart)
if(!world)globe=false
function resize(){
  w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio,2)
  for(const a of [map,sky]){a.width=w*dpr;a.height=h*dpr;a.getContext('2d').scale(dpr,dpr)}
  world?.resize(w,h,dpr)
  cx=w/2;cy=h*.49
  const grd=bg.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.61)
  grd.addColorStop(0,'#114165');grd.addColorStop(.55,'#09223c');grd.addColorStop(1,'#030b19')
  bg.fillStyle=grd;bg.fillRect(0,0,w,h)
  let seed=812
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<w*h/650;i++){
    bg.fillStyle='rgba(194,226,255,'+(.08+rnd()**3*.62)+')';bg.beginPath()
    bg.arc(w*rnd(),h*rnd(),.18+rnd()**3*1.1,0,Math.PI*2);bg.fill()
  }
  // A fixed azimuth ring gives the globe a nautical instrument surround.
  const radius=Math.min(w*.456,h*.385)
  bg.save();bg.translate(cx,cy);bg.lineWidth=.85
  for(const [factor,color] of [[1.088,'#99c9e22b'],[1.13,'#c8dbed18'],[1.52,'#99c9e211']]){
    bg.beginPath();bg.arc(0,0,radius*factor,0,Math.PI*2);bg.strokeStyle=color;bg.stroke()
  }
  for(let i=0;i<240;i++){
    bg.rotate(Math.PI/120);bg.strokeStyle=i%10?'#accce02e':'#f9d79e70'
    bg.beginPath();bg.moveTo(radius*1.088,0);bg.lineTo(radius*1.088+(i%10?3:10),0);bg.stroke()
  }
  bg.restore()
  draw()
}
function draw(){
  g.clearRect(0,0,w,h)
  r=Math.min(w*.456,h*.385)*z;scale=Math.max(h/H,Math.min(w/1870,h/1230))*z
  $('#globe').hidden=!globe;sky.hidden=!globe
  if(globe)world.draw(w,h,cx,cy,r,x,y)
  else {
    scale=Math.max(scale,h/H,w/W);y=Math.max(-H/2+cy/scale,Math.min(H/2-(h-cy)/scale,y))
    for(let i=-Math.ceil(w/W/scale);i<=Math.ceil(w/W/scale);i++)g.drawImage(chart,cx+(W*i-W/2-x)*scale,cy-(y+H/2)*scale,W*scale+.5,H*scale)
  }
  hits=overlay(g,{w,h,cx,cy,globe,x,y,r,scale,selected,options,hover})
}
Promise.all([document.fonts.ready,loaded]).then(draw)

let current=0,timer,frame,panelType=''
const panel=$('#panel'),pad=n=>String(n).padStart(2,'0')
function save(){
  try{localStorage.setItem('atlas-v2',JSON.stringify({globe,current,options}))}catch{}
}
function mode(b){
  if(globe!==b&&current===0&&Math.abs(x-95)<5)y=b?-88:-127
  globe=b&&!!world;z=1
  document.body.classList.toggle('chart',!globe)
  $('#sphere').setAttribute('aria-pressed',globe)
  $('#flat').setAttribute('aria-pressed',!globe)
  draw();save()
}
function fly(u,v,zoom){
  cancelAnimationFrame(frame)
  const start=performance.now(),ox=x,oy=y,oz=z,dx=wrap(u-x)
  function tick(now){
    const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-start)/650)
    const m=t*t*(3-2*t)
    x=wrap(ox+dx*m);y=oy+(v-oy)*m;z=oz+(zoom-oz)*m
    draw()
    if(t<1)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
}
function focusPlace(p){
  const narrow=w<571
  const zoom=globe?Math.max(narrow?2.45:1.85,Math.min(3,z)):Math.max(w<821?1.9:1.65,Math.min(3,z))
  fly(p.x+(w>=571&&w<1250&&!panel.hidden?(w<821?210:130):0),p.y+(narrow&&!panel.hidden?136:0),zoom)
}
function update(){
  $('#stop').innerHTML=journey[current].name+'<em>'+pad(current+1)+' / '+journey.length+'</em>'
  $('#prev').disabled=current===0;$('#next').disabled=current===journey.length-1
  $('#play').innerHTML=timer?'<i data-lucide="pause"></i>':'<i data-lucide="play"></i>'
  $('#play').title=timer?'Pause journey':'Play journey'
  $('#play').setAttribute('aria-label',$('#play').title)
  createIcons({icons});save()
}
function pause(){clearInterval(timer);timer=null;update()}
function hide(){panel.hidden=true;panelType='';panel.innerHTML=''}
function show(kind,heading,body){
  panel.hidden=false;panel.className=panelType=kind
  panel.innerHTML='<div class="top">'+heading+'<button id="close" title="Close" aria-label="Close"><i data-lucide="x"></i></button></div>'+body
  $('#close').onclick=hide
  createIcons({icons})
}
function choose(id,details=true){
  const p=places[id]
  selected=id;hover=-1
  if(!p.extra)current=id
  if(details){
    show('story','<h2>'+p.name+'</h2>',`<div class="detail">
    ${p.art?'<img alt="" src="/'+p.art+'.webp">':''}
    <small>${p.region}${p.extra?'':' · Stop '+pad(id+1)}</small>
    <p>${p.story}</p>${p.hint?'<p class="meta">'+p.hint+'</p>':''}
    <button class="surface" id="all"><i data-lucide="book-open"></i>${p.extra?'Browse locations':'Journey log'}</button></div>`)
    $('#all').onclick=()=>directory(!p.extra)
  }else hide()
  update();focusPlace(p)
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
$('#home').onclick=()=>{pause();focusPlace(places[selected])}
$('#compass').onclick=()=>{pause();hide();fly(95,globe?-88:-127,1)}
$('#flat').onclick=()=>{pause();hide();mode(false)}
$('#sphere').onclick=()=>{pause();hide();mode(true)}
function directory(route){
  pause()
  if(panelType===(route?'route':'search'))return hide()
  show(route?'route':'search',route?'<h2>Journey log</h2>':'<i data-lucide="search"></i><input id="query" placeholder="Search islands or seas" aria-label="Search islands or seas" autocomplete="off">','<div class="scroll"></div>')
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/seven/g,'7').replace(/elbaph/g,'elbaf')
  function populate(q=''){
    if(['laughtale','raftel','allblue'].includes(norm(q))){
      $('.scroll').innerHTML='<div class="detail"><small>Location unknown</small><h3>'+(norm(q)==='allblue'?'All Blue':'Laugh Tale')+'</h3><p>'+(norm(q)==='allblue'?'Sanji dreams of a sea where fish from all four Blues meet. Its position has yet to be confirmed.':'The final island has no confirmed coordinates. The Straw Hats need the four Road Poneglyphs to chart its position.')+'</p></div>'
      return
    }
    const filtered=(route?journey:places).filter(p=>norm([p.name,p.hint,p.region,p.story].join(' ')).includes(norm(q)))
    if(q)filtered.sort((a,b)=>Number(norm(b.name).includes(norm(q)))-Number(norm(a.name).includes(norm(q))))
    $('.scroll').innerHTML=filtered.map(p=>`<button data-id="${p.id}" aria-current="${p.id===selected}">${route?'<span class="no">'+pad(p.id+1)+'</span>':''}${p.art?'<img src="/'+p.art+'.webp" alt="">':'<span class="symbol"><i data-lucide="map-pin"></i></span>'}<span>${p.name}<small>${p.region}</small></span></button>`).join('')||'<p style="padding:0 12px">No matches. Try an island, sea or crew member.</p>'
    createIcons({icons})
    $('.scroll').onclick=e=>{const el=e.target.closest('button');if(el)choose(+el.dataset.id)}
  }
  populate()
  if(!route){
    $('#query').focus();$('#query').oninput=e=>populate(e.target.value)
    $('#query').onkeydown=e=>{if(e.key==='Enter')$('.scroll button')?.click()}
  }else $('.scroll button[aria-current="true"]')?.scrollIntoView({block:'center'})
}
$('#search').onclick=()=>directory(false)
$('#list').onclick=()=>directory(true)
$('#layers').onclick=()=>{
  if(panelType==='layers')return hide()
  pause()
  show('layers','<h2>Map layers</h2>','<div class="detail">'+Object.entries({route:'Straw Hat route',names:'Location names',regions:'Seas and regions',extra:'Other islands'}).map(([k,v])=>'<label>'+v+'<input type="checkbox" data-key="'+k+'" '+(options[k]?'checked':'')+'></label>').join('')+'<button class="surface" id="about"><i data-lucide="info"></i>About this atlas</button></div>')
  panel.querySelectorAll('input').forEach(el=>el.onchange=()=>{options[el.dataset.key]=el.checked;save();draw()})
  $('#about').onclick=()=>$('#brand').click()
}
$('#brand').onclick=()=>{
  if(panelType==='about')return hide()
  pause()
  show('about','<h2>Straw Hat Atlas</h2>',`<div class="detail"><small>One Piece fan tribute</small>
  <p>Follow 35 stops from Foosha Village to Elbaf. The log includes story spoilers and follows Luffy when the crew splits up.</p>
  <h3>Reading the chart</h3>
  <p>The Red Line divides the Grand Line at Reverse Mountain and again at Mary Geoise. Fish-Man Island sits beneath that second crossing. The turquoise bands are the Calm Belts.</p>
  <p>This fan reconstruction uses illustrated landmarks. Positions, scale and sailing paths are approximate. Laugh Tale’s location remains unknown.</p>
  <h3>Navigation</h3><p>Drag to explore, scroll or pinch to zoom, and select an island for its story. The compass resets the view. Use / to search and the left and right keys to step through the voyage.</p>
  <small class="sep">References</small>
  <a href="https://one-piece.com/story/index.html" target="_blank" rel="noopener">Official story archive</a>
  <a href="https://one-piece.com/comics/73357/index.html" target="_blank" rel="noopener">One Piece, volume 111</a>
  <a href="https://one-piecewiki.com/wiki/list-of-locations/" target="_blank" rel="noopener">Location index</a>
  <a href="https://www.grandlinearchives.com/world/four-blues-and-the-red-line" target="_blank" rel="noopener">Four Blues and Red Line geography</a>
  <p class="meta">An unofficial tribute to Eiichiro Oda’s One Piece. Illustrations created for this atlas.</p></div>`)
}
function zoomBy(n){
  cancelAnimationFrame(frame)
  z=Math.max(globe?.7:.55,Math.min(6,z*n));draw()
}
$('#plus').onclick=()=>zoomBy(1.3);$('#minus').onclick=()=>zoomBy(1/1.3)
const pointers=new Map()
let drag=false,origin,prevDistance
const distance=()=>Math.hypot(...['clientX','clientY'].map(k=>[...pointers.values()][0][k]-[...pointers.values()][1][k]))
function pick(e){return hits.find(t=>Math.abs(t.x-e.clientX)<t.w&&Math.abs(t.y-e.clientY)<t.h)?.id??-1}
map.onpointerdown=e=>{
  cancelAnimationFrame(frame);pause()
  map.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);origin=e
  drag=pointers.size>1
  if(drag)prevDistance=distance()
}
map.onpointermove=e=>{
  const last=pointers.get(e.pointerId)
  if(!last){
    const id=pick(e)
    if(id!==hover){hover=id;map.style.cursor=id<0?'grab':'pointer';draw()}
    return
  }
  pointers.set(e.pointerId,e)
  if(pointers.size>1){
    const now=distance();zoomBy(now/Math.max(1,prevDistance));prevDistance=now;return
  }
  if(Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)>4)drag=true
  if(!drag)return
  hover=-1;map.style.cursor='grabbing'
  const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY
  x=wrap(x-(globe?(.978*dx+.208*dy)/(r*Math.PI/1800*Math.max(.35,Math.cos(y*Math.PI/H))):dx/scale))
  y=Math.min(750,Math.max(-750,y-(globe?(.978*dy-.208*dx)/(r*Math.PI/H):dy/scale)))
  draw()
}
map.onpointerup=e=>{
  pointers.delete(e.pointerId);map.style.cursor='grab'
  if(!drag){const id=pick(e);if(id>=0)choose(id);else hide()}
}
map.onpointercancel=e=>pointers.delete(e.pointerId)
map.onwheel=e=>{e.preventDefault();zoomBy(Math.exp(-e.deltaY*(e.ctrlKey?.009:.0016)))}
document.onkeydown=e=>{
  if(e.key==='Escape'){hide();pause();return}
  if(e.target.tagName==='INPUT'||e.metaKey||e.ctrlKey||e.altKey)return
  if(e.key==='/'){e.preventDefault();directory(false)}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){pause();step(e.key==='ArrowRight'?1:-1)}
  if(e.key==='+'||e.key==='=')zoomBy(1.25)
  if(e.key==='-')zoomBy(.8)
}
try{
  const memo=JSON.parse(localStorage.getItem('atlas-v2'))
  if(memo&&journey[memo.current]){
    current=selected=memo.current;globe=memo.globe;Object.assign(options,memo.options)
    if(current){x=journey[current].x;y=journey[current].y}
  }
}catch{}
if(!world){$('#sphere').disabled=true;$('#sphere').title='WebGL unavailable in this browser'}
window.onresize=resize;update();resize();mode(globe)


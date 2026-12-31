import * as mobile from './features/mobile/preview.js'
import {reveal,refreshView,zoomSteps} from './ui/motion.js'
import {showLocation} from './features/atlas/location.js'
import {createPanel} from './features/atlas/panel'
import {showLayers} from './features/atlas/layers'
import {bindDebugMenu} from './features/atlas/debug'
import {showAbout} from './features/atlas/about.js'
import {showDirectory} from './features/atlas/directory'
import {showLandmark} from './features/atlas/landmark'
import {framingZoom,landmarkForId,landmarksByView} from './scene/landmark-view.js'
import {globeRotation} from './features/atlas/rotation.js'
import {bindJourneyScrubber} from './features/atlas/journey-scrubber.js'
import {bindGestures} from './features/atlas/gestures.js'
import {makeWorld,wrap,W,H} from './scene/world.js'
import {createIcons,Map as MapIcon,Globe,Search,Layers,Play,Pause,SkipBack,SkipForward,Plus,Minus,LocateFixed,List,X,MapPin,BookOpen,Box,Info,Maximize2,Minimize2,RotateCcw,Languages} from 'lucide'
import {modelId} from './scene/models.js'
import {inspector} from './ui/viewer.js'
import {drawSky} from './ui/sky.js'
import {overlay} from './ui/overlay.js'
import {merryStart,sunnyStart,vesselName} from './data/crew.js'
import {seaLife} from './data/wildlife.js'
import {places,journey} from './data/places.js'
import {itemName,characterName,loadContent,localizedHref,localizePage,placeName,t} from './i18n/index.js'
import {playbackAt,playbackShipScale,routeFraming,sceneKey} from './data/playback.js'
import {scenePicker,sceneTitle} from './features/atlas/scene-picker.js'
import {routeTrack} from './scene/route-track.js'
import {mountainRun,ridgeGeometry} from './scene/ridge.js'
import {time} from './scene/tide.js'

type Place = typeof places[number]
type Ship = { name: string; crewStop?: number }
type Point = Pick<MouseEvent, 'clientX' | 'clientY'>
type Hit = { x:number; y:number; w:number; h:number; id:number; pinY?:number }


await loadContent()
export function mount(initialLoad=false){
  const $=<T extends HTMLElement=HTMLElement>(q:string)=>document.querySelector<T>(q)!
  const icons={Map:MapIcon,Globe,Search,Layers,Play,Pause,SkipBack,SkipForward,Plus,Minus,LocateFixed,List,X,MapPin,BookOpen,Box,Info,Maximize2,Minimize2,RotateCcw,Languages}
  createIcons({icons})
  const map=$<HTMLCanvasElement>('#map'),g=map.getContext('2d')!,sky=$<HTMLCanvasElement>('#sky'),bg=sky.getContext('2d')!
  let globe=true,x=95,y=-88,z=1,w:number,h:number,r:number,cx:number,cy:number,scale:number,dpr:number,baseRadius:number

  localizePage(()=>{
    const url=new URL(location.href)
    if(landmark)url.searchParams.delete('place')
    else if(started||panel.classList.contains('story')||places[selected].extra)url.searchParams.set('place',String(selected))
    else url.searchParams.delete('place')
    return url
  })
  $<HTMLAnchorElement>('.atlas-link').href=localizedHref('/')
  $<HTMLAnchorElement>('#models-link').href=localizedHref('/models/')
  const nav={target:-1,landingZoom:5.2,zoom:1,yaw:.38,tilt:.97,panX:0,panY:0,landmarkLift:undefined as number|undefined}
  let landmark:typeof landmarksByView[number]|undefined
  let lock=-1
  function resetOrbit(target=-1){
    lock=target;Object.assign(nav,{target,yaw:target===8?.83:.38,tilt:target===8?.5:.97,panX:0,panY:0})
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let selected=0,hover=-1,hits:Hit[]=[],options={safe:false,route:true,names:true,regions:true,extra:true,wildlife:true,motion:!reduced.matches,acceleration:true,tips:false,debug:false}
  const mapShip=$<HTMLButtonElement>('#mapShip'),travel=$<HTMLDialogElement>('#travel')
  const globeCanvas=$<HTMLCanvasElement>('#globe')
  const world=makeWorld(globeCanvas,mapShip,createButton),viewer=inspector(undefined,world?.retainIsland)
  let canvasFrames=0
  const debug=bindDebugMenu($('#debug'),world?globeCanvas:map,()=>world?.frames??canvasFrames,()=>world?.renderStats)
  if(!world)globe=false
  function resize(){
    w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio,2)
    for(const a of [map,sky]){a.width=w*dpr;a.height=h*dpr;a.getContext('2d')!.scale(dpr,dpr)}
    world?.resize(w,h,dpr)
    cx=w/2;cy=h*.49
    // Keep the compass ring clear of the header and journey controls.
    const availableRadius=Math.min(cy-$('header').offsetHeight,$('#dock').getBoundingClientRect().top-cy)
    baseRadius=Math.max(1,Math.min(w*.425,(availableRadius-12)/1.15))
    drawSky(bg,w,h,cx,cy,baseRadius)
    if(timer||suspended)frameRoute()
    draw()
  }
  let lastDraw=0,inputFrame=0
  // Apply every pointer delta, but only draw the latest camera pose once
  // per refresh. Leave room for touch input while the GPU is busy.
  function scheduleInput(){
    if(inputFrame)return
    inputFrame=requestAnimationFrame(()=>{
      inputFrame=0
      if(world?.busy()){scheduleInput();return}
      draw()
    })
  }
  function draw(){
    if(inputFrame){cancelAnimationFrame(inputFrame);inputFrame=0}
    lastDraw=performance.now()
    // The full-size transparent label layer is already empty inside an island.
    const inside=world&&globe&&z>=3.1&&nav.zoom>=3.1
    if(!inside&&(!timer||!world||!previous))g.clearRect(0,0,w,h)
    r=baseRadius*z;scale=w/W*z
    if(timer||suspended){
      // Keep playback magnification independent of manual island inspection.
      const pixelsPerUnit=routeScale*(1-.55*wide)
      r=536*pixelsPerUnit
      scale=pixelsPerUnit
    }
    if(sky.hidden===globe)sky.hidden=!globe
    sky.style.opacity=String(Math.min(1,Math.max(0,(4.68-z)/1.62)))
    if(!globe&&!timer&&!suspended){
      const limit=Math.max(0,(H-h/scale)/2)
      y=Math.max(-limit,Math.min(limit,y))
      if(z<=1)x=0
    }
    const approaching=globe&&nav.target>=0&&z>nav.zoom&&z<3.1
    nav.zoom=z
    if(globe&&world&&nav.target>=0&&!landmark)nav.landingZoom=idealZoom(nav.target)
    const local=globe&&z>3.1&&(nav.target>=0||!!landmark)
    if($('#local').hidden===local)$('#local').hidden=!local
    if(local){
      const name=landmark?t(landmark.name):placeName(places[nav.target])
      if($('#placeName').textContent!==name){$('#placeName').textContent=name;reveal($('#placeName'))}
    }
    if(world)world.draw(w,h,cx,cy,r,x,y,globe,scale,options,selected,nav)
    else {
      canvasFrames++
      g.fillStyle='#13507a';g.fillRect(0,0,w,h)
      g.lineWidth=scale*126;g.strokeStyle='#c45233'
      for(const lon of [0,1800]){
        const dx=cx+wrap(lon-x)*scale
        g.beginPath();g.moveTo(dx,0);g.lineTo(dx,h);g.stroke()
      }
    }
    drawLabels()
    if(approaching&&panel.hidden&&!timer&&!suspended)world?.prepareIsland(nav.target)
    if(!world&&(timer||suspended)){
      const icon=$<HTMLImageElement>('#ship img')
      if(icon.naturalWidth&&current!==17&&(current<21||current>=26)){
        const radius=unit*playbackShipScale
        g.drawImage(icon,cx-radius,cy-radius,2*radius,2*radius)
      }else{
        g.fillStyle='#ffcb59'
        g.strokeStyle='#132937'
        g.lineWidth=3
        g.beginPath();g.arc(cx,cy,9,0,Math.PI*2);g.fill();g.stroke()
      }
    }
  }
  let exclusions:number[][]=[]
  function measureTools(){
    if(!map.isConnected)return
    $('#atlas').style.setProperty('--dock-height',$('#dock').offsetHeight+'px')
    exclusions=[...document.querySelectorAll<HTMLElement>('header,#dock,#panel,#zoom,#modes,#layers,#compass,#local,#debug')]
      .filter(el=>!el.hidden&&el.offsetWidth).map(el=>{
        const {left,top,right,bottom}=el.getBoundingClientRect()
        return [left-5,top-5,right+5,bottom+5]
      })
    refreshLabels()
  }
  function drawLabels(){
    if((timer||suspended)&&world||globe&&z>=3.1){hits=[];return}
    g.globalAlpha=globe?Math.min(1,(3.1-z)/.6):1
    hits=overlay(g,{w,h,cx,cy,globe,x,y,r,scale,selected,current,options,hover,landmark,webgl:!!world,riverLift:world?.riverLift,hiddenStop,exclusions})
    g.globalAlpha=1
  }
  function refreshLabels(){
    if(!world)return draw()
    g.clearRect(0,0,w,h)
    drawLabels()
  }


  let current=0,bookmark=0,started=false,suspended=false,timer:number|null=null,frame=0
  const panel=$('#panel'),pad=(n:number)=>String(n).padStart(2,'0')
  const last=journey.length-1
  const hiddenStop=(p:Place)=>options.safe&&(p.extra||p.id>bookmark)
  function save(){
    try{localStorage.setItem('atlas-v2',JSON.stringify({globe,current,bookmark,started,options}))}catch{}
  }
  function record(id:number,replace=false){
    const url=new URL(location.href)
    url.searchParams.delete('landmark')
    if(url.searchParams.get('place')===String(id)&&!url.searchParams.has('scene'))return
    url.searchParams.delete('scene')
    url.searchParams.delete('animal')
    url.searchParams.set('place',String(id))
    history[replace?'replaceState':'pushState'](history.state,'',url)
  }
  function mark(id:number){
    bookmark=id
    started=true
  }
  function revealNext(){
    pause()
    const id=bookmark+1
    if(id>last)return
    show('gate','<h2>'+t('Next stop')+'</h2>',`<div class="detail"><small id="chapters"></small>
      <button class="gold" id="revealStop">${t('Reveal stop')} ${pad(id+1)}</button></div>`)
    const chapters=$('#chapters')
    Promise.all([import('./data/lore.js'),import('./ui/lore.js')]).then(([{lore},{readingLabel}])=>{
      chapters.textContent=readingLabel(lore[journey[id].name as keyof typeof lore].reading)
    })
    $('#revealStop').onclick=()=>choose(id,{advance:true})
  }
  function mode(b:boolean,initial=false){
    clearLandmark()
    zoomButtons.cancel()
    if(!globe&&b&&z<=1){x=current?places[current].x:95;y=current?places[current].y:-88}
    cancelAnimationFrame(frame);frame=0;resetOrbit();globe=b&&!!world;z=1
    // On a portrait screen start with the current sea in view. Zoom out
    // or use the compass for the centered full sheet at any screen size.
    if(!globe&&innerHeight>innerWidth){
      z=Math.min(3.2,innerHeight/innerWidth*1.41)
      x=current?places[current].x:Math.max(930,places[0].x-W*.405/z)
    }
    document.body.classList.toggle('chart',!globe)
    $<HTMLButtonElement>('#sphere').setAttribute('aria-pressed',String(globe))
    $('#flat').setAttribute('aria-pressed',String(!globe))
    if(world)refreshView($('#globe'))
    if(!initial||!world)refreshView(map)
    if(!initial)draw()
    save()
  }
  function fly(u:number,v:number,zoom:number,arrive?:()=>void){
    zoomButtons.cancel()
    cancelAnimationFrame(frame);frame=0
    const ox=x,oy=y,oz=z,dx=wrap(u-x)
    const diving=zoom>3&&globe
    const rising=oz>3&&!diving
    const duration=diving?1180:rising?930:650
    // A slow first upload must not skip the middle of the camera path.
    let last=performance.now(),elapsed=0
    function tick(now:number){
      elapsed+=Math.max(0,Math.min(34,now-last))
      last=now
      const t=reduced.matches?1:Math.min(1,elapsed/duration)
      const m=t*t*(3-2*t)
      const q=diving?Math.min(1,t/.65):rising?Math.max(0,(t-.41)/.59):t
      const travel=q*q*(3-2*q)
      x=wrap(ox+dx*travel);y=oy+(v-oy)*travel;z=oz*(zoom/oz)**m
      if(t===1&&!diving)resetOrbit()
      if(t===1||!world?.busy())draw()
      if(t<1)frame=requestAnimationFrame(tick)
      else {frame=0;arrive?.()}
    }
    frame=requestAnimationFrame(tick)
  }
  function enter(id:number){
    if(!world||hiddenStop(places[id]))return
    clearLandmark(false)
    record(id)
    pause();hide()
    if(!globe)mode(true)
    selected=id;hover=-1
    const p=places[id]
    if(!p.extra)current=id
    update()
    resetOrbit(id)
    fly(p.x,p.y,idealZoom(id))
  }
  function idealZoom(id:number){
    const extent=Math.min(w,h)/baseRadius
    const fill=id===8?.326:id===34?.218:.26
    return Math.min(24,Math.max(4.85,extent*fill/world!.radius(id)))
  }
  function leave(){
    hide();pause()
    clearLandmark()
    fly(x,y,1.25)
  }
  $('#backMap').onclick=leave
  $('#placeName').onclick=()=>landmark?landmarkDetails():choose(nav.target)
  function clearLandmark(remove=true){
    if(!landmark)return
    landmark=undefined
    nav.landmarkLift=undefined
    resetOrbit()
    if(remove){
      const url=new URL(location.href)
      url.searchParams.delete('landmark')
      history.replaceState(history.state,'',url)
    }
  }
  function landmarkDetails(){
    if(!landmark||options.safe)return
    showLandmark(landmark,{show,choose,play:playScene,search:q=>directory(false,q)})
  }
  function locate(id:number,restore=false){
    const p=landmarkForId(id)
    if(!p||options.safe)return
    pause();hide();rotation.reset()
    if(!options.extra){options.extra=true;save()}
    landmark=p;hover=-1
    const view=globe?p.globe:p.chart
    const zoom=framingZoom(view,w,h,baseRadius,globe)
    resetOrbit(globe?view.parent:-1)
    Object.assign(nav,{landmarkLift:view.lift,yaw:view.yaw,tilt:view.tilt,landingZoom:zoom})
    if(!restore){
      const url=new URL(location.href)
      for(const key of ['place','scene','animal'])url.searchParams.delete(key)
      url.searchParams.set('landmark',p.key)
      if(url.href!==location.href)history.pushState(history.state,'',url)
    }
    fly(view.x,view.y,zoom)
  }
  function focusPlace(p:Pick<Place,"x"|"y">,zoomOverride?:number){
    clearLandmark()
    const narrow=w<=650
    const zoom=zoomOverride??(globe?Math.max(narrow?2.45:1.85,Math.min(3,z)):Math.max(w<821?6:3,Math.min(9,z)))
    const sheet=narrow&&!panel.hidden
    const lift=sheet?Math.max(0,cy-(panel.getBoundingClientRect().top+92)/2):0
    const dy=globe?Math.asin(Math.min(.78,lift/(baseRadius*zoom)))*H/Math.PI:lift/(scale*zoom/z)
    const shift=w>650&&w<1250&&!panel.hidden?(w<821?210:130):0
    fly(p.x+shift,p.y+dy,zoom)
  }
  const scrubber=bindJourneyScrubber($('#dock'),{
    pause,options,hiddenStop,
    visit:(id:number)=>hiddenStop(journey[id])?revealNext():choose(id,{advance:true})
  })
  function update(withShip=true){
    if(withShip)world?.sail(journey[current])
    const icon=$<HTMLImageElement>('#ship img')
    const src=current<merryStart?'/icons/flag.svg':current<sunnyStart?'/icons/ship-going-merry.webp':'/icons/ship-thousand-sunny.webp'
    if(icon.getAttribute('src')!==src){icon.src=src;refreshView(icon)}
    for(const button of [mapShip,$('#ship')]){
      button.title=itemName(vesselName(current))+' · '+t('Travel summary')
      button.setAttribute('aria-label',button.title)
    }
    const name=placeName(journey[bookmark])
    if($('#stop').textContent!==name)reveal($('#log > span'))
    $<HTMLAnchorElement>('#references').href=localizedHref('/reference/'+(options.safe?'?through='+bookmark:'')+'#'+selected)
    const end=current===last
    const detour=current!==bookmark||!!places[selected].extra
    $('#action').textContent=t(detour?'Resume':end?'Latest mapped stop':started?'Continue':'Start here')
    $('#stop').textContent=name
    $('#dock').classList.toggle('start',!started||detour)
    $<HTMLButtonElement>('#prev').title=current?t('Previous stop')+' · '+placeName(journey[current-1]):t('Previous stop')
    $<HTMLButtonElement>('#prev').setAttribute('aria-label',$<HTMLButtonElement>('#prev').title)
    $('#progress').textContent=pad(bookmark+1)+' / '+journey.length
    $('#log').title=t(detour?'Resume':started?'Continue':'Start here')+' · '+placeName(journey[bookmark])
    $<HTMLButtonElement>('#prev').disabled=current===0
    $<HTMLButtonElement>('#next').disabled=end
    const next=end?t('Final stop'):hiddenStop(journey[current+1])?t('Next stop'):placeName(journey[current+1])
    if($('#destination').textContent!==next)reveal($('#destination'))
    $('#destination').textContent=next
    $<HTMLButtonElement>('#next').setAttribute('aria-label',t('Next stop')+' · '+next)
    const play=t(timer?'Pause journey':end?'Replay from Foosha':'Watch route')
    $('#play').hidden=!!options.safe
    if($('#play').title!==play)reveal($('#play'))
    $('#play').innerHTML=`<i data-lucide="${timer?'pause':'play'}"></i><span>${play}</span>`
    $('#play').title=play
    $('#play').setAttribute('aria-label',play)
    $('#list span').textContent=t(end?'Review journey':'Journey log')
    $('#dock').classList.toggle('watching',!!timer)
    scrubber.sync(bookmark)
    createIcons({icons});save()
  }
  function pause(){
    if(!timer&&!suspended)return
    if(timer)cancelAnimationFrame(timer)
    suspended=false
    timer=null
    world?.stopTracking()
    panel.classList.remove('watch')
    viewer.reveal()
    panel.querySelector('.route-cue')?.remove()
    showScene?.(-1)
    cx=w/2;cy=h*.49
    update();draw()
  }
  function createButton(ship:Ship,place:Place){
    const button=document.createElement('button')
    button.className='harbor-ship'
    button.hidden=true
    button.setAttribute('aria-haspopup','dialog')
    button.setAttribute('aria-controls','travel')
    button.setAttribute('aria-label',itemName(ship.name)+' · '+t('Deck crew'))
    bindShip(button,()=>selectLocal(ship,place))
    mapShip.after(button)
    return button
  }
  const shipViewer=world?inspector():null
  async function selectLocal(ship:Ship,place:Place){
    if(ship.crewStop!=null)return selectShip(true)
    pause()
    const {openFleet}=await import('./ui/travel.js')
    if(!map.isConnected||travel.open||selected!==place.id)return
    openFleet(travel,ship,place,shipViewer,(name:string)=>{
      travel.close()
      directory(false,name)
    })
  }
  let openTravel:typeof import("./ui/travel.js").openTravel | undefined
  async function selectShip(arrival=false){
    if(panel.contains(document.activeElement))$('#ship').focus({preventScroll:true})
    pause();hide()
    hover=-1
    if(world)focusPlace(world.port)
    const stop=current
    openTravel??=(await import('./ui/travel.js')).openTravel
    if(map.isConnected&&current===stop&&panel.hidden&&!travel.open)openTravel(travel,stop,shipViewer,options,arrival===true)
  }
  $('#ship').onclick=()=>selectShip()
  const {show,hide,close:closePanel}=createPanel(panel,viewer,icons)
  function choose(id:number,{advance=false,replace=false,restore=false,reading=false,watch=false}={}){
    clearLandmark(false)
    const p=places[id]
    if(!p.extra&&advance)mark(id)
    if(hiddenStop(p))return revealNext()
    selected=id;hover=-1
    if(!p.extra)current=id
    if(!restore)record(id,replace)
    const trip=world&&!p.extra?world.sail(p):null
    showLocation(p,{panel,show,world,trip,pad,enter,selectShip,selectLocal,options,viewer,pause,directory,
      reading,watch:watch&&!!timer,detour:current!==bookmark,commit:()=>choose(id,{advance:true})})
    showScene=options.safe||p.extra?undefined:scenePicker(panel,playbackAt(id),(i:number)=>playScene(id,i))
    update()
    if(watch)return
    if(globe&&nav.target===p.id&&z>3.1)return
    focusPlace(p)
  }
  function step(n:number){
    const id=current+n
    if(!journey[id]){pause();return}
    if(hiddenStop(journey[id]))return revealNext()
    choose(id,{advance:true,reading:panel.classList.contains('reading-story')})
  }
  // The camera and ship sample one distance-based course. Only commit the
  // next stop after the crossing so the outward crew and vessel stay aboard.
  let beats=playbackAt(0),index=0,elapsed=0,previous=0,unit=1,routeScale=1,wide=0
  let showScene:ReturnType<typeof scenePicker>|undefined
  let fallback:ReturnType<typeof routeTrack>|undefined,river:ReturnType<typeof mountainRun>|undefined
  function startBeat(){
    const beat=beats[index]
    if(!world)fallback=routeTrack(beat,false,()=>river??=mountainRun(ridgeGeometry('flat'),true))
    elapsed=0;previous=0
    const cue=document.createElement('p')
    panel.querySelector('.route-cue')?.remove()
    cue.className='route-cue'
    cue.dataset.event=beat.kind
    cue.setAttribute('role','status')
    if(beat.kind==='fight'){
      const matchup=document.createElement('strong')
      matchup.textContent=characterName(beat.hero)+'  ×  '+characterName(beat.opponent)
      cue.append(matchup,t(beat.label))
    }else if(beat.kind==='sail'){
      cue.textContent=sceneTitle(beat)
    }else cue.textContent=t(beat.label)
    panel.querySelector('.detail')?.prepend(cue)
    showScene?.(index)
    const url=new URL(location.href)
    url.searchParams.set('scene',sceneKey(beat))
    history.replaceState(history.state,'',url)
    frameRoute()
  }
  function frameRoute(){
    const sheet=w<=650
    const right=sheet?w:Math.max(w*.45,panel.offsetLeft)
    const top=$('#modes').getBoundingClientRect().bottom
    const bottom=sheet?panel.offsetTop:$('#dock').getBoundingClientRect().top
    cx=right*.5;cy=(top+bottom)*.5
    routeScale=Math.max(1.7,Math.min(6.6,right/161,(bottom-top)/99))
    unit=Math.max(16,Math.min(70,right/8.4,(bottom-top)/5.5))
  }
  function visit(id:number,start=0){
    // Keep an inspected landmark in history when it launches a scene.
    // Advancing the journey should then replace only the playing scene.
    choose(id,{advance:true,replace:!landmark,watch:true})
    beats=playbackAt(id)
    index=start
    startBeat()
  }
  function playScene(id:number,start=0){
    if(options.safe)return
    if(timer&&current===id){
      index=start
      startBeat()
    }else{
      suspended=false
      cancelAnimationFrame(frame);frame=0;zoomButtons.cancel();rotation.reset();resetOrbit()
      wide=0
      z=globe?2.65:Math.min(9,Math.max(3,3900/w))
      timer=requestAnimationFrame(playFrame)
      visit(id,start)
    }
  }
  function playFrame(now:number){
    if(!timer)return
    const delta=previous?Math.min(125,Math.max(0,now-previous)):0
    // A slightly early 60 Hz callback is still a usable frame.
    if(previous&&delta<11){timer=requestAnimationFrame(playFrame);return}
    if(options.motion)time.value+=delta*.001
    elapsed+=delta
    if(elapsed>=beats[index].duration){
      if(++index<beats.length)startBeat()
      else if(current===last){pause();return}
      else visit(current+1)
    }
    const beat=beats[index]
    const p=options.motion?elapsed/beat.duration:.5
    wide=routeFraming(beats,index,p)
    const point=world?.follow(beat,p,unit,wide,globe)??fallback!.at(p)
    x=wrap(point.x);y=point.y
    if(options.motion||!previous)draw()
    previous=now
    timer=requestAnimationFrame(playFrame)
  }
  $('#play').onclick=()=>{
    if(timer){
      cancelAnimationFrame(timer)
      timer=null
      suspended=true
      panel.classList.remove('watch')
      viewer.reveal()
      update()
      return
    }
    if(options.safe)return
    if(suspended){
      suspended=false
      panel.classList.add('watch')
      previous=0
      timer=requestAnimationFrame(playFrame)
      update();frameRoute()
      return
    }
    playScene(current===last?0:current)
  }
  const stopUnlessPicker=(event:Event)=>{
    if(!(event.target instanceof Element&&event.target.closest('.scene-picker')))pause()
  }
  panel.addEventListener('click',stopUnlessPicker,true)
  panel.addEventListener('keydown',stopUnlessPicker)
  panel.addEventListener('wheel',stopUnlessPicker,{passive:true})
  $<HTMLButtonElement>('#prev').onclick=()=>{pause();step(-1)}
  $<HTMLButtonElement>('#next').onclick=()=>{pause();step(1)}
  $('#log').onclick=()=>{pause();choose(bookmark,{advance:true})}
  $('#home').onclick=()=>{pause();if(landmark)locate(landmark.id);else if(globe&&z>3)enter(selected);else focusPlace(places[selected])}
  $('#compass').onclick=()=>{pause();hide();clearLandmark();fly(globe?95:0,globe?-88:0,1)}
  $('#flat').onclick=()=>{pause();hide();mode(false)}
  $<HTMLButtonElement>('#sphere').onclick=()=>{pause();hide();mode(true)}
  function directory(route:boolean,initial=''){
    pause()
    if(panel.classList.contains(route?'route':'search'))return closePanel()
    showDirectory(route,initial,{show,selected,pad,icons,bookmark,hiddenStop,locate:options.safe?undefined:locate,choose:id=>choose(id,{advance:route})})
  }
  $('#search').onclick=()=>directory(false)
  $('#list').onclick=()=>directory(true)
  $('#layers').onclick=()=>{
    if(panel.classList.contains('layers'))return closePanel()
    pause()
    showLayers({world,show,options,findAnimal,onChange(key){
      if(key==='debug'||key==='tips'){
        save()
        if(key==='debug')debug(options.debug)
        return
      }
      if(landmark&&(options.safe||!options.extra)){
        clearLandmark()
        focusPlace(places[bookmark],globe?1.85:3)
      }
      if(hiddenStop(places[selected])){
        selected=current=bookmark
        record(bookmark,true);focusPlace(journey[bookmark])
      }
      update();draw();syncClock()
    },about:()=>$('#brand').click()})
  }
  $('#shortcuts').onclick=()=>{
    if(panel.classList.contains('shortcuts'))return closePanel()
    pause()
    show('shortcuts','<h2>'+t('Controls')+'</h2>',
      '<div class="detail"><p><kbd>/</kbd> '+t('Islands & people')+'</p><p><kbd>←</kbd> '+t('Previous stop')+
      ' · <kbd>→</kbd> '+t('Next stop')+'</p><p>'+t('Reset view')+' · '+t('Center on selected island')+
      '</p><p>'+t('Select an island on the globe or scroll over it to fly in. Drag to orbit, pinch or scroll to zoom, and Shift-drag to pan. Select its name to read the story. World view returns to the globe. The compass resets the view. Use / to search and the left and right keys to step through the voyage.')+'</p></div>')
  }
  $('#brand').onclick=()=>{
    if(panel.classList.contains('about'))return closePanel()
    pause()
    showAbout(show)
  }
  function zoomBy(n:number,idUnderPointer=-1,paint=draw){
    pause()
    cancelAnimationFrame(frame);frame=0
    if(landmark){
      z=Math.min(globe?58:16,Math.max(globe?.7:1,z*n))
      if(z<(globe?3.1:2))clearLandmark()
      paint();return
    }
    if(!globe){z=Math.max(1,Math.min(16,z*n));paint();return}
    if(idUnderPointer>=places.length){
      if(z*n>2.65)return locate(idUnderPointer)
      idUnderPointer=-1
    }
    if(n>1&&lock===-1){
      const id=idUnderPointer
      if(id!==-1)resetOrbit(id)
    }
    const old=z
    if(z*n>2.65&&lock===-1){
      const distance=(p:Place)=>Math.hypot(wrap(x-p.x)*Math.cos(y*Math.PI/H),p.y-y)
      const nearest=places.filter(p=>!hiddenStop(p)&&(!p.extra||options.extra)).sort((a,b)=>distance(a)-distance(b))[0]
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
        record(lock,true)
        update()
      }
      if(z>3&&panel.classList.contains('story'))hide()
    }
    if(n<1&&z<2.6)resetOrbit()
    if(z<3.1||n>1&&old<3.1){nav.panX=nav.panY=0}
    paint()
  }
  const zoomButtons=zoomSteps(zoomBy)
  $('#plus').onclick=()=>zoomButtons.step(1.3)
  $('#minus').onclick=()=>zoomButtons.step(1/1.3)
  function pick(e:Point){
    const label=hits.find(t=>Math.abs(t.x-e.clientX)<t.w&&Math.abs(t.y-e.clientY)<t.h)
    if(label&&label.id>=places.length)return label.id
    const mesh=world?.pick(e.clientX,e.clientY)??-1
    if(mesh!==-1)return modelId(selected)===mesh?selected:mesh
    return label?.id??-1
  }
  const rotation=globeRotation()
  const accelerationEnabled=()=>options.motion&&options.acceleration
  function longitudeScale(){
    return r*Math.PI/1800*Math.max(.35,Math.cos(y*Math.PI/H))
  }
  function rotate(dx:number,dy:number,scaleX=longitudeScale()){
    x=wrap(x-(.978*dx+.208*dy)/scaleX)
    y=Math.min(H/2-5,Math.max(5-H/2,y-(.978*dy-.208*dx)/(r*Math.PI/H)))
  }
  function openMapPlace(id:number){
    // Off-route islands open their lore and model without advancing the voyage.
    if(globe&&!places[id].extra&&!mobile.phoneLayout())enter(id)
    else choose(id)
  }
  // The deck button has a minimum touch size even when the ship is only
  // a few pixels wide. Split any overlap with the numbered pin by proximity.
  function tapPin(e:Point){
    if(world?.inHarbor||landmark)return false
    const pin=hits.find(hit=>hit.pinY!==undefined)
    if(pin?.pinY===undefined)return false
    const distance=Math.hypot(e.clientX-pin.x,e.clientY-pin.pinY)
    if(distance>11)return false
    if(!mapShip.hidden){
      const box=mapShip.getBoundingClientRect()
      if(Math.hypot(e.clientX-box.x-box.width/2,e.clientY-box.y-box.height/2)<=distance)return false
    }
    openMapPlace(pin.id)
    return true
  }
  const bindShip=bindGestures(map,mapShip,{
    selectShip:(e:MouseEvent)=>{
      if(e.detail&&tapPin(e))return
      selectShip(world?.inHarbor)
    },
    zoomBy(factor:number,id:number){zoomButtons.cancel();zoomBy(factor,id,scheduleInput)},
    target:(e:Point)=>globe&&lock<0?pick(e):-1,
    onStart(){rotation.reset();zoomButtons.cancel();cancelAnimationFrame(frame);frame=0;pause()},
    onHover(e:PointerEvent){
      if(globe&&z>3){map.style.cursor=world?.onShip(e.clientX,e.clientY)?'pointer':'grab';return}
      const id=pick(e)
      if(id!==hover){hover=id;map.style.cursor=id<0?'grab':'pointer';refreshLabels()}
    },
    onDrag(e:PointerEvent,dx:number,dy:number,elapsed:number){
      hover=-1;map.style.cursor='grabbing'
      if(globe&&z>3.1){
        if(e.shiftKey||e.buttons===2){
          nav.panX=Math.min(w*.75,Math.max(-w*.75,nav.panX-dx))
          nav.panY=Math.min(h*.75,Math.max(-h*.75,nav.panY-dy))
        }else{
          nav.yaw+=dx*.008
          nav.tilt=Math.max(.015,Math.min(1.405,nav.tilt-dy*.006))
        }
        scheduleInput();return
      }
      clearLandmark()
      if(lock!==-1)resetOrbit()
      if(globe){
        const gain=accelerationEnabled()?rotation.drag(dx,dy,elapsed,e.timeStamp):1
        rotate(dx*gain,dy*gain)
        scheduleInput()
        return
      }
      x=wrap(x-dx/scale)
      y=Math.min(H/2-5,Math.max(5-H/2,y-dy/scale))
      scheduleInput()
    },
    onRelease(e:PointerEvent){
      if(!globe||z>3.1||!accelerationEnabled())return
      const glide=rotation.release(e.timeStamp,performance.now())
      if(!glide)return
      if(inputFrame){cancelAnimationFrame(inputFrame);inputFrame=0}
      // Keep angular momentum independent of latitude as the globe spins.
      const scaleX=longitudeScale()
      const tick=(now:number)=>{
        if(!accelerationEnabled()){frame=0;return}
        const {dx,dy,done}=glide(now)
        if(dx||dy)rotate(dx,dy,scaleX)
        if(done||!world?.busy())draw()
        frame=done?0:requestAnimationFrame(tick)
      }
      frame=requestAnimationFrame(tick)
    },
    onTap(e:PointerEvent){
      if(tapPin(e))return
      const hit=world?.onShip(e.clientX,e.clientY)
      if(hit)return hit===true?selectShip():selectLocal(hit,places[nav.target])
      if(globe&&z>3.1)return hide()
      const id=pick(e)
      if(id<0)return hide()
      if(id>=places.length)return landmark?.id===id?landmarkDetails():locate(id)
      openMapPlace(id)
    }
  })
  document.onkeydown=e=>{
    if(!map.isConnected)return
    if(e.isComposing||document.querySelector('dialog[open]'))return
    if(e.key==='Escape'){if(panel.hidden&&globe&&z>3){leave();return}if(panel.classList.contains('expanded'))$('#expand').click();else closePanel();pause();return}
    if((e.target instanceof Element && e.target.matches('input,select'))||e.metaKey||e.ctrlKey||e.altKey)return
    if(e.key==='/'){e.preventDefault();directory(false)}
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){pause();step(e.key==='ArrowRight'?1:-1)}
    if(e.key==='+'||e.key==='=')zoomButtons.step(1.25)
    if(e.key==='-')zoomButtons.step(.8)
  }
  try{
    const memo=JSON.parse(localStorage.getItem('atlas-v2')??'null')
    if(memo&&journey[memo.current]){
      bookmark=journey[memo.bookmark]?memo.bookmark:memo.current
      started=memo.started??true
      current=selected=memo.current;globe=memo.globe;Object.assign(options,memo.options);if(reduced.matches)options.motion=false
      if(hiddenStop(journey[current]))current=selected=bookmark
      if(current){x=journey[current].x;y=journey[current].y}
    }
  }catch{}
  if(!world){
    $<HTMLButtonElement>('#sphere').disabled=true
    $<HTMLButtonElement>('#sphere').title=t('WebGL unavailable in this browser')
    $<HTMLButtonElement>('#sphere').setAttribute('aria-label',$<HTMLButtonElement>('#sphere').title)
    $('#sphere span').textContent=t('2D only')
  }
  let ambientFrame=0,lastFrame=0,nextPaint=0
  function animate(now:number){
    // Integrate time on every refresh, including during a drag. Carry the
    // deadline forward so a slightly early callback never costs a whole tick.
    if(lastFrame&&!timer)time.value+=Math.min(.1,Math.max(0,now-lastFrame)*.001)
    lastFrame=now
    if(now>=nextPaint-3){
      const interval=1000/60
      nextPaint=now-nextPaint>interval?now+interval:nextPaint+interval
      const idle=!timer&&!frame&&!inputFrame&&now-lastDraw>10
      if(idle&&!suspended&&!travel.open&&!panel.classList.contains('expanded'))world?.tick()
      if(travel.open)shipViewer?.tick()
      else if(idle)viewer.tick()
    }
    ambientFrame=requestAnimationFrame(animate)
  }
  function syncClock(){
    cancelAnimationFrame(ambientFrame)
    lastFrame=nextPaint=0
    const active=map.isConnected&&!document.hidden
    debug(active&&options.debug)
    if(active&&world&&options.motion)ambientFrame=requestAnimationFrame(animate)
  }
  document.addEventListener('visibilitychange',syncClock)
  reduced.addEventListener('change',()=>{
    options.motion=!reduced.matches
    const toggle=panel.querySelector<HTMLInputElement>('[data-key="motion"]')
    if(toggle)toggle.checked=options.motion
    syncClock()
  })
  window.onresize=()=>{if(map.isConnected)resize()}
  mobile.mobileAtlas(()=>{if(!timer&&z<=3.1)focusPlace(places[selected])})
  update(!initialLoad);mode(globe,true);resize();syncClock()
  // Dock height controls the panel's max-height. Avoid resizing another
  // observed element during WebKit's current delivery cycle.
  let measureFrame=0
  const observer=new ResizeObserver(()=>{
    cancelAnimationFrame(measureFrame)
    measureFrame=requestAnimationFrame(measureTools)
  })
  for(const el of [panel,$('#dock'),map,$('header'),$('#local'),$('#debug')])observer.observe(el)
  if(document.fonts.status==='loading')document.fonts.ready.then(()=>{if(map.isConnected)refreshLabels()})

  function findAnimal(habitat:Pick<typeof seaLife[number],"sightings">){
    clearLandmark()
    const {x,y}=habitat.sightings[0]
    options.wildlife=true
    hide();save();fly(x,y,globe?2.6:4.5)
  }
  function followLink(){
    clearLandmark(false)
    const key=new URLSearchParams(location.search).get('landmark')
    const focus=key&&landmarksByView.find(p=>p.key===key)
    if(focus&&!options.safe)return locate(focus.id,true)
    const animalId=new URLSearchParams(location.search).get('animal')
    const animal=seaLife.find(a=>a.model===animalId)
    if(animal&&world){world.sail(journey[current]);findAnimal(animal)}
    const deepLink=new URLSearchParams(location.search).get('place')
    if(deepLink && String(Number(deepLink))===deepLink && places[Number(deepLink)]?.id===Number(deepLink)){
      const id=Number(deepLink)
      if(hiddenStop(places[id]))choose(bookmark,{replace:true})
      else {
        const key=new URLSearchParams(location.search).get('scene')
        if(key&&!options.safe&&journey[id]){
          const scene=playbackAt(id).findIndex(beat=>sceneKey(beat)===key)
          if(scene>=0)return playScene(id,scene)
        }
        if(!started&&!places[id].extra)mark(id)
        choose(id,{restore:true})
      }
    }else if(!animal){
      hide()
      if(current!==bookmark){x=journey[bookmark].x;y=journey[bookmark].y}
      selected=current=bookmark;update();draw()
    }
  }
  // On first load, present the world before constructing a saved crew
  // or a deep-linked preview. SPA swaps still mount synchronously.
  if(!initialLoad)followLink()
  window.addEventListener('popstate',()=>{
    if(!map.isConnected||location.pathname!=='/')return
    pause();followLink()
  })
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
  return {
    finishStartup:followLink,
    leave(){
      scrubber.cancel()
      debug(false)
      pause()
      cancelAnimationFrame(frame);frame=0
      cancelAnimationFrame(ambientFrame)
      cancelAnimationFrame(measureFrame)
      cancelAnimationFrame(inputFrame);inputFrame=0
      zoomButtons.cancel()
    },
    resume(changed:boolean){
      document.body.classList.toggle('chart',!globe)
      resize()
      if(changed)followLink()
      syncClock()
    }
  }
}

import {captureLayout,reveal} from '../src/ui/motion.js'
import {createElement,createIcons,Map as MapIcon,BookOpen,Box,Languages,Search,ChevronLeft,ChevronRight,X,Users,Apple,Swords,Ship,PawPrint,MapPin,LayoutGrid,Plus,Minus,Play,Pause,Crown,Layers,Grid2x2} from 'lucide'
import {localizedHref,localizePage,t} from '../src/i18n/index.js'
import {categories} from '../src/catalog/models.js'
import {filterModels} from '../src/features/models/filter.js'
import {connectGridZoom} from '../src/features/models/grid-zoom.js'
import {createGrid} from '../src/features/models/grid.js'
import {readFilters,saveFilters} from '../src/features/models/route.js'
import {connectDialog} from '../src/features/models/dialog.js'

export function mount(){
  const $=selector=>document.querySelector(selector)
  localizePage()
  document.title=t('Models')+' · Straw Hat Atlas'
  for(const link of document.querySelectorAll('header a'))link.href=localizedHref(link.pathname)

  const query=$('#query'),grid=$('#grid'),dialog=$('dialog')
  const initial=readFilters(new URL(location.href))
  let type=initial.type
  query.value=initial.q
  const icons=['layout-grid','users','ship','paw-print','map-pin','apple','swords']
  const filters=Object.entries({'':'All',...categories}).map(([key,title],index)=>{
    const button=document.createElement('button')
    button.className='ui-filter'
    button.dataset.type=key
    const icon=document.createElement('i')
    icon.dataset.lucide=icons[index]
    button.append(icon,t(title),document.createElement('span'))
    button.onclick=()=>{
      type=key
      if(type!=='people')wardrobe.value=''
      filter()
    }
    $('#filters').append(button)
    return button
  })
  const wardrobe=$('#wardrobe')
  for(const [key,title] of Object.entries({'':'All appearances',forms:'Transformations',shapes:'Shapes and techniques',scenes:'Story appearances',outfits:'Outfits',early:'Pre-timeskip outfits',late:'Post-timeskip outfits'})){
    wardrobe.add(new Option(t(title),key))
  }
  wardrobe.value=initial.wardrobe
  if(wardrobe.selectedIndex<0)wardrobe.value=''
  if(wardrobe.value)type='people'
  wardrobe.onchange=()=>filter()
  createIcons({icons:{Map:MapIcon,BookOpen,Box,Languages,Search,ChevronLeft,ChevronRight,X,Users,Apple,Swords,Ship,PawPrint,MapPin,LayoutGrid,Plus,Minus,Play,Pause,Crown,Layers,Grid2x2}})

  const views=$('.model-views'),compact=$('#compact'),subjects=$('#subjects'),all=$('#all-models')
  function readView(){
    const view=new URLSearchParams(location.search).get('view')
    return view==='all'||view==='compact'?view:'subjects'
  }
  let preferred=readView()
  const {cards,render,reveal:revealItem}=createGrid(grid,()=>filter(false))
  // Track visibility even while the 3D card renderer is paused.
  const visible=new Set()
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      entry.target.toggleAttribute('data-in-view',entry.isIntersecting)
      if(entry.isIntersecting)visible.add(entry.target)
      else visible.delete(entry.target)
    }
  })
  for(const {card} of cards.values())observer.observe(card)
  const captureGrid=()=>captureLayout([wardrobe,views,...Array.from(visible).slice(0,48)])
  connectGridZoom(grid,$('#grid-zoom'),captureGrid)
  let results=[],gridURL
  function filter(reset=true){
    const settle=captureGrid()
    const q=query.value.trim(),mode=wardrobe.value
    const filtersState={q,type,wardrobe:mode}
    saveFilters({...filtersState,view:preferred==='subjects'?'':preferred})
    gridURL=location.href.split('#')[0]
    const data=filterModels(filtersState)
    if(data.hits.size){
      data.groups=data.groups.map(({base,entries})=>({base,entries:entries.filter(item=>data.hits.has(item))}))
      data.total=data.groups.reduce((n,g)=>n+g.entries.length,0)
    }
    for(const button of filters){
      const key=button.dataset.type
      button.setAttribute('aria-pressed',String(key===type))
      const badge=button.querySelector('span')
      const count=String(data.counts[key]??0)
      if(badge.textContent!==count){
        badge.textContent=count
        reveal(badge)
      }
    }
    const canCollapse=!q&&!mode&&data.groups.some(group=>group.entries.length>1)
    // Keep an active filter available to clear, including on an empty search.
    const {appearances}=data
    for(const option of wardrobe.options){
      option.disabled=!option.selected&&!!option.value&&!appearances[option.value]
    }
    const canNarrow=Object.values(appearances).some(n=>n>0&&n<appearances[''])
    wardrobe.hidden=type!=='people'||(!mode&&!canNarrow)
    views.hidden=!canCollapse
    // Animals only have a base model and variants. Their compact and single views coincide.
    const hasForms=type===''||type==='people'
    compact.closest('label').hidden=!hasForms
    const view=preferred==='compact'&&!hasForms?'subjects':preferred
    const active=view==='subjects'?subjects:view==='compact'?compact:all
    active.checked=true
    results=render(data,canCollapse&&(subjects.checked?'subjects':compact.checked))
    const label=type==='people'?'Characters':'Subjects'
    const summary=t(label)+' '+data.groups.length
    $('#result-count').textContent=data.total===data.groups.length?summary:summary+' · '+t('Appearances')+' '+data.total
    reveal($('#result-count'))
    $('#empty').hidden=!!results.length
    if(reset)window.scrollTo(0,0)
    settle()
  }
  views.onchange=event=>{
    preferred=event.target.value
    filter()
  }
  query.oninput=()=>filter()
  $('#empty button').onclick=()=>{
    type=wardrobe.value=query.value=''
    filter()
    query.focus()
  }

  filter(false)
  const showDialog=connectDialog({grid,query,dialog,getResults:()=>results,reveal:item=>{if(compact.checked||subjects.checked)revealItem(item)}})

  const animate=$('#animate')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let playing=!reduced.matches,playCards
  async function syncMotion(){
    animate.hidden=false
    const action=t(playing?'Pause animation':'Play animation')
    animate.title=action
    animate.setAttribute('aria-label',action)
    animate.replaceChildren(createElement(playing?Pause:Play))
    if(playing&&playCards===undefined){
      const {animateCards}=await import('./motion.js')
      playCards??=animateCards(cards,dialog,()=>{animate.hidden=true})
    }
    playCards?.(playing&&grid.isConnected)
  }
  animate.onclick=()=>{
    playing=!playing
    syncMotion()
  }
  reduced.onchange=()=>{
    playing=!reduced.matches
    syncMotion()
  }
  syncMotion()

  return {
    leave(){
      playCards?.(false)
      return gridURL
    },
    resume(changed){
      if(changed){
        const filters=readFilters(new URL(location.href))
        preferred=readView()
        type=filters.type
        query.value=filters.q
        wardrobe.value=filters.wardrobe
        if(wardrobe.selectedIndex<0)wardrobe.value=''
        if(wardrobe.value)type='people'
        filter(false)
        showDialog()
      }
      playCards?.(playing)
    }
  }
}

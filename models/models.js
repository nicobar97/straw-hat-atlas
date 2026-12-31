import {reveal} from '../src/ui/motion.js'
import {createElement,createIcons,Map as MapIcon,BookOpen,Box,Languages,Search,ChevronLeft,ChevronRight,X,Users,Apple,Swords,Ship,PawPrint,MapPin,LayoutGrid,Plus,Minus,Play,Pause,Crown} from 'lucide'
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
  const wardrobe=document.createElement('select')
  wardrobe.id='wardrobe'
  wardrobe.setAttribute('aria-label',t('All appearances'))
  for(const [key,title] of Object.entries({'':'All appearances',forms:'Transformations',shapes:'Shapes and techniques',scenes:'Story appearances',outfits:'Outfits',early:'Pre-timeskip outfits',late:'Post-timeskip outfits'})){
    wardrobe.add(new Option(t(title),key))
  }
  wardrobe.value=initial.wardrobe
  if(wardrobe.selectedIndex<0)wardrobe.value=''
  if(wardrobe.value)type='people'
  wardrobe.onchange=()=>{
    if(wardrobe.value)type='people'
    filter()
  }
  $('#filters').append(wardrobe)
  createIcons({icons:{Map:MapIcon,BookOpen,Box,Languages,Search,ChevronLeft,ChevronRight,X,Users,Apple,Swords,Ship,PawPrint,MapPin,LayoutGrid,Plus,Minus,Play,Pause,Crown}})

  connectGridZoom(grid,$('#grid-zoom'))
  const compact=$('#compact'),subjects=$('#subjects')
  function viewMode(){
    const view=new URLSearchParams(location.search).get('view')
    subjects.checked=view!=='all'&&view!=='compact'
    compact.checked=view==='compact'
  }
  viewMode()
  const {cards,render,reveal:revealItem}=createGrid(grid,()=>filter(false))
  let results=[],gridURL
  function filter(reset=true){
    const q=query.value.trim(),mode=wardrobe.value
    const filtersState={q,type,wardrobe:mode}
    saveFilters({...filtersState,view:subjects.checked?'':compact.checked?'compact':'all'})
    gridURL=location.href.split('#')[0]
    const data=filterModels(filtersState)
    if(data.hits.size){
      data.groups=data.groups.map(({base,entries})=>({base,entries:entries.filter(item=>data.hits.has(item))}))
      data.total=data.groups.reduce((n,g)=>n+g.entries.length,0)
    }
    for(const button of filters){
      const key=button.dataset.type
      button.setAttribute('aria-pressed',String(key===type))
      button.querySelector('span').textContent=data.counts[key]??0
    }
    const canCollapse=!q&&!mode&&data.groups.some(group=>group.entries.length>1)
    compact.closest('label').hidden=!canCollapse
    subjects.closest('label').hidden=!canCollapse
    results=render(data,canCollapse&&(subjects.checked?'subjects':compact.checked))
    const label=type==='people'?'Characters':'Subjects'
    const summary=t(label)+' '+data.groups.length
    $('#result-count').textContent=summary+' · '+t('Appearances')+' '+data.total
    reveal($('#result-count'))
    $('#clear-outfits').hidden=!mode
    $('#empty').hidden=!!results.length
    if(reset)window.scrollTo(0,0)
  }
  compact.onchange=()=>{subjects.checked=false;filter()}
  subjects.onchange=()=>{compact.checked=false;filter()}
  $('#clear-outfits').onclick=()=>{
    wardrobe.value=''
    filter()
    wardrobe.focus()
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
        viewMode()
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

import '../src/ui/masthead.js'
import {createElement,createIcons,Map as MapIcon,BookOpen,Box,Languages,Search,ChevronLeft,ChevronRight,X,Users,Ship,PawPrint,MapPin,LayoutGrid,Play,Pause,Crown} from 'lucide'
import {localizedHref,localizePage,t} from '../src/i18n/index.js'
import {categories} from '../src/catalog/models.js'
import {filterModels} from '../src/features/models/filter.js'
import {createGrid} from '../src/features/models/grid.js'
import {readFilters,saveFilters} from '../src/features/models/route.js'
import {connectDialog} from '../src/features/models/dialog.js'
const $=selector=>document.querySelector(selector)
localizePage()
document.title=t('Models')+' · Straw Hat Atlas'
for(const link of document.querySelectorAll('header a'))link.href=localizedHref(link.pathname)

const query=$('#query'),grid=$('#grid'),dialog=$('dialog')
const initial=readFilters(new URL(location.href))
let type=initial.type
query.value=initial.q
const icons=['layout-grid','users','ship','paw-print','map-pin']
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
wardrobe.setAttribute('aria-label',t('Outfits'))
for(const [key,title] of Object.entries({'':'All appearances',outfits:'Outfits',early:'Pre-timeskip outfits',late:'Post-timeskip outfits',pairs:'Transformed outfits'})){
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
createIcons({icons:{Map:MapIcon,BookOpen,Box,Languages,Search,ChevronLeft,ChevronRight,X,Users,Ship,PawPrint,MapPin,LayoutGrid,Play,Pause,Crown}})

const compact=$('#compact')
const {cards,render,reveal}=createGrid(grid,()=>filter(false))
let results=[]
function filter(reset=true){
  const q=query.value.trim(),mode=wardrobe.value
  const filtersState={q,type,wardrobe:mode}
  saveFilters(filtersState)
  const data=filterModels(filtersState)
  for(const button of filters){
    const key=button.dataset.type
    button.setAttribute('aria-pressed',String(key===type))
    button.querySelector('span').textContent=data.counts[key]??0
  }
  const canCollapse=!q&&!mode&&data.groups.some(group=>group.entries.length>1)
  compact.closest('label').hidden=!canCollapse
  results=render(data,compact.checked&&canCollapse)
  const label=type==='people'?'Characters':'Groups'
  const summary=t(label)+' '+data.groups.length
  $('#result-count').textContent=summary+' · '+t('Appearances')+' '+data.total
  $('#clear-outfits').hidden=!mode
  $('#empty').hidden=!!results.length
  if(reset)window.scrollTo(0,0)
}
compact.onchange=()=>filter()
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
connectDialog({grid,query,dialog,getResults:()=>results,reveal:item=>{if(compact.checked)reveal(item)}})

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
  playCards?.(playing)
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

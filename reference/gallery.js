import {places} from '../src/data/places.js'
import {modelId} from '../src/scene/models.js'
import images from './sources.json'

const $ = selector => document.querySelector(selector)
const sites = places.filter(p=>p.id===modelId(p.id)).map(p=>({
  ...p, refs:images.filter(img=>img.id===p.id)
}))
const gap = p=>p.refs.every(r=>r.kind==='context')
let site, angle='front'
const setText = (selector,text)=>{$(selector).textContent=text}

for(const region of new Set(sites.map(p=>p.region))) $('#filter').add(new Option(region,region))

function list(){
  const q = $('#query').value.toLowerCase().trim(), filter = $('#filter').value
  const results = sites.filter(p=>
    (!filter || (filter==='gaps' ? gap(p) : p.region===filter)) &&
    [p.name,p.hint,p.region,...p.refs.map(r=>r.name)].join(' ').toLowerCase().includes(q))
  setText('#count',results.length+' locations · '+results.reduce((n,p)=>n+p.refs.length,0)+' images')
  $('nav').replaceChildren(...results.map(p=>{
    const a=document.createElement('a'), badge=document.createElement('small')
    a.href='#'+p.id
    a.textContent=p.name
    if(site.id===p.id) a.setAttribute('aria-current','page')
    badge.textContent=gap(p)?'Gap':p.refs.length
    if(gap(p)) badge.className='gap'
    a.append(badge)
    return a
  }))
}
function view(){
  $('#model').src='./models/'+site.id+'-'+angle+'.png'
  $('#model').alt=site.name+' · '+angle
  for(const button of document.querySelectorAll('[data-view]'))
    button.setAttribute('aria-pressed',String(button.dataset.view===angle))
}
function select(index){
  const r=site.refs[index]
  setText('#refs',r?'Reference '+(index+1)+' of '+site.refs.length:'Reference needed')
  $('#missing').hidden=!!r
  $('.plate').hidden=$('#caption').hidden=!r
  if(!r) return
  $('#source').src='./images/'+r.file
  $('#source').alt=r.name
  $('.line a').href=r.page
  setText('.line strong',r.name)
  setText('#details',r.kind+' · '+r.width+' × '+r.height)
  setText('#note',r.note||'')
  Array.from($('.strip').children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)))
}
function render(){
  site=sites.find(p=>p.id===modelId(Number(location.hash.slice(1))))||sites[0]
  setText('h1',site.name)
  setText('#region','Island studies   /   '+site.region)
  list()
  view()
  $('.strip').replaceChildren(...site.refs.map((r,i)=>{
    const button=document.createElement('button'), img=new Image()
    img.src='./images/'+r.file
    img.alt=r.name
    button.title=r.name
    button.onclick=()=>select(i)
    button.append(img)
    return button
  }))
  select(0)
  $('nav [aria-current]')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
$('#query').oninput=list
$('#filter').onchange=list
for(const button of document.querySelectorAll('[data-view]')) button.onclick=()=>{angle=button.dataset.view;view()}
for(const button of document.querySelectorAll('.plate,.stage')) button.onclick=()=>{
  const img=button.querySelector('img')
  $('dialog img').src=img.src
  $('dialog img').alt=img.alt
  $('dialog').showModal()
}
$('dialog').onclick=()=>$('dialog').close()
window.addEventListener('hashchange',render)
render()

import {captureLayout,cascade,reveal} from '../../ui/motion.js'
import {matchPlace,normalize,characterFor,relatedOnly} from '../../data/lore-search.js'
import {count,placeName,t} from '../../i18n/index.js'

const $=selector=>document.querySelector(selector)
const gap=p=>p.refs.every(r=>r.kind==='context')

export function listLocations(site,sites,studies){
  const q = $('#query').value.trim(), filter = $('#filter').value
  const person=characterFor(q), links=[], term=normalize(q)
  let images=0
  for(const p of sites){
    if(filter && !(filter==='gaps'?gap(p):p.region===filter))continue
    // Link straight to a return visit when it matches better than the first.
    const matches=p.visits.map(stop=>({stop,score:matchPlace(stop,q)})).sort((a,b)=>b.score-a.score)
    const {stop,score}=matches[0]
    if(!score && (person || !p.refs.some(r=>[r.name,r.originalName].some(name=>name&&normalize(name).includes(term)))))continue
    const a=document.createElement('a')
    const current=p.visits.find(visit=>'#'+visit.id===location.hash)
    a.href='#'+(!q&&current?current.id:stop.id)
    a.textContent=placeName(p)
    if(site.id===p.id) a.setAttribute('aria-current','page')
    if(relatedOnly(stop,person)){
      const note=document.createElement('small')
      note.textContent=t('Related')
      a.append(note)
    }else if(studies){
      const badge=document.createElement('small')
      badge.textContent=gap(p)?t('Gap'):p.refs.length
      if(gap(p)) badge.className='gap'
      a.append(badge)
    }
    images+=p.refs.length
    links.push({score,a})
  }
  $('#count').textContent=count(links.length,'{n} location','{n} locations')+(studies?' · '+count(images,'{n} image','{n} images'):'')
  $('nav').replaceChildren(...links.sort((a,b)=>b.score-a.score).map(link=>link.a))
  cascade($('nav'))
}

export function connectFullList(){
  const toggle=$('#full-list'),list=$('#entries')
  function expand(open){
    const settle=captureLayout([document.querySelector('main > .heading'),document.querySelector('#reading-mode')])
    list.classList.toggle('expanded',open)
    reveal(list)
    toggle.setAttribute('aria-expanded',String(open))
    toggle.textContent=t(open?'Collapse':'Full list')
    const selected=list.querySelector('[aria-current]')??list.firstElementChild
    if(selected)selected.scrollIntoView({block:'nearest',inline:'nearest'})
    if(open)selected?.focus({preventScroll:true})
    settle()
  }
  toggle.onclick=()=>expand(!list.classList.contains('expanded'))
  list.addEventListener('click',event=>{
    if(event.target.closest('a')&&list.classList.contains('expanded'))expand(false)
  })
  toggle.closest('aside').addEventListener('keydown',event=>{
    if(event.key==='Escape'&&list.classList.contains('expanded')){
      expand(false)
      toggle.focus()
    }
  })
}

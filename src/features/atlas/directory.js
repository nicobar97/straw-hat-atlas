import {cascade} from '../../ui/motion.js'
import {createIcons} from 'lucide'
import {places,journey} from '../../data/places.js'
import {matchPlace,normalize as norm,characterFor,relatedOnly} from '../../data/lore-search.js'
import {placeName,t} from '../../i18n/index.js'

export function showDirectory(route,initial,{panel,show,selected,pad,icons,choose,bookmark,hiddenStop}){
  const $=selector=>panel.querySelector(selector)
  show(route?'route':'search',route?`<h2>${t('Journey log')}</h2>`:`<i data-lucide="search"></i><input id="query" placeholder="${t('Islands, characters or events')}" aria-label="${t('Islands, characters or events')}" autocomplete="off">`,'<div class="scroll"></div>')
  function populate(q=''){
    const unknown=norm(q)
    const allBlue=['allblue',norm(t('All Blue'))].includes(unknown)
    if(allBlue||['laughtale','raftel',norm(t('Laugh Tale'))].includes(unknown)){
      const message=allBlue?'Sanji dreams of a sea where fish from all four Blues meet. Its position has yet to be confirmed.':'The final island has no confirmed coordinates. The Straw Hats need the four Road Poneglyphs to chart its position.'
      $('.scroll').innerHTML=`<div class="detail"><small>${t('Location unknown')}</small><h3>${t(allBlue?'All Blue':'Laugh Tale')}</h3><p>${t(message)}</p></div>`
      cascade($('.scroll'))
      return
    }
    const person=characterFor(q)
    const filtered=route?journey:places.map(p=>({p,score:matchPlace(p,q)}))
      .filter(hit=>hit.score).sort((a,b)=>b.score-a.score).map(hit=>hit.p)
    const visible=filtered.filter(p=>!hiddenStop(p))
    const direct=p=>norm(placeName(p)).includes(unknown)||norm(p.name).includes(unknown)
    if(!route&&unknown)visible.sort((a,b)=>Number(direct(b))-Number(direct(a)))
    const hasDirect=unknown&&visible.some(direct)
    $('.scroll').innerHTML=visible.map((p,i)=>{
      const group=route&&visible[i-1]?.region!==p.region?`<h3>${t(p.region)}</h3>`:''
      const visit=[17,21].includes(p.id)?t('First visit'):[19,26].includes(p.id)?t('Return'):''
      const related=relatedOnly(p,person)||hasDirect&&!direct(p)
      const note=route?p.id===bookmark?t('Saved stop'):visit:
        [!p.extra&&pad(p.id+1),related?t('Related'):visit||t(p.region)].filter(Boolean).join(' · ')
      return group+`<button data-id="${p.id}" aria-current="${p.id===selected}">
        ${route?'<span class="no">'+pad(p.id+1)+'</span>':'<span class="symbol"><i data-lucide="map-pin"></i></span>'}
        <span>${placeName(p)}${note?'<small>'+note+'</small>':''}</span></button>`
    }).join('')||`<p style="padding:0 12px">${t('No matches. Try an island, sea or crew member.')}</p>`
    cascade($('.scroll'))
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

import {renderCharacterStats} from '../src/ui/character-stats.js'
import {dismiss,enableDismiss,refreshView,reveal} from '../src/ui/motion.js'
import {formsFor,pendingFor} from '../src/data/transformations.js'
import {thumbnail} from '../models/thumbnail.js'
import {createFormCarousel} from './form-carousel.js'
import {createViewer} from './viewer.js'
import {locale,localizedHref,placeName,t} from '../src/i18n/index.js'

const sources=import.meta.env.DEV?(await import('./sources.json')).default:[]

const translations=import.meta.env.DEV?import.meta.glob('./i18n/*.json',{import:'default'}):{}
const load=translations[`./i18n/${locale}.json`]
const captions=load?await load():{}
export const images=sources.map(image=>({...image,originalName:image.name,...captions[image.file]}))

let viewer
export function show(current){
  viewer??=createStudies()
  viewer(current)
}

function createStudies(){
  const $ = selector => document.querySelector(selector)
  const canvas=$('.stage canvas'), preview=$('#model'), dialog=$('dialog')
  const portraitPreview=document.createElement('div')
  portraitPreview.className='portrait-preview'
  canvas.after(portraitPreview)
  const carousel=createFormCarousel(canvas)
  const showModel=createViewer(canvas,$('#motion'),carousel.motion)
  const savedPreviews=import.meta.glob(['./models/animal-*.png','./models/ship-*.png'],{eager:true,import:'default'})
  let site, angle='front'
  const setText = (selector,text)=>{$(selector).textContent=text}
  function view(){
    if(!site)return
    renderCharacterStats($('.heading .character-stats'),site.stats,site.form)
    const live=showModel?.(site,angle)
    const saved=!live&&!!(site.character||site.kind)
    portraitPreview.hidden=!saved
    $('.angles').hidden=saved
    preview.hidden=!!live||saved
    canvas.hidden=!live
    $('#motion').hidden=!live
    if(saved){
      const key=site.form&&site.form!=='base'?site.id+'-'+site.form:site.id
      portraitPreview.replaceChildren(thumbnail({key},'eager'))
      portraitPreview.setAttribute('role','img')
      portraitPreview.setAttribute('aria-label',site.label)
    }else if(!live){
      const path='./models/'+site.id+'-'+angle+'.png'
      preview.src=savedPreviews[path]??path
      preview.alt=(site.label??placeName(site))+' · '+document.querySelector(`[data-view=${angle}]`).textContent
    }
    if(!live)refreshView(saved?portraitPreview:preview)
    setText('#controls',t(live?'Drag to rotate · Scroll or pinch to zoom':'Saved preview · WebGL 2 unavailable'))
    for(const button of document.querySelectorAll('[data-view]'))
      button.setAttribute('aria-pressed',String(button.dataset.view===angle))
  }
  function select(index){
    const r=site.refs[index]
    setText('#refs',r?t('Reference {index} of {total}',{index:index+1,total:site.refs.length}):t('Reference needed'))
    $('#missing').hidden=!!r
    $('.plate').hidden=$('#caption').hidden=!r
    if(!r) return
    reveal($('#refs'))
    reveal($('#caption'))
    refreshView($('#source'))
    $('#source').src='/reference/images/'+r.file
    $('#source').alt=r.name
    $('.line a').hidden=!r.page
    if(r.page)$('.line a').href=r.page
    setText('.line strong',r.name)
    setText('#details',t(r.kind[0].toUpperCase()+r.kind.slice(1))+' · '+r.width+' × '+r.height)
    setText('#note',r.note||'')
    Array.from($('.strip').children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)))
  }
  function show(article){
    const current=article.owner?{...article.owner,stats:null}:article
    if(site?.section!==current.section)angle='front'
    site=current
    const catalog=$('#transformation-catalog')
    catalog.hidden=!Object.keys(formsFor(current.character)).length&&!pendingFor(current.character).length
    if(!catalog.hidden)catalog.href=localizedHref('/reference/tools/transformations.html?character='+encodeURIComponent(current.character))
    const initial=new URLSearchParams(location.search).get('form')
    if(article.owner){
      carousel.clear()
      canvas.dataset.form=article.form
    }else carousel.show(current,form=>{
      site={...current,form}
      const url=new URL(location.href)
      url.searchParams.delete('visit')
      if(form==='base')url.searchParams.delete('form')
      else url.searchParams.set('form',form)
      history.replaceState(history.state,'',url)
      canvas.dispatchEvent(new CustomEvent('atlas-form',{bubbles:true,detail:form}))
      view()
    },initial)
    if(canvas.dataset.form)site={...current,form:canvas.dataset.form}
    const portrait=!!current.section
    if(import.meta.env.DEV&&current.seaKing){
      site={...current,refs:[{file:'sea-kings.png',name:t('Sea Kings'),width:1200,height:674,kind:'detail',
        note:t({striped:'The central giant has broad black bands, a pale dorsal fin and a long row of teeth.',
          whiskered:'At the center, two long red whiskers curl back from a pink face above a segmented neck.',
          hooded:'At the lower right, green and yellow stripes continue from a flared hood along a narrow snout.',
          spiked:'At the lower right, two round eyes rise in front of rows of orange spines.'}[current.model])}]}
    }
    const compare=!portrait||site.refs.length>0
    $('#sources').hidden=!compare
    if(!compare)$('.panels').append($('#connections'))
    $('.strip').hidden=portrait
    setText('[data-view="overview"]',t(portrait?'Side':'Globe mesh'))
    view()
    $('.strip').replaceChildren(...site.refs.map((r,i)=>{
      const button=document.createElement('button'), img=new Image()
      img.src='/reference/images/'+r.file
      img.alt=r.name
      button.title=r.name
      button.onclick=()=>select(i)
      button.append(img)
      return button
    }))
    select(0)
  }
  for(const button of document.querySelectorAll('[data-view]')) button.onclick=()=>{angle=button.dataset.view;view()}
  $('.plate').onclick=()=>{
    const img=$('dialog > img')
    img.src=$('#source').src
    img.alt=$('#source').alt
    img.hidden=false
    dialog.showModal()
  }
  $('#expand').onclick=()=>{
    dialog.append($('.stage'))
    dialog.showModal()
  }
  enableDismiss(dialog)
  dialog.onclick=e=>{
    if(!e.target.closest('.stage')) dismiss(dialog)
  }
  dialog.onclose=()=>{
    $('dialog > img').hidden=true
    if($('dialog .stage')){
      $('.angles').before($('.stage'))
      refreshView($('.stage'))
      $('#expand').focus({preventScroll:true})
    }
  }
  canvas.addEventListener('webglcontextlost',view)
  canvas.addEventListener('webglcontextrestored',view)
  return show
}

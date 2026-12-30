import {ownerLink} from './owners.js'
import {dismiss,reveal} from '../../ui/motion.js'
import {moveFor} from '../../data/shapes.js'
import {models} from '../../catalog/models.js'
import {renderCharacterStats} from '../../ui/character-stats.js'
import {thumbnail} from '../../viewer/thumbnail.js'
import {localizedHref,t} from '../../i18n/index.js'

const $=selector=>document.querySelector(selector)
export function connectDialog({grid,query,dialog,getResults,reveal:revealItem}){
  const byKey=new Map(models.map(item=>[item.key,item]))
  const canvas=$('.stage > canvas')
  let viewer,current,carousel,navigation
  async function show(keepPicker=false){
    const key=location.hash.slice(1)
    const parentKey=key.split('~')[0]
    const source=byKey.get(parentKey)??byKey.get(parentKey.replace(/-base$/,''))
    const formKey=source&&key.slice(source.id.length+1)
    const move=source?.character&&moveFor(source.character,formKey)
    const item=move?{...source,key,form:formKey,title:t(move.label),subtitle:source.label}:byKey.get(key)
    if(item&&dialog.open)reveal(dialog.querySelector('.heading > div'))
    current=source
    if(!item){
      viewer?.clearHaki()
      carousel?.clear()
      dialog.close()
      return
    }
    // An outfit can fall outside the grid's filters. Keep those filters intact
    // and include the open model in the dialog's navigation until we leave it.
    revealItem(source)
    const results=getResults()
    navigation=results.includes(source)?results:[source,...results]
    $('#name').textContent=item.title
    $('#subtitle').textContent=item.subtitle
    const stats=$('dialog .character-stats')
    renderCharacterStats(stats,item.stats,item.form)
    const fruitPreviews=$('.stage-fruits')
    fruitPreviews.replaceChildren()
    for(const fruit of stats.querySelectorAll('a.fruit-link')){
      const link=document.createElement('a')
      link.href=fruit.getAttribute('href')
      link.title=fruit.textContent
      link.setAttribute('aria-label',link.title)
      link.append(thumbnail({key:fruit.hash.slice(1)},'eager'))
      fruitPreviews.append(link)
    }
    if(item.history){
      stats.hidden=false
      for(const [label,past] of [['Current holders',false],['Past holders',true]]){
        const row=document.createElement('div')
        const term=document.createElement('dt'),names=document.createElement('dd')
        term.textContent=t(label)
        for(const {owner,end} of item.history){
          if(Number.isFinite(end)!==past)continue
          names.append(ownerLink(owner,true))
        }
        if(names.hasChildNodes()){
          row.append(term,names)
          stats.append(row)
        }
      }
    }
    $('#position').textContent=(navigation.indexOf(source)+1)+' / '+navigation.length
    $('#prev').disabled=$('#next').disabled=navigation.length<2
    const form=item.form?'?form='+encodeURIComponent(item.form):''
    $('#reference').href=localizedHref('/reference/'+form+'#'+item.id)
    $('#preview').replaceChildren(thumbnail(source,'eager'))
    $('#preview').hidden=false
    canvas.hidden=$('#motion').hidden=$('#burst').hidden=$('#conquerors-haki').hidden=true
    $('#controls').textContent=''
    if(!dialog.open)dialog.showModal()
    if(!carousel){
      const modules=await Promise.all([
        import('../../viewer/viewer.js'),import('../../viewer/form-carousel.js')
      ]).catch(error=>console.error(error))
      if(!modules||current!==source)return
      const [{createViewer},{createFormCarousel}]=modules
      carousel??=createFormCarousel(canvas)
      if(viewer===undefined)viewer=createViewer(canvas,$('#motion'),carousel.motion,$('#conquerors-haki'))
    }
    if(!keepPicker)carousel.show(item,key=>{
      const target=key==='base'?item.id:item.id+'-'+key
      history.replaceState(history.state,'','#'+target)
      show(true)
    },item.form)
    const live=viewer?.(item,'front')
    $('#preview').hidden=!!live
    $('#motion').hidden=!live
    $('#controls').textContent=t(live?'Drag to rotate · Scroll or pinch to zoom':'Saved preview · WebGL 2 unavailable')
  }
  function step(n){
    const item=navigation[(navigation.indexOf(current)+n+navigation.length)%navigation.length]
    history.replaceState(history.state,'','#'+item.key)
    show()
  }
  grid.onclick=event=>{
    const card=event.target.closest('a')
    if(!card||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    history.pushState({opened:true},'',card.hash)
    show()
  }
  function close(){dismiss(dialog,navigateBack)}
  function navigateBack(){
    if(history.state?.opened)history.back()
    else{
      history.replaceState(null,'',location.pathname+location.search)
      show()
    }
  }
  $('#close').onclick=close
  dialog.oncancel=e=>{e.preventDefault();close()}
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const {left,right,top,bottom}=dialog.getBoundingClientRect()
    if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)close()
  }
  $('#prev').onclick=()=>step(-1)
  $('#next').onclick=()=>step(1)
  document.addEventListener('keydown',e=>{
    if(!grid.isConnected)return
    if(document.querySelector('dialog[open]:not([aria-labelledby="name"])'))return
    if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
    if(dialog.open){
      if(e.defaultPrevented||e.target.closest?.('.form-carousel'))return
      if(e.key==='ArrowRight')step(1)
      if(e.key==='ArrowLeft')step(-1)
    }else if(e.key==='/'&&e.target!==query){
      e.preventDefault()
      query.select()
    }else if(e.key==='Enter'&&e.target===query)(grid.querySelector('.card.match')??grid.querySelector('.card'))?.click()
  })
  window.addEventListener('hashchange',()=>{if(grid.isConnected&&location.pathname==='/models/')show()})
  window.addEventListener('pagehide',event=>{
    if(!event.persisted)viewer?.dispose()
  })
  show()
  return show
}

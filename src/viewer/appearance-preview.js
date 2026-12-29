import {cascade,dismiss as exitDialog,enableDismiss,refreshView,reveal} from '../ui/motion.js'
import {createElement,Check,X,Shirt,Sparkles} from 'lucide'
import {characterName,formName,t} from '../i18n/index.js'
import './appearance-preview.css'

function element(tag,style,...children){
  const node=document.createElement(tag)
  node.className=style
  node.append(...children)
  return node
}

// Work on a draft. Only Apply changes the main viewer, its URL and the rail.
export function previewAppearances({id,character,rows,powers,outfit,power,dressing,apply,motion}){
  const standard=rows[0]
  const titleOf=key=>key==='base'?t('Base form'):formName(powers[key])
  const picture=(row,key)=>{
    const form=row.forms.get(key)??row.key
    return motion.picture(id,character,form)
  }
  const dialog=element('dialog','appearance-preview')
  dialog.setAttribute('aria-label',t('Preview')+' · '+characterName(character))
  const close=element('button','ap-close',createElement(X))
  close.setAttribute('aria-label',t('Close'))
  const outfits=element('button','',createElement(Shirt),t('Outfits'))
  const forms=element('button','',createElement(Sparkles),t('Transformations'))
  outfits.hidden=rows.length===1
  forms.hidden=standard.forms.size===1
  const toggle=element('button','ap-motion')
  const head=element('div','ap-head',outfits,forms,toggle,close)
  const portrait=element('div','ap-portrait')
  const description=element('div','ap-description')
  description.setAttribute('aria-live','polite')
  const confirm=element('button','ap-apply',createElement(Check),t('Apply'))
  const stage=element('div','ap-stage',element('div','ap-person',characterName(character)),portrait,description,confirm)
  const options=element('div','ap-options')
  const grid=element('div','ap-grid')
  dialog.append(head,stage,element('div','ap-browser',options,grid))
  document.body.append(dialog)

  let era='all',preferred=power
  function preview(button){
    const previous=grid.querySelector('[tabindex="0"]')
    if(previous){
      previous.setAttribute('aria-pressed','false')
      previous.tabIndex=-1
    }
    button.setAttribute('aria-pressed','true')
    button.tabIndex=0
    portrait.replaceChildren(picture(outfit,power))
    refreshView(portrait)
    reveal(description)
    const name=element('div','ap-name',dressing?t(outfit.title).replace(' · ','\n'):titleOf(power))
    const other=element('div','ap-other',dressing?titleOf(power):t(outfit.title))
    description.replaceChildren(name,other)
    other.hidden=dressing?forms.hidden:outfits.hidden
  }

  function display(){
    outfits.setAttribute('aria-pressed',String(dressing))
    forms.setAttribute('aria-pressed',String(!dressing))
    options.replaceChildren()
    grid.replaceChildren()
    grid.scrollTop=0
    if(dressing){
      for(const [value,title] of [['all','All'],['early','Pre-timeskip'],['late','Post-timeskip']]){
        const button=element('button','',t(title))
        button.setAttribute('aria-pressed',String(value===era))
        button.onclick=()=>{era=value;display();options.querySelector('[aria-pressed=true]').focus()}
        options.append(button)
      }
    }else if(outfit!==standard){
      // Some outfits only have a base pose. Give a direct way back to all powers.
      const reset=element('button','ap-reset',createElement(Shirt),t('Use standard outfit'))
      reset.onclick=()=>{outfit=standard;power=preferred;display();focusChoice()}
      options.append(reset)
    }
    options.hidden=!options.childElementCount
    const entries=dressing
      ?rows.filter(row=>era==='all'||row.early===(era==='early')).map(row=>[row,row.forms.has(preferred)?preferred:'base'])
      :[...outfit.forms.keys()].map(key=>[outfit,key])
    for(const [row,key] of entries){
      const label=dressing?t(row.title):titleOf(key)
      const [arc,...parts]=label.split(' · ')
      const text=element('span','ap-caption',arc)
      if(parts.length)text.append(element('span','',parts.join(' · ')))
      const button=element('button','ap-card',picture(row,key),text,createElement(Check))
      button.setAttribute('aria-label',label)
      button.setAttribute('aria-pressed','false')
      button.tabIndex=-1
      if(dressing&&row.forms.size>1){
        const badge=element('span','ap-badge',createElement(Sparkles),String(row.forms.size-1))
        badge.title=t('Transformations')+' · '+[...row.forms.keys()].slice(1).map(titleOf).join(', ')
        button.setAttribute('aria-description',badge.title)
        button.append(badge)
      }
      button.onclick=()=>{
        outfit=row
        if(!dressing)preferred=key
        power=key
        preview(button)
        motion.refresh()
      }
      grid.append(button)
      if(row===outfit&&key===power)preview(button)
    }
    cascade(grid)
    const selected=grid.querySelector('[aria-pressed=true]')
    if(selected)selected.scrollIntoView({block:'nearest'})
    else grid.firstElementChild.tabIndex=0
    motion.refresh()
  }
  function focusChoice(){grid.querySelector('[tabindex="0"]').focus({preventScroll:true})}
  outfits.onclick=()=>{dressing=true;era='all';display()}
  forms.onclick=()=>{dressing=false;display()}
  dialog.onkeydown=event=>{
    // Keep model navigation shortcuts scoped to the viewer underneath.
    event.stopPropagation()
    if(event.altKey||event.metaKey||event.ctrlKey||!grid.contains(event.target))return
    const index=Array.from(grid.children).indexOf(event.target)
    const columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length
    const next={ArrowLeft:index-1,ArrowRight:index+1,ArrowUp:index-columns,ArrowDown:index+columns,Home:0,End:grid.childElementCount-1}[event.key]
    if(next==null)return
    event.preventDefault()
    const card=grid.children[next]
    if(card){card.focus();card.click()}
  }
  close.onclick=()=>exitDialog(dialog)
  dialog.onclick=event=>{if(event.target===dialog)exitDialog(dialog)}
  confirm.onclick=()=>{
    dialog.close()
    apply(outfit,power,dressing)
  }
  function dismiss(){dialog.close()}
  window.addEventListener('hashchange',dismiss)
  dialog.onclose=()=>{
    window.removeEventListener('hashchange',dismiss)
    dialog.remove()
  }
  enableDismiss(dialog)
  dialog.showModal()
  motion.attach(dialog,toggle)
  display()
  focusChoice()
  return dialog
}

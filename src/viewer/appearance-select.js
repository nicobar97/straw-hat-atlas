import {cascade,dismiss,enableDismiss,reveal} from '../ui/motion.js'
import {createElement,Check,ChevronDown,Search,X} from 'lucide'
import {normalize} from '../data/lore-search.js'
import {t} from '../i18n/index.js'
import './appearance-select.css'

// The native option collection holds the current value and era groups. Both
// the quick rail and this visual list commit through the same change event.
export function appearanceSelect(title,kind,motion){
  const box=document.createElement('div')
  box.className=kind+'-heading'
  const tab=document.createElement('button')
  const count=document.createElement('small')
  tab.append(t(title),count)
  tab.setAttribute('aria-label',t(title))
  const trigger=document.createElement('button')
  trigger.className='picker-value'
  trigger.setAttribute('aria-haspopup','dialog')
  trigger.setAttribute('aria-expanded','false')
  const value=document.createElement('span')
  trigger.append(value,createElement(ChevronDown))
  const select=document.createElement('select')
  select.className=kind+'-picker'
  select.setAttribute('aria-hidden','true')
  select.tabIndex=-1
  box.append(tab,trigger,select)

  function sync(picker){
    const label=select.selectedOptions[0].text
    if(value.textContent!==label)reveal(value)
    value.textContent=label
    trigger.title=value.textContent
    trigger.setAttribute('aria-label',t(title)+' · '+value.textContent)
    count.textContent=(select.selectedIndex+1)+' / '+select.length
    tab.setAttribute('aria-pressed',String(select===picker))
    tab.disabled=trigger.disabled=select.disabled=select.length<2
  }

  function show(picture){
    const dialog=document.createElement('dialog')
    dialog.className='appearance-menu'
    dialog.setAttribute('aria-label',t(title))
    const header=document.createElement('div')
    header.className='am-head'
    const toggle=document.createElement('button')
    const close=document.createElement('button')
    close.setAttribute('aria-label',t('Close'))
    close.append(createElement(X))
    close.onclick=()=>dismiss(dialog)
    header.append(t(title),toggle,close)
    const list=document.createElement('div')
    list.className='am-list'
    list.setAttribute('role','listbox')
    list.setAttribute('aria-label',t(title))
    let container=list
    const buttons=[]
    for(const option of select.options){
      const group=option.parentElement
      if(group===select)container=list
      else if(option===group.firstElementChild){
        container=document.createElement('div')
        container.setAttribute('role','group')
        container.setAttribute('aria-label',group.label)
        const heading=document.createElement('div')
        heading.className='am-era'
        heading.textContent=group.label
        container.append(heading)
        list.append(container)
      }
      const button=document.createElement('button')
      button.setAttribute('role','option')
      button.setAttribute('aria-selected',String(option.selected))
      button.setAttribute('aria-label',option.text)
      button.tabIndex=option.selected?0:-1
      const [arc,...parts]=option.text.split(' · ')
      const label=document.createElement('span')
      label.textContent=arc
      if(parts.length){
        const subtitle=document.createElement('span')
        subtitle.textContent=parts.join(' · ')
        label.append(subtitle)
      }
      button.append(picture(option),label,createElement(Check))
      button.onclick=()=>dismiss(dialog,()=>{
        dialog.close()
        if(option.selected)return
        select.selectedIndex=option.index
        select.dispatchEvent(new Event('change',{bubbles:true}))
      })
      buttons.push(button)
      container.append(button)
    }
    dialog.append(header)
    let choices=buttons
    let search
    if(field.search&&buttons.length>8){
      const label=document.createElement('label')
      label.className='ui-field am-search'
      search=document.createElement('input')
      search.type='search'
      search.placeholder=t(field.search)
      search.setAttribute('aria-label',search.placeholder)
      label.append(createElement(Search),search)
      const empty=document.createElement('p')
      empty.className='am-empty'
      empty.setAttribute('role','status')
      empty.textContent=t('No characters found')
      empty.hidden=true
      dialog.append(label,empty)
      search.oninput=()=>{
        const query=normalize(search.value)
        choices=buttons.filter((button,i)=>{
          const option=select.options[i]
          button.hidden=!normalize(option.text+' '+option.value.split('|')[0]).includes(query)
          button.tabIndex=-1
          return !button.hidden
        })
        if(choices.length)choices[0].tabIndex=0
        empty.hidden=!!choices.length
        list.scrollTop=0
        cascade(list,4)
      }
    }
    dialog.append(list)
    document.body.append(dialog)
    trigger.setAttribute('aria-expanded','true')
    let prefix='',last=0
    dialog.onkeydown=event=>{
      event.stopPropagation()
      if(event.metaKey||event.ctrlKey||event.altKey)return
      if(event.isComposing)return
      if(event.target===search){
        if(event.key==='ArrowDown'||event.key==='Enter'){
          event.preventDefault()
          if(event.key==='Enter')choices[0]?.click()
          else choices[0]?.focus()
        }
        return
      }
      const index=choices.indexOf(event.target)
      if(index<0)return
      let target={ArrowDown:index+1,ArrowUp:index-1,Home:0,End:choices.length-1}[event.key]
      if(event.key.length===1&&event.key!==' '){
        prefix=(event.timeStamp-last>700?'':prefix)+event.key.toLowerCase()
        last=event.timeStamp
        target=choices.findIndex(button=>button.getAttribute('aria-label').toLowerCase().startsWith(prefix))
        if(target<0)return
      }
      if(target==null)return
      event.preventDefault()
      const next=choices[(target+choices.length)%choices.length]
      choices[index].tabIndex=-1
      next.tabIndex=0
      next.focus({preventScroll:true})
      next.scrollIntoView({block:'nearest'})
    }
    dialog.onclick=event=>{if(event.target===dialog)dismiss(dialog)}
    function position(){
      const rect=box.getBoundingClientRect()
      const above=rect.top-16,below=innerHeight-rect.bottom-16
      const side=above>below?'bottom':'top'
      const room=Math.max(above,below)
      const height=Math.min(482,Math.max(room,Math.min(innerHeight-24,search?380:260)))
      dialog.style.maxHeight=height+'px'
      if(search)dialog.style.height=height+'px'
      const left=Math.max(10,Math.min(rect.left,innerWidth-dialog.offsetWidth-10))
      dialog.style.left=left+'px'
      dialog.style.top='auto'
      dialog.style.bottom='auto'
      dialog.style[side]=Math.max(10,Math.min(innerHeight-room-8,innerHeight-dialog.offsetHeight-10))+'px'
    }
    dialog.onclose=()=>{
      window.removeEventListener('resize',position)
      trigger.setAttribute('aria-expanded','false')
      dialog.remove()
    }
    enableDismiss(dialog)
    dialog.showModal()
    cascade(list,4)
    position()
    window.addEventListener('resize',position)
    buttons[select.selectedIndex].focus({preventScroll:true})
    buttons[select.selectedIndex].scrollIntoView({block:'center'})
    motion.attach(dialog,toggle)
  }
  trigger.onclick=()=>show(field.picture)
  trigger.onkeydown=event=>{
    if(event.key!=='ArrowDown'&&event.key!=='ArrowUp')return
    event.preventDefault()
    show(field.picture)
  }
  const field={box,select,tab,sync,trigger}
  return field
}

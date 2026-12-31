import {shapePicker} from '../ui/shape-picker.js'
import {shapeGroup,mainAppearance,shapedAppearance,shapeKey} from '../data/shapes.js'
import {reveal} from '../ui/motion.js'
import {createElement,ChevronLeft,ChevronRight,LayoutGrid} from 'lucide'
import {appearanceSelect} from './appearance-select.js'
import {createAppearanceMotion} from './appearance-motion.js'
import {lookFor,outfitOptions} from '../data/wardrobe.js'
import {detailsFor,formsFor} from '../data/transformations.js'
import {formName,modelNote,t} from '../i18n/index.js'
import {previewAppearances} from './appearance-preview.js'
import './form-carousel.css'

export function createFormCarousel(canvas){
  const root=document.createElement('div')
  root.className='form-carousel'
  root.setAttribute('role','group')
  const announcement=document.createElement('span')
  announcement.setAttribute('role','status')
  announcement.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'
  const track=document.createElement('div')
  track.className='form-track'
  const motion=createAppearanceMotion(track)
  let picker

  function center(behavior){
    const active=track.children[picker?.selectedIndex]
    if(active)track.scrollTo({left:active.offsetLeft+(active.offsetWidth-track.clientWidth)/2,behavior})
  }
  const resize=new ResizeObserver(()=>center('instant'))

  const heading=document.createElement('div')
  heading.className='appearance-fields'
  const outfits=appearanceSelect('Outfits','outfit',motion)
  const forms=appearanceSelect('Transformations','form',motion)
  const open=document.createElement('button')
  open.className='open-preview'
  open.setAttribute('aria-haspopup','dialog')
  open.append(createElement(LayoutGrid),t('Preview'))
  forms.tab.dataset.short=t('Form')
  const shapes=shapePicker(motion)
  heading.append(outfits.box,forms.box,shapes.box,open)
  function select(index){
    picker.selectedIndex=(index+picker.length)%picker.length
    picker.dispatchEvent(new Event('change',{bubbles:true}))
  }
  function arrow(icon,step){
    const button=document.createElement('button')
    button.append(createElement(icon))
    button.onclick=()=>select(picker.selectedIndex+step)
    return button
  }
  const previous=arrow(ChevronLeft,-1),next=arrow(ChevronRight,1)
  const categories=document.createElement('div')
  categories.className='shape-categories'
  root.append(heading,categories,previous,track,next)
  root.onkeydown=event=>{
    if(event.target.matches('select')||event.altKey||event.metaKey||event.ctrlKey)return
    const index=picker.selectedIndex
    const target={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:picker.length-1}[event.key]
    if(target==null)return
    event.preventDefault()
    select(target)
    if(track.contains(event.target))track.children[picker.selectedIndex].focus({preventScroll:true})
  }

  function clear(){
    motion.clear()
    track.replaceChildren()
    resize.disconnect()
    root.remove()
    delete canvas.dataset.form
    picker=null
  }

  function show({id,character},onSelect,initial){
    clear()
    const rows=outfitOptions(character)
    for(const row of rows)for(const key of row.forms.keys()){
      if(mainAppearance(character,key)!==key)row.forms.delete(key)
    }
    let shape=shapeKey(character,initial)
    initial=mainAppearance(character,initial)
    const standard=rows[0]
    const onlyShapes=rows.length===1&&standard.forms.size===1
    if(onlyShapes&&!shapeGroup(character,'base'))return
    const powers=formsFor(character)
    const look=lookFor(character,initial)
    let outfit=(look&&rows.find(row=>row.forms.get(look.power)===initial))??standard
    let power=look?.power??(standard.forms.has(initial)?initial:'base')
    outfits.box.hidden=rows.length===1
    forms.box.hidden=standard.forms.size===1
    root.setAttribute('aria-label',t(rows.length===1?'Transformations':'All appearances'))
    outfits.select.replaceChildren(new Option(t('Standard'),'base'))
    for(const early of [true,false]){
      const group=document.createElement('optgroup')
      group.label=t(early?'Pre-timeskip outfits':'Post-timeskip outfits')
      for(const row of rows)if(row.early===early)group.append(new Option(t(row.title),row.key))
      if(group.children.length)outfits.select.append(group)
    }
    const byOutfit=new Map(rows.map(row=>[row.key,row]))
    outfits.select.value=outfit.key
    function updateForms(){
      const options=[...outfit.forms.keys()].map(key=>new Option(key==='base'?t('Base form'):formName(powers[key]),key))
      forms.select.replaceChildren(...options)
      forms.select.value=power
    }

    // Keep a compatible transformation when changing clothes. Otherwise the
    // preview and the selected model both show the new outfit's base pose.
    function dress(row){
      const base=row.forms.get(power)??row.key
      return shapedAppearance(character,base,shape)
    }
    outfits.picture=option=>motion.picture(id,character,dress(byOutfit.get(option.value)))
    forms.picture=option=>motion.picture(id,character,outfit.forms.get(option.value))
    function sync(){
      canvas.dataset.form=dress(outfit)
      shapes.update(character,canvas.dataset.form,value=>{
        shape=shapeKey(character,value)
        if(picker===shapes.select)sync()
        else browse(shapes)
        onSelect(value)
      })
      if(!shapes.box.hidden)shapes.sync(picker)
      if(picker===shapes.select&&picker.length){
        const selected=picker.selectedOptions[0].parentElement.label
        for(const button of categories.children)button.setAttribute('aria-pressed',String(button.textContent===selected))
      }
      outfits.sync(picker)
      forms.sync(picker)
      const detail=detailsFor(character,shapeKey(character,canvas.dataset.form))??detailsFor(character,power)
      forms.trigger.title=forms.select.title=detail?[detail.arc&&t(detail.arc),modelNote(detail.description)].filter(Boolean).join(' · '):t('Base form')
      for(const [i,button] of Array.from(track.children).entries()){
        const active=i===picker.selectedIndex
        button.setAttribute('aria-pressed',String(active))
        button.tabIndex=active?0:-1
      }
      center('auto')
    }
    function browse(field){
      const focused=track.contains(document.activeElement)
      track.replaceChildren()
      picker=field.select
      categories.replaceChildren()
      if(field===shapes)for(const group of picker.children){
        const button=document.createElement('button')
        button.textContent=group.label
        const first=group.firstElementChild.index
        button.onclick=()=>select(first)
        categories.append(button)
      }
      const dressing=field===outfits
      previous.setAttribute('aria-label',t(dressing?'Previous outfit':'Previous form'))
      next.setAttribute('aria-label',t(dressing?'Next outfit':'Next form'))
      for(const option of picker.options){
        const tile=field.picture(option)
        const button=document.createElement('button')
        button.title=option.text
        button.setAttribute('aria-label',option.text)
        // Sync rebuilds the shape options. Detached options lose their index.
        const index=option.index
        button.onclick=()=>select(index)
        button.append(tile)
        track.append(button)
      }
      motion.refresh()
      reveal(track)
      sync()
      center('instant')
      if(focused)track.children[picker.selectedIndex].focus({preventScroll:true})
    }
    open.onclick=()=>{
      previewAppearances({motion,id,character,rows,powers,outfit,power,shape,dressing:picker===outfits.select,
        apply(row,key,dressing,selectedShape){
          outfit=row
          shape=selectedShape
          power=key
          outfits.select.value=outfit.key
          updateForms()
          browse(onlyShapes?shapes:dressing||outfit.forms.size===1?outfits:forms)
          onSelect(canvas.dataset.form)
        }
      })
    }
    outfits.tab.onclick=()=>browse(outfits)
    forms.tab.onclick=()=>browse(forms)
    shapes.tab.onclick=()=>browse(shapes)
    announcement.textContent=''
    root.append(announcement)
    outfits.select.onchange=()=>{
      const previous=forms.select.selectedOptions[0]?.textContent
      outfit=byOutfit.get(outfits.select.value)
      const reset=!outfit.forms.has(power)
      announcement.textContent=reset?previous+' · '+t('Unavailable with this outfit. Base form selected.'):''
      if(reset)shape=power='base'
      updateForms()
      if(reset||picker!==outfits.select)browse(outfits)
      else sync()
      onSelect(canvas.dataset.form)
    }
    forms.select.onchange=()=>{
      shape=power=forms.select.value
      if(picker!==forms.select)browse(forms)
      else sync()
      onSelect(canvas.dataset.form)
    }
    updateForms()
    canvas.parentElement.append(root)
    if(onlyShapes)sync()
    browse(onlyShapes?shapes:outfit.forms.size>1?forms:outfits)
    resize.observe(track)
  }
  return {show,motion,clear}
}

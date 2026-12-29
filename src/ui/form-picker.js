import {appearancesFor,lookFor} from '../data/wardrobe.js'
import {detailsFor} from '../data/transformations.js'
import {formName,t} from '../i18n/index.js'
import './form-picker.css'

export function formPicker(canvas,name,onSelect,initial='base',localKeys){
  const host=canvas.parentElement
  host.querySelector('.form-picker')?.remove()
  delete canvas.dataset.form
  const forms=Object.entries(appearancesFor(name))
  if(!forms.length)return
  const picker=document.createElement('select')
  picker.className='form-picker'
  const wardrobe=forms.some(([key])=>lookFor(name,key))
  picker.setAttribute('aria-label',t(wardrobe?'All appearances':'Transformations'))
  const groups=new Map()
  forms.unshift(['base',t('Base form')])
  for(const [key,label] of forms){
    if(localKeys&&!localKeys.has(key))continue
    const look=lookFor(name,key)
    const group=localKeys?'This visit':
      look?(look.early?'Pre-timeskip outfits':'Post-timeskip outfits'):'Transformations'
    if(!groups.has(group)){
      const node=document.createElement('optgroup')
      node.label=t(group)
      picker.append(node)
      groups.set(group,node)
    }
    groups.get(group).append(new Option(formName(label),key))
  }
  picker.value=initial
  picker.disabled=picker.options.length===1
  function update(){
    canvas.dataset.form=picker.value
    const look=lookFor(name,picker.value)
    const detail=detailsFor(name,look?.power??picker.value)
    picker.title=look?.label??(detail?[detail.arc,detail.description].filter(Boolean).join(' · '):t('Base form'))
  }
  update()
  picker.onchange=()=>{
    update()
    onSelect(picker.value)
  }
  host.append(picker)
  return picker
}

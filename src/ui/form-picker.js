import {shapeGroup,mainAppearance} from '../data/shapes.js'
import {shapePicker} from './shape-picker.js'
import {appearancesFor,lookFor} from '../data/wardrobe.js'
import {cast} from '../catalog/index.js'
import {appearanceSelect} from '../viewer/appearance-select.js'
import {createAppearanceMotion} from '../viewer/appearance-motion.js'
import {previewAppearances} from '../viewer/appearance-preview.js'
import {createElement,LayoutGrid} from 'lucide'
import {formName,placeName,t} from '../i18n/index.js'
import '../viewer/form-carousel.css'
import './form-picker.css'

// The cast gallery and viewer menus never overlap. Reuse their WebGL surface.
const motion=createAppearanceMotion()

// A visit can mix outfit-specific and standard models. Preserve the exact
// appearance keys chosen for the island in both the gallery and the selects.
function visitForms(local){
  return [[local.base,t('Base form')],...local.powers.map(p=>[p.appearance,formName(p.label)])]
}

export function previewVisit(local,place,value,choose){
  const character=local.name
  const choices=new Map()
  const filters=new Map()
  for(const [form,label] of visitForms(local)){
    const variants=local.powers.find(p=>p.appearance===form)?.shapes
    choices.set(form,{label,form})
    if(!variants?.length)continue
    for(const variant of variants){
      if(variant.value===form)continue
      choices.set(variant.value,{label:t(variant.label),group:label,form})
    }
  }
  if(choices.size>local.powers.length+1){
    for(const power of local.powers)filters.set(power.appearance,formName(power.label))
  }
  const outfit={title:'This visit',forms:new Map([...choices.keys()].map(key=>[key,key]))}
  previewAppearances({
    id:cast.get(character).id,character,motion,rows:[outfit],outfit,
    power:value,dressing:false,visit:{choices,filters,title:placeName(place)},
    apply(row,key){choose(key)}
  })
}

export function formPicker(host,canvas,name,onSelect,initial,local,place){
  host.replaceChildren()
  delete canvas.dataset.form
  const forms=Object.entries(appearancesFor(name))
  if(!forms.length&&(local||!shapeGroup(name)))return
  const wardrobe=forms.some(([key])=>lookFor(name,key))
  const field=appearanceSelect(local?'Form':wardrobe?'All appearances':'Transformations','form',motion)
  field.box.hidden=!forms.length
  const picker=field.select
  field.tab.dataset.short=t('Form')
  field.tab.onclick=()=>field.trigger.click()
  field.picture=option=>motion.picture(cast.get(name).id,name,option.value)
  const groups=new Map()
  const entries=local?visitForms(local):[['base',t('Base form')],...forms]
  for(const [key,label] of entries){
    if(mainAppearance(name,key)!==key)continue
    const look=lookFor(name,key)
    const group=local?'This visit':
      look?(look.early?'Pre-timeskip outfits':'Post-timeskip outfits'):'Transformations'
    if(!groups.has(group)){
      const node=document.createElement('optgroup')
      node.label=t(group)
      picker.append(node)
      groups.set(group,node)
    }
    groups.get(group).append(new Option(local?label:formName(label),key))
  }
  const shapes=shapePicker(motion)
  function update(value){
    canvas.dataset.form=value
    picker.value=mainAppearance(name,value)
    field.sync()
    shapes.update(name,value,choice=>{
      canvas.dataset.form=choice
      onSelect(choice)
    },undefined,local?(local.powers.find(p=>p.appearance===picker.value)?.shapes??[]):undefined)
  }
  function choose(value){
    update(value)
    onSelect(value)
  }
  picker.onchange=()=>choose(picker.value)
  update(initial)
  host.append(field.box,shapes.box)
  if(local&&picker.length>1){
    const preview=document.createElement('button')
    preview.className='open-preview'
    preview.setAttribute('aria-haspopup','dialog')
    preview.setAttribute('aria-label',t('Preview'))
    preview.append(createElement(LayoutGrid),t('Preview'))
    preview.onclick=()=>previewVisit(local,place,canvas.dataset.form,choose)
    host.append(preview)
  }
}

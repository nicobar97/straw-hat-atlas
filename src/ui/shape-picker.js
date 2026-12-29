import {shapeGroup} from '../data/shapes.js'
import {normalize} from '../data/lore-search.js'
import {appearanceSelect} from '../viewer/appearance-select.js'
import {createAppearanceMotion} from '../viewer/appearance-motion.js'
import {t} from '../i18n/index.js'
import './shape-picker.css'

export function shapePicker(motion=createAppearanceMotion()){
  const field=appearanceSelect('Shape','shape',motion)
  const {box,select,trigger,tab}=field
  box.hidden=true
  tab.onclick=()=>trigger.click()
  function update(name,appearance,choose,stop,localShapes){
    const options=localShapes??shapeGroup(name,appearance,stop)?.options
    box.hidden=!options||options.length<2
    select.replaceChildren()
    if(box.hidden)return
    field.picture=option=>motion.picture('person-'+normalize(name),name,option.value)
    const sections=new Map()
    for(const {label,value,category} of options){
      if(!sections.has(category)){
        const section=document.createElement('optgroup')
        section.label=t(category)
        sections.set(category,section)
        select.append(section)
      }
      sections.get(category).append(new Option(t(label),value))
    }
    select.value=appearance
    field.sync()
    select.onchange=()=>{
      field.sync()
      choose(select.value)
    }
  }
  return Object.assign(field,{update})
}

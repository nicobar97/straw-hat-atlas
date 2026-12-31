import {appearanceSelect} from '../viewer/appearance-select.js'
import {createAppearanceMotion} from '../viewer/appearance-motion.js'
import {cast} from '../catalog/index.js'

// Only one standalone picker is open at a time, even across route changes.
export const modelMotion=createAppearanceMotion()

export function modelField(title,kind,resolve){
  const field=appearanceSelect(title,kind,modelMotion)
  field.tab.remove()
  field.box.classList.add('model-field')
  field.trigger.classList.add('ui-field')
  field.picture=option=>{
    const [name,appearance]=resolve(option.value)
    return modelMotion.picture(cast.get(name).id,name,appearance,'lazy')
  }
  return field
}

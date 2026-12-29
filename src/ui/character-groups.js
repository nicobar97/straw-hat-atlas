import {characterGroups} from '../data/character-groups.js'
import {t} from '../i18n/index.js'

export const categories=Object.entries(characterGroups)
export const subgroups=new Map()
for(const [category,groups] of categories){
  for(const [label,names] of Object.entries(groups)){
    subgroups.set(label,{category,label,names})
  }
}

export function groupOptions(select,category='',selection=''){
  select.replaceChildren(new Option(t('All groups'),''))
  for(const [key,groups] of categories){
    if(category&&category!==key)continue
    const options=document.createElement('optgroup')
    options.label=t(key)
    for(const [label,names] of Object.entries(groups)){
      options.append(new Option(t(label)+' · '+names.length,label))
    }
    select.append(options)
  }
  select.value=selection
}

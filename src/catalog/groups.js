import {characterGroups} from '../data/character-groups.js'

export const categories=Object.entries(characterGroups)
export const subgroups=new Map()
for(const [category,groups] of categories){
  for(const [label,names] of Object.entries(groups)){
    subgroups.set(label,{category,label,names})
  }
}


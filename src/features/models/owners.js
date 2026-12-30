import {models} from '../../catalog/models.js'
import {characterName} from '../../i18n/index.js'
import {thumbnail} from '../../viewer/thumbnail.js'

const portraits=new Map(models.filter(m=>m.character&&!m.form).map(m=>[m.character,m]))
export function ownerLink(owner,withImage=false){
  const portrait=portraits.get(owner)
  const name=characterName(owner)
  if(!portrait)return document.createTextNode(name)
  const link=document.createElement('a')
  link.href='#'+portrait.key
  link.className='fruit-link'
  if(withImage)link.append(thumbnail(portrait))
  link.append(name)
  return link
}

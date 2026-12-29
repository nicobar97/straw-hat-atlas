import {Box3} from 'three'
import {characterHeight} from '../../data/character-heights.js'

// Measure once in the rest pose. A raised weapon can extend above the head.
// Creatures and forms without an identifiable head use their full silhouette.
export function characterScale(model,name,form,stop){
  const bounds=new Box3().setFromObject(model,true)
  const head=model.getObjectByName('Head')??model.getObjectByName('Portrait')
  const crown=head&&new Box3().setFromObject(head,true).max.y
  const body=bounds.max.y-bounds.min.y
  const stature=model.userData.moveStature??(crown>bounds.min.y+.45*body?crown-bounds.min.y:body)
  const height=characterHeight(name,form,stop)
  const metersPerUnit=height.posedCm/(100*stature)
  return {bounds,body,height,metersPerUnit}
}

import {lookFor} from './wardrobe.js'
import {gearByKey,gearShapes} from './gear-shapes.js'

export function shapeGroup(name,appearance,stop){
  if(name!=='Monkey D. Luffy')return
  const look=lookFor(name,appearance)
  const family=gearByKey.get(look?.power??appearance)
  if(!family)return
  const prefix=look?'look-'+look.id+'-':''
  const options=[]
  for(const {parent,key,label,category,start,end} of gearShapes){
    if(parent!==family.parent||stop!=null&&(stop<start||stop>end))continue
    const value=prefix+key
    if(!look||lookFor(name,value))options.push({key,label,category,value})
  }
  return {parent:prefix+family.parent,options}
}

export function mainAppearance(name,key){
  return shapeGroup(name,key)?.parent??key
}

export function shapedAppearance(name,base,shape){
  return shapeGroup(name,base)?.options.find(option=>option.key===shape)?.value??base
}

export function shapeKey(name,appearance){
  return lookFor(name,appearance)?.power??appearance
}

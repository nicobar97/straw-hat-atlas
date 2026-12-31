import {scenesFor} from './scene-appearances.js'
import {lookFor} from './wardrobe.js'
import {gearByKey,gearShapes} from './gear-shapes.js'
import {moves} from './moves.js'

// The part before ~ is always an existing model, including its outfit.
function available(name,base){
  const look=lookFor(name,base)
  if(look?.has('child')||look?.has('civilian'))return []
  const techniques=moves.get(name)?.filter(row=>row.parent===(look?.power??base)&&
    (!look||look.stop>=row.start&&!(row.sculpt==='depleted'&&!look.early)))??[]
  return techniques.concat(scenesFor(name,base))
}

export function moveFor(name,value){
  if(!value?.includes('~'))return
  const [base,key,...extra]=value.split('~')
  if(extra.length)return
  const row=available(name,base).find(row=>row.key===key)
  if(!row)return
  const source=row.sculpt==='baby'?base.replace(/monster$/,'baby'):row.sculpt==='aged'?'base':base
  return {...row,base,source}
}

export function shapeGroup(name,appearance='base',stop){
  const base=moveFor(name,appearance)?.base??appearance
  const look=lookFor(name,base)
  const family=name==='Monkey D. Luffy'&&gearByKey.get(look?.power??base)
  const prefix=look?'look-'+look.id+'-':''
  const parent=family?prefix+family.parent:base
  const options=[]
  if(family)for(const {parent:group,key,label,category,start,end} of gearShapes){
    if(group!==family.parent||stop!=null&&(stop<start||stop>end))continue
    const value=prefix+key
    if(!look||lookFor(name,value))options.push({key,label,category,value})
  }
  // The voyage uses its curated scene list. Gallery moves are independent.
  if(stop==null)for(const {key,label,category} of available(name,parent)){
    if(!options.length)options.push({key:look?.power??parent,label:'Standard',category:'Body shapes',value:parent})
    options.push({key,label,category,value:parent+'~'+key})
  }
  if(options.length)return {parent,options}
}

export function mainAppearance(name,key){
  return shapeGroup(name,key)?.parent??key
}

export function shapedAppearance(name,base,shape){
  return shapeGroup(name,base)?.options.find(option=>option.key===shape)?.value??base
}

export function shapeKey(name,appearance){
  return moveFor(name,appearance)?.key??lookFor(name,appearance)?.power??appearance
}

import {categories,collections} from '../../catalog/models.js'

export function readFilters(url){
  const params=url.searchParams
  let type=params.get('type')
  if(type==='forms'){
    type=collections.find(group=>group.entries.some(item=>item.key===url.hash.slice(1)))?.base.type??'people'
  }
  return {type:Object.hasOwn(categories,type)?type:'',q:params.get('q')??'',wardrobe:params.get('wardrobe')??''}
}

export function saveFilters(filters){
  const url=new URL(location.href)
  for(const [key,value] of Object.entries(filters)){
    if(value)url.searchParams.set(key,value)
    else url.searchParams.delete(key)
  }
  history.replaceState(history.state,'',url)
}

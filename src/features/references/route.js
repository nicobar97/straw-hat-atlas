import {places} from '../../data/places.js'

export function referenceRoute(event){
  // Hash-only navigation to another entry must not inherit the previous outfit.
  if(event?.oldURL){
    const url=new URL(location.href)
    if(url.search===new URL(event.oldURL).search&&url.searchParams.has('form')){
      url.searchParams.delete('form')
      history.replaceState(history.state,'',url)
    }
  }
  const hash=location.hash.slice(1)
  return {hash,visit:places[Number(hash)]??places[0]}
}

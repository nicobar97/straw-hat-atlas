import {places} from '../../data/places.js'

export function referenceRoute(event,url=new URL(location.href)){
  // Hash-only navigation to another entry must not inherit the previous outfit.
  if(event?.oldURL){
    if(url.search===new URL(event.oldURL).search&&(url.searchParams.has('form')||url.searchParams.has('visit'))){
      url.searchParams.delete('form')
      url.searchParams.delete('visit')
      history.replaceState(history.state,'',url)
    }
  }
  const hash=url.hash.slice(1)
  return {hash,visit:places[Number(hash)]??places[0]}
}

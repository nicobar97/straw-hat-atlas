import masthead from './masthead.html?raw'
import about from './about.html?raw'
import brand from './brand.html?raw'
import theme from './theme.html?raw'
import lookup from './lookup.html?raw'
import search from './search.html?raw'

export function createHeader(page){
  const atlas=page==='atlas'
  const template=document.createElement('template')
  template.innerHTML=masthead
    .replace('<!-- brand -->',atlas?about:brand)
    .replace('<!-- lookup -->',atlas?search:page==='references'?lookup:'')
    .replace('<!-- theme -->',atlas?'':theme)
  return template.content.firstElementChild
}

import masthead from './masthead.html?raw'
import about from './about.html?raw'
import brand from './brand.html?raw'
import theme from './theme.html?raw'
import lookup from './lookup.html?raw'
import search from './search.html?raw'

const host=document.querySelector('[data-masthead]')
const page=host.dataset.masthead
const atlas=page==='atlas'
host.outerHTML=masthead
  .replace('<!-- brand -->',atlas?about:brand)
  .replace('<!-- lookup -->',atlas?search:page==='references'?lookup:'')
  .replace('<!-- theme -->',atlas?'':theme)
document.getElementById(page==='references'?page:page+'-link').setAttribute('aria-current','page')

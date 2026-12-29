import {createHeader} from './ui/masthead.js'
import {setThemeControl} from './ui/catalog-theme.js'
import {localizedHref} from './i18n/index.js'
import {reveal} from './ui/motion.js'
import {inject,pageview} from '@vercel/analytics'

// This app performs client-side section swaps; page views are emitted in swap().
inject({disableAutoTrack:true})
import atlasCSS from './ui/style.css?inline'
import catalogCSS from './ui/catalog-theme.css?inline'
import galleryCSS from '../reference/gallery.css?inline'
import detailCSS from '../reference/detail.css?inline'
import modelsCSS from '../models/models.css?inline'

const routes={
  '/':{page:'atlas',css:atlasCSS,html:()=>import('../index.html?raw'),load:()=>import('./main.js')},
  '/reference/':{page:'references',css:galleryCSS+detailCSS+catalogCSS,html:()=>import('../reference/index.html?raw'),load:()=>import('../reference/gallery.js')},
  '/models/':{page:'models',css:catalogCSS+modelsCSS,html:()=>import('../models/index.html?raw'),load:()=>import('../models/models.js')}
}
const style=document.createElement('style')
document.head.append(style)
const initial=document.querySelector('[data-masthead]')
let active=Object.values(routes).find(route=>route.page===initial.dataset.masthead)
const header=createHeader(active.page)
header.inert=true
initial.replaceWith(header)
const tabs=header.querySelector('.pages')
const links=[...tabs.querySelectorAll('a')]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let request=0,transition

function configure(route){
  style.textContent=route.css
  setThemeControl(header.querySelector('#theme-toggle'))
  for(const link of links){
    const target=routes[link.pathname]
    link.href=target.url??localizedHref(link.pathname)
    if(target===route)link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
}

// Keep the masthead and navigation links mounted. Each section owns its
// search, language, and theme controls, including their event handlers.
function stash(route){
  route.title=document.title
  route.scroll=scrollY
  // popstate fires after the browser has already changed location.
  // Models can replace its query string without a hashchange.
  route.url=route.controller.leave()??route.url
  for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close()
  route.brand=header.firstElementChild
  route.actions=header.lastElementChild
  route.body=document.createDocumentFragment()
  while(header.nextSibling)route.body.append(header.nextSibling)
  document.body.classList.remove('chart')
}

async function prepare(route){
  if(route.controller)return
  route.pending??=Promise.all([route.load(),route.html()]).then(([module,html])=>{
    const doc=new DOMParser().parseFromString(html.default,'text/html')
    doc.body.querySelectorAll('header[data-masthead],script').forEach(el=>el.remove())
    const shell=createHeader(route.page)
    route.brand=shell.firstElementChild
    route.actions=shell.lastElementChild
    route.body=document.createDocumentFragment()
    route.body.append(...doc.body.childNodes)
    route.title=doc.title
    route.mount=module.mount
  })
  await route.pending
}

function swap(route,url,push){
  if(push)active.url=location.href
  stash(active)
  if(push)history.pushState(null,'',url)
  const changed=route.url!==url.href
  active=route
  document.title=route.title
  // The generic Vercel injector tracks the initial load; report SPA section changes explicitly.
  pageview({route:route.page,path:location.pathname})
  header.firstElementChild.replaceWith(route.brand)
  header.lastElementChild.replaceWith(route.actions)
  document.body.append(route.body)
  configure(route)
  if(route.controller)route.controller.resume(changed)
  else route.controller=route.mount()
  route.url=location.href
  for(const link of links){
    const saved=routes[link.pathname].url
    if(saved)link.href=saved
  }
  window.scrollTo({top:changed?0:route.scroll,behavior:'instant'})
}

async function navigate(url,push){
  const route=routes[url.pathname]
  const id=++request
  transition?.skipTransition()
  if(!route)return
  if(route===active){
    header.removeAttribute('aria-busy')
    return
  }
  header.setAttribute('aria-busy','true')
  try{
    await prepare(route)
    if(id!==request)return
    const update=()=>{
      if(id!==request)return
      swap(route,url,push)
      header.removeAttribute('aria-busy')
    }
    if(!reduced.matches&&document.startViewTransition){
      transition=document.startViewTransition(update)
      await transition.updateCallbackDone
    }else{
      update()
      reveal(document.querySelector('main'))
    }
  }catch(error){
    if(id!==request)return
    console.error('Could not switch sections',error)
    location.assign(url)
  }
}

configure(active)
active.controller=(await active.load()).mount()
active.url=location.href
pageview({route:active.page,path:location.pathname})
header.inert=false
document.documentElement.dataset.ready=''
history.scrollRestoration='manual'
// Warm only the destination the visitor is pointing at or focusing.
function warm(event){
  const link=event.target.closest('a')
  if(!link||navigator.connection?.saveData)return
  const route=routes[link.pathname]
  if(route&&route!==active)prepare(route).catch(()=>{route.pending=null})
}
tabs.addEventListener('pointerover',warm)
tabs.addEventListener('focusin',warm)
tabs.addEventListener('click',event=>{
  const link=event.target.closest('a')
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  const url=new URL(link.href)
  const target=routes[url.pathname]
  // Tab switches return to the last view. Contextual links in articles still
  // open the exact visit or model named by the link.
  navigate(new URL(target.url??url),true)
})
window.addEventListener('popstate',()=>{
  const url=new URL(location.href)
  if(routes[url.pathname]!==active)navigate(url,false)
  else {
    if(header.hasAttribute('aria-busy'))navigate(url,false)
    active.url=url.href
  }
})

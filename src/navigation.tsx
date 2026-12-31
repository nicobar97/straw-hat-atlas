import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import type { ComponentType } from 'react'
import { Masthead, type Page } from './ui/Masthead'
import Atlas from './ui/Atlas'
import Models from './ui/Models'
import References from './ui/References'
import { setThemeControl } from './ui/catalog-theme.js'
import { localizedHref } from './i18n/index.js'
import { reveal } from './ui/motion.js'
import { inject, pageview } from '@vercel/analytics'

// This app performs client-side section swaps; page views are emitted in swap().
const analytics = !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
if (analytics) inject({ disableAutoTrack: true })
import atlasCSS from './ui/style.css?inline'
import catalogCSS from './ui/catalog-theme.css?inline'
import galleryCSS from '../reference/gallery.css?inline'
import detailCSS from '../reference/detail.css?inline'
import modelsCSS from '../models/models.css?inline'

type Controller = {
  finishStartup?(): void
  leave(): string | void
  resume(changed: boolean): void
}
type Route = {
  page: Page
  css: string
  title: string
  View: ComponentType
  load: () => Promise<{ mount: (initialLoad?: boolean) => Controller }>
  controller?: Controller
  pending?: Promise<void>
  mount?: () => Controller
  url?: string
  scroll?: number
  body?: DocumentFragment
  brand?: Element
  actions?: Element
}

// Controllers bind synchronously to their section and own the canvas lifetime.
// Keep the React container intact when parking a section off document.
function section({ View }: Route) {
  const host = document.createElement('div')
  host.style.display = 'contents'
  const root = createRoot(host)
  flushSync(() => root.render(<View />))
  return host
}

function createHeader(page: Page) {
  const host = document.createElement('header')
  host.className = 'masthead'
  const root = createRoot(host)
  flushSync(() => root.render(<Masthead page={page} />))
  return host
}

const routes: Record<string, Route> = {
  '/': {
    page: 'atlas',
    css: atlasCSS,
    title: 'Straw Hat Atlas • One Piece World Map',
    View: Atlas,
    load: () => import('./main'),
  },
  '/reference/': {
    page: 'references',
    css: galleryCSS + detailCSS + catalogCSS,
    title: 'Island wiki · Straw Hat Atlas',
    View: References,
    load: () => import('../reference/gallery.js'),
  },
  '/models/': {
    page: 'models',
    css: catalogCSS + modelsCSS,
    title: 'Models · Straw Hat Atlas',
    View: Models,
    load: () => import('../models/models.js'),
  },
}
const style = document.createElement('style')
document.head.append(style)
const initial = document.querySelector<HTMLElement>('[data-masthead]')!
let active = Object.values(routes).find((route) => route.page === initial.dataset.masthead)!
const header = createHeader(active.page)
header.inert = true
initial.replaceWith(header, section(active))
const tabs = header.querySelector<HTMLElement>('.pages')!
const links = [...tabs.querySelectorAll('a')]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let request = 0,
  transition: ViewTransition | undefined

function configure(route: Route) {
  style.textContent = route.css
  setThemeControl(header.querySelector('#theme-toggle'))
  for (const link of links) {
    const target = routes[link.pathname]
    link.href = target.url ?? localizedHref(link.pathname)
    if (target === route) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
}

// Keep the masthead and navigation links mounted. Each section owns its
// search, language, and theme controls, including their event handlers.
function stash(route: Route) {
  route.title = document.title
  route.scroll = scrollY
  // popstate fires after the browser has already changed location.
  // Models can replace its query string without a hashchange.
  route.url = route.controller!.leave() ?? route.url
  for (const dialog of document.querySelectorAll<HTMLDialogElement>('dialog[open]')) dialog.close()
  route.brand = header.firstElementChild!
  route.actions = header.lastElementChild!
  route.body = document.createDocumentFragment()
  while (header.nextSibling) route.body.append(header.nextSibling)
  document.body.classList.remove('chart')
}

async function prepare(route: Route) {
  if (route.controller) return
  route.pending ??= route.load().then((module) => {
    const shell = createHeader(route.page)
    route.brand = shell.firstElementChild!
    route.actions = shell.lastElementChild!
    route.body = document.createDocumentFragment()
    route.body.append(section(route))
    route.mount = module.mount
  })
  await route.pending
}

function swap(route: Route, url: URL, push: boolean) {
  if (push) active.url = location.href
  stash(active)
  if (push) history.pushState(null, '', url)
  const changed = route.url !== url.href
  active = route
  document.title = route.title
  // The generic Vercel injector tracks the initial load; report SPA section changes explicitly.
  if (analytics) pageview({ route: route.page, path: location.pathname })
  header.firstElementChild!.replaceWith(route.brand!)
  header.lastElementChild!.replaceWith(route.actions!)
  document.body.append(route.body!)
  configure(route)
  if (route.controller) route.controller.resume(changed)
  else route.controller = route.mount!()
  route.url = location.href
  for (const link of links) {
    const saved = routes[link.pathname].url
    if (saved) link.href = saved
  }
  window.scrollTo({ top: changed ? 0 : route.scroll, behavior: 'instant' })
}

async function navigate(url: URL, push: boolean) {
  const route = routes[url.pathname]
  const id = ++request
  transition?.skipTransition()
  if (!route) return
  if (route === active) {
    header.removeAttribute('aria-busy')
    return
  }
  header.setAttribute('aria-busy', 'true')
  try {
    await prepare(route)
    if (id !== request) return
    const update = () => {
      if (id !== request) return
      swap(route, url, push)
      header.removeAttribute('aria-busy')
    }
    if (!reduced.matches && document.startViewTransition) {
      transition = document.startViewTransition(update)
      // Rapid navigation can skip the animation before its first frame.
      // The DOM update still runs and updateCallbackDone reports its errors.
      transition.ready.catch(error => {
        if (error.name !== 'AbortError') console.warn('View transition unavailable', error)
      })
      await transition.updateCallbackDone
    } else {
      update()
      reveal(document.querySelector('main'))
    }
  } catch (error) {
    if (id !== request) return
    console.error('Could not switch sections', error)
    location.assign(url)
  }
}

configure(active)
active.controller = (await active.load()).mount(active.page === 'atlas')
if (active.controller.finishStartup) {
  const atlas = document.querySelector<HTMLElement>('#atlas')!
  atlas.inert = true
  document.documentElement.dataset.globePainted = ''
  if (!document.hidden) await new Promise<void>((resolve) => {
    const fallback = setTimeout(resolve, 120)
    requestAnimationFrame(() => {
      clearTimeout(fallback)
      setTimeout(resolve, 0)
    })
  })
  active.controller.finishStartup()
  atlas.inert = false
}
active.url = location.href
if (analytics) pageview({ route: active.page, path: location.pathname })
header.inert = false
document.documentElement.dataset.ready = ''
delete document.documentElement.dataset.globePainted
history.scrollRestoration = 'manual'
// Warm only the destination the visitor is pointing at or focusing.
function warm(event: Event) {
  const link = event.target instanceof Element && event.target.closest('a')
  if (!link || (navigator as Navigator & { connection?: { saveData: boolean } }).connection?.saveData) return
  const route = routes[link.pathname]
  if (route && route !== active)
    prepare(route).catch(() => {
      route.pending = undefined
    })
}
tabs.addEventListener('pointerover', warm)
tabs.addEventListener('focusin', warm)
tabs.addEventListener('click', (event) => {
  const link = event.target instanceof Element && event.target.closest('a')
  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return
  event.preventDefault()
  const url = new URL(link.href)
  const target = routes[url.pathname]
  // The limited reader has a deliberately separate DOM and search index.
  if (url.searchParams.has('through') || new URL(location.href).searchParams.has('through') ||
      (target.url && new URL(target.url).searchParams.has('through'))) {
    location.assign(url)
    return
  }
  // Tab switches return to the last view. Contextual links in articles still
  // open the exact visit or model named by the link.
  navigate(new URL(target.url ?? url), true)
})
window.addEventListener('popstate', () => {
  const url = new URL(location.href)
  if (routes[url.pathname] !== active) navigate(url, false)
  else {
    if (header.hasAttribute('aria-busy')) navigate(url, false)
    active.url = url.href
  }
})

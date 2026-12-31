import {messages} from './messages.js'
import {japaneseItems,japaneseNames,placeNames} from './names.js'

const languages={en:'English',it:'Italiano',fr:'Français',es:'Español',de:'Deutsch',ja:'日本語'}
const locales=['it','fr','es','de','ja']
const storageKey='atlas-language'
const params=new URLSearchParams(globalThis.location?.search)
let saved
try{saved=globalThis.localStorage?.getItem(storageKey)}catch{}
const supported=code=>Object.hasOwn(languages,code)
export const locale=[params.get('lang'),saved,'en'].find(supported)
const index=locales.indexOf(locale)
const numberFormat=new Intl.NumberFormat(locale)
const pluralRules=new Intl.PluralRules(locale)

export function t(english,values={}){
  const translated=messages.get(english)?.[index]||placeNames.get(english)?.[index]
  // Outfits and scene labels share place, costume and power names.
  if(!translated&&index>=0&&english?.includes(' · ')){
    return english.split(' · ').map(part=>formName(part)).join(' · ')
  }
  return (translated||english).replace(/\{(\w+)\}/g,(token,key)=>values[key]??token)
}

export function count(n,singular,plural){
  return t(pluralRules.select(n)==='one'?singular:plural,{n:numberFormat.format(n)})
}

export const placeName=place=>placeNames.get(place.name)?.[index]||place.name
export const characterName=name=>locale==='ja'?japaneseNames.get(name)??name:locale==='de'&&name==='Monkey D. Luffy'?'Monkey D. Ruffy':name
export function itemName(name){
  const [base,variant]=name.split(' · ')
  const label=locale==='ja'?japaneseItems.get(base)??t(base):base==='Mammoth'?base:t(base)
  return variant?label+' · '+t(variant==='King Cobra'?'King cobra':variant):label
}
export function formName(label){
  const hybrid=label.match(/^(.+) hybrid$/)
  return hybrid?t('{animal} hybrid',{animal:t(hybrid[1])}):t(label)
}

const catalogs={
  it:()=>import('./content/it.json'),
  fr:()=>import('./content/fr.json'),
  es:()=>import('./content/es.json'),
  de:()=>import('./content/de.json'),
  ja:()=>import('./content/ja.json')
}
let content={},notes={}
export async function loadContent(){
  const load=catalogs[locale]
  if(!load)return
  const [places,descriptions]=await Promise.all([load(),import(`./notes/${locale}.json`)])
  content=places.default
  notes=descriptions.default
}
export const modelNote=english=>notes[english]??english
export const placeCopy=place=>content[place.name]??place

export function localizedHref(path){
  if(locale==='en'&&!params.has('lang'))return path
  const url=new URL(path,location.href)
  url.searchParams.set('lang',locale)
  return url.pathname+url.search+url.hash
}

export function localizePage(switchUrl=()=>new URL(location.href)){
  document.documentElement.lang=locale
  document.title=t(document.title)
  for(const node of document.querySelectorAll('[data-i18n]')){
    node.textContent=t(node.textContent.trim())
  }
  for(const node of document.querySelectorAll('[data-i18n-attrs]')){
    for(const attr of node.dataset.i18nAttrs.split(' ')){
      node.setAttribute(attr,t(node.getAttribute(attr)))
    }
  }
  if(params.get('lang')===locale){
    try{localStorage.setItem(storageKey,locale)}catch{}
  }
  const select=document.querySelector('#language')
  const current=document.createElement('span')
  current.lang=locale
  current.textContent=languages[locale]
  current.dataset.code=locale.toUpperCase()
  current.setAttribute('aria-hidden','true')
  select.before(current)
  for(const [code,label] of Object.entries(languages)){
    const option=new Option(label,code,false,code===locale)
    option.lang=code
    select.add(option)
  }
  select.setAttribute('aria-label',t('Language'))
  select.title=t('Language')+' · '+languages[locale]
  select.onchange=()=>{
    try{localStorage.setItem(storageKey,select.value)}catch{}
    const url=switchUrl()
    url.searchParams.set('lang',select.value)
    location.assign(url)
  }
}

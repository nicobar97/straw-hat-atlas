import {t} from '../i18n/index.js'
const media=matchMedia('(prefers-color-scheme: dark)')
let button
let preference
try{preference=localStorage.getItem('atlas-reference-theme')}catch{}
function apply(){
  if(!button)return
  const dark=preference==='dark'||(preference!=='light'&&media.matches)
  document.documentElement.dataset.theme=dark?'dark':'light'
  button.setAttribute('aria-pressed',String(dark))
  button.setAttribute('aria-label',t('Dark mode'))
  button.title=t(dark?'Switch to light mode':'Switch to dark mode')
}
media.addEventListener('change',apply)
export function setThemeControl(control){
  button=control
  if(!button){
    delete document.documentElement.dataset.theme
    return
  }
  apply()
  button.onclick=toggle
}
function toggle(){
  preference=document.documentElement.dataset.theme==='dark'?'light':'dark'
  try{localStorage.setItem('atlas-reference-theme',preference)}catch{}
  apply()
}

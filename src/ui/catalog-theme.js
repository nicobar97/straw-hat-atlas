import './masthead.js'
import {t} from '../i18n/index.js'
const media=matchMedia('(prefers-color-scheme: dark)')
const button=document.getElementById('theme-toggle')
let preference
try{preference=localStorage.getItem('atlas-reference-theme')}catch{}
function apply(){
  const dark=preference==='dark'||(preference!=='light'&&media.matches)
  document.documentElement.dataset.theme=dark?'dark':'light'
  button.setAttribute('aria-pressed',String(dark))
  button.setAttribute('aria-label',t('Dark mode'))
  button.title=t(dark?'Switch to light mode':'Switch to dark mode')
}
apply()
media.addEventListener('change',apply)
button.onclick=()=>{
  preference=document.documentElement.dataset.theme==='dark'?'light':'dark'
  try{localStorage.setItem('atlas-reference-theme',preference)}catch{}
  apply()
}

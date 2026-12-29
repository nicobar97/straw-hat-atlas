import {dismiss,reveal} from '../../ui/motion.js'
import {createIcons} from 'lucide'
import {t} from '../../i18n/index.js'

export function createPanel(panel,viewer,icons){
  let opener
  function hide(){
    const restore=panel.contains(document.activeElement)||document.activeElement===document.body&&opener
    viewer.detach()
    panel.hidden=true
    panel.className=''
    panel.replaceChildren()
    if(restore){
      const target=opener?.isConnected&&!opener.disabled?opener:document.querySelector('#search')
      target.focus({preventScroll:true})
    }
    opener=null
  }

  function show(kind,heading,body){
    const active=document.activeElement
    const replacing=panel.contains(active)
    if(!replacing)opener=active===document.body?document.querySelector('#search'):active
    viewer.detach()
    panel.hidden=false
    panel.className=kind
    panel.innerHTML=`<div class="top">${heading}<button id="close" title="${t('Close')}" aria-label="${t('Close')}"><i data-lucide="x"></i></button></div>${body}`
    panel.querySelector('#close').onclick=close
    reveal(panel)
    createIcons({icons})
    const title=panel.querySelector('.top h2')
    if(title&&(replacing||active.matches(':focus-visible'))){
      title.tabIndex=-1
      title.focus({preventScroll:true})
    }
  }
  function close(){
    if(!panel.hidden)dismiss(panel,hide)
  }
  return {show,hide,close}
}

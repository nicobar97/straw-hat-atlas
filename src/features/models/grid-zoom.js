import {reveal} from '../../ui/motion.js'
import {t} from '../../i18n/index.js'

export function connectGridZoom(grid,controls,captureGrid){
  const out=controls.querySelector('#grid-out')
  const reset=controls.querySelector('#grid-reset')
  const zoomIn=controls.querySelector('#grid-in')
  const key='atlas-model-grid-offset'
  let offset=0,columns,standard
  try{
    const saved=Number(localStorage.getItem(key))
    if(Number.isInteger(saved))offset=saved
  }catch{}

  function apply(){
    if(!grid.isConnected)return
    standard=Number(getComputedStyle(grid).getPropertyValue('--default-cols'))
    const width=grid.clientWidth
    const min=Math.max(1,Math.ceil(width/450))
    const max=Math.max(standard,Math.floor(width/84))
    columns=Math.min(max,Math.max(min,standard+offset))
    grid.style.setProperty('--cols',columns)
    grid.classList.toggle('dense',width/columns<155)
    out.disabled=columns===max
    zoomIn.disabled=columns===min
    reset.querySelector('span').textContent=columns
    reset.title=t('{n} per row',{n:columns})+' · '+t('Reset view')
    reset.setAttribute('aria-label',reset.title)
  }

  function change(next){
    // Keep the first visible model in view when changing density mid-scroll.
    const top=controls.closest('.toolbar').getBoundingClientRect().bottom
    const bounds=grid.getBoundingClientRect()
    let anchor
    if(bounds.top<top){
      for(let y=top+4;y<innerHeight&&!anchor;y+=24){
        anchor=document.elementFromPoint(bounds.left+12,y)?.closest('#grid .card')
      }
    }
    const before=anchor?.getBoundingClientRect().top
    const settle=captureGrid()
    offset=next-standard
    apply()
    if(anchor)window.scrollBy(0,anchor.getBoundingClientRect().top-before)
    settle()
    reveal(reset.querySelector('span'))
    try{localStorage.setItem(key,String(offset))}catch{}
  }
  out.onclick=()=>change(columns+1)
  zoomIn.onclick=()=>change(columns-1)
  reset.onclick=()=>change(standard)
  apply()
  new ResizeObserver(apply).observe(controls.closest('.toolbar'))
}

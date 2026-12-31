import {refreshView} from './motion.js'
import {Vector3} from 'three'
import {createElement,PersonStanding} from 'lucide'
import {characterScale} from '../scene/characters/scale.js'
import {locale,t} from '../i18n/index.js'
import './height-guide.css'

// Orthographic viewers fit each sculpt independently. Calibrate their world
// units against the resting body, keeping the original rig and effects intact.
export function heightGuide(canvas,camera,redraw){
  const button=document.createElement('button')
  button.type='button'
  button.className='height-toggle'
  button.title=t('Compare with a 180 cm person')
  button.setAttribute('aria-label',button.title)
  button.setAttribute('aria-pressed','false')
  button.append(createElement(PersonStanding),'180 cm')
  const person=document.createElement('div')
  person.className='height-guide'
  person.setAttribute('aria-hidden','true')
  person.innerHTML=`<svg viewBox="0 0 34 100" fill="currentColor">
    <ellipse cx="17" cy="6.4" rx="5.1" ry="6.4"/>
    <path d="M14 11v3L6 17Q4 18 3 24L0 48Q0 54 3 51L9 26L10 41
      Q7 46 8 58L11 95L7 98V100H15L17 58L19 100H27V98L23 95L26 58
      Q27 46 24 41L25 26L31 51Q34 54 34 48L31 24Q30 18 28 17L20 14V11Z"/>
  </svg>`
  let enabled=false,reference=0,body=0
  const foot=new Vector3(),projected=new Vector3()
  button.onclick=()=>{
    enabled=!enabled
    button.setAttribute('aria-pressed',String(enabled))
    camera.zoom=1
    redraw()
    refreshView(canvas)
  }
  function show(model,name,form,stop){
    reference=0
    if(!name){
      button.remove()
      person.remove()
      return
    }
    canvas.after(button,person)
    person.hidden=true
    const scale=characterScale(model,name,form,stop)
    scale.bounds.getCenter(foot)
    foot.y=scale.bounds.min.y
    body=scale.body
    reference=1.8/scale.metersPerUnit
    const {posedCm}=scale.height
    const ratio=new Intl.NumberFormat(locale,{maximumSignificantDigits:3}).format(posedCm/180)
    button.lastChild.textContent=posedCm>1800?'180 cm · ×'+ratio:'180 cm'
  }
  function fit(){
    if(!reference)return
    button.style.top=Math.max(0,canvas.offsetTop+canvas.clientHeight-button.offsetHeight-10)+'px'
    person.hidden=!enabled
    if(!enabled)return
    // Reserve a lane on the left and extra headroom for short characters.
    const aspect=camera.right/camera.top
    const room=Math.max(.4,1-108/canvas.clientHeight)
    const radius=Math.max(camera.top*1.32,reference/(2*room),reference*.74/aspect)
    const lift=Math.max(0,(reference-body)*.5)
    camera.left=-radius*aspect*1.24
    camera.right=radius*aspect*.76
    camera.top=radius+lift
    camera.bottom=-radius+lift
    camera.updateProjectionMatrix()
  }
  function draw(){
    if(!enabled||!reference)return
    projected.copy(foot).project(camera)
    const h=canvas.clientHeight
    const pixels=h*camera.zoom/(camera.top-camera.bottom)
    const height=reference*pixels*Math.abs(camera.matrixWorld.elements[5])
    person.hidden=height<.5
    person.style.height=height+'px'
    person.style.top=canvas.offsetTop+(1-projected.y)*h/2-height+'px'
  }
  return {show,fit,draw,dispose(){button.remove();person.remove()}}
}

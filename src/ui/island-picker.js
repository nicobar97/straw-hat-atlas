import {modelField,modelMotion} from './model-field.js'
import {shapePicker} from './shape-picker.js'
import {refreshView} from './motion.js'
import {islandCast} from '../data/island-cast.js'
import {characterName,formName,t} from '../i18n/index.js'
import {createElement,ScanSearch} from 'lucide'
import {Vector3} from 'three'
import './island-picker.css'

export function islandPicker(canvas,model,place,controls,draw){
  const actors=model.getObjectByName('Island cast')
  if(!actors?.children.length)return
  const bar=document.createElement('div')
  bar.className='island-picker'
  bar.dataset.tone='dark'
  const field=modelField('Show on island','cast',value=>value.split('|'))
  const picker=field.select
  field.search='Search characters'
  const lead=actors.children[0].children[0]
  const cast=islandCast(place)
  for(const member of cast){
    const name=characterName(member.name)
    function option(key,label){
      const item=new Option(label,member.name+'|'+key)
      item.selected=lead.name===member.name&&lead.userData.appearance===key
      picker.append(item)
    }
    option(member.base,name)
    for(const power of member.powers)option(power.appearance,name+' · '+formName(power.label))
  }
  const focus=document.createElement('button')
  focus.type='button'
  focus.className='ui-icon island-focus'
  focus.append(createElement(ScanSearch))
  focus.title=t('Character close-up')
  focus.setAttribute('aria-label',focus.title)
  focus.setAttribute('aria-pressed','false')
  const camera=controls.object
  let previous
  function closeUp(){
    previous??={target:controls.target.clone(),position:camera.position.clone(),zoom:camera.zoom}
    controls.autoRotate=false
    const actor=actors.children[0]
    controls.target.copy(actor.position)
    // Include nearby castmates without chasing distant rooftops or the sea.
    let low=0,high=0
    for(const pivot of actors.children){
      const rise=pivot.position.y-actor.position.y
      if(Math.abs(rise)>.4)continue
      low=Math.min(low,rise)
      high=Math.max(high,rise+pivot.children[0].scale.y)
    }
    const height=high-low
    controls.target.y+=low+height*.48
    const distance=Math.max(place.id===30?.32:.98,height*2.06)
    // Look across the gate towers at Enies Lobby and over the sails at Rusukaina.
    const direction=new Vector3(place.id===18?1.15:.35,place.id===25?.85:.32,1).normalize()
    camera.position.copy(controls.target).addScaledVector(direction,camera.isPerspectiveCamera?distance:10)
    if(camera.isOrthographicCamera)camera.zoom=Math.min(controls.maxZoom,camera.top/(distance*.38))
    camera.updateProjectionMatrix()
    controls.update()
    refreshView(canvas)
    focus.setAttribute('aria-pressed','true')
    draw()
  }
  function reset(){
    if(!previous)return
    controls.target.copy(previous.target)
    camera.position.copy(previous.position)
    camera.zoom=previous.zoom
    camera.updateProjectionMatrix()
    previous=null
    controls.update()
    refreshView(canvas)
    focus.setAttribute('aria-pressed','false')
    draw()
  }
  focus.onclick=()=>previous?reset():closeUp()
  const shapes=shapePicker(modelMotion)
  shapes.tab.remove()
  shapes.trigger.classList.add('ui-field')
  function sync(){
    field.sync()
    const [name,key]=picker.value.split('|')
    const power=cast.find(c=>c.name===name)?.powers.find(p=>p.appearance===key)
    shapes.update(name,key,value=>{
      actors.userData.select(name,value)
      closeUp()
    },place.id,power?.shapes)
    if(shapes.box.hidden)shapes.box.remove()
    else {
      field.box.after(shapes.box)
      const [person,form]=picker.selectedOptions[0].text.split(' · ')
      if(form){
        const subtitle=document.createElement('small')
        subtitle.textContent=form
        field.trigger.querySelector('span').replaceChildren(person,subtitle)
      }
    }
  }
  picker.onchange=()=>{
    sync()
    const [name,appearance]=picker.value.split('|')
    actors.userData.select(name,appearance)
    closeUp()
  }
  bar.append(field.box,focus)
  sync()
  canvas.after(bar)
  return {remove:()=>bar.remove(),reset}
}

export {mountEffects} from './effects.js'
import {bonney} from './crew/bonney.js'
import {lucci} from './crew/lucci.js'
import {childhood} from './crew/flashbacks.js'
import {lookFor} from '../../data/wardrobe.js'
import {luffyIdle} from './crew/luffy-idle.js'
import {state} from './states.js'
import {cleanForms,construct} from './constructs.js'
import {transform} from './transform.js'
import {formsFor,detailsFor} from '../../data/transformations.js'
import {featured,buildLead} from './crew/leads.js'
import {captain,captains} from './crew/captains.js'
import {shanks} from './crew/shanks.js'
import { Group } from 'three'
import { designs } from './designs.js'
import { workshop } from './shapes.js'
import { builds, figure } from './figure.js'
import { crew } from './crew/index.js'
import { creature } from './creatures.js'

export function createCharacter(name,form='base',miniature=false){
  const build=(design,power,look)=>buildCharacter(name,power,design,look,miniature)
  const look=lookFor(name,form)
  if(look){
    const power=look.power
    const direct=name==='Monkey D. Luffy'||name==='Tony Tony Chopper'||power==='asura'
    const root=build(designs[name],direct?power:'base',look)
    root.userData.appearance=form
    if(direct||power==='base')return root
    return detailsFor(name,power)?.renderer==='study'?state(root,name,power):transform(root,name,power,look)
  }
  if(form!=='base'&&!Object.hasOwn(formsFor(name),form))throw new RangeError('Unknown form '+form+' for '+name)
  if(!Object.hasOwn(designs,name))throw new RangeError('Unknown character '+name)
  if(name==='Jewelry Bonney'||(name==='Rob Lucci'&&form!=='base')){
    const root=new Group(),parts=workshop(miniature)
    root.name=name
    const builder=name==='Rob Lucci'?lucci:bonney
    builder(parts(root),parts,form)
    return root
  }
  if(cleanForms.has(form)){
    const root=new Group()
    root.name=name
    construct(root,name,form)
    return root
  }
  if(form==='copy'||form==='mirror'){
    const copy=createCharacter('Monkey D. Luffy','base',miniature)
    if(form==='mirror')copy.scale.x=-1
    copy.name=name
    return copy
  }
  if(form==='young'){
    const dragon=createCharacter(name,'dragon',miniature)
    dragon.scale.setScalar(.38)
    const p=workshop()(dragon)
    for(const s of [-1,1])for(let i=0;i<5;i++)p.ball('gold',s*(.44+i*.26),.36+.19*Math.sin(i),.51,.34)
    return dragon
  }
  if(form==='asura'||name==='Tony Tony Chopper'||(name==='Trafalgar Law'&&form==='disease'))return build(designs[name],form)
  const variant=detailsFor(name,form)
  if(variant?.renderer==='study'){
    const base=variant.design?build(variant.design,'base'):createCharacter(name,'base',miniature)
    return state(base,name,form)
  }
  if(form!=='base'&&form!=='sulong'&&name!=='Monkey D. Luffy'){
    const root=form==='dragon'?new Group():createCharacter(name,'base',miniature)
    root.name=name
    return transform(root,name,form)
  }
  return build(designs[name],form)
}

function buildCharacter(name,form,design,look,miniature){
  const [build,baseHair,style,top,bottom,accent,...details]=design.split(' ')
  const hair=form==='sulong'?'white':baseHair
  const humanoid=Object.hasOwn(builds,build)
  const traits=new Set(humanoid?details:[style,top])
  const has=keys=>keys.split(' ').some(k=>traits.has(k))
  const root=new Group()
  root.name=name
  const builder=name==='Shanks'?shanks:crew[name]
  const parts=workshop(miniature)
  if(builder){
    if(look?.has('child')){
      childhood(parts(root),parts,name,look)
      return root
    }
    builder(parts(root),parts,form,look)
    if(form==='giant')transform(root,name,form)
    if(name==='Monkey D. Luffy')root.animations.push(luffyIdle(root,form))
    return root
  }
  if(captains[name]||featured[name]){
    const sculpt=captains[name]?captain:buildLead
    sculpt(parts(root),{name,form,parts,hair,style,top,bottom,accent,has,build})
    return root
  }
  const model=humanoid?figure:creature
  if(form==='sulong')traits.delete('shades')
  model(root,{name,build,hair,style,top,bottom,accent,has,slim:build==='slim',parts})
  return form==='sulong'?transform(root,name,form):root
}

export function disposeCharacter(root){
  const resources=new Set()
  root.traverse(o=>{if(o.isMesh){resources.add(o.geometry);resources.add(o.material)}})
  for(const item of resources)item.dispose()
  root.removeFromParent()
}

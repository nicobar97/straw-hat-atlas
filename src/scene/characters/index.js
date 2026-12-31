import {crocodile} from './crew/crocodile.js'
import {mihawk} from './crew/mihawk.js'
import {caesar} from './crew/caesar.js'
import {momonosuke} from './crew/momonosuke.js'
import {battleDress} from './battle-dress.js'
import {hatchan} from './crew/hatchan.js'
import {zeus} from './zeus.js'
import {moveFor} from '../../data/shapes.js'
import {sculptMove} from './moves.js'
import {outfitIdle} from './crew/outfit-idle.js'
import {choreography} from './choreography.js'
import {castIdle} from './cast-idle.js'
import {crewIdle} from './crew/crew-idle.js'
export {mountEffects} from './effects.js'
import {nidhogg,revealedImu} from './elbaf.js'
import {bonney} from './crew/bonney.js'
import {lucci} from './crew/lucci.js'
import {childhood} from './crew/flashbacks.js'
import {castLook,lookFor} from '../../data/wardrobe.js'
import {gearByKey} from '../../data/gear-shapes.js'
import {gearMotion} from './crew/gear-motion.js'
import {luffyIdle} from './crew/luffy-idle.js'
import {birdBody,ironGiant} from './anatomy.js'
import {powerBody,muscleForms} from './power-bodies.js'
import {hybrid} from './hybrids.js'
import {state,animalBases} from './states.js'
import {cleanForms,construct} from './constructs.js'
import {transform} from './transform.js'
import {formsFor,detailsFor} from '../../data/transformations.js'
import {featured,buildLead} from './crew/leads.js'
import {captain,captains} from './crew/captains.js'
import {officers} from './crew/officers.js'
import {shanks} from './crew/shanks.js'
import { Group } from 'three'
import { designs } from './designs.js'
import { workshop } from './shapes.js'
import { builds, figure } from './figure.js'
import { crew } from './crew/index.js'
import { creature } from './creatures.js'

export function createCharacter(name,form='base',miniature=false,stop,costume){
  const move=moveFor(name,form)
  if(move?.costume){
    const body=createCharacter(name,move.source,miniature,move.stop,move.costume)
    battleDress(body,move.costume)
    // The story stage supplies these props separately from the actor.
    if(move.costume==='prisoner'){
      const parts=workshop(miniature)
      for(const hand of body.getObjectsByProperty('name','Hand')){
        const cuff=parts(hand)
        cuff.drum('ink',0,.172,0,.171,.172,.141)
        cuff.ring('silver',0,.17,0,.172,.021,true)
        for(let i=0;i<4;i++)cuff.ring('silver',0,.121-i*.137,-.174,.081,.021).rotation.y=(i%2)*1.571
      }
    }
    if(move.costume==='serving'){
      for(const arm of body.getObjectsByProperty('name','Serving arm'))arm.rotation.x=-.83
    }
    body.userData.appearance=form
    return body
  }
  if(move){
    if(move.sculpt==='baby')return createCharacter(name,move.source,miniature,stop)
    const body=assemble(name,move.source,miniature,stop,costume)
    return sculptMove(body,move,miniature)
  }
  const root=assemble(name,form,miniature,stop,costume,form==='base'&&!costume)
  if(!crew[name]){
    root.animations.push(castIdle(root,name,lookFor(name,form)?.power??form))
  }else{
    const look=lookFor(name,form)
    if(name!=='Monkey D. Luffy')root.animations.push(crewIdle(root,name,look?.power??form))
    if(look)root.animations[0]=outfitIdle(root,name,look)
  }
  return root
}

function assemble(name,form,miniature,stop,costume,basePose=false){
  const kick=choreography[name]?.[form]?.split(' ').includes('kick')
  const build=(design,power,look)=>buildCharacter(name,power,design,look,miniature,kick,stop,costume,basePose)
  const look=lookFor(name,form)
  if(look){
    const power=look.power
    const direct=name==='Monkey D. Luffy'||name==='Tony Tony Chopper'||power==='diable'||power==='ifrit'||power==='asura'||power==='gigante'||power==='demonio'
    const root=build(designs[name],direct?power:'base',look)
    root.userData.appearance=form
    if(direct||power==='base')return root
    return detailsFor(name,power)?.renderer==='study'?state(root,name,power):transform(root,name,power,look)
  }
  if(form!=='base'&&!Object.hasOwn(formsFor(name),form))throw new RangeError('Unknown form '+form+' for '+name)
  if(!Object.hasOwn(designs,name))throw new RangeError('Unknown character '+name)
  if(name==='Zeus'){
    const root=new Group(),parts=workshop(miniature)
    root.name=name
    zeus(parts(root),parts,form==='storm')
    return root
  }
  if(name==='Portgas D. Ace'&&form==='fire')return build(designs[name],form)
  if((name==='Loki'&&form==='beast')||(name==='Imu'&&form==='devil')){
    const root=new Group(),parts=workshop(miniature)
    root.name=name
    const sculpt=name==='Loki'?nidhogg:revealedImu
    sculpt(parts(root),parts)
    return root
  }
  if(name==='Jewelry Bonney'||(name==='Rob Lucci'&&form!=='base')){
    const root=new Group(),parts=workshop(miniature)
    root.name=name
    const builder=name==='Rob Lucci'?lucci:bonney
    builder(parts(root),parts,form)
    return root
  }
  if(form==='hybrid'||form==='awakened'){
    const root=new Group()
    root.name=name
    hybrid(root,workshop(miniature),name,form==='awakened')
    return root
  }
  if(muscleForms.has(form)||(name==='Bepo'&&form==='sulong'))return build(designs[name],form)
  if(['adult','drained','female','disease'].includes(form)&&name!=='Trafalgar Law'){
    const design=form==='adult'?'strong black long pink wine yellow robe sword sash':form==='drained'?'slim brown bun purple pink gold robe scarf flowers':detailsFor(name,form)?.design??designs[name]
    return build(design,form)
  }
  if(form==='hunger'||form==='empowered')return state(build(designs[name],form),name,form)
  if(form==='before'||form==='revealed')return state(build(detailsFor(name,form).design,form),name,form)
  if(animalBases.has(form))return state(build(designs[name],form),name,form)
  if(cleanForms.has(form)){
    const root=new Group()
    root.name=name
    construct(root,name,form)
    return root
  }
  if(form==='copy'||form==='mirror'){
    const copy=createCharacter('Monkey D. Luffy','base',miniature)
    if(form==='mirror')copy.scale.x=-1
    copy.animations.length=0
    copy.name=name
    return copy
  }
  if(form==='young'){
    const dragon=new Group()
    dragon.name=name
    transform(dragon,name,form)
    dragon.scale.setScalar(.38)
    const p=workshop()(dragon)
    for(const s of [-1,1])for(let i=0;i<5;i++)p.ball('gold',s*(.44+i*.26),.36+.19*Math.sin(i),.51,.34)
    return dragon
  }
  if(form==='diable'||form==='ifrit'||form==='asura'||form==='gigante'||form==='demonio'||name==='Tony Tony Chopper'||(name==='Trafalgar Law'&&form==='disease'))return build(designs[name],form)
  if(form==='reversi')return state(build(designs[name],form),name,form)
  const variant=detailsFor(name,form)
  if(variant?.renderer==='study'){
    const base=variant.design?build(variant.design,'base'):assemble(name,'base',miniature,stop,costume)
    return state(base,name,form)
  }
  if(form!=='base'&&form!=='sulong'&&name!=='Monkey D. Luffy'){
    const root=form==='dragon'?new Group():assemble(name,'base',miniature,stop,costume)
    root.name=name
    return transform(root,name,form)
  }
  return build(designs[name],form)
}

function buildCharacter(name,form,design,look,miniature,kick,stop,costume,basePose){
  // Temporary battle dress belongs to one scene, never the global catalog.
  if(costume==='unmasked')design='strong white long black black gray darkWings sword stern'
  if(costume==='axe-hand')design=design.replace(' axeHand','')
  if(costume==='cat-claws')design=design.replace(' claws','')
  if(costume==='six-swords')design=design.replace(' swords','')
  if(costume==='iron-net')design=design.replace(' spear','').replace(' armor','')
  if(costume==='warden')design=design.replace(' spear','').replace(' grin','')
  if(costume==='shusui')design=design.replace(' sword','')
  if(costume==='map-room')design=design.replace(' cap','')
  if(costume==='prisoner'||costume==='freed')design=design.replace(' cowboy','').replace(' grin','')
  if(costume==='pacifista')design=design.replace(' book paws','')
  const outfit=look??castLook(name,stop)
  if(name==='Mr. 9'&&outfit?.id==='later')design='regular orange part pine black pink scarf'
  if(name==='Wapol'&&outfit?.id==='king')design='round purple bob wine wine black fur coat cape'
  if(name==='Charlos'&&outfit?.id==='home')design=design.replace(' bubble gun','')
  const [build,baseHair,style,top,bottom,accent,...details]=design.split(' ')
  const hair=form==='sulong'?'white':baseHair
  const humanoid=Object.hasOwn(builds,build)
  const traits=new Set(humanoid?details:[style,top])
  const has=keys=>keys.split(' ').some(k=>traits.has(k))
  const root=new Group()
  root.name=name
  const builder=name==='Shanks'?shanks:crew[name]
  const parts=workshop(miniature)
  if(form==='base'&&!look&&officers[name]){
    officers[name](parts(root),parts)
    return root
  }
  if(muscleForms.has(form)||(name==='Bepo'&&form==='sulong')){
    powerBody(root,{name,form,parts,hair,style,top,bottom,accent,has,build})
    return form==='sulong'?transform(root,name,form):root
  }
  if(builder){
    if(look?.has('child')){
      childhood(parts(root),parts,name,look)
      return root
    }
    builder(parts(root),parts,form,look&&costume?{...look,mood:costume}:look,stop)
    if(form==='giant'||form==='gigante'||form==='demonio')transform(root,name,form,look)
    if(name==='Monkey D. Luffy'){
      const animate=form==='small'||gearByKey.get(form)?.variant?gearMotion:luffyIdle
      root.animations.push(animate(root,form))
    }
    return root
  }
  if(name==='Crocodile'){
    crocodile(parts(root),parts,outfit)
    return root
  }
  if(name==='Dracule Mihawk'&&(basePose||outfit)){
    mihawk(parts(root),parts,outfit?.id==='farm')
    return root
  }
  if(name==='Caesar Clown'){
    caesar(parts(root),parts,outfit?.id==='gastino')
    return root
  }
  if(name==='Kozuki Momonosuke'&&(form==='base'||form==='adult')){
    momonosuke(parts(root),parts,form==='adult')
    return root
  }
  if(name==='Hatchan'&&(basePose||look)){
    hatchan(parts(root),{parts,look:outfit})
    return root
  }
  if(captains[name]||featured[name]){
    const sculpt=captains[name]?captain:buildLead
    sculpt(parts(root),{name,form,basePose:basePose&&!outfit,look:outfit,stop,parts,hair,style,top,bottom,accent,has,build,kick,costume})
    return root
  }
  const model=name==='Emet'?ironGiant:['Morgans','Monet'].includes(name)?birdBody:humanoid?figure:creature
  if(name==='Hannyabal'&&outfit?.id==='chief'){
    traits.delete('horns')
    traits.delete('spear')
  }
  if(name==='Jabra')traits.delete('wolf')
  if(name==='Chaka')traits.delete('jackal')
  if(name==='Who’s-Who'){traits.delete('cat');traits.delete('mask')}
  if(name==='Hody Jones'){traits.delete('fur');traits.add('teeth')}
  if(name==='Bartolomeo'){traits.delete('fur');traits.add('open')}
  if(name==='Caesar Clown')traits.delete('stripes')
  if(form==='sulong')traits.delete('shades')
  const animalBase=animalBases.has(form)
  if(animalBase)traits.delete('spider')
  model(root,{form,basePose,costume,look:outfit,stop,kick,animalBase,name,build,hair,style,top,bottom,accent,has,slim:build==='slim',parts})
  return form==='sulong'?transform(root,name,form):root
}

export function disposeCharacter(root){
  const resources=new Set()
  root.traverse(o=>{if(o.isMesh){resources.add(o.geometry);resources.add(o.material)}})
  for(const item of resources)item.dispose()
  root.removeFromParent()
}

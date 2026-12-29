import {appearancesFor,lookFor} from '../src/data/wardrobe.js'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {formsFor} from '../src/data/transformations.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'
import {characterIdle} from '../src/scene/characters/idle.js'

const name='Monkey D. Luffy'
for(const form of ['base',...Object.keys(formsFor(name))]){
  const figure=createCharacter(name,form)
  const [clip]=figure.animations
  assert.ok(clip.validate(),form)
  const idle=characterIdle(figure)
  const pose=()=>{
    figure.updateMatrixWorld()
    const result=[]
    figure.traverse(node=>{if(node.isMesh)result.push(...node.matrixWorld.elements)})
    return result
  }
  const rest=pose()
  idle(0)
  const start=pose()
  idle(clip.duration*.41)
  assert.notDeepEqual(pose(),start,form)
  idle(clip.duration)
  assert.deepEqual(pose(),start,form)
  idle(null)
  assert.deepEqual(pose(),rest,form)
  disposeCharacter(figure)
}

// Elephant Gun must drive forward without pulling the feet off the deck
// or scaling the fist with the stretching sleeve.
const third=createCharacter(name,'g3')
const play=characterIdle(third)
const fist=third.getObjectByName('Armament')
const sleeve=third.getObjectByName('Sleeve')
const legs=third.getObjectByName('Lower body')
const reach=fist.position.z
third.updateMatrixWorld()
const planted=legs.matrixWorld.clone()
function sample(phase){
  play(phase*third.animations[0].duration)
  third.updateMatrixWorld()
  assert(legs.matrixWorld.equals(planted))
  assert.deepEqual(fist.scale.toArray(),[1,1,1])
  assert(Math.abs(fist.position.z-reach*sleeve.scale.z)<1e-5,'Cuff separated from wrist')
  return fist.getWorldPosition(new Vector3())
}
const extended=sample(0),drawn=sample(.55),impact=sample(.625)
assert(extended.distanceTo(impact)<1e-5)
assert(impact.z-drawn.z>1.5 && drawn.x-impact.x>1,'Punch must travel forward and across')
assert(sample(.715).z<impact.z,'Missing recoil')
assert(sample(.55).equals(drawn),'Seeking changed the pose')
play(null)
disposeCharacter(third)

// Both versions wind up behind the shoulder and spin the rifle through
// the strike without rotating the torso or displacing the legs.
for(const key of ['goldenrifle','look-sky-goldenrifle']){
  const model=createCharacter(name,key)
  const idle=characterIdle(model)
  const torso=model.getObjectByName('Upper body')
  const lower=model.getObjectByName('Lower body')
  const coil=model.getObjectByName('Rolled arm')
  const wrist=model.getObjectByName('Rifle wrist')
  const ball=model.getObjectByName('Gold ball')
  model.updateMatrixWorld(true)
  const stance=[torso,lower].map(node=>node.matrixWorld.clone())
  const length=wrist.position.y
  function frame(t){
    idle(t*model.animations[0].duration)
    model.updateMatrixWorld(true)
    assert(torso.matrixWorld.equals(stance[0]),key+' torso moved at '+t)
    assert(lower.matrixWorld.equals(stance[1]),key+' legs moved at '+t)
    assert.equal(wrist.rotation.y,coil.rotation.y)
    const belt=node=>node.localToWorld(new Vector3(0,3.89,0))
    assert(belt(torso).distanceTo(belt(lower))<1e-5,key+' hip drift at '+t)
    const end=coil.localToWorld(new Vector3(0,length,0))
    assert(end.distanceTo(wrist.getWorldPosition(new Vector3()))<1e-5,key)
    assert.deepEqual(ball.scale.toArray(),[1,1,1])
    const center=ball.getWorldPosition(new Vector3())
    assert(Math.hypot(center.x,center.z)+1.27<model.userData.motionRadius,key)
    return center
  }
  const behind=frame(0)
  assert(behind.z < -3 && behind.y < 2,key)
  frame(.2)
  assert(coil.scale.y<.85 && coil.rotation.y < -5,key)
  const impact=frame(.62)
  assert(impact.z>5 && coil.scale.y>1.2,key)
  assert(Math.abs(wrist.rotation.y-4*Math.PI)<.01,key)
  for(let i=0;i<120;i++)frame(i/120)
  assert(frame(1).equals(behind),key)
  idle(null)
  assert.equal(wrist.rotation.y,0)
  disposeCharacter(model)
}

// Inspect deformed vertices rather than joint matrices for the pumping stroke.
for(const key of Object.keys(appearancesFor(name))){
  if((lookFor(name,key)?.power??key)!=='g2')continue
  const model=createCharacter(name,key)
  const idle=characterIdle(model)
  const shins=model.getObjectsByProperty('name','Gear 2 shin')
  const feet=model.getObjectsByProperty('name','Footwear')
  assert.equal(shins.length,2,key)
  model.updateMatrixWorld(true)
  const planted=feet.map(foot=>foot.matrixWorld.clone())
  function sample(t){
    idle(t*model.animations[0].duration)
    model.updateMatrixWorld(true)
    feet.forEach((foot,i)=>assert(foot.matrixWorld.equals(planted[i]),key))
    return shins.map(shin=>{
      const base=shin.geometry.attributes.position
      const point=new Vector3()
      let peak=0,height=0
      for(let i=0;i<base.count;i++){
        shin.getVertexPosition(i,point)
        const change=Math.hypot(point.x,point.z)-Math.hypot(base.getX(i),base.getZ(i))
        if(point.y===0||i===base.count-1)assert(Math.abs(change)<1e-6,key)
        if(change>peak){peak=change;height=point.y}
      }
      return {peak,height}
    })
  }
  for(const start of [0,.43]){
    const low=sample(start+.15),high=sample(start+.3)
    low.forEach(({peak,height},i)=>{
      assert(peak>.06&&high[i].peak>.08,key)
      assert(high[i].height>height*1.6,key)
    })
  }
  idle(null)
  for(const shin of shins)assert(shin.morphTargetInfluences.every(v=>v===0),key)
  disposeCharacter(model)
}

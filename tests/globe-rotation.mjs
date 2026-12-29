import assert from 'node:assert/strict'
import {globeRotation} from '../src/features/atlas/rotation.js'

const rotation=globeRotation()
assert.equal(rotation.drag(2,0,16,16),1)
assert.equal(rotation.release(16),undefined)

const gains=[]
for(let t=32;t<=160;t+=16)gains.push(rotation.drag(24,0,16,t))
assert.ok(gains[0]>1&&gains[0]<gains.at(-1))
assert.equal(gains.at(-1),2)
assert.equal(rotation.release(280),undefined)

function coast(interval){
  const glide=rotation.release(160)
  let distance=0,previous=Infinity
  for(let t=160+interval;t<4000;t+=interval){
    const {dx,dy,done}=glide(t)
    assert.ok(dx>0&&dx<previous)
    assert.equal(dy,0)
    distance+=dx
    previous=dx
    if(done)return distance
  }
  assert.fail('Globe did not stop')
}
assert.ok(Math.abs(coast(8)-coast(32))<1)
assert.ok(coast(16)>1500)
assert.equal(rotation.release(160)(2160).done,false)
assert.equal(rotation.drag(-2,0,16,176),1)
rotation.reset()
assert.equal(rotation.release(176),undefined)

// Same drag distance, different speed at release.
function throwDistance(steps){
  rotation.reset()
  let time=0
  for(const dx of steps)rotation.drag(dx,0,16,time+=16)
  return rotation.release(time)?.(time+4000).dx??0
}
assert.ok(throwDistance([4,8,16,24])>throwDistance([24,16,8,4])*2)
assert.equal(throwDistance([24,16,4,2,1,1,1,1,1]),0)
assert.ok(throwDistance([15,12,-20,-24])<0)

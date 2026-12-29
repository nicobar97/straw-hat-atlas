import assert from 'node:assert/strict'
import {Group,AnimationClip,NumberKeyframeTrack} from 'three'
import {characterIdle} from '../src/scene/characters/idle.js'

const actor=new Group()
actor.scale.setScalar(.38)
actor.rotation.y=.4
const idle=characterIdle(actor)
idle(1)
actor.updateMatrix()
const pose=actor.matrix.clone()
assert.notEqual(actor.scale.y,.38)
assert.notEqual(actor.rotation.y,.4)
idle(2)
idle(1)
actor.updateMatrix()
assert.ok(actor.matrix.equals(pose))
idle(null)
assert.equal(actor.scale.y,.38)
assert.equal(actor.rotation.y,.4)

actor.animations.push(new AnimationClip('Idle',1,[new NumberKeyframeTrack('.position[y]',[0,1],[0,1])]))
const custom=characterIdle(actor)
custom(.5)
assert.equal(actor.position.y,.5)
assert.equal(actor.scale.y,.38)
custom(null)
assert.equal(actor.position.y,0)

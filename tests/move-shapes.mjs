import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3} from 'three'
import {moves} from '../src/data/moves.js'
import {mainAppearance,shapedAppearance,shapeGroup,shapeKey,moveFor} from '../src/data/shapes.js'
import {outfitOptions} from '../src/data/wardrobe.js'
import {createCharacter,disposeCharacter} from '../src/scene/characters/index.js'

const audit=readFileSync(new URL('../docs/move-shape-audit.csv',import.meta.url),'utf8')
const picks=audit.trim().split(/\r?\n/).map(line=>line.slice(1,-1).split('","'))
  .filter(([,decision])=>decision==='A'||decision==='B')
assert.equal(picks.length,300)
for(const [name,,label,,,parent] of picks){
  assert(moves.get(name)?.some(m=>m.parent===parent&&m.label===label),name+' '+label)
}

let count=0,pairs=0
for(const [name,list] of moves){
  assert.equal(new Set(list.map(m=>m.key)).size,list.length,name)
  for(const move of list){
    const value=move.parent+'~'+move.key
    assert.equal(shapedAppearance(name,move.parent,move.key),value)
    assert.equal(mainAppearance(name,value),move.parent)
    assert.equal(shapeKey(name,value),move.key)
    assert.equal(moveFor(name,value).sculpt,move.sculpt)
    assert(!shapeGroup(name,move.parent,34)?.options.some(o=>o.value===value))
    for(const mini of [true,false]){
      const root=createCharacter(name,value,mini)
      const box=new Box3().setFromObject(root,true)
      assert([...box.min,...box.max].every(Number.isFinite),name+' '+value)
      assert(!box.isEmpty())
      root.traverse(o=>{
        if(!o.isMesh)return
        const normal=o.geometry.attributes.normal
        if(normal)assert(normal.array.every(Number.isFinite),name+' '+value+' normals')
      })
      disposeCharacter(root)
    }
    count++
  }
  for(const row of outfitOptions(name).slice(1))for(const base of row.forms.values()){
    const group=shapeGroup(name,base)
    if(group?.parent!==base)continue
    for(const o of group.options){
      if(!o.value.includes('~'))continue
      assert.equal(mainAppearance(name,o.value),base)
      assert.equal(shapedAppearance(name,base,o.key),o.value)
      const root=createCharacter(name,o.value,true)
      const box=new Box3().setFromObject(root,true)
      assert([...box.min,...box.max].every(Number.isFinite),name+' '+o.value)
      disposeCharacter(root)
      pairs++
    }
  }
}
assert.equal(count,302)
assert.equal(moveFor('Tony Tony Chopper','look-raid-monster~move-baby-geezer').source,'look-raid-baby')
assert(!moveFor('Tony Tony Chopper','look-lobby-monster~move-baby-geezer'))
assert(!moveFor('Nami','base~move-oni-giri'))
assert(!moveFor('Monkey D. Luffy','look-child~move-gum-gum-pistol'))
console.log(count,'moves for',moves.size,'characters and',pairs,'outfit pairs checked')

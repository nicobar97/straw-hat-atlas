import {outfitGestures} from '../../src/scene/characters/crew/outfit-gestures.js'
import {choreography} from '../../src/scene/characters/choreography.js'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {models} from '../../models/catalog.js'
import {designs} from '../../src/scene/characters/designs.js'
import {createCharacter,disposeCharacter} from '../../src/scene/characters/index.js'
import {characterIdle} from '../../src/scene/characters/idle.js'
import {lookFor} from '../../src/data/wardrobe.js'

const rows=models.filter(item=>item.character)
assert.deepEqual(new Set(rows.filter(r=>!r.form).map(r=>r.character)),new Set(Object.keys(designs)))
const totals={},seen=new Map()
const csv=[['Character','Catalog','Kind','Key','Animation','Same tracks as','Opening','Response']]
for(const {character:name,type,form='base'} of rows){
  const look=lookFor(name,form)
  const kind=form==='base'?type:look?'wardrobe':'form'
  const root=createCharacter(name,form)
  const clip=root.animations.find(c=>c.name.toLowerCase()==='idle')
  let status='Shared idle',same=''
  if(clip){
    assert(clip.validate(),name+' '+form)
    const play=characterIdle(root)
    function pose(phase){
      play(clip.duration*phase)
      root.updateMatrixWorld(true)
      const result=[]
      root.traverse(o=>{if(o.isMesh)result.push(...o.matrixWorld.elements)})
      assert(result.every(Number.isFinite))
      return result
    }
    const start=pose(0)
    assert.notDeepEqual(pose(.41),start,name+' '+form)
    assert.deepEqual(pose(1),start,name+' '+form)
    play(null)
    // Normalize time and pose so a speed or rest-angle change cannot pass as a new routine.
    const signature=JSON.stringify(clip.tracks.map(track=>{
      const [uuid,path]=track.name.split('.')
      const target=root.getObjectByProperty('uuid',uuid)
      return [target===root?'root':target.name,path,...Array.from(track.times,t=>Math.round(t/clip.duration*10000)),...Array.from(track.values,v=>Math.round((v-track.values[0])*10000))]
    }).sort())
    same=seen.get(signature)??''
    if(!same)seen.set(signature,name+' / '+form)
    status=same?'Reused curves':'Custom clip'
  }
  const counts=totals[kind]??={}
  counts[status]=(counts[status]??0)+1
  const sequence=look?outfitGestures[name][look.id]:choreography[name]?.[form]
  const [opening,response]=sequence?.split(' ')??['','']
  csv.push([name,type,kind,form,status,same,opening,response])
  disposeCharacter(root)
}
await writeFile(new URL('../../docs/animation-audit.csv',import.meta.url),csv.map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\n')+'\n')
console.table(totals)
console.log(rows.length,'entries',seen.size,'distinct track sets')

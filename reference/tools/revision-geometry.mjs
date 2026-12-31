// Audit only the visible assembly. Contact below zero is a review signal,
// since some forms deliberately have smoke or effects below the feet.
import {Box3,Vector3} from 'three'
import {mkdirSync,writeFileSync} from 'node:fs'
import {collections} from '../../src/catalog/models.js'
import {createCharacter,disposeCharacter} from '../../src/scene/characters/index.js'
const audit={}
for(const {base,entries} of collections){
  const name=base.character
  if(!name)continue
  const group=audit[name]={}
  for(const entry of entries){
    const key=entry.form??'base'
    const model=createCharacter(name,key)
    try{
      model.updateMatrixWorld(true)
      const exact=new Box3(),point=new Vector3()
      let meshes=0
      model.traverseVisible(node=>{
        if(!node.isMesh)return
        meshes++
        const pos=node.geometry.attributes.position
        if(!pos?.count)throw Error(name+' '+key+' missing positions')
        for(let i=0;i<pos.count;i++)exact.expandByPoint(point.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld))
      })
      if(!meshes||exact.isEmpty()||![...exact.min,...exact.max].every(Number.isFinite))throw Error(name+' '+key+' invalid bounds')
      const head=model.getObjectByName('Head')??model.getObjectByName('Portrait')
      const portrait=head&&new Box3().setFromObject(head,true)
      const height=exact.max.y-exact.min.y
      if(!(height>0)||Object.hasOwn(group,key))throw Error(name+' invalid or duplicate '+key)
      group[key]={meshes,floor:+exact.min.y.toFixed(3),height:+height.toFixed(3),head:portrait?Math.round(400*(portrait.max.y-portrait.min.y)/height):null}
    }finally{disposeCharacter(model)}
  }
}
mkdirSync('reference/.work',{recursive:true})
writeFileSync('reference/.work/revision-geometry.json',JSON.stringify(audit))
console.log(Object.keys(audit).length,Object.values(audit).reduce((n,g)=>n+Object.keys(g).length,0))

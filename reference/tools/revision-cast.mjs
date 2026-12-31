import {islandLeads} from '../../src/scene/island-actors.js'
import * as T from 'three'
import {storyScene} from '../../src/scene/story/index.js'
import {createCharacter} from '../../src/scene/characters/index.js'
import {story} from '../../src/data/story.js'
import {fights} from '../../src/data/encounters.js'
import {islandCast} from '../../src/data/island-cast.js'
import {places} from '../../src/data/places.js'
import {characterGroups} from '../../src/data/character-groups.js'
import {collections} from '../../src/catalog/models.js'
const seen={}
function mark(name,key){(seen[name]??=new Set()).add(key)}
for(const [id,beats] of Object.entries(story))for(const [kind] of Object.values(beats).flat()){
 const group=(parent)=>{const g=new T.Group();parent?.add(g);return g}
 const shape=(p,geo,color)=>{const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({color:color??0xffffff}));p.add(mesh);return mesh}
 const actor=(name,key,h,stop,costume)=>{mark(name,'story/'+kind);return createCharacter(name,key,true,stop,costume)}
 storyScene({stop:+id,kind},{group,shape,actor,ring:p=>shape(p,new T.TorusGeometry()),cleanup:[]})
}
for(const [id,entries] of Object.entries(fights))entries.forEach(({hero,enemy,opponent},i)=>{for(const n of [hero,enemy,opponent])mark(n,'fight/'+id+'/'+i)})
for(const place of places)for(const {name} of islandCast(place)){
  mark(name,'island/'+place.id)
  if(islandLeads[place.id]?.includes(name))mark(name,'lead/'+place.id)
}
const gallery=Object.fromEntries(collections.filter(c=>c.base.character).map(({base,entries})=>
  [base.character,entries.map(item=>[item.key,item.title,item.form??"base",item.category??""])]))
console.log(JSON.stringify({gallery,crews:characterGroups.Pirates,places:places.map(p=>p.name),
  seen:Object.fromEntries(Object.entries(seen).map(([name,set])=>[name,[...set]]))}))

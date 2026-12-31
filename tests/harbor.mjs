import assert from 'node:assert/strict'
import {Box3,Raycaster,Vector3} from 'three'
import {places} from '../src/data/places.js'
import {shipsAt} from '../src/catalog/island-ships.js'
import {buildModel} from '../src/scene/models.js'
import {addHarbor,localCrew,pickVessel} from '../src/scene/ships/harbor.js'
import {animateModel,disposeModel} from '../src/scene/island-life.js'
import {time,siteWidth} from '../src/scene/tide.js'

const namesAt=(id,key)=>localCrew(shipsAt(id).find(({ship})=>ship.key===key).ship,places[id]).map(m=>m.name)
assert.deepEqual(namesAt(21,'polar-tang'),['Trafalgar Law','Bepo'])
assert.deepEqual(namesAt(30,'polar-tang'),['Trafalgar Law','Bepo','Shachi','Penguin','Jean Bart'])
assert.deepEqual(namesAt(21,'marine-battleship'),[])
assert.deepEqual(namesAt(26,'marine-battleship'),['Sentomaru'])
assert.deepEqual(namesAt(27,'noah'),[])
assert.deepEqual(namesAt(28,'mini-merry-ii'),['Monkey D. Luffy','Roronoa Zoro','Usopp','Nico Robin'])

// Even the bottom of Weatheria’s balloon must clear the sea at both zoom levels.
for(const id of [15,61])for(const detail of [false,true]){
  const model=buildModel(places[id],detail)
  animateModel(model)
  assert(new Box3().setFromObject(model).min.y>.3,places[id].name+' clears the ocean')
  disposeModel(model)
}

const expected={
  0:[],5:['Going Merry'],
  8:['Going Merry'],15:['Going Merry','Maxim'],17:['Going Merry'],18:[],19:[],
  20:['Thousand Sunny','Mini-Merry II'],21:['Thousand Sunny','Polar Tang','Victoria Punk','Jewelry Margherita',
    'Nostra Castello','Liberal Hind','Grudge Dolph','Stay Tune','Hanjomaru','Marine Battleship'],23:['Marine Battleship'],
  24:['Moby Dick','Marine Battleship'],
  26:['Thousand Sunny','Perfume Yuda','Marine Battleship'],27:['Thousand Sunny','Noah'],28:['Thousand Sunny','Mini-Merry II'],
  29:['Thousand Sunny'],30:['Thousand Sunny','Polar Tang'],
  32:['Thousand Sunny','Polar Tang'],33:['Thousand Sunny'],34:['Thousand Sunny','Great Eirik'],
  46:['Oro Jackson'],63:['Thriller Bark'],65:['Polar Tang']
}
for(const place of places){
  const {id}=place
  if(!shipsAt(id).length&&!expected[id])continue
  const scene=buildModel(place,true)
  const harbor=addHarbor(scene,id,siteWidth(place)/536)
  scene.updateMatrixWorld(true)
  const mounts=harbor?.children??[]
  const names=mounts.map(m=>m.children[0].children[0].name)
  if(expected[id])assert.deepEqual(names,expected[id],place.name)
  const roster=shipsAt(id).map(entry=>entry.ship.id)
  for(const mount of mounts){
    assert.ok(roster.includes(mount.name))
    const [ship]=mount.children
    const record=mount.userData.ship
    if(id===15){
      const {x,y,z}=mount.position
      assert(y>.9,'Sky ships are above the Blue Sea')
      if(record.key==='going-merry'){
        const ray=new Raycaster(new Vector3(x,2,z),new Vector3(0,-1,0))
        const cloud=ray.intersectObjects(scene.children.filter(node=>node!==harbor),true)[0]
        assert(cloud&&Math.abs(cloud.point.y-y)<.09,'Merry rests on the White Sea')
      }
    }
    if(record.crewStop!=null){
      const names=ship.children[1].children.map(actor=>actor.name)
      if(id===5)assert.deepEqual(names,['Monkey D. Luffy','Roronoa Zoro','Nami','Usopp'])
      if(id===17)assert.equal(names.length,7)
      if(id===20)assert.ok(!names.includes('Brook'))
      if(id===29)assert.equal(names.length,9)
      if(id===31)assert.ok(!names.includes('Sanji'))
      if(id===32)assert.deepEqual(names,['Monkey D. Luffy','Nami','Sanji','Tony Tony Chopper','Brook'])
    }
    if(record.deck)assert.equal(ship.children[1].children.length,localCrew(record,place).length)
    if(id===21||[27,30].includes(id)&&mount.name==='ship-thousand-sunny'){
      const origin=mount.getWorldPosition(new Vector3())
      origin.y+=2
      assert.equal(pickVessel(new Raycaster(origin,new Vector3(0,-1,0)),harbor),record)
    }
    if([27,30].includes(id)&&mount.name==='ship-thousand-sunny'){
      const shell=scene.getObjectByName('Ryugu bubble'),hull=ship.children[0]
      const vertices=hull.geometry.attributes.position,p=new Vector3()
      assert.equal(mount.userData.draft,0)
      for(const t of [0,1,2.4,4.1,5.7]){
        time.value=t
        harbor.userData.animate()
        scene.updateMatrixWorld(true)
        for(let i=0;i<vertices.count;i++){
          p.fromBufferAttribute(vertices,i).applyMatrix4(hull.matrixWorld)
          if(id===27)assert(p.distanceTo(shell.position)<shell.geometry.parameters.radius-.01,'Hull inside the bubble')
          else{
            assert(Math.hypot(p.x+.266,p.z-.338)>.156+.05,'Hull clears leg')
            assert(Math.hypot(p.x,p.z-.94)>.093+.05,'Hull clears trunk')
          }
        }
      }
    }
    for(const figure of ship.children[1].children){
      assert.ok(figure.geometry.attributes.position.count>0)
      assert.ok(figure.geometry.attributes.position.count<150000,'Oversized deck figure '+figure.name)
    }
    assert.ok(mount.position.toArray().every(Number.isFinite))
    assert.ok(mount.scale.x>0&&mount.scale.x<1)
    assert.ok(Math.hypot(mount.position.x,mount.position.z)<1.55)
  }
  if(harbor){
    time.value=1
    animateModel(scene)
    assert.notEqual(mounts[0].children[0].position.y,0)
    const owned=mounts.filter(m=>m.name!=='ship-going-merry'&&m.name!=='ship-thousand-sunny')
    let released=0
    for(const m of owned)m.children[0].children[0].geometry.addEventListener('dispose',()=>released++)
    disposeModel(scene)
    assert.equal(released,owned.length)
    assert.equal(harbor.parent,null)
  }else disposeModel(scene)
}
console.log('Island ship placement, story exclusions, motion and disposal passed')

import {skyLift} from '../tide.js'
import {BufferAttribute,BufferGeometry,Group} from 'three'
import {shipsAt} from '../../catalog/island-ships.js'
import {crewAt} from '../../data/crew.js'
import {islandCast} from '../../data/island-cast.js'
import {places} from '../../data/places.js'
import {sunnyBerths} from '../../data/course.js'
import {voyage} from '../voyage.js'
import {fleetModel} from './index.js'

// The island cast covers the full story. These decks capture the landing.
const landingParties={
  7:{'big-top':['Buggy','Alvida','Cabaji']},
  // Jean Bart joins Law after the auction (505). The Marine reinforcements
  // are not the crew of the reconstructed harbor patrol.
  21:{'polar-tang':['Trafalgar Law','Bepo'],'marine-battleship':[]},
  28:{'mini-merry-ii':['Monkey D. Luffy','Roronoa Zoro','Usopp','Nico Robin']}
}

export function localCrew(ship,place){
  const cast=islandCast(place)
  const deck=landingParties[place.id]?.[ship.key]??ship.deck
  return deck.map(name=>cast.find(member=>member.name===name)).filter(Boolean)
}

export function localVessel(ship,place,deck=false){
  if(ship.crewStop!=null)return voyage(place.id,undefined,false,crewAt(place.id,{arrival:true}),deck)
  return fleetModel(ship.id,localCrew(ship,place).map(member=>member.name),deck)
}

// Transparent bubbles, weather and cast do not block access to a deck.
export function behindIsland(ray,harbor,distance){
  return harbor.parent.children.some(node=>!node.userData.life&&node.material?.depthWrite!==false&&
    ray.intersectObject(node,true)[0]?.distance<distance)
}

export function pickVessel(ray,harbor){
  if(!harbor)return
  const hit=ray.intersectObject(harbor,true)[0]
  if(!hit||behindIsland(ray,harbor,hit.distance))return
  let node=hit.object
  while(node.parent!==harbor)node=node.parent
  return node.userData.ship
}

// The location models already include the Baratie and Thriller Bark hulls.
// Keep historical ships out of later scenes. God Valley itself is a flashback.
function onWater({ship,note},visit){
  if(note==='Reconstruction')return visit===21
  if(note==='Flashback')return visit===46
  if(note&&note!=='Wreck')return false
  return !(visit===5&&ship.key==='baratie'||visit===20&&ship.key==='thriller-bark')
}

// Local coordinates [east, south, heading]. Keep the bay entrance, waterfall,
// elephant trunk and the actors along the south beach clear.
const moorings={
  5:[[-.67,.88,-.36]],
  8:[[1.25,0,-.32]],
  9:[[-.75,.95,-.35]],
  14:[[-.67,1.07,-.38]],
  15:[[-.78,.98,-.38],[1.04,.45,.32]],
  17:[[-.58,1.15,-.44]],
  24:[[0,.54,1.45],[.39,1.16,-.18]],
  27:[sunnyBerths[27],[-1.23,-.38,-1.37]],
  30:[sunnyBerths[30],[.74,.94,.46]],
  63:[[-.87,.94,-.58]],
  65:[[-.64,1.05,-.28]]
}
const sizes={
  'coffin-boat':.38,'mini-merry-ii':.39,'polar-tang':.64,
  'moby-dick':.67,'great-eirik':.86,'thriller-bark':.97,noah:.92
}
// Bearings around the mangroves, keyed by vessel so changing the list order
// never moves a ship. Leave the wheel visible between the two foreground crews.
const sabaody={
  'ship-thousand-sunny':.92,'ship-polar-tang':-.31,'ship-victoria-punk':-.94,
  'ship-jewelry-margherita':1.57,'ship-nostra-castello':-1.58,
  'ship-liberal-hind':2.19,'ship-grudge-dolph':-2.21,
  'ship-stay-tune':2.83,'ship-hanjomaru':-2.84,'ship-marine-battleship':.3
}
function berth(visit,i,count,id){
  if(visit===21){
    const a=sabaody[id]
    return [1.32*Math.sin(a),1.32*Math.cos(a),a-.24]
  }
  if(moorings[visit])return moorings[visit][i]
  // Spread the remaining berths around the outside of the beach, leaving
  // room in front of the buildings for the initial camera's sight line.
  const angle=count===1?.93:(i%2?-1:1)*(.78+Math.floor(i/2)*.79)
  const a=count%2&&count>1&&i===count-1?.04:angle
  return [1.31*Math.sin(a),1.31*Math.cos(a),a-.13]
}

// Voyage figures are normalized to unit height. On an island each occupies
// only a few dozen pixels. Snap to a shared grid and discard collapsed faces,
// retaining the original colors and normals without editing the figure cache.
function deckGeometry(source){
  const {position,normal,color}=source.attributes
  const indices=source.index.array
  const cells=new Int32Array(position.count)
  const snapped=new Float32Array(position.array.length)
  for(let i=0;i<position.count;i++){
    const x=Math.round(position.getX(i)*32),y=Math.round(position.getY(i)*32),z=Math.round(position.getZ(i)*32)
    cells[i]=x+1024*(y+1024*z)
    snapped[3*i]=x/32
    snapped[3*i+1]=y/32
    snapped[3*i+2]=z/32
  }
  const keep=[]
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2]
    if(cells[a]!==cells[b]&&cells[b]!==cells[c]&&cells[c]!==cells[a])keep.push(a,b,c)
  }
  const result=new BufferGeometry()
  for(const [name,data] of [['position',snapped],['normal',normal.array],['color',color.array]]){
    const out=new Float32Array(keep.length*3)
    for(let i=0;i<keep.length;i++){
      const j=keep[i]*3
      out[3*i]=data[j]
      out[3*i+1]=data[j+1]
      out[3*i+2]=data[j+2]
    }
    result.setAttribute(name,new BufferAttribute(out,3))
  }
  return result
}

// Refit the flat preview to the curved sea without accumulating vertical drift.
export function fitHarbor(harbor,globeScale){
  if(!harbor)return
  const shore=harbor.parent.userData.coasts?.length?Math.sqrt(1-globeScale**2):1
  for(const mount of harbor.children){
    const {x,z}=mount.position
    const sea=globeScale?(Math.sqrt(1-globeScale**2*(x*x+z*z))-shore)/globeScale:0
    mount.position.y=mount.userData.draft+sea
  }
}

export function addHarbor(model,visit,globeScale=0){
  const entries=shipsAt(visit).filter(entry=>onWater(entry,visit))
  if(!entries.length)return
  const harbor=new Group()
  harbor.name='Harbor'
  harbor.userData.life='harbor'
  const vessels=[],figures=[]
  for(const [i,{ship,note}] of entries.entries()){
    const [x,z,yaw]=berth(visit,i,entries.length,ship.id)
    const vessel=localVessel(ship,places[visit],true)
    const crew=vessel.crew??vessel.root.getObjectByName('Deck crew')
    for(const actor of crew.children){
      actor.geometry=deckGeometry(actor.geometry)
      figures.push(actor.geometry)
    }
    const hull=vessel.root.children[0]
    hull.geometry.computeBoundingBox()
    const {min,max}=hull.geometry.boundingBox
    const width=visit===21?(ship.key==='marine-battleship'?.62:.55):visit===8?.5:sizes[ship.key]??.72
    const scale=width/(max.x-min.x)
    const mount=new Group()
    mount.name=ship.id
    mount.userData.ship=ship
    mount.rotation.y=yaw
    mount.scale.setScalar(scale)
    mount.add(vessel.root)
    const draft=ship.crewStop!=null?0:ship.key==='polar-tang'?.39:ship.key==='coffin-boat'?.18:.31
    // Keep the Sunny on the same waterline as the incoming route. Noah
    // floats higher outside the dome.
    const altitude=visit===15?skyLift+(ship.key==='maxim'?.72:.33):visit===27&&ship.key==='noah'?.38:0
    mount.position.set(x,draft*scale+altitude,z)
    if(note==='Wreck'){
      mount.rotation.z=-.49
      mount.position.y-=.14
    }
    mount.userData.draft=mount.position.y
    harbor.add(mount)
    vessels.push(vessel)
    if(ship.crewStop!=null)harbor.userData.voyage=vessel
  }
  harbor.userData.animate=()=>{for(const ship of vessels)ship.tick(true)}
  harbor.userData.dispose=()=>{
    harbor.removeFromParent()
    for(const ship of vessels)ship.dispose()
    for(const figure of figures)figure.dispose()
  }
  model.add(harbor)
  fitHarbor(harbor,globeScale)
  return harbor
}

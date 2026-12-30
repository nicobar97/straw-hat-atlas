import {Group} from 'three'
import {time} from '../tide.js'
import {characterIdle} from '../characters/idle.js'
import {miniatureHeight,miniatureScale} from '../../data/character-heights.js'
import {fleet} from '../../catalog/ships.js'
import {placeCharacter} from '../voyage.js'
import {shipyard} from './yard.js'
import {sailingShip} from './sailing.js'
import {specialShips} from './special.js'

const vessels=new Map(fleet.map(ship=>[ship.id,ship]))
// Resolve by ID even for the stripped-down records sent to preview workers.
export function fleetModel(id,localCast,miniature=false){
  const ship=vessels.get(id)
  if(!ship)return
  const root=new Group(),yard=shipyard()
  const build=specialShips[ship.key]
  const positions=build?build(yard):sailingShip(yard,ship.key)
  const hull=yard.finish()
  hull.name=ship.name
  root.add(hull)
  const crew=new Group()
  crew.name='Deck crew'
  root.add(crew)
  // Fit the whole crew to the tallest available slot on this hull.
  const deck=localCast??ship.deck
  const scales=deck.map(name=>miniatureScale(miniatureHeight(name,'base',ship.stops[0])))
  const unit=scales.length?Math.max(...positions.map(p=>p[2]))/Math.max(...scales):0
  deck.forEach((name,i)=>{
    const [x,z,,y=0,yaw=.65]=positions[i]
    placeCharacter(crew,name,x,y,z,unit*scales[i],yaw,'base',false,undefined,miniature)
  })
  // Deck figures share the existing voyage cache. Only the hull is owned here.
  const flying=ship.key==='maxim'
  const idles=crew.children.map(actor=>characterIdle(actor))
  function tick(motion=true){
    const t=motion?time.value:0
    for(const idle of idles)idle(motion?t:null)
    root.position.y=(flying?.075:.025)*Math.sin(t*1.35)
    root.rotation.x=.022*Math.sin(t*1.12)
    root.rotation.z=.014*Math.sin(t*1.6)
  }
  return {root,tick,dispose(){hull.geometry.dispose()}}
}

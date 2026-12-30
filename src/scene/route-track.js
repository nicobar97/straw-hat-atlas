import {MathUtils} from 'three'
import {journey} from '../data/places.js'
import {anchorage,sailingCourse,sailingHeading} from '../data/course.js'
import {siteWidth} from './tide.js'

// Reuse one track while a beat is active. The globe, chart, train and
// no-WebGL fallback sample the same position, orientation and easing.
export function routeTrack(beat,globe,getRiver){
  const {kind,stop}=beat,port=journey[stop],destination=journey[stop+1]
  const river=stop===8||stop===7&&kind==='sail'?getRiver():null
  const crossing=stop===8&&kind!=='sail'
  const start=anchorage(port,siteWidth)
  const path=crossing?river:destination?sailingCourse(port,destination,siteWidth,river):null
  const west=path&&path.at(1).x<path.at(0).x
  return {beat,globe,west,path,at(progress){
    const t=MathUtils.smoothstep(progress,0,1)
    if(crossing){
      const f=kind==='current'?t:0
      const point=path.at(f)
      this.lift=point.lift
      this.heading=path.heading(f)
      return point
    }
    if(kind==='farewell')return path.at(1)
    if(kind==='sail'){
      this.heading=sailingHeading(path,t,globe)
      return path.at(t)
    }
    return start
  }}
}

import {MathUtils} from 'three'
import {journey} from '../data/places.js'
import {anchorage,sailingCourse,sailingHeading,sunnyBerths} from '../data/course.js'
import {siteWidth} from './tide.js'
export const streamHeight=128,cloudTilt=.72

// Reuse one track while a beat is active. The globe, chart, train and
// no-WebGL fallback sample the same position, orientation and easing.
export function routeTrack(beat,globe,getRiver){
  const {kind,stop}=beat,port=journey[stop],destination=journey[stop+1]
  const river=stop===8||stop===7&&kind==='sail'?getRiver():null
  const crossing=stop===8&&kind!=='sail'
  const start=anchorage(port,siteWidth,globe)
  const path=crossing?river:destination?sailingCourse(port,destination,siteWidth,river,globe):null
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
    if(kind==='visit'&&sunnyBerths[stop]){
      this.depth=stop===27?1:0
      this.heading={yaw:sunnyBerths[stop][2],pitch:0,tilt:globe?.78:1.02,depth:this.depth}
      return start
    }
    if(stop===26&&(kind==='dive'||kind==='sail')||stop===27){
      const down=kind==='dive',up=kind==='surface',moving=down||up||kind==='sail'
      const leg=down||up?path.first:path.second
      this.depth=down?MathUtils.smoothstep(progress,.07,.68):
        up?1-MathUtils.smoothstep(progress,.79,.985):stop===27&&kind==='sail'?0:1
      if(!moving)return start
      this.heading=sailingHeading(leg,t,globe)
      this.heading.depth=this.depth
      this.heading.pitch=(down?-.38:up?.38:0)*Math.sin(Math.PI*this.depth)
      return leg.at(t)
    }
    if(stop===14&&(kind==='sky'||kind==='sail')){
      const climb=kind==='sky',course=climb?path.sea:path.cloud
      const f=climb?MathUtils.smoothstep(progress,0,.21):t
      const point=course.at(f)
      const rise=climb?MathUtils.smoothstep(progress,.19,.89):1-MathUtils.smoothstep(progress,.18,1)
      this.heading=sailingHeading(course,f,globe)
      this.altitude=rise*streamHeight
      // Start with the base of the spout in frame. Catch up with the
      // Merry as she clears the clouds. The column stays at sea level.
      const center=this.altitude*(climb?.56+.44*MathUtils.smoothstep(progress,.66,.97):1)
      this.lift=globe?center/536:0
      return globe?point:{x:point.x,y:point.y-center*cloudTilt}
    }
    if(kind==='sail'){
      this.heading=sailingHeading(path,t,globe)
      // Swing clear of the foreleg before turning north for Totto Land.
      if(stop===30){
        const yaw=sunnyBerths[30][2],delta=this.heading.yaw-yaw
        this.heading.yaw=yaw+Math.atan2(Math.sin(delta),Math.cos(delta))*MathUtils.smoothstep(progress,0,.15)
      }
      return path.at(t)
    }
    return start
  }}
}

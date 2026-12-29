import {H} from '../src/data/chart.js'
import assert from 'node:assert/strict'
import {Euler,Vector3} from 'three'
import {places} from '../src/data/places.js'
import {buildModel,modelId} from '../src/scene/models.js'
import {disposeModel} from '../src/scene/island-life.js'
import {chartTilt,shelf,siteWidth} from '../src/scene/tide.js'

const sites=places.filter(p=>p.id!==8&&modelId(p.id)===p.id).map(p=>{
  const overview=buildModel(p),detail=buildModel(p,true)
  const {coasts}=overview.userData
  assert.deepEqual(coasts,detail.userData.coasts,p.name+' changes shoreline on zoom')
  disposeModel(overview)
  disposeModel(detail)
  return {p,coasts,globeSite:{scale:{x:siteWidth(p)/536}}}
})

// Sample the RG texture with the same linear filtering and longitude wrap as WebGL.
function sample({width,height,data},u,v,channel){
  const x=(u+.5)*width-.5,y=(v+.5)*height-.5
  let value=0
  for(let i=Math.floor(x);i<=Math.floor(x)+1;i++){
    for(let j=Math.floor(y);j<=Math.floor(y)+1;j++){
      const k=2*(j*width+(i+width)%width)+channel
      value+=data[k]*(1-Math.abs(x-i))*(1-Math.abs(y-j))/255
    }
  }
  return value
}

for(const flat of [false,true]){
  const map=shelf(flat,sites)
  let count=0
  for(const {p,coasts,globeSite} of sites){
    // Intersecting islands share a beach, so interior arcs can be above sea level.
    if(coasts.length!==1)continue
    const {x,z,radii}=coasts[0]
    const rotation=new Euler(p.y*Math.PI/H,p.x*Math.PI/1800,0,'YXZ')
    radii.forEach((r,i)=>{
      const angle=i*2*Math.PI/radii.length
      const east=x+r*Math.sin(angle),south=z+.92*r*Math.cos(angle)
      let u,v
      if(flat){
        u=(p.x+siteWidth(p)*east)/3600
        v=-(p.y+siteWidth(p)*south*Math.sin(chartTilt))/H
      }else{
        const point=new Vector3(east,-south,0).multiplyScalar(globeSite.scale.x)
        point.z=Math.sqrt(1-point.lengthSq())
        point.applyEuler(rotation)
        u=Math.atan2(point.x,point.z)/(2*Math.PI)
        v=Math.asin(point.y)/Math.PI
      }
      const depth=sample(map.image,u,v,Number(!!p.extra))
      assert.ok(Math.abs(depth-.875)<.025,`${p.name} sample ${i} has depth ${depth}`)
      count++
    })
  }
  assert.ok(count>0)
  console.log(flat?'Chart':'Globe',count,'waterline samples OK')
  map.dispose()
}

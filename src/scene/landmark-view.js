import {H,W} from '../data/chart.js'
import {places} from '../data/places.js'
import {landmarkPoint,landmarks} from '../data/sea-chart.js'
import {blueLanding} from './blue-seas.js'
import {chartTilt,siteWidth,skyLift} from './tide.js'
import {provinces} from './islands/wano.js'

function province(name,yaw,tilt){
  const [x,z,,,height]=provinces[name]
  return [x,height,z,yaw,tilt]
}

// A district is part of a larger mesh. Target its local X, height and Z
// rather than the label's position on the printed chart. Last two values
// are camera yaw and tilt, chosen to clear intervening towers or cliffs.
const districtScale={30:1.366,34:1.59,48:1.961}
const districts={
  'Goa Kingdom':[-.511,.336,.114,1.04,.81],
  'Mount Corvo':[.027,.694,-.326,2.07,.56],
  'G-153':[0,.59,-.193,.17,.91],
  'Elderly Village':[-.326,.279,.367,-.28,.96],
  'Castle Town':[-.131,.325,-.361,2.72,.59],
  'Sorbet Church':[.275,.392,.373,.415,.94],
  'Treasure Island':[0,.924,0,-.389,.93],
  'Cactus Island':[0,.561,0,.4,.842],
  'Rainbase':[-.566,.284,-.278,.719,1.032],
  'Yuba':[-.671,.232,.021,1.52,1.01],
  'Alubarna':[.236,.453,-.213,.21,.768],
  'Erumalu':[-.535,.224,.333,.8,.97],
  'Nanohana':[.201,.237,.648,-.29,.976],
  'Tamarisk':[.725,.258,.224,-1.11,.96],
  'Mock Town':[-.481,.22,.311,-.381,.694],
  'Upper Yard':[-.22,skyLift+.55,-.482,2.53,.77],
  'Angel Island':[.463,skyLift+.594,.021,-1.43,.68],
  'Harahettania':[0,.383,0,.374,.694],
  'Blue Station':[.848,.27,.604,-1.56,1.02],
  'Scrap Island':[-.194,.245,-.969,2.859,.868],
  'Flower Hill':[-.361,.574,-.354,1.946,.794],
  'Royal Palace':[.168,1.227,-.166,.558,.887],
  'Acacia':[-.558,.257,.368,.97,.83],
  'Corrida Colosseum':[-.19,.364,.249,.547,.778],
  'Whale Tree':[0,1.421,-.113,.612,1.064],
  'Onigashima':[.31,.793,.532,-.332,.912],
  'Kuri':province('Kuri',1.224,.778),
  'Kibi':province('Kibi',3.43,.689),
  'Ringo':province('Ringo',3.988,.721),
  'Flower Capital':[.159,.899,-.01,-.58,.963],
  'Udon':province('Udon',.726,.791),
  'Hakumai':province('Hakumai',-1.212,.912),
  'Heaven World':[0,1.829,0,.371,.689],
  'Sun World':[0,1.098,.214,.267,1.192],
  'Underworld':[0,.366,.46,.106,1.184]
}

// Height above the water, framing width in world units, yaw and tilt.
const views={
  current:[3,143,.214,.487],florian:[34,108,1.997,.938],shadows:[24,96,.413,.934],
  gate:[13,65,-.972,.741],derelict:[9,41,-.43,.968],rail:[2,136,-.14,.757],
  spout:[15,55,1.127,.928],bridge:[7,54,-2.34,.84],wall:[8,66,-.174,.83],
  region:[7,198,.289,.416],sky:[30,49,.435,.932],balloon:[31,53,.493,.948],
  sweet:[5.5,17,.25,.886],glacier:[6,109,.42,.711],thunder:[14,94,.31,.89]
}
// Look across the open side of each channel to see the sails, handle,
// chocolate storefronts and cutlery clear of the main chateau.
const approach={
  'Shift Station':[8,38,-.583,1.012],
  'Komugi Island':[5.5,17,-.16,.97],
  'Black Island':[5,17,-.3,.88],
  'Cacao Island':[5.5,18,-.45,.83],
  'Cutlery Island':[5.5,17,-.83,.89]
}

function frame(mark,globe){
  const district=districts[mark.name]
  if(district){
    const parent=mark.name==='Goa Kingdom'||mark.name==='Mount Corvo'?55:mark.stop
    const site=places[parent],r=siteWidth(site)
    const [u,h,v,yaw,tilt]=district
    // The local axes follow the tangent plane on the globe. Preserve
    // geographic convergence near the poles. Chart models use an oblique
    // transform that displaces the rooftops toward the north.
    const latitude=site.y*Math.PI/H
    // Skypiea and Zou have no beach lowered to meet the globe.
    const base=parent===15||parent===30?1:Math.sqrt(1-(r/536)**2)
    const east=r*u/536,south=r*v/536,up=base+r*h/536
    const along=up*Math.cos(latitude)-south*Math.sin(latitude)
    const x=site.x+(globe?Math.atan2(east,along)*W/(2*Math.PI):u*r)
    const y=globe?Math.atan2(up*Math.sin(latitude)+south*Math.cos(latitude),Math.hypot(east,along))*H/Math.PI:
      site.y+r*(Math.sin(chartTilt)*v-Math.cos(chartTilt)*h)
    const size=r*(provinces[mark.name] ? .53 : districtScale[parent]??.938)
    return {x,y,parent,yaw,tilt,size,lift:Math.hypot(east,south,up)-1}
  }
  const pos=blueLanding(mark)??landmarkPoint(mark)
  const [height,size,yaw,tilt]=approach[mark.name]??views[mark.kind]??[8,39,.381,.816]
  return {x:pos.x,y:pos.y-(globe?0:height*.67),parent:-1,yaw,tilt,size,lift:height/536}
}

export const landmarksByView=landmarks.map(p=>({
  ...p,id:places.length+p.index,globe:frame(p,true),chart:frame(p,false)
}))
export const landmarkForId=id=>landmarksByView[id-places.length]
export function framingZoom(frame,w,h,baseRadius,globe){
  const span=Math.min(w*.81,h*.574)
  if(!globe)return Math.max(2.42,Math.min(16,span*W/(frame.size*w)))
  const limit=frame.parent===-1&&frame.size<20?50:44
  return Math.max(4.786,Math.min(limit,span*536/(frame.size*baseRadius)))
}

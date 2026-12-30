import {H,W} from '../data/chart.js'
import {places} from '../data/places.js'
import {landmarkPoint,landmarks} from '../data/sea-chart.js'
import {blueLanding} from './blue-seas.js'
import {chartTilt,siteWidth} from './tide.js'

// A district is part of a larger mesh. Target its local X, height and Z
// rather than the label's position on the printed chart. Last two values
// are camera yaw and tilt, chosen to clear intervening towers or cliffs.
const districts={
  'Goa Kingdom':[-.511,.305,.114,-.64,.72],
  'Mount Corvo':[.027,.641,-.326,2.4,.62],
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
  'Upper Yard':[-.22,.55,-.482,-1.295,.58],
  'Angel Island':[.224,.415,.422,.434,.695],
  'Harahettania':[0,.383,0,.374,.694],
  'Blue Station':[.848,.27,.604,-1.56,1.02],
  'Scrap Island':[-.194,.245,-.969,2.859,.868],
  'Flower Hill':[-.361,.574,-.354,1.946,.794],
  'Royal Palace':[.168,1.227,-.166,.558,.887],
  'Acacia':[-.558,.257,.368,-.54,.622],
  'Corrida Colosseum':[-.19,.364,.249,.547,.778],
  'Whale Tree':[0,1.421,-.113,.612,1.064],
  'Onigashima':[.31,.793,.532,-.332,.912],
  'Kuri':[-.488,.702,-.194,1.638,.616],
  'Kibi':[.012,.752,-.437,2.836,.524],
  'Ringo':[.39,.697,-.321,3.988,.602],
  'Flower Capital':[.159,.899,-.01,-.304,.79],
  'Udon':[-.408,.713,.174,1.17,.791],
  'Hakumai':[.501,.709,.061,-1.212,.712],
  'Heaven World':[0,1.829,0,.371,.689],
  'Sun World':[0,1.098,.214,.267,1.192],
  'Underworld':[0,.366,.46,.106,1.184]
}

// Height above the water, framing width in world units, yaw and tilt.
const views={
  current:[3,143,.214,.487],florian:[34,108,1.997,.938],shadows:[24,96,.413,.934],
  gate:[13,65,-.972,.741],derelict:[9,41,-.43,.968],rail:[2,136,-.14,.757],
  spout:[15,55,1.127,.928],bridge:[7,54,.726,.873],wall:[8,66,-.174,.83],
  region:[7,198,.289,.416],sky:[30,49,.435,.932],balloon:[31,53,.493,.948],
  sweet:[5,19,.467,.886],glacier:[6,109,.42,.711],thunder:[14,94,.31,.89]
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
    const east=r*u/536,south=r*v/536,up=Math.sqrt(1-(r/536)**2)+r*h/536
    const along=up*Math.cos(latitude)-south*Math.sin(latitude)
    const x=site.x+(globe?Math.atan2(east,along)*W/(2*Math.PI):u*r)
    const y=globe?Math.atan2(up*Math.sin(latitude)+south*Math.cos(latitude),Math.hypot(east,along))*H/Math.PI:
      site.y+r*(Math.sin(chartTilt)*v-Math.cos(chartTilt)*h)
    const size=parent===34?1.59*r:parent===48?1.961*r:parent===30?1.366*r:r*.938
    return {x,y,parent,yaw,tilt,size,lift:Math.hypot(east,south,up)-1}
  }
  const pos=blueLanding(mark)??landmarkPoint(mark)
  const [height,size,yaw,tilt]=mark.name==='Shift Station'?[8,38,-.583,1.012]:views[mark.kind]??[8,39,.381,.816]
  return {x:pos.x,y:pos.y-(globe?0:height*.67),parent:-1,yaw,tilt,size,lift:height/536}
}

export const landmarksByView=landmarks.map(p=>({
  ...p,id:places.length+p.index,globe:frame(p,true),chart:frame(p,false)
}))
export const landmarkForId=id=>landmarksByView[id-places.length]
export function framingZoom(frame,w,h,baseRadius,globe){
  const span=Math.min(w*.81,h*.574)
  if(!globe)return Math.max(2.42,Math.min(16,span*W/(frame.size*w)))
  return Math.max(4.786,Math.min(44,span*536/(frame.size*baseRadius)))
}

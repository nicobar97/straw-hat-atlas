import {places} from './places.js'

// The turquoise bands in ocean.js are centered at ±.179 of the chart height.
// The first sighting in each habitat is the destination in the sea life guide.
const belt=Math.round(.179*1550)
const calmBelt={region:'Calm Belt',place:8,chapter:101,seaKing:true}
function offshore(id,dx,dy,model,scale,heading){
  const {x,y}=places[id]
  return {x:x+dx,y:y+dy,model,scale,heading}
}
export const habitats=[
  // Ch. 101 and 516. Sea Kings nest in both belts, including around Amazon Lily.
  {...calmBelt,name:'Striped Sea King',waters:'Northern Calm Belt',sightings:[
    {x:-540,y:-belt,model:'striped',scale:1.04,heading:-.42},
    {x:168,y:belt,model:'striped',scale:.91,heading:.26}
  ]},
  {...calmBelt,name:'Whiskered Sea King',waters:'Southern Calm Belt',sightings:[
    {x:1605,y:belt,model:'whiskered',scale:1,heading:3.85},
    {x:179,y:-belt,model:'whiskered',scale:.78,heading:3.98}
  ]},
  {...calmBelt,name:'Hooded Sea King',waters:'Northern Calm Belt',sightings:[
    {x:-1440,y:-belt,model:'hooded',scale:1.04,heading:-.78},
    {x:-188,y:belt,model:'hooded',scale:.79,heading:-.25}
  ]},
  {...calmBelt,name:'Spiked Sea King',waters:'Southern Calm Belt',sightings:[
    {x:-872,y:belt,model:'spiked',scale:1.04,heading:-.85},
    {x:714,y:-belt,model:'spiked',scale:.82,heading:4.02}
  ]},
  // Ch. 157. Sea Cats inhabit the waters off Sandy Island.
  {name:'Sea Cat',waters:'Alabasta coast',region:'Paradise',place:13,chapter:157,sightings:[
    offshore(13,102,12,'cat',.83,-.93)
  ]},
  // Ch. 654. The pod surfaces on the New World side of Fish-Man Island.
  {name:'Island Whales',waters:'New World entrance',region:'New World',place:27,chapter:654,sightings:[
    offshore(27,168,63,'whale',1,.32),
    offshore(27,218,98,'whale',.69,.32)
  ]},
  // Ch. 705 and 710. The Green Bit crossing lies north of Dressrosa.
  {name:'Fighting Fish',waters:'Dressrosa to Green Bit',region:'New World',place:29,chapter:710,sightings:[
    offshore(29,-13,-110,'fish',.61,3.54),
    offshore(29,54,-86,'fish',.44,3.54)
  ]}
]

// Stable reference IDs survive reordering of the guide and the sightings.
export const seaLife=habitats.map(h=>{
  const model=h.sightings[0].model
  return {...h,model,id:'animal-'+model}
})

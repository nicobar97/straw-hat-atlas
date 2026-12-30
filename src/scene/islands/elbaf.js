import {pi,ink,chalk,wood,snow,gold} from './palette.js'

const sides=[-1,1]
const ice=0xc0e2e8,slate=0x5c6780

// The same three levels appear on the map, in the viewer and in the climb.
// Leave the ground in front of the roots free for Loki and the chains.
export function underworld({box,ball,drum,tree,gable,detail}){
  for(let i=0;i<24;i++){
    const a=pi*i/12,x=Math.sin(a)*.715,z=Math.cos(a)*.662
    ball(x,.168,z,.149,.046,.138,i%3?snow:ice)
    if(i%2===0&&Math.abs(x)>.21&&z<.58)tree(x,z,.72+.07*(i%3),.174,ice,true)
  }
  // The snow-covered castle has a tall, recessed gate and round guard
  // towers. The narrow dark windows separate it from the surrounding firs.
  const x=-.394,z=.445
  box(x,.367,z,.235,.373,.192,0x8996a9)
  gable(x,.55,z,.242,.112,.206,ice,slate)
  box(x,.306,z+.099,.087,.234,.013,ink)
  ball(x,.421,z+.1,.043,.059,.009,ink)
  for(const d of sides){
    const u=x+d*.119,v=z+d*.046
    drum(u,.18,v,.059,.353,slate,.059,10)
    drum(u,.508,v,.069,.069,ice,.07,10)
    drum(u,.575,v,.086,.158,slate,.002,10)
    drum(u,.621,v,.064,.117,snow,.002,10)
    if(detail)for(let i=0;i<3;i++)box(u,.292+i*.088,v+.059,.021,.044,.006,ink)
  }
  if(detail){
    for(let i=0;i<3;i++)box(x+(i-1)*.056,.496,z+.099,.019,.041,.013,ink)
    for(let i=0;i<5;i++)box(x,.188-i*.004,z+.138+i*.023,.104,.022,.028,ice)
  }
}

export function sunWorld({detail,box,ball,drum,gable,beam,tree}){
  for(let i=-2;i<=2;i++){
    const x=.252*i,z=.633-.062*i*i,h=[.138,.108,.18,.129,.15][i+2],y=1.073
    const roof=i%2?ink:0x803533
    box(x,y+h/2-.022,z,.163,h+.044,.144,0xa45b36)
    gable(x,y+h,z,.191,.127,.164,0xedc997,roof)
    box(x,y+.048,z+.074,.046,.104,.013,wood)
    beam([x,y+h+.129,z-.111],[x,y+h+.129,z+.109],.01,chalk)
    for(const d of sides){
      box(x+d*.059,y+.068,z+.073,.027,.039,.013,gold)
      beam([x+d*.096,y+h,z+.098],[x-d*.043,y+h+.186,z+.098],.009,chalk)
      if(detail){
        beam([x+d*.076,y-.015,z+.078],[x+d*.076,y+h,z+.078],.009,0x532c20)
        box(x+d*.016,y+.048,z+.085,.014,.097,.012,ink)
      }
    }
    if(!i){
      ball(x,y+h+.084,z+.119,.027,.034,.016,snow)
      for(const d of sides)ball(x+d*.012,y+h+.085,z+.133,.007,.009,.005,ink)
    }
    if(detail||i%2===0)tree(x+.117,z+.053,.472,1.027,0x498553,true)
  }
  for(let i=0;i<15;i++){
    const a=1.29+i*.263,x=Math.sin(a)*.612,z=Math.cos(a)*.616
    if(i%2===0||detail)tree(x,z,.582+.125*(i%3),1.016,i%2?0x4e8e43:0x83a03b,true)
    if(detail)drum(x,.881,z,.131,.218,0x5d8b42,.104,7)
  }
}

export function heavenWorld({detail,tree,bend,pick,rand}){
  // The chapter 1150 chart names the layer without locating towns on it.
  for(let i=0;i<(detail?41:22);i++){
    const a=2.399*i,r=.672*Math.sqrt(rand())
    const x=r*Math.sin(a),z=r*Math.cos(a),h=1.834+.116*(1-r)+.05*Math.sin(a)
    tree(x,z,.546+rand()*.442,h,pick([0x4c9743,0x88af38,0xabc944,0x76ae58]))
  }
  for(const d of sides)bend([[d*.671,1.675,.058],[d*.598,1.847,.178],[d*.439,1.99,.233],[d*.289,2.088,.321]],.036,wood)
}

import {stoneGiant,hachinosu} from './stone-bodies.js'
import {generalFranky,brookSoul} from './crew/soul-shogun.js'
import {workshop,sides,around} from './shapes.js'
import {sweep} from './crew/sculpt.js'
import {beast,clouds} from './beasts.js'
import {creature} from './creatures.js'

function eyes(p,y,z,x=.22){
  for(const s of sides){
    p.ball('white',s*x,y,z,.126,.112,.062)
    p.ball('ink',s*x,y,z+.055,.049,.081,.027)
    p.rod('ink',[s*(x-.11),y+.066,z+.05],[s*(x+.13),y+.17,z],.032)
  }
}
function blade(p,x,y,z){
  p.drum('brown',x,y+.37,z,.091,.091,.74)
  p.ball('gold',x,y+.106,z,.113)
  p.box('gold',x,y+.72,z,.92,.116,.26)
  p.box('silver',x,y+1.91,z,.37,2.38,.123)
  p.rod('white',[x,y+3.1,z],[x,y+3.64,z],.19,0,4)
  p.box('white',x+.145,y+1.91,z+.061,.067,2.38,.013)
}
function castle(p,house){
  const c=house?'blue':'gray'
  p.box(c,0,1.58,0,2.83,2.12,1.96)
  p.box('brown',0,1,.987,.68,1.06,.12)
  for(let j=-2;j<=2;j++)p.box('tan',j*.127,1,1.055,.111,.96,.027)
  for(const s of sides){
    p.box('ink',0,1+s*.31,1.08,.67,.062,.032)
    for(let i=-1;i<=1;i++){
      p.box('ink',s*1.418,1.94,i*.556,.046,.483,.288)
      p.box(house?'yellow':'silver',s*1.448,1.94,i*.556,.032,.362,house?.212:.063)
    }
    p.box('silver',0,1.589,s*.985,2.85,.092,.057)
    if(!house)for(let i=0;i<3;i++)p.box('ink',s*1.33,1.25+i*.49,1.418,.113,.246,.024)
  }
  for(const s of sides){
    p.box('ink',s*.74,.32,0,.79,.64,1.6)
    for(let i=-1;i<=1;i++)p.ball('silver',s*1.14,.33,i*.51,.091,.206,.206)
    p.rod('ink',[s*.98,1.53,.81],[s*.98,1.68,1.62],.19)
    p.ring('silver',s*.98,1.68,1.62,.177,.04)
    if(!house)for(const j of sides){
      p.drum('gray',s*1.33,1.91,j*.96,.46,.46,2.54)
      for(let i=0;i<5;i++)p.ring('silver',s*1.33,1+i*.49,j*.96,.463,.026,true)
      around(8,(a,b)=>p.box('gray',s*1.33+a*.39,3.28,j*.96+b*.39,.18,.23,.18))
    }
    else p.box('red',s*.79,3.01,0,1.99,.23,2.37).rotation.z=-s*.49
  }
  if(house)p.drum('gray',.91,3.37,0,.22,.21,1.47)
  else for(let j=-3;j<=3;j++)p.box(c,j*.379,2.78,.86,.206,.33,.23)
  eyes(p,2.18,1,.411)
  for(const s of sides)p.ball('ink',s*.23,1.91,1.06,.282,.076,.084).rotation.z=s*.31
}
export const cleanForms=new Set(['stone','island','beast','itsumade','fengxi','bakotsu','axolotl','horse','bird','house','fortress','general','sword','gun','soul','worm','orochi','soldier','turtle'])
export function construct(root,name,key){
  const parts=workshop(),p=parts(root)
  switch(key){
    case 'stone':return stoneGiant(p)
    case 'island':return hachinosu(p)
    case 'horse':return creature(root,{parts,name,build:'horse',hair:'pink',has:()=>false})
    case 'house':case 'fortress':return castle(p,key==='house')
    case 'general':return generalFranky(p,parts)
    case 'sword':return blade(p,0,0,0)
    case 'gun':
      p.box('brown',0,.56,0,.267,1.12,.41).rotation.x=.29
      p.rod('gray',[0,1,-1.47],[0,1,1.47],.31,.318)
      for(const z of [-1.46,-.57,.61,1.43])p.ring('silver',0,1,z,.316,.072)
      p.ball('ink',0,1,1.475,.281,.281,.02)
      p.box('gold',0,1.35,.93,.092,.17,.12)
      return
    case 'soul':return brookSoul(p,parts)
    case 'worm':
      for(let i=0;i<12;i++){
        const a=i/11*1.56,y=.62+2.42*Math.sin(a),z=1-2.42*Math.cos(a)
        p.ball(i%2?'clay':'tan',0,y,z,.92,.68,.68)
      }
      p.ball('wine',0,3.04,1.38,1.06,1.06,.33)
      p.ring('clay',0,3.04,1.54,1,.18)
      for(const r of [.64,.96])around(24,(a,b)=>p.rod('cream',[a*r,3.04+b*r,1.69],[a*(r-.31),3.04+b*(r-.31),1.87],.088,0))
      clouds(parts(p.group('Mantle',0,2,-1)),'ink')
      return
    case 'orochi':
      p.ball('olive',0,.58,0,1.61,.58,1.17)
      for(let i=0;i<8;i++){
        const a=(i-3.5)*.352,x=3.33*Math.sin(a),y=.61+3.38*Math.cos(a),z=i%2?.59:-.32
        sweep(p,'olive',[[0,.54,0,.34],[x*.58,y*.56,0,.26],[x,y,z,.21]])
        p.ball('olive',x,y,z,.46,.39,.61)
        eyes(parts(p.group('Snake',x,y,z)),.059,.489)
        p.ball('wine',x,y-.171,z+.32,.37,.11,.364)
        for(const s of sides)p.rod('cream',[x+s*.22,y-.09,z+.58],[x+s*.24,y-.32,z+.67],.056,0)
      }
      return
    case 'soldier':
      p.drum('ink',0,.55,0,.121,.113,.92)
      p.ball('brown',0,.14,.084,.21,.14,.39)
      p.drum('blue',0,1.47,0,.51,.417,.98)
      p.ball('cream',0,2.34,0,.51)
      eyes(p,2.36,.452)
      p.drum('red',0,2.99,0,.55,.49,.81)
      p.drum('ink',0,2.62,.09,.58,.58,.105)
      p.star('gold',0,2.99,.533,.19)
      for(const s of sides){
        p.rod('blue',[s*.411,1.86,0],[s*.66,1.31,.19],.13)
        p.ball('white',s*.66,1.31,.19,.17)
        p.ball('brown',s*.147,2.19,.48,.18,.067,.067)
        for(let i=0;i<3;i++)p.ball('gold',s*.17,1.24+i*.22,.44,.05)
      }
      p.rod('brown',[.66,.52,.31],[.66,2.56,.31],.084)
      p.rod('gray',[.66,2.56,.31],[.66,3.29,.31],.05)
      return
    case 'turtle':
      p.ball('pine',0,.59,0,1.28,.72,1.42)
      p.ring('gold',0,.52,0,1.22,.079,true).scale.y=1.14
      around(8,(a,b)=>p.ball('olive',a*.83,.98,b*.91,.38,.26,.374))
      p.ball('green',0,1.23,0,.57,.181,.61)
      for(const s of sides)for(const j of sides)p.ball('green',s*.87,.24,j*.88,.33,.24,.42)
      p.ball('green',0,.49,1.34,.42,.38,.45)
      eyes(p,.55,1.72,.17)
      return
    default:return beast(root,name,key)
  }
}

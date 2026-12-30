import {sides} from './shapes.js'
import {emit} from './effects.js'
import {sweep} from './crew/sculpt.js'

function sword(parts,hand,black){
  const blade=parts(hand).group(black?'Shusui':'Octopus sword')
  const p=parts(blade),length=black?2.45:1.75
  p.rod('ink',[0,-.224,0],[0,.237,0],.051)
  for(let i=0;i<5;i++)p.drum(black?'wine':'cream',0,.174-i*.078,0,.052,.052,.024)
  p.drum('gold',0,.24,0,.157,.157,.057)
  sweep(p,black?'ink':'silver',[[0,.266,0,.069],[.018,.886,0,.068],[.059,length-.247,0,.053],[.161,length,0,0]])
  p.line(black?'violet':'white',.014,[-.061,.274,.021],[-.046,.865,.026],[.011,length-.248,.018],[.157,length-.015,0])
  if(black)for(let i=0;i<6;i++)p.ball('gold',.15*Math.sin(i*1.047),.238,.11*Math.cos(i*1.047),.061,.033,.061)
  return blade
}

// Coordinates below are local to the supplied rig. The extra octopus hands
// move with their own arm, so each sword has a real grip until it breaks.
export function fightGear(body,costume,parts){
  const hands=body.getObjectsByProperty('name','Hand')
  const right=hands.find(o=>o.position.x<0)
  switch(costume){
    case 'axe-hand':{
      const p=parts(parts(right).group('Axe hand'))
      p.drum('ink',0,.104,0,.175,.146,.339)
      p.drum('silver',0,.16,0,.181,.18,.108)
      p.rod('gray',[0,.512,0],[0,-.646,.066],.082)
      for(let j=0;j<7;j++){
        const f=j/6
        p.box('silver',-.216,-.119-.098*j,.062,.46+.266*Math.sin(f*Math.PI),.105,.091)
      }
      p.line('white',.029,[-.432,-.082,.064],[-.588,-.412,.067],[-.448,-.738,.069])
      p.ball('gold',-.019,-.393,.134,.072)
      break
    }
    case 'cat-claws':
      for(const hand of hands){
        const p=parts(hand)
        p.ball('ink',0,.016,.063,.231,.201,.217)
        p.drum('white',0,.163,0,.212,.244,.092)
        for(let j=-2;j<=2;j++){
          const blade=parts(p.group('Cat claw',.078*j,-.045,.158))
          const x=j*.176,z=1.89-.105*Math.abs(j)
          blade.rod('silver',[0,0,0],[x,-.161,z],.042,.016,5)
          blade.rod('white',[x,-.161,z],[x,-.149,z+.148],.024,0,5)
        }
      }
      break
    case 'iron-net':{
      const p=parts(body.getObjectByName('Jacket and arms'))
      // Two torn halves of the gilded breastplate. His spear has already broken.
      for(const d of sides){
        p.ball('gold',d*.617,.881,0,.279,.242,.303)
        p.box('ochre',d*.351,.565,.347,.441,.514,.093).rotation.z=d*.43
        p.line('gold',.033,[d*.132,.794,.414],[d*.081,.622,.421],[d*.29,.49,.415],[d*.215,.309,.414])
        p.ball('silver',d*.442,.707,.414,.051)
      }
      break
    }
    case 'six-swords':
      for(const hand of [...hands,...body.getObjectsByProperty('name','Octopus hand')]){
        const blade=sword(parts,hand,false),d=Math.sign(hand.position.x)
        const rank=hand.name==='Hand'?0:hand.position.y>.3?1:2
        blade.rotation.set(.57-rank*.314,.082*d,-d*(.628+rank*.558),'ZXY')
      }
      break
    case 'karate':
      for(const hand of hands){
        const p=parts(hand),d=Math.sign(hand.position.x)
        // The black belt and the long fins are visible in silhouette.
        sweep(p,0x829dc4,[[0,.111,0,.107],[d*.277,.459,-.11,.139],[d*.552,.643,-.312,0]])
        p.rod('navy',[0,.06,0],[d*.051,.245,0],.143,.162)
      }
      break
    case 'knuckles':{
      const p=parts(parts(right).group('Brass knuckles'))
      p.box('gray',0,0,.14,.191,.384,.147)
      for(let i=0;i<4;i++)p.ring('silver',0,i*.094-.143,.216,.057,.024)
      break
    }
    case 'boxing':
      for(const hand of hands){
        const p=parts(parts(hand).group('Boxing glove'))
        p.ball('wine',0,.012,.09,.264,.311,.295)
        p.ball('red',0,.073,.216,.238,.246,.209)
        p.ball('wine',-Math.sign(hand.position.x)*.209,-.066,.118,.123,.211,.109)
        p.drum('white',0,.211,0,.17,.207,.158)
      }
      break
    case 'shusui':
      sword(parts,right,true).rotation.set(.937,-.798,-.447)
      break
    case 'warden':{
      const p=parts(parts(right).group('Blood Sucker'))
      p.rod('ink',[0,-1.061,0],[0,1.061,0],.072)
      for(const d of sides){
        p.drum('gold',0,d*1.01,0,.125,.125,.146)
        sweep(p,'silver',[[0,1.079*d,0,.096],[d*.077,d*1.587,0,.128],[d*.315,d*1.992,0,0]])
        for(let i=0;i<6;i++)emit(p,'fire',d*.036*i,d*(1.051+i*.128),.076,.164,.497,0xff6826,0xffda49)
      }
      p.parent.rotation.z=.535
      break
    }
  }
}

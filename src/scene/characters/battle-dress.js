import {workshop,sides} from './shapes.js'
import {fightGear} from './fight-gear.js'
import {emit} from './effects.js'
import {sweep} from './crew/sculpt.js'

const {sin,cos}=Math
// Accessory geometry is attached to the supplied character's moving joints
// before batching so it follows the pose, including when a scene is sought.
export function battleDress(body,costume){
  if(!costume)return
  body.userData.costume=costume
  const parts=workshop(true)
  fightGear(body,costume,parts)
  const head=body.getObjectByName('Head')
  if(costume==='swan-shoes'){
    for(const shoe of body.getObjectsByProperty('name','Footwear')){
      const p=parts(shoe)
      sweep(p,'white',[[0,.087,.194,.134],[0,.152,.58,.087],[0,.43,.752,.072],[0,.55,.917,.087]])
      p.ball('white',0,.548,.934,.126)
      p.rod('orange',[0,.531,1.001],[0,.501,1.24],.068,.022)
      for(const d of sides)p.ball('ink',d*.104,.561,.995,.027)
    }
  }else if(costume==='unmasked'){
    const p=parts(head)
    // King's temple marking and long white locks show through the broken mask.
    p.line(0x73352b,.018,[.29,.061,.612],[.428,.128,.518],[.541,.236,.405],[.66,.431,.102])
    for(let i=0;i<4;i++)p.ball(0xa04331,.412+i*.061,.145+i*.051,.578-i*.115,.052,.022,.031)
    for(const d of sides)for(let i=0;i<3;i++){
      const u=d*(.37+.115*i)
      sweep(p,'white',[[u,.58,-.06,.153],[u*1.1,.171,.171,.145],[d*.67,-.37,.11,.096],[d*(.66+.07*i),-1.1-.13*i,-.41,0]])
    }
  }else if(costume==='cannon'){
    const p=parts(parts(head).group('Mouth cannon',0,-.334,.35))
    p.rod('gray',[0,0,0],[0,0,1.46],.173,.202)
    for(const z of [.29,1.41])p.ring('ink',0,0,z,.216,.041)
    p.ball('ink',0,0,1.46,.171,.172,.037)
  }else if(costume==='flaming-drum'){
    const p=parts(body),h=parts(head)
    // Keep the dragon's own spine and face visible through the fire sheath.
    for(const [x,y,z] of [[1.03,.447,-.65],[-1.42,.421,.041],[-1.884,1.203,.107],[-.636,1.91,.261],[1.49,2.411,-.231],[1.731,3.575,-.314],[.441,4.241,-.32],[-.288,4.377,.243]]){
      for(let i=0;i<8;i++){
        const u=x+cos(i*2.39)*.49,v=z+sin(i*2.39)*.5
        emit(p,'fire',u,y-.3,v,.49,1.16+.44*sin(i*3.4),0xff3611,0xffcf2e)
        emit(p,'spark',u,y+.39,v,.042,1.18,0xff9827)
      }
    }
    for(const d of sides)for(let j=0;j<7;j++){
      emit(h,'fire',d*(.62+.086*j),-.45+.096*j,.585,.44,.92+.15*j,0xff3713,0xffb52f)
    }
  }else if(costume==='duel'){
    const p=parts(body.getObjectByName('Portrait'))
    for(let j=0;j<3;j++)p.line('cream',.032,[-.42,.201+j*.043,.19],[-.31,.284+j*.038,.32],[-.096,.239+j*.037,.439])
  }
}

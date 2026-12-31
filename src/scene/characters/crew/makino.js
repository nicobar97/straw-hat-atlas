import {sweep,ink,joint} from './sculpt.js'
import {sides} from '../shapes.js'
import {castFace} from './cast-face.js'

export const blouse=0xc25c42
export function makinoHead(p,d){
  const hair=0x203218
  castFace(p,{...d,hair})
  p.ball(hair,0,.24,-.091,.701,.611,.654)
  p.ball(hair,0,.019,-.226,.716,.656,.528)
  p.ball('cream',0,.231,-.227,.762,.691,.639)
  for(const s of sides){
    p.ball(d.skin,s*.662,-.062,.156,.085,.149,.073)
    p.ball(0xcb856f,s*.676,-.062,.209,.046,.09,.026)
    sweep(p,hair,[[0,.643,.392,.075],[s*.318,.64,.386,.134],[s*.565,.354,.339,.153],
      [s*.614,.032,.362,.112],[s*.576,-.396,.411,.061],[s*.47,-.822,.442,0]])
    sweep(p,'cream',[[s*.21,.713,-.384,.19],[s*.553,.315,-.344,.231],
      [s*.57,-.347,-.311,.204],[s*.284,-.599,-.517,.123]])
    sweep(p,'cream',[[0,-.483,-.596,.118],[s*.206,-.666,-.73,.112],[s*.29,-.921,-.733,0]])
  }
  p.ball('cream',0,-.502,-.649,.16)
}

export function cradle(p,parts,skin){
  const yellow=0xf5df60
  const child=parts(p.group('Sleeping child',-.089,.448,.503))
  child.parent.rotation.z=.692
  child.ball(yellow,0,-.093,0,.256,.313,.203)
  child.ball(skin,0,.258,0,.231,.213,.217)
  child.ball(ink,0,.365,-.035,.231,.134,.198)
  for(let i=-4;i<=4;i++){
    const x=i*.052
    child.rod(ink,[x,.42-.9*x*x,.06],[x+.053,.535-1.6*x*x,.11],.055,.001)
  }
  for(const s of sides){
    child.line(ink,.007,[s*.051,.245,.212],[s*.089,.232,.203],[s*.122,.249,.184])
    child.ball(skin,s*.219,.223,0,.042,.057,.036)
    child.ball(yellow,s*.126,-.228,.123,.123,.175,.132)
    child.rod(yellow,[s*.206,-.021,.096],[s*.066,.078,.191],.092,.062)
    child.ball(skin,s*.055,.09,.21,.057)
    const start=[s*.371,.801,0],a=joint(p,parts,'Shoulder',...start)
    const elbow=s<0?[-.523,.291,.363]:[.441,.183,.367]
    const wrist=s<0?[-.487,.685,.575]:[-.024,.095,.643]
    a.ball(blouse,...start,.112)
    sweep(a,blouse,[[...start,.113],[s*.479,.523,.148,.104],[...elbow,.092]])
    a.ball(blouse,...elbow,.117)
    a.rod(skin,elbow,wrist,.081,.052)
    const palm=s<0?[-.439,.742,.574]:[-.11,.109,.643]
    a.ball(skin,...palm,.092,.063,.071)
    for(let i=0;i<4;i++){
      const end=s<0?[-.305,.815-i*.022,.558+i*.021]:[-.254,.145+i*.009,.605+i*.025]
      a.rod(skin,[palm[0],palm[1],palm[2]-.04+i*.026],end,.02,.014)
    }
  }
  child.ball(0x863c39,0,.161,.193,.036,.023,.013)
  p.ball(skin,0,.98,0,.128,.241,.13)
  sweep(p,skin,[[0,.735,.35,.006],[0,.853,.283,.134,.048],[0,.94,.181,.144,.064],[0,1.04,.025,.11]])
  for(const s of sides){
    sweep(p,blouse,[[s*.127,1.01,.028,.058],[s*.202,.934,.179,.067],[s*.238,.871,.294,0]])
    p.line(0x863c39,.011,[s*.153,.948,.213],[s*.149,.849,.341],[0,.726,.365])
  }
  for(const y of [.687,.595])p.ball('cream',0,y,.362,.024)
  p.line(0x863c39,.009,[.124,.691,.35],[.284,.691,.274],[.272,.554,.262],[.172,.534,.293],[.124,.691,.35])
}

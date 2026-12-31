import {form,sweep,joint,fist,shoe,ink} from './sculpt.js'
import {sides,pi,shade} from '../shapes.js'

const skin=0xd99b72,hair=0xd5a335,steel=0xa79c92,leather=0x66442a
const cloak=0x194978,fur=0xe6e1d7,gold=0xc39c60

function portrait(p){
  p.ball(skin,0,-.045,0,.394,.326,.343)
  p.ball(hair,0,-.335,.29,.581,.298,.221)
  for(const s of sides){
    for(let i=0;i<8;i++){
      const a=i*.182
      const x=s*.682*Math.cos(a),y=-.144-.502*Math.sin(a)
      sweep(p,i%2?hair:shade(hair,.917),[[s*.113,-.223,.317,.082],[x*.725,y*.816-.054,.388,.096],[x,y,.394,0]])
    }
    p.ball('white',s*.082,.025,.338,.064,.045,.03)
    p.ball(ink,s*.078,.027,.369,.014,.025,.007)
    p.line(ink,.014,[s*.016,.049,.366],[s*.077,.083,.349],[s*.164,.075,.319])
  }
  p.ball(skin,0,-.041,.368,.067,.053,.056)
  for(const s of sides)sweep(p,hair,[[0,-.081,.421,.032],[s*.165,-.074,.44,.038],[s*.327,-.02,.413,0]])
  for(let i=-4;i<=4;i++){
    const x=i*.051
    for(const j of [0,1]){
      const tooth=p.box('white',x,-.174-j*.057+x*x*1.35,.512-x*x*.76,.049,.054,.038)
      tooth.rotation.z=x*2.15
      tooth.rotation.y=x*1.43
    }
  }
  form(p,0x793f2c,[[.079,.372,.379],[.176,.352,.351],[.332,.251,.264],[.423,.082,.076],[.432,0,0]])
  p.drum(steel,0,.117,0,.379,.391,.074)
  for(const s of sides){
    p.rod('cream',[s*.218,.254,.215],[s*.492,.568,.314],.138,.004)
    p.ball(steel,s*.215,.246,.203,.146,.137,.129)
    p.line(steel,.017,[s*.061,.148,.379],[s*.061,.341,.264],[s*.055,.437,0],[s*.058,.321,-.265],[s*.059,.139,-.381])
  }
  for(let i=0;i<20;i++)p.ball(leather,.386*Math.cos(i*pi/10),.121,.386*Math.sin(i*pi/10),.013)
}

export function brogy(root,{parts}){
  const base=parts(root),p=parts(base.group('Jacket and arms',0,1.31))
  const red=0x9e262d
  form(p,red,[[-.093,.946,.697],[.193,1.065,.723],[.637,1.046,.681],[1.029,.947,.648],[1.329,.728,.572]])
  for(const [y,w,d] of [[-.206,1.02,.761],[.588,1.09,.729]]){
    form(p,fur,[[y-.167,w,d],[y+.021,w*.99,d],[y+.149,w*.964,d*.979]],{segments:96,folds:28,ripple:.039,distort:([x,h,z],a,t)=>[x,h+.063*Math.sin(a*31)*(1-t),z]})
  }
  p.drum(leather,0,.134,0,1.086,1.067,.129,.728)
  p.box(gold,0,.126,.806,.263,.173,.047)
  p.box(leather,0,.126,.837,.194,.103,.021)
  p.line(leather,.079,[-.617,1.175,.471],[-.227,.894,.696],[.483,.606,.703],[.973,.389,.321])
  p.box(gold,.389,.643,.781,.216,.188,.041).rotation.z=-.341
  p.box(leather,.389,.643,.804,.143,.126,.024).rotation.z=-.341
  form(p,cloak,[[-.617,1.649,.846,0,-.378,1.316],[.984,1.566,.973,0,-.071,1.081],[1.365,1.274,.776,0,0,.481],[1.582,.446,.411,0,0,.391]],{folds:16,ripple:.038})
  for(const s of sides){
    const x=s*.625
    shoe(base,parts,x,0,s,leather,'boot',1.51)
    base.drum(leather,x,.33,0,.242,.22,.331)
    for(let i=0;i<9;i++){
      const y=.462+.113*i,r=.315+.061*Math.sin(i*.391)
      base.drum(i%2?0xa66937:ink,x,y,0,r,r,.118)
    }
    const a=joint(p,parts,'Shoulder',s*1.098,1.042,0)
    sweep(a,skin,[[s*1.034,1.143,0,.297],[s*1.363,.812,.025,.261],[s*1.501,.471,.131,.224],[s*1.479,.064,.32,.186]])
    p.ball(cloak,s*.831,1.341,.091,.676,.396,.806).rotation.z=s*.144
    p.line(shade(cloak,.71),.029,[s*.1,1.396,.734],[s*.729,1.167,.866],[s*1.232,1.108,.684])
    p.ball(cloak,s*1.234,1.058,.01,.381,.335,.469)
    const hand=[s*1.481,-.042,.388]
    fist(a,parts,hand,skin,1.11).scale.x*=-s
    const tool=a.group('Equipment',...hand),q=parts(tool)
    if(s<0){
      tool.rotation.x=.317
      tool.rotation.z=.287
      q.drum(leather,0,.233,0,.054,.062,2.184)
      q.box(steel,-.112,1.154,0,.451,.212,.142)
      sweep(q,steel,[[-.372,1.522,0,.016],[-.318,1.187,0,.159],[-.519,.926,0,.038]])
    }else{
      for(const [r,z,c] of [[.727,.166,steel],[.648,.235,leather],[.216,.282,steel]])
        q.drum(c,0,0,z,r,r,.12).rotation.x=pi/2
      for(let j=0;j<12;j++)q.ball(gold,.571*Math.cos(j*pi/6),.571*Math.sin(j*pi/6),.304,.028)
    }
  }
  for(let i=0;i<3;i++){
    p.ball(gold,-.226,.933-i*.124,.767,.063,.071,.032)
    p.ball(steel,-.226,.933-i*.124,.794,.037,.039,.013)
  }
  p.ball(gold,-.713,1.097,.846,.117)
  p.ball(skin,0,1.443,.208,.47,.334,.416)
  portrait(parts(base.group('Head',0,3.151,.588)))
}

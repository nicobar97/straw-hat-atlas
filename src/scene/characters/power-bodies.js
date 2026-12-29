import {officerGear,officerHead,octopus} from './fish-officers.js'
import {around,shade,sides} from './shapes.js'
import {joint,form,sweep,fist,mix} from './crew/sculpt.js'
import {head} from './head.js'
import {equipment} from './props.js'
import {emit} from './effects.js'

// Shoulder half-width, pelvis radius, inseam and complexion in the new pose.
const frames={
  Daruma:[.84,.49,.89,'sky'],Dosun:[1.04,.59,1.56,0x8996b6],
  'Hody Jones':[1.19,.67,1.72,0xace2f4],Hyouzou:[.95,.49,1.64,'lilac'],
  'Ikaros Much':[1.07,.59,1.61,0xe39cb3],Zeo:[.94,.493,1.84,0x7286ba],
  Hyogoro:[1.14,.656,1.52,'peach'],'Lao G':[1.168,.576,1.547,'skin'],
  Urouge:[1.28,.682,1.632,'bronze'],Sengoku:[1.318,.992,1.198,'gold'],
  Enel:[1.409,1.052,1.423,'sky'],Bepo:[1.28,.78,1.306,'white']
}
export const muscleForms=new Set(['battle','karma','overdose','restored','amaru','buddha'])

export function powerBody(root,d){
  const {name,parts,form:key,bottom,accent}=d
  const p=parts(root),[r,w,h,c]=frames[name]
  const divine=key==='amaru'||key==='buddha',bear=name==='Bepo',short=name==='Daruma'
  const y=h+(short?1.14:divine?1.83:1.55),torso=parts(p.group('Power torso',0,h,0))
  const t=y-h,belly=key==='buddha'||bear
  form(torso,c,[[-.09,w*.85,w*.73],[.147,w,w*.794],[t*.356,belly?r*.908:w*.99,belly?r*.8:w*.86,0,belly?.093:0],
    [t*.746,r*.947,r*.583],[t,r*.94,r*.517],[t+.214,r*.593,r*.338],[t+.305,.264,.251],[t+.632,.207,.185]])
  const merman=name==='Hyouzou'
  if(merman)octopus(p,parts,h)
  const pants=divine?c:bottom
  form(p,pants,[[h-.359,.011,.012],[h-.211,w,w*.763],[h+.119,w*1.061,w*.845]])
  form(p,bear?'black':divine?'ochre':accent,[[h+.05,w*1.078,w*.884],[h+.16,w*1.082,w*.884],[h+.221,w*1.068,w*.858]],{folds:18,ripple:.021})
  for(const s of sides){
    const x=s*(w+.164),z=s*.141
    const boot=divine||bear?c:'ink'
    if(!merman){
      sweep(p,pants,[[s*w*.49,h-.031,0,w*.5],[s*w*.851,h*.785,z+.065,w*.513],[x*.87,h*.539,z+.156,w*.394],[x,.311,z,w*.329],[x,.182,z,w*.246]])
      p.ball(boot,x,.158,z+.118,w*.438,.158,w*.646)
      if(bear||divine)for(let i=-1;i<=1;i++)p.ball(boot,x+i*.134,.096,z+w*.588,.091,.092,.146)
      else for(const j of [0,1])p.drum(j?accent:boot,x,.254+j*.112,z,w*.401,w*.37,j?.045:.181)
    }
    torso.ball(c,s*r*.389,t-.217,r*.378,r*.486,r*.331,r*.239).rotation.z=s*.126
    if(!belly)for(let j=0;j<3;j++)torso.ball(c,s*w*.321,t-.556-j*.224,w*.823+j*.01,w*.344,.164,.099)
    const high=s>0&&(divine||name==='Lao G'||name==='Hody Jones')
    const start=[s*r*.808,y-.025,0],elbow=[s*(r+.391),y-.627,.104]
    const arm=key==='overdose'?parts(p.group('Power arm')):joint(p,parts,'Power arm',...start)
    const end=high?[s*(r+.234),y-.177,.868]:[s*(r+.439),y-1.305,.497]
    const a=r*.314
    arm.ball(c,...start,a*1.312,a*1.29,a*1.16)
    sweep(arm,c,[[...start,a],[...mix(start,elbow,.51),a*1.112],[...elbow,a*.772],
      [...mix(elbow,end,.34),a*1.031],[...end,a*.584]],24)
    if(!divine)arm.rod(bear?'black':accent,mix(elbow,end,.719),mix(elbow,end,.858),a*.843,a*.749)
    const hand=key==='buddha'&&high?openPalm(arm,parts,end,c):fist(arm,parts,end,bear?'ink':c,r*1.47,s*(high?.711:.189))
    hand.scale.x*=-s
    if(bear)for(let j=-1;j<=1;j++)arm.rod('cream',[end[0]+j*.123,end[1]-.087,.641],[end[0]+j*.141,end[1]-.416,.788],.07,0)
    if(key==='overdose')officerGear(p,d,end,s,y,c)
    else if(!divine&&!bear)equipment(arm.parent,s,end,{...d,skin:c,has:keys=>d.has(keys)&&!keys.includes('wings')})
    if(name==='Urouge')for(let j=0;j<10;j++)sweep(p,'white',[[s*.34,y-.233,-.331,.162],[s*(.868+j*.071),y+.357,-.658,.185],[s*(1.027+j*.146),y+.671+j*.117,-.92,0]])
    if(name==='Hody Jones')for(let j=0;j<6;j++)p.ball(j%2?'purple':'wine',s*(.37+j*.148),y+.109,-.278,.234)
    if(bear)for(let j=0;j<9;j++)sweep(p,'white',[[s*.34,y+.146,-.113,.309],[s*(.826+j*.073),y+.369,-.351,.252],[s*(1.042+j*.116),y+.893-j*.152,-.538,0]])
  }
  const face=p.group('Head',0,y+.61,.078)
  face.scale.setScalar(bear?.911:short?.736:.71)
  const hair=key==='overdose'||bear?'white':divine?c:d.hair
  const hidden=['cap','hat','fur']
  if(divine)hidden.push('kerchief','gull')
  if(key==='buddha')hidden.push('glasses')
  const style=key==='overdose'?name==='Zeo'?'crop':'spikes':d.style
  head(face,{...d,hair,skin:c,style,has:keys=>keys.split(' ').some(k=>!hidden.includes(k)&&d.has(k))})
  const q=parts(face)
  if(key==='overdose')officerHead(q,name,c)
  if(key==='overdose'&&name!=='Zeo')around(16,(x,z,i)=>sweep(q,'white',[[x*.522,.287,z*.51,.198],[x*.714,.662,z*.628,.174],[x*.793,.997+.167*Math.sin(i*4),z*.719-.315,0]]))
  if(key==='buddha'){
    p.ring('gold',0,y,-.927,1.787,.062)
    around(18,(x,z)=>p.rod('yellow',[x*1.787,y+z*1.787,-.927],[x*2.168,y+z*2.168,-.927],.102,0))
    for(const s of sides){
      q.ring('brown',s*.249,-.041,.659,.169,.018)
      q.rod('brown',[0,-.041,.66],[s*.084,-.041,.66],.014)
      q.ball('gold',s*.624,-.396,.037,.13,.36,.118)
    }
  }
  if(key==='amaru'){
    const arc=[]
    for(let j=0;j<=32;j++){
      const a=(j/32-.5)*Math.PI*1.16
      arc.push([2.112*Math.sin(a),y+1.91*Math.cos(a),-.81])
    }
    p.line('silver',.063,...arc)
    for(const s of sides)p.rod('silver',[s*.733,y,-.374],[s*2.112,y,-.81],.062)
    for(const s of sides){
      for(const a of [.466,1.299]){
        const x=s*2.112*Math.sin(a),v=y+1.91*Math.cos(a)
        p.drum('gold',x,v,-.81,.494,.494,.328).rotation.x=Math.PI/2
        p.ball('cream',x,v,-.634,.435,.435,.041)
        p.ring('ink',x,v,-.593,.371,.023)
        around(3,(u,w)=>{
          p.ball('ink',x+.19*u,v+.19*w,-.582,.083,.083,.016)
          p.rod('ink',[x+.19*u,v+.19*w,-.582],[x+.24*u+.178*w,v+.24*w-.178*u,-.582],.062,0)
        })
        emit(p,'bolt',x,v,-.422,.573,1.096,'ice','white')
      }
      for(let j=0;j<6;j++){
        sweep(q,'ice',[[s*j*.094,.387,.124,.139],[s*(.142+j*.107),.912-j*.053,.011,.106],[s*(.28+j*.086),1.71-j*.138,-.188,0]])
      }
      emit(p,'bolt',s*(r+.32),y-.416,.633,.504,1.397,'ice','white')
    }
  }
  if(key==='restored')for(let i=-4;i<=4;i++)emit(q,'fire',i*.123,.36,0,.24,.92,'sky','ice')
}

function openPalm(arm,parts,end,c){
  const g=arm.group('Hand',...end),q=parts(g)
  q.ball(c,0,.148,0,.339,.398,.186)
  for(let j=0;j<4;j++){
    const x=(j-1.5)*.148
    sweep(q,c,[[x,.292,0,.088],[x*1.169,.712,.047,.079],[x*1.139,.972-x*x*3,.13,.063],[x*1.11,1.008-x*x*3,.152,0]])
  }
  sweep(q,c,[[.169,.007,.026,.13],[.393,.18,.091,.118],[.513,.411,.168,.08],[.514,.452,.171,0]])
  return g
}

import {sample,form,sweep,fist,joint,shoe,ink} from './sculpt.js'
import {face} from './faces.js'
import {sides,pi} from '../shapes.js'

const pink=0xf696b5,peach=0xe45159,ivory=0xfff6f1,skin=0xffbb87,amber=0xf2bc2d
function portrait(q,adult){
  face(q,adult?'Zoro':'Nami',skin,({pen,oval,fill,mouth})=>{
    for(const s of sides){
      const shape=(u,t)=>[s*(.064+.214*u),-.053+.062*u+t*(adult?.037:.081)*Math.sin(pi*u)]
      fill('white',(u,t)=>shape(u,t*2-1),.01)
      oval(ink,s*.164,-.022,adult?.027:.048,adult?.039:.074,.015)
      if(!adult)oval('white',s*.151,.006,.013,.018,.019)
      pen(ink,.011,[0,.25,.5,.75,1].map(u=>shape(u,1)),.021)
      pen(ink,adult?.022:.014,[[s*.064,.066],[s*.159,.084],[s*.299,.156]])
    }
    pen(ink,.009,[[-.133,mouth],[0,mouth+.019],[.133,mouth]])
  })
  q.ball(ink,0,.123,-.204,.439,.467,.314)
  if(adult){
    q.ball(ink,0,.371,-.062,.464,.353,.406)
    for(let i=-5;i<=5;i++){
      const x=.081*i
      sweep(q,ink,[[x,.426,-.063,.104],[x*1.117,.027,-.215,.127],[x*1.538,-.61,-.273,.122],[x*2.081,-.861,-.214,.081],[x*2.27,-.734,-.157,0]])
    }
    sweep(q,ink,[[0,.589,.103,.096],[-.046,.34,.337,.081],[.062,.167,.414,.051],[.137,.232,.394,0]])
  }else{
    q.drum(ink,0,.606,-.094,.071,.089,.289)
    q.drum(amber,0,.648,-.094,.089,.089,.069)
    sweep(q,ink,[[0,.667,-.148,.084],[0,.824,-.059,.118],[0,.799,.151,.117],[0,.736,.293,.051]])
    for(const s of sides)q.ball(ink,s*.357,.011,-.038,.077,.249,.161)
  }
}

export function momonosuke(parent,parts,adult){
  const waist=adult?3.57:1.961
  const p=parts(parent.group('Upper body'))
  p.parent.userData.hip=waist
  const legs=parts(parent.group('Lower body'))
  for(const s of sides){
    const x=s*(adult?.436:.28)
    shoe(legs,parts,x,0,s,skin,'sandal',adult?1.113:.89)
    legs.rod(skin,[x,.187,0],[x*.756,waist,0],.111,.213)
  }
  const cloth=adult?ivory:0xffbfd1
  const bottom=adult?.418:.446
  const skirt=[[bottom,.741,.507],[waist*.55,.613,.424],[waist,.477,.398]]
  form(legs,cloth,skirt,{folds:12,ripple:.033})
  form(p,cloth,[[waist-.131,.512,.41],[waist+.226,.543,.403],[waist+1.167,.652,.416],[waist+1.54,.567,.312],[waist+1.697,.273,.198]])
  p.drum(skin,0,waist+1.753,0,.162,.204,.419)
  for(const s of sides){
    p.line(pink,.074,[s*.235,waist+1.697,.19],[s*.19,waist+1.47,.33],[0,waist+.92,.443],[-s*.334,waist+.192,.313])
    const arm=joint(p,parts,'Shoulder',s*.507,waist+1.441,0)
    sweep(arm,cloth,[[s*.451,waist+1.483,0,.201],[s*.692,waist+1.171,.016,.248],[s*.797,waist+.351,.119,.294]])
    arm.rod(skin,[s*.799,waist+.38,.121],[s*.861,waist-.356,.263],.132,.084)
    fist(arm,parts,[s*.856,waist-.429,.271],skin,1.032,s*.155)
  }
  for(let i=0;i<4;i++)p.drum(adult?ink:0x684087,0,waist-.118+i*.09,0,.575,.572,.106,.798).rotation.z=i%2?.054:-.034
  if(adult){
    form(p,ink,[[.146,1.807,.89,0,-.331,1.168],[waist,1.334,.684,0,-.241,1.19],[waist+1.392,.892,.516,0,0,.771],[waist+1.704,.352,.361,0,0,.588]],{folds:14,ripple:.052})
    for(const s of sides)for(let i=0;i<4;i++)p.ring(amber,s*(.528+i*.086),waist+1.473-i*.162,.236-i*.049,.101,.038)
    form(legs,pink,[[bottom,.759,.523],[1.121,.704,.492]])
    for(let i=0;i<15;i++){
      const a=i*pi*2/15,x=.683*Math.sin(a),z=.493*Math.cos(a)
      legs.ball(pink,x,1.102,z,.141,.182,.101)
      sweep(legs,amber,[[x,1.171,z,.113],[x*.971+.065,1.328,z*.946,.072],[x*.942,1.506,z*.923,0]])
    }
    for(let i=0;i<12;i++){
      const a=i*pi/6,y=waist+.617*Math.sin(a)
      if(Math.abs(y-waist)<.209)continue
      const panel=y<waist?legs:p
      panel.ball(0xd44726,.289+.18*Math.cos(a),y,.368,.096,.133,.049)
    }
  }else{
    p.drum('red',0,waist+1.678,0,.378,.359,.166)
    sweep(p,'red',[[.291,waist+1.71,.074,.11],[.61,waist+1.43,-.322,.145],[.759,waist+.954,-.514,.061]])
    for(let i=0;i<16;i++){
      const a=i*2.4,t=.149+.154*(i%4)
      const [y,w,d]=sample(skirt,t)
      const fold=1+.033*Math.cos(12*a+t*1.35)
      const x=w*fold*Math.sin(a),z=d*fold*Math.cos(a)
      const motif=legs.group('Peach',x,y,z)
      motif.rotation.y=a
      const fruit=parts(motif)
      for(const s of sides)fruit.ball(peach,s*.031,0,0,.063,.078,.033)
      fruit.ball('green',.021,.078,0,.058,.024,.031).rotation.z=.44
    }
  }
  const h=p.group('Head',0,waist+(adult?2.151:2.214),.047)
  h.scale.setScalar(adult?.976:1.384)
  portrait(parts(h),adult)
}

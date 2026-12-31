import {avian,raptor,equine,pelt} from './wildlife.js'
import {emit} from './effects.js'
import {workshop,sides,around,shade} from './shapes.js'
import {joint,sweep,sample,surface} from './crew/sculpt.js'

export const species={
  Kaido:['blue','dragon'],Yamato:['white','wolf'],Marco:['sky','bird'],'Rob Lucci':['ochre','cat'],
  Kaku:['butter','giraffe'],Jabra:['gray','wolf'],Dalton:['brown','ox'],Pell:['cream','bird'],
  Chaka:['ink','wolf'],'Miss Merry Christmas':['auburn','mole'],'X Drake':['olive','rex'],
  Jack:['tan','mammoth'],King:['ink','pterosaur'],Queen:['gold','sauropod'],Ulti:['pink','dome'],
  'Page One':['violet','sail'],Sasaki:['teal','trike'],'Who’s-Who':['orange','cat'],
  Loki:['ink','dragon'],Killingham:['white','kirin'],
  'Marcus Mars':['brown','bird'],'Topman Warcury':['clay','boar'],'Ethanbaron V. Nusjuro':['cream','skeleton'],
  Smiley:['pink','newt'],Pierre:['pink','bird']
}
export function wings(p,c,bat=false){
  for(const s of sides){
    if(bat){
      const peak=[s*1.438,1.189,-.384]
      sweep(p,'ink',[[s*.122,0,0,.136],[...peak,.099],[s*2.345,1.426,-.58,.051],[s*3.13,1.196,-.718,0]])
      const points=[[3.13,1.196],[2.697,.273],[2.11,-.396],[1.317,-.787],[.528,-.483],[.122,0]]
      for(let j=1;j<points.length;j++){
        const [x,y]=points[j-1],[a,b]=points[j]
        surface(p,c,16,8,(u,v)=>{
          const bend=.184*Math.sin(Math.PI*u)
          return [s*(1.438+(x+(a-x)*u-bend-1.438)*v),1.189+(y+(b-y)*u+bend-1.189)*v,-.384+v*(j===5?-.05:-.333)]
        },true)
        p.rod('ink',peak,[s*a,b,j===5?0:-.717],.066,.018)
      }
      continue
    }
    const elbow=[s*1.52,1.08,-.28]
    p.rod(c,[0,0,0],elbow,.19,.12)
    for(let i=0;i<10;i++){
      const t=i/9,x=s*(.39+t*1.15),y=.7*t
      const end=[s*(1.12+1.77*t),-.92+2.35*t,-.54]
        sweep(p,i%2?c:shade(c,.84),[[x,y,-.2,.19],[x+s*.55,y+.67*t-.24,-.35,.2],[...end,0]])
        p.ball(c,x,y+.08,-.1,.24,.32,.14).rotation.z=-s*.69
    }
  }
}
export function clouds(p,c){
  const shadow=c==='ink'?0x100b1e:shade(c,.74)
  for(const s of sides){
    const path=[[0,.38,-.39,.186],[s*.75,.47,-.31,.204],[s*1.01,.22,.11,.182],[s*.78,0,.4,.144],[s*1.05,-.65,.42,0]]
    for(let i=0;i<42;i++){
      const [x,y,z,r]=sample(path,i/42)
      emit(p,'cloud',x,y,z,r*1.18,r*(1.17+.115*Math.sin(i)),shadow,c)
    }
  }
}
export function beast(root,name,key){
  const [c,k]=species[name],parts=workshop(),p=parts(root)
  const is=(...types)=>types.includes(k)
  if(is('rex','dome','sail'))return raptor(p,parts,c,k)
  if(is('bird'))return avian(p,parts,name,c)
  if(is('skeleton')){
    equine(p,parts,c,name,true)
    clouds(parts(p.group('Mantle',0,2.48,.747)),'ink')
    return
  }
  const jackal=name==='Chaka',biped=is('pterosaur'),low=is('newt','mole')
  const massive=is('mammoth','boar','sauropod','trike','ox')
  const h=low?.63:biped?1.38:massive?1.756:jackal?1.341:1.503
  const neck=is('giraffe')?2.737:is('sauropod')?2.139:is('kirin','dragon')?1.26:low?.13:jackal?.686:.468
  const z=biped?.61:is('sauropod')?2.03:jackal?1.397:1.49,y=h+neck,r=massive?1.036:low?.46:jackal?.472:is('cat')?.746:.638
  if(k==='cat')pelt(p,c,0,h,0,r,r*.901,1.49)
  else p.ball(c,0,h,0,r,r*.99,biped?.85:massive?1.615:1.314).rotation.x=biped?.68:0
  if(k==='wolf'&&!jackal)for(const s of sides)for(let j=0;j<7;j++)sweep(p,c,[[s*.207,h+.147,.902,.273],[s*.581,h+.482-j*.132,.676,.177],[s*.773,h+.737-j*.167,.419,0]])
  if(k==='sauropod')for(let j=0;j<7;j++)p.drum(j%2?'ink':'cream',0,h-.23+j*.103,0,1.047,1.048,.106,1.549)
  if(name==='Queen'){
    const a=[0,h+.317,.828],b=[0,y,z]
    const point=t=>a.map((v,i)=>v+(b[i]-v)*t)
    for(let i=0;i<9;i++){
      const radius=.68-i*.026
      p.rod(i%2?'ink':'silver',point(i/9),point((i+1)/9),radius,radius-.026)
    }
  }else if(k==='giraffe'){
    const spine=[[0,h,.28,r*.83],[0,h+neck*.57,z*.74,r*.55],[0,y,z,r*.42]]
    sweep(p,c,spine,28)
    for(let i=0;i<8;i++){
      const [,v,u,w]=sample(spine,.201+i*.1)
      for(let j=0;j<5;j++){
        const a=(j+i*.52)*Math.PI*.4
        p.ball('brown',w*.96*Math.sin(a),v-w*.25*Math.cos(a),u+w*.941*Math.cos(a),w*.323,.124,.047).rotation.y=a
      }
      p.ball('brown',0,v,u-w,.103,.188,.104)
    }
  }else sweep(p,c,[[0,h,.28,r*.83],[0,h+neck*.57,z*.74,r*.55],[0,y,z,r*.42]])
  const head=parts(p.group('Head',0,y,z))
  head.parent.scale.setScalar(jackal?.782:massive?1.228:is('giraffe')?.841:1)
  head.ball(c,0,0,0,.59,.56,.58)
  const beak=is('bird','pterosaur')
  if(beak)head.rod('gold',[0,-.12,.28],[0,-.29,is('pterosaur')?1.74:.99],.28,.018)
  else if(k==='giraffe'){
    head.box('sand',0,-.214,.578,.741,.398,.632)
    head.box(c,0,-.025,.867,.223,.181,.476)
    head.box('ink',0,-.239,.901,.493,.027,.014)
  }else{
    head.ball(is('boar')?'pink':shade(c,.83),0,-.17,.48,.39,.26,is('wolf','rex','sail')?.61:.39)
    head.line('ink',.023,[-.32,-.26,.62],[0,-.32,.81],[.32,-.26,.62])
  }
  for(const s of sides){
    head.ball('white',s*.308,.086,.454,.149,.112,.067)
    head.ball('ink',s*.29,.086,.515,.047,.09,.028)
    head.rod('ink',[s*.165,.149,.53],[s*.47,.258,.355],.045,.019)
    if(!beak)head.ball('ink',s*.14,-.12,.84,.042)
    if(is('wolf','cat','ox','mammoth','giraffe','kirin','skeleton')){
      head.rod(c,[s*.34,.32,0],[s*.57,is('wolf')?.98:.71,-.1],.21,.016)
      head.ball('rose',s*.42,.49,.09,.086,.137,.054)
    }
    if(is('giraffe')){
      head.rod(c,[s*.243,.426,0],[s*.269,.816,0],.083)
      head.ball('brown',s*.269,.816,0,.112)
    }
    if(is('ox','dragon','kirin','trike'))sweep(head,'cream',[[s*.29,.33,.13,.15],[s*.69,.64,0,.095],[s*.74,.99,-.13,0]])
    if(is('mammoth','boar'))for(const j of is('boar')?[.66,1]:[1])
      sweep(head,'cream',[[s*.29,-.23,.54,.127],[s*.65*j,-.39*j,1.24*j,.096],[s*.96*j,.45*j,1.47*j,0]])
    if(is('cat','wolf','rex','sail'))for(let i=0;i<3;i++)head.rod('cream',[s*(.27-i*.075),-.27,.72+i*.046],[s*(.25-i*.075),name==='Who’s-Who'&&i===0?-.95:-.47,.76+i*.046],.068,0)
    if(is('newt'))for(let i=-1;i<=1;i++)head.rod('rose',[s*.44,.07,0],[s*.97,.25+i*.42,-.19],.105,.04)
    for(const j of biped?[-1]:sides){
      const x=s*r*.69,t=biped?-.15:j*(massive?.899:.764)
      const width=massive?.376:jackal?.129:is('cat')&&j===1?.277:.192
      sweep(p,c,[[x,h,t,width*1.417],[x*1.128,h*.765,t+j*.048,width*1.18],[x*1.24,h*.51,t-.15,width*.792],[x*1.29,.17,t,width*.697]])
      if(massive)p.ball(shade(c),x*1.29,.163,t,.316,.163,.383)
      p.ball(is('skeleton')?'ink':c,x*1.29,.144,t+.09,.207,.144,.27)
      for(let i=-1;i<=1;i++)p.rod('cream',[x*1.29+i*.1,.14,t+.23],[x*1.29+i*.14,.055,t+(is('mole')?.78:.45)],.065,0)
    }
    if(biped&&!beak)p.rod(c,[s*.42,h+.19,.31],[s*.64,h-.17,.94],.157,.068)
    if(is('skeleton'))for(let i=-3;i<=3;i++)p.line('white',.063,[0,h+.64,i*.22],[s*.73,h,i*.22],[0,h-.68,i*.22])
  }
  if(jackal)for(const s of sides)head.rod('ink',[s*.382,.398,0],[s*.479,1.331,-.074],.219,.004)
  if(is('sauropod','trike'))sweep(p,c,[[0,h,-.846,.61],[0,h-.218,-1.936,.434],[.328,h-.476,-3.149,.206],[.716,h-.229,-4.143,0]])
  if(is('mole'))for(const s of sides)for(let i=-1;i<=1;i++)p.rod('cream',[s*.406+i*.123,.124,.894],[s*.414+i*.179,.017,1.64],.097,0)
  if(is('mammoth'))sweep(head,c,[[0,-.12,.49,.237],[0,-.94,1.03,.18],[.43,-1.43,1.48,.158],[.78,-1.04,1.61,.14]])
  if(is('mammoth'))for(const s of sides)head.ball(c,s*.65,0,-.14,.55,.72,.166)
  if(is('trike','dome'))head.ball(is('dome')?'ice':'teal',0,.35,-.19,is('dome')?.56:1,.72,.37)
  if(is('trike'))head.rod('cream',[0,0,.69],[0,.49,1],.134,0)
  if(is('pterosaur'))head.rod(c,[0,.28,0],[0,.73,-1.37],.31,0)
  if(is('sail','dragon','skeleton','kirin'))for(let i=-4;i<=4;i++)p.rod(is('sail')?'rose':'ink',[0,h+.36,i*.21],[0,h+1.34-i*i*.046,i*.23-.18],.157,.013)
  if(is('giraffe'))for(let i=-2;i<=2;i++)around(9,(a,b)=>{
    const f=Math.sqrt(1-(i*.29)**2)
    p.ball('brown',a*r*f,h+i*.29*r,b*1.314*f,.095)
  })
  if(name==='Rob Lucci')for(const s of sides)for(let i=0;i<4;i++)head.ball('brown',s*(.14+i*.086),.412-i*.047,.367,.066)
  if(name==='Yamato'){
    clouds(parts(p.group('Frost',0,h+.41,0)),'ice')
    for(const s of sides)head.rod('red',[s*.29,.36,.16],[s*.43,.97,.04],.092,0)
  }
  if(name==='King'){
    emit(p,'fire',0,h+.39,-.486,.97,2.52,'orange','gold')
    for(const s of sides){
      head.line('silver',.029,[s*.112,.233,.493],[s*.385,.299,.346],[s*.545,.12,.118])
      head.ball('red',s*.29,.086,.541,.041,.089,.023)
      for(let i=0;i<6;i++)head.ball('silver',s*(.205+i*.039),-.239,.625-i*.048,.028)
    }
  }
  if(name==='Queen'){
    for(const s of sides){
      head.ring('silver',s*.29,.09,.552,.172,.028).scale.y=.61
      for(let j=0;j<4;j++)p.rod(j%2?'gray':'ink',[s*.875,.62+j*.17,.899],[s*.856,.79+j*.17,.899],.383,.389)
    }
    head.rod('brown',[-.237,-.242,.742],[-.784,-.132,1.019],.068)
    head.ball('orange',-.784,-.132,1.019,.063)

    for(const s of sides)head.ball('ink',s*.29,.09,.532,.194,.095,.052)
    for(let i=0;i<9;i++)head.ball('blond',.19*Math.sin(i),.5-i*.153,-.59,.189)
  }
  if(name==='Marco')for(let i=-2;i<=2;i++)sweep(head,'gold',[[i*.117,.4,0,.112],[i*.145,.71,-.07,.082],[i*.202,.99-.07*i*i,-.41,0]])

  if(beak||is('dragon'))wings(parts(p.group('Wings',0,h+.12,-.29)),c,!is('bird'))
  if(!is('trike','sauropod','mole')){
    const tail=is('newt')?joint(p,parts,'Newt tail',0,h,-.62):p
    sweep(tail,c,[[0,h,-.62,.35],[.24,h-.21,-1.58,.22],[.81,h-.38,-2.14,.115],[1.24,h+.17,-2.58,0]])
  }
  if(name==='Marco')for(let i=-2;i<=2;i++)sweep(p,i%2?'sun':'sky',[[0,h,-.53,.22],[i*.33,h-.59,-1.62,.18],[i*.74,.39,-2.63,0]])
  if(['itsumade','fengxi','bakotsu'].includes(key))clouds(parts(p.group('Mantle',0,h+.59,.04)),'ink')
}

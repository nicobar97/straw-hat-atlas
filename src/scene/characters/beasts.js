import {emit} from './effects.js'
import {workshop,sides,around,shade} from './shapes.js'
import {sweep,sample} from './crew/sculpt.js'

const species={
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
    const elbow=[s*1.52,1.08,-.28]
    p.rod(c,[0,0,0],elbow,.19,.12)
    for(let i=0;i<10;i++){
      const t=i/9,x=s*(.39+t*1.15),y=.7*t
      const end=[s*(1.12+1.77*t),-.92+2.35*t,-.54]
      if(bat){
        const a=[x,y+.36,-.28]
        p.rod('ink',a,end,.066,.01)
        p.ball(c,(x+end[0])/2,(a[1]+end[1])/2,-.39,.23,.69,.07).rotation.z=-s*(.55+t*.94)
      }else{
        sweep(p,i%2?c:shade(c,.84),[[x,y,-.2,.19],[x+s*.55,y+.67*t-.24,-.35,.2],[...end,0]])
        p.ball(c,x,y+.08,-.1,.24,.32,.14).rotation.z=-s*.69
      }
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
  const biped=is('bird','pterosaur','rex','dome','sail'),low=is('newt','mole')
  const h=low?.63:biped?1.38:1.55
  const neck=is('giraffe','sauropod')?2.54:is('kirin','dragon','skeleton')||key==='itsumade'?1.26:low?.13:.48
  const z=biped?.61:1.27,y=h+neck,r=is('mammoth','ox','boar','trike')?.94:low?.46:.7
  p.ball(c,0,h,0,r,r*.99,biped?.85:1.26).rotation.x=biped?.68:0
  sweep(p,c,[[0,h,.28,r*.83],[0,h+neck*.57,z*.74,r*.55],[0,y,z,r*.42]])
  const head=parts(p.group('Head',0,y,z))
  head.ball(c,0,0,0,.59,.56,.58)
  const beak=is('bird','pterosaur')
  if(beak)head.rod('gold',[0,-.12,.28],[0,-.29,is('pterosaur')?1.74:.99],.28,.018)
  else{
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
    if(is('ox','dragon','kirin','trike','giraffe'))sweep(head,'cream',[[s*.29,.33,.13,.15],[s*.69,.64,0,.095],[s*.74,.99,-.13,0]])
    if(is('mammoth','boar'))for(const j of is('boar')?[.66,1]:[1])
      sweep(head,'cream',[[s*.29,-.23,.54,.127],[s*.65*j,-.39*j,1.24*j,.096],[s*.96*j,.45*j,1.47*j,0]])
    if(is('cat','wolf','rex','sail'))for(let i=0;i<3;i++)head.rod('cream',[s*(.27-i*.075),-.27,.72+i*.046],[s*(.25-i*.075),name==='Who’s-Who'&&i===0?-.95:-.47,.76+i*.046],.068,0)
    if(is('newt'))for(let i=-1;i<=1;i++)head.rod('rose',[s*.44,.07,0],[s*.97,.25+i*.42,-.19],.105,.04)
    for(const j of biped?[-1]:sides){
      const x=s*r*.69,t=biped?-.15:j*.74
      sweep(p,c,[[x,h,t,.21],[x*1.24,h*.51,t-.16,.16],[x*1.29,.17,t,.122]])
      p.ball(is('skeleton')?'ink':c,x*1.29,.144,t+.09,.207,.144,.27)
      for(let i=-1;i<=1;i++)p.rod('cream',[x*1.29+i*.1,.14,t+.23],[x*1.29+i*.14,.055,t+(is('mole')?.78:.45)],.065,0)
    }
    if(biped&&!beak)p.rod(c,[s*.42,h+.19,.31],[s*.64,h-.17,.94],.157,.068)
    if(is('skeleton'))for(let i=-3;i<=3;i++)p.line('white',.063,[0,h+.64,i*.22],[s*.73,h,i*.22],[0,h-.68,i*.22])
  }
  if(is('skeleton'))root.children[0].scale.multiplyScalar(.39)
  if(is('mammoth'))sweep(head,c,[[0,-.12,.49,.237],[0,-.94,1.03,.18],[.43,-1.43,1.48,.158],[.78,-1.04,1.61,.14]])
  if(is('mammoth'))for(const s of sides)head.ball(c,s*.65,0,-.14,.55,.72,.166)
  if(is('trike','dome'))head.ball(is('dome')?'ice':'teal',0,.35,-.19,is('dome')?.56:1,.72,.37)
  if(is('trike'))head.rod('cream',[0,0,.69],[0,.49,1],.134,0)
  if(is('pterosaur'))head.rod(c,[0,.28,0],[0,.73,-1.37],.31,0)
  if(is('sail','dragon','skeleton','kirin'))for(let i=-4;i<=4;i++)p.rod(is('sail')?'rose':'ink',[0,h+.36,i*.21],[0,h+1.34-i*i*.046,i*.23-.18],.157,.013)
  if(is('giraffe','cat'))for(let i=-2;i<=2;i++)around(9,(a,b)=>{
    const f=Math.sqrt(1-(i*.29)**2)
    p.ball('brown',a*r*f,h+i*.29*r,b*1.25*f,.095)
  })
  if(name==='Rob Lucci')for(const s of sides)for(let i=0;i<4;i++)head.ball('brown',s*(.14+i*.086),.412-i*.047,.367,.066)
  if(name==='Yamato'){
    clouds(parts(p.group('Frost',0,h+.41,0)),'ice')
    for(const s of sides)head.rod('red',[s*.29,.36,.16],[s*.43,.97,.04],.092,0)
  }
  if(name==='Queen'){
    for(const s of sides)head.ball('ink',s*.29,.09,.532,.194,.095,.052)
    for(let i=0;i<9;i++)head.ball('blond',.19*Math.sin(i),.5-i*.153,-.59,.189)
  }
  if(name==='Marco')for(let i=-2;i<=2;i++)sweep(head,'gold',[[i*.117,.4,0,.112],[i*.145,.71,-.07,.082],[i*.202,.99-.07*i*i,-.41,0]])
  if(is('giraffe'))for(let i=0;i<9;i++)around(4,(a,b)=>p.ball('brown',a*.33,h+.65+i*.196,.58+i*.088+b*.31,.124))
  if(beak||is('dragon'))wings(parts(p.group('Wings',0,h+.12,-.29)),c,!is('bird'))
  sweep(p,c,[[0,h,-.62,.35],[.24,h-.21,-1.58,.22],[.81,h-.38,-2.14,.115],[1.24,h+.17,-2.58,0]])
  if(name==='Marco')for(let i=-2;i<=2;i++)sweep(p,i%2?'sun':'sky',[[0,h,-.53,.22],[i*.33,h-.59,-1.62,.18],[i*.74,.39,-2.63,0]])
  if(['itsumade','fengxi','bakotsu'].includes(key))clouds(parts(p.group('Mantle',0,h+.59,.04)),'ink')
}

export function hybrid(p,name,awake){
  const [c,k]=species[name]
  const bird=['bird','pterosaur'].includes(k)
  if(bird||name==='Loki')wings(p,c,k!=='bird')
  if(awake||name==='Yamato'){
    const mantle=p.group('Cloud mantle',0,-.22,.03)
    mantle.scale.setScalar(1.34)
    clouds(workshop()(mantle),awake?'ink':'white')
  }
  if(k==='giraffe'){
    p.ball('butter',0,-.03,0,.242,.53,.239)
    for(let i=0;i<5;i++)p.ball('brown',.155*Math.sin(i*2),i*.121-.35,.188,.072)
  }
  for(const s of sides){
    if(!bird){
      p.rod(c,[s*.48,-.17,0],[s*.83,-.93,.32],awake?.26:.32,.22)
      p.ball(c,s*.83,-.93,.33,.251,.26,.26)
      for(let i=-1;i<=1;i++)p.rod('cream',[s*.83+i*.123,-1,.45],[s*.86+i*.154,-1.31,.63],.071,0)
      if(['cat','giraffe'].includes(k))for(let i=0;i<6;i++)p.ball('ink',s*(.51+i*.063),-.14-i*.14,.31+i*.046,.081)
    }
    if(['ox','dragon','trike','kirin','giraffe','mammoth'].includes(k))sweep(p,'cream',[[s*.34,.53,0,.151],[s*.82,.79,-.08,.087],[s*.91,1.2,-.25,0]])
    else if(['cat','wolf'].includes(k))p.rod(c,[s*.29,.25,0],[s*.54,.76,-.16],.195,0)
    if(name==='Kaido')for(let j=0;j<7;j++)p.ball('navy',s*(.53+j*.05),-.31-j*.097,.261,.071,.104,.062)
    if(['cat','wolf','mammoth','rex','sail'].includes(k))p.rod('cream',[s*.176,-.116,.43],[s*.25,k==='mammoth'||name==='Who’s-Who'?-.61:-.258,.54],.072,0)
  }
  if(bird)p.rod('gold',[0,-.106,.151],[0,-.167,k==='pterosaur'?1.14:.59],name==='Marco'?.071:.111,0)
  else if(k==='mammoth')sweep(p,c,[[0,.36,.44,.17],[0,-.41,.84,.132],[.41,-.73,.93,.1]])
  else if(!['giraffe','dome','sauropod','trike'].includes(k)){
    p.ball(c,0,-.12,.36,.226,.122,.164)
    p.ball('ink',0,-.081,.51,.092,.057,.044)
  }
  if(k==='dome'||k==='trike')p.ball(c,0,.44,-.19,k==='dome'?.52:.83,.381,.36)
  if(k==='sauropod')for(let i=0;i<7;i++)p.ball('blond',.16*Math.sin(i),.32-i*.132,-.49,.129)
  if(k==='rex'||k==='sail'){
    p.ball(c,0,-.128,.48,.31,.149,.46)
    for(const s of sides)for(let j=0;j<4;j++)p.rod('cream',[s*(.22-j*.05),-.19,.7+j*.046],[s*(.21-j*.05),-.33,.74+j*.046],.04,0)
  }
  if(name==='Marco')for(const s of sides)for(let j=0;j<5;j++)sweep(p,j%2?'gold':'sky',[[s*.34,-.57,-.29,.21],[s*(.87+.28*j),-.61+.29*j,-.28,.116],[s*(1.67+.36*j),-.41+.39*j,-.39,0]])
  if(k==='sail')for(let i=0;i<6;i++)p.rod('red',[0,-i*.25,0],[0,.49-i*.3,-1.37],.24,0)
  if(!bird)sweep(p,c,[[0,-1.16,-.21,.21],[.29,-1.47,-1.26,.17],[1.06,-1.38,-1.45,.104],[1.42,-.68,-1.42,0]])
}

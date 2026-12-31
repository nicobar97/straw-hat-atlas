import {coastLord} from './coast-lord.js'
import {laboon} from './laboon.js'
import {equine,lassoo} from './wildlife.js'
import {emit} from './effects.js'
import {sweep,form} from './crew/sculpt.js'
import {around,pi,sides,shade} from './shapes.js'

function seatedChouchou(p,parts){
  const coat=0xf5f2e7
  p.ball(coat,0,.672,-.22,.557,.684,.559)
  p.ball(coat,0,1.121,.064,.413,.563,.422)
  sweep(p,coat,[[0,.211,-.598,.103],[.58,.18,-.591,.116],[.874,.284,-.463,.116],[1.046,.539,-.323,0]])
  const h=parts(p.group('Head',0,1.762,.215))
  form(h,coat,[[-.837,.137,.154,0,.348],[-.762,.413,.356,0,.262],[-.486,.493,.503,0,.19],[.293,.473,.468],[.688,.411,.392],[.803,.207,.194],[.816,0,0]])
  for(const s of sides){
    p.ball(coat,s*.484,.484,-.089,.332,.487,.504)
    p.ball(coat,s*.538,.119,.237,.302,.119,.297)
    sweep(p,coat,[[s*.317,1.235,.198,.151],[s*.31,.791,.341,.147],[s*.272,.213,.398,.125]])
    p.ball(coat,s*.272,.107,.497,.182,.107,.23)
    for(const x of [.223,.321,.532,.638])p.line('gray',.006,[s*x,.034,x>.4?.512:.696],[s*x,.131,x>.4?.536:.724])
    h.ball(coat,s*.474,.456,-.029,.146,.279,.243).rotation.z=s*.356
    h.ball('ink',s*.122,.069,.533,.044,.042,.029)
    h.line('ink',.009,[s*.077,.086,.538],[s*.184,.134,.493],[s*.287,.131,.411])
    for(let i=0;i<4;i++)h.rod(coat,[s*(.452-.031*i),-.413-.077*i,.357],[s*(.515-.037*i),-.592-.073*i,.395],.067,0)
  }
  h.ball('ink',0,-.624,.663,.129,.086,.048)
  h.ball(0xeb7775,0,-.956,.431,.155,.224,.069)
  h.line('wine',.009,[0,-.828,.486],[0,-1.012,.507])
}

export function creature(root,{parts,build:k,hair:c,has,name,basePose,stop}){
  const p=parts(root)
  if(basePose&&name==='Chouchou'&&stop!==2)return seatedChouchou(p,parts)
  if(basePose&&name==='Lord of the Coast')return coastLord(p,parts)
  if(basePose&&name==='Laboon'&&stop!==9&&stop!==20)return laboon(p,parts)
  if(basePose&&name==='Lassoo')return lassoo(p,parts)
  const {ball,box,rod,line,ring,drum,star}=p
  const is=(...kinds)=>kinds.includes(k)
  function eyes({ball,line},x,y,z,r){
    for(const s of sides){
      ball('white',s*x,y,z,r,r*1.12,r*.75)
      ball(shade(c,.45),s*x,y,z+r*.574,r*.734,r*.911,r*.433)
      ball('ink',s*x,y,z+r*.743,r*.472,r*.64,r*.337)
      line('ink',r*.088,[s*(x-r*.79),y+r*.479,z+r*.389],[s*x,y+r*1.061,z+r*.203],[s*(x+r*.82),y+r*.461,z+r*.361])
      ball('white',s*x-r*.192,y+r*.294,z+r*1.041,r*.213)
    }
  }
  if(is('sun','star','slime','bicorne','tree')){
    if(k==='star'){
      for(let i=0;i<5;i++){
        const a=i*2*pi/5
        rod(c,[0,1.22,0],[1.378*Math.sin(a),1.22+1.378*Math.cos(a),0],.581,.069)
      }
      drum('red',0,2.095,0,.444,.496,.061)
      ball('red',0,2.192,0,.328,.221,.324)
    }else if(k==='tree'){
      drum('brown',0,1,0,.712,.954,2)
      around(19,(x,z,i)=>ball('green',x*.844,2.199+i%3*.141,z*.809,.633))
      for(const s of sides)rod('brown',[s*.631,.614,0],[s*1.452,1.428,0],.195,.078)
    }else if(k==='bicorne'){
      for(const s of sides){
        ball(c,s*.728,1,0,1,.463,.529).rotation.z=s*.318
        line('gold',.063,[0,.352,.476],[s*.934,.652,.492],[s*1.627,1.249,.106])
      }
      rod('silver',[0,.773,0],[0,-1.827,0],.141,.017,4)
    }else around(16,(x,z,i)=>{
      if(k==='sun'){
        const tip=[x*(1.134+.133*Math.sin(i))+.267,1.271+z*1.175+.144*Math.cos(i),-.128]
        sweep(p,i%2?'orange':'red',[[x*.566,1.177+z*.551,0,.222],[x*.944,1.172+z*.817,.071,.202],[...tip,0]])
        emit(p,'fire',...tip,.24,.538,'orange','yellow')
      }
      else ball(c,x*.803,1+z*.616,0,.334+.051*(i%3))
    })
    ball(k==='sun'?'yellow':c,0,1.152,0,.873,.817,.774)
    eyes(p,.288,1.258,.721,.147)
    if(k==='sun'||k==='slime'){
      ball('wine',0,.87,.688,.429,.186,.087)
      for(let j=-4;j<=4;j++)ball('white',j*.085,.948+j*j*.002,.771-j*j*.006,.05,.058,.017)
      for(const s of sides)rod('ink',[s*.112,1.361,.791],[s*.527,1.589,.587],.057,.012)
    }else if(k==='tree'&&has('fangs')){
      ball('ink',0,.813,.795,.52,.222,.12)
      for(let j=-4;j<=4;j++){
        const z=.906-.006*j*j
        rod('cream',[j*.098,.971-.003*j*j,z-.032],[j*.098,.801+.004*j*j,z+.014],.054,0)
        rod('cream',[j*.098,.656+.004*j*j,z-.032],[j*.098,.781,z+.014],.048,0)
      }
      for(const s of sides)rod('ink',[s*.079,1.336,.791],[s*.52,1.563,.593],.066,.018)
    }else line('ink',.033,[-.39,1,.689],[0,.852,.733],[.39,1,.689])
    if(k==='tree')for(let j=-4;j<=4;j++)line(0x532918,.019,[j*.138,.068,.871-j*j*.023],[j*.123,.421,.834-j*j*.024],[j*.124,.727,.803-j*j*.023])
    if(k==='star')ring('gold',0,1.286,.879,.137,.018)
    if(k==='bicorne')for(const s of sides)rod('cream',[s*.309,1.471,.633],[-s*.317,1.764,.633],.036)
    if(k==='sun'||k==='slime')around(19,(x,z,i)=>{
      const r=.82+.129*Math.sin(i*12)
      sweep(p,k==='sun'?'yellow':shade(c,1.08),[[x*.611,1.12+z*.619,.329,.105],
        [x*r,1.12+z*r*.83,.227,.157],[x*r*1.22+.113,1.24+z*r,.031,0]])
    })
    if(k==='tree')for(const s of sides)for(let i=0;i<5;i++)
      sweep(p,shade(c,.73),[[s*(.22+i*.099),1.227,.61-i*.07,.04],[s*(.238+i*.11),.446,.644-i*.073,.054],[s*(.287+i*.159),.044,.851-i*.057,.039]])
    if(k==='star')for(const s of sides)for(let j=0;j<3;j++)ball('cream',s*(.447+.093*j),1.45+j*.037,.655-j*.068,.033)
    if(k==='bicorne'){
      ball('cream',0,1.629,.57,.204,.186,.098)
      for(const s of sides)ball('ink',s*.074,1.647,.663,.049)
    }
    if(k==='star')for(const s of sides)ball('ink',s*.29,1.281,.866,.24,.161,.064)
    return
  }
  if(is('whale','shark','sea','snake')){
    const serpent=is('snake','sea'),whale=k==='whale'
    if(serpent){
      sweep(p,c,[[0,1.88,0,.527],[-.568,.671,-.211,.479],[.452,.444,-.511,.414],
        [1.22,.456,-.342,.337],[1.794,.288,-.021,.18],[2.181,.244,.391,0]],28)

      if(k==='sea')sweep(p,'cream',[[0,1.89,.356,.359],[-.568,.671,.111,.296],[.452,.444,-.221,.199],[1.22,.456,-.125,.078]],24)
      else for(let i=0;i<5;i++)ball('cream',-.512+i*.113,.709+i*.218,.191+i*.039,.271,.155,.077)
    }else{
      sweep(p,c,[[0,1.054,.443,.536],[0,1.051,-.314,.983,.845],[0,1.136,-1.079,.717,.623],[0,1.308,-1.987,.173]],32)
      for(const s of sides){
        sweep(p,c,[[0,1.308,-1.987,.159],[s*.423,1.423,-2.083,.252,.131],[s*(whale?.874:1.017),whale?1.384:1.644,-2.168,0]])
        ball(c,s*.978,.812,-.115,.573,.157,.327).rotation.z=-s*.474
      }
      if(!whale)rod(c,[0,1.596,-.412],[0,2.237,-.633],.31,0)
    }
    const a=parts(p.group('Head',0,serpent?2.104:1.123,serpent?.062:.359))
    const r=serpent?.78:1
    if(k==='snake')for(let j=0;j<7;j++){
      const y=.797+j*.155
      p.line(shade(c),.012,[-.381,y,.289],[-.231,y+.045,.354],[-.067,y,.343])
    }
    if(!whale)for(const s of sides){
      a.rod(shade(c),[s*r*.274,r*.224,r*.919],[s*r*.628,r*.349,r*.658],.061,.012)
      a.rod('cream',[s*r*.413,-r*.218,r*.983],[s*r*.452,-r*.515,r*.993],.064,.002)
    }
    a.ball(c,0,0,0,r,r*.984,r)
    a.ball(whale?c:'cream',0,-r*.433,.233,.837*r,.526*r,.765*r)
    if(k==='sea')eyes(a,.456,.143,.608,.117)
    else eyes(a,.534*r,.13*r,.813*r,.126*r)
    a.ball('wine',0,-.309*r,.907*r,.607*r,.264*r,.161*r)
    for(let i=-5;i<=5;i++){
      const y=.023*i*i
      a.drum('white',i*.102*r,(-.165-.101*y)*r,(1.029-y*.172)*r,.052,0,.147*r)
      a.drum('white',i*.102*r,(-.446+.127*y)*r,(1.026-y*.172)*r,0,.052,.118*r)
    }
    if(whale){
      // Follow the curvature of the brow with broken, crossing impact scars.
      const scar=(x,y)=>[x,y,Math.sqrt(1-x*x-(y/.984)**2)]
      for(const s of sides){
        for(let i=0;i<3;i++){
          const x=s*(.47+.086*i)
          a.line('gray',.012,scar(x,.674-i*.062),scar(x+s*.092,.521-i*.063),scar(x+s*.147,.286-i*.065))
          a.line('gray',.009,scar(x,.436-i*.071),scar(x+s*.082,.486-i*.07),scar(x+s*.162,.52-i*.074))
        }
      }
    }
    if(k==='sea'){
      // Long muzzle, ridge fins and a lighter ventral stripe.
      a.ball(c,0,-.041,.667,.53,.204,.454)
      for(const s of sides){
        a.ball('ink',s*.158,.026,1.081,.041,.023,.024)
        a.line(shade(c),.064,[s*.26,.198,.737],[s*.431,.249,.645],[s*.637,.373,.333])
        for(let i=0;i<9;i++){
          const t=i*.393
          a.ball(shade(c,.45),s*.752,.224*Math.cos(t),.223*Math.sin(t),.031,.072,.044).rotation.x=t
        }
      }
      for(let i=0;i<4;i++){
        const t=i*.437
        const base=[0,.687*Math.cos(t),-.709*Math.sin(t)]
        a.rod('navy',base,[0,1.074*Math.cos(t),-1.144*Math.sin(t)-.163],.176,0,4)
      }
    }
    if(k==='snake')a.drum('red',0,.52,0,.603,.637,.125)
    if(name==='Salome'){a.ball('white',0,.729,.116,.342);for(const s of sides)a.ball('ink',s*.126,.747,.409,.083)}
    return
  }
  if(k==='horse')return equine(p,parts,c,name)
  if(k==='spider'){
    ball(c,0,1.013,-.491,.841,.647,1.08)
    ball(c,0,1.104,.671,.62,.528,.611)
    eyes(p,.258,1.228,1.159,.107)
    for(const s of sides){
      for(let j=0;j<4;j++){
        const x=s*(1.182+j*.363),z=1.38-j*.99
        sweep(p,'ink',[[s*.497,1.111,z*.313,.142],[x,1.659-j*.189,z*.786,.089],[x*1.176,.037,z*1.263,.016]])
        ball('gold',x,1.659-j*.189,z*.786,.097)
      }
      rod('cream',[s*.174,.972,1.178],[s*.221,.654,1.324],.074,0)
    }
    return
  }
  const bird=is('duck','vulture','bird','owl'),elephant=k==='elephant',horse=is('horse','cow')||has('horse')
  const biped=bird&&!horse||is('otter','rabbit','frog')
  const leg=has('stilts')?3.976:k==='duck'?1.158:horse||elephant?1.026:k==='panther'||k==='lion'?.837:k==='frog'?.724:.544
  const y=leg+.423
  const body=has('robot')?'silver':c
  if(biped)form(p,body,[[y-.682,.096,.112],[y-.421,.528,.457],[y-.115,.642,.541],
    [y+.343,.513,.396],[y+.783,.217,.227]])
  else sweep(p,body,[[0,y,-1.023,.019],[0,y,-.624,.521,.557],[0,y-.044,0,.638,.611],
    [0,y+.061,.524,.574,.63],[0,y+.113,.924,.201]],28)
  if(name==='Zunesha'){
    // The forest of Zou sits high above the elephant's shoulders.
    drum('olive',0,y+.61,-.217,.518,.414,.194,1.29)
    around(17,(x,v,i)=>{
      const a=.446*x,b=.526*v-.216
      rod('brown',[a,y+.669,b],[a,y+.846,b],.043)
      ball(i%2?'pine':'green',a,y+.861,b,.124,.144,.139)
    })
    for(let i=0;i<6;i++)rod('brown',[0,y+.723,-.264],[.244*Math.sin(i),y+1.251,-.334+.24*Math.cos(i)],.103,.04)
    ball('pine',0,y+1.28,-.31,.397,.169,.338)
    for(let i=0;i<8;i++){
      const x=.384*Math.cos(i*.786),z=-.161+.414*Math.sin(i*.786)
      box('cream',x,y+.952,z,.12,.184,.128)
      rod('red',[x,y+1.043,z],[x,y+1.191,z],.112,.001,4)
    }
  }
  if(biped)ball(name==='Hattori'||k==='duck'?c:'cream',0,y-.095,.194,.526,.601,.391)
  const h=y+(k==='duck'?1.521:horse||biped?.866:.512)
  if(k==='duck'){
    sweep(p,c,[[0,y+.391,0,.354],[0,y+.768,.027,.207],[0,h-.178,.167,.228]])
    p.ball('brown',0,y+.12,-.427,.638,.361,.441)
    for(const s of sides)line('brown',.046,[s*.183,y+.835,.064],[s*.281,y+.494,.287],[s*.214,y+.299,.455],[0,y+.151,.621])
    drum('brown',0,y+.107,.65,.176,.176,.355)
    for(const dy of [-.023,.222])ring('silver',0,y+dy,.65,.177,.019,true)
    drum('tan',0,y+.331,.65,.071,.082,.115)
    for(const s of sides)p.box('brown',s*.649,y+.026,-.289,.28,.481,.368)
  }
  if(name==='Hattori'){
    line('ink',.026,[-.357,y+.616,.133],[0,y+.429,.391],[.357,y+.616,.133])
    ball('ink',0,y+.427,.414,.088)
    sweep(p,'ink',[[0,y+.435,.42,.045],[0,y+.169,.561,.072,.033],[0,y-.135,.598,.102,.026],[0,y-.239,.604,.003]])
  }
  const z=biped?.147:.798
  for(const s of sides){
    for(const j of biped?[0]:[-1,1]){
      const stilt=name==='Zunesha'
      const x=s*(stilt?.43:has('robot')?.46:.367),t=j*.624
      const r=elephant?.236:horse?.136:.178
      const bend=stilt?j*.19:elephant?.034:bird?-.174:j*.149
      sweep(p,bird?'orange':c,[[x,.096,t,r*.773],[x,y*.318,t,r*.793],
        [x,y*.531,t+bend,r*.893],[x,y*.782,t+bend*.55,r*1.251],[x,y,t,r*1.154]],18)
      if(stilt){
        ball(c,x,y*.531,t+bend,.232,.287,.248)
        drum(shade(c,.88),x,.324,t,.215,.209,.081)
      }
      if(has('robot')){
        drum('silver',x,.36,t,.213,.231,.25)
        ball('ink',x,.18,t+.094,.238,.172,.31)
      }
      ball(bird?'orange':horse?'ink':c,x,.124,t+.084,r*1.121,.144,.264)
      for(let i=-1;i<=1;i++)ball(bird?'orange':elephant?'cream':shade(c),x+i*r*.57,.098,t+.287,r*.319,.081,.065)
    }
    if(biped||bird){
      ball(c,s*.557,y+.021,0,.169,.516,.354).rotation.z=s*(k==='vulture'?.91:.342)
      if(bird)for(let i=0;i<6;i++)sweep(p,i%2?c:shade(c,.88),[[s*.521,y+.267,.216-i*.057,.094],
        [s*.704,y-.013,.131-i*.071,.112],[s*(.846-i*.033),y-.279-i*.039,-.184-i*.065,0]])
    }
  }
  if(!biped)sweep(p,c,[[0,y,-.831,.108],[0,y+.045,-1.391,.079],[.141,y+.597,-1.544,.042],[.241,y+.673,-1.491,0]])
  if(horse)rod(c,[0,y,.548],[0,h,.835],.388,.317)
  for(const s of has('tripleHead')?[-1,0,1]:[0]){
    const a=parts(p.group('Head',s*1.016,h-Math.abs(s)*.196,z))
    if(k==='panther'||k==='lion'||k==='dog'){
      for(const j of sides){
        if(k==='panther'||k==='lion')a.rod(c,[j*.394,.341,0],[j*.548,.791,-.128],.206,0)
        else if(has('robot')){
          a.ball('silver',j*.605,.148,-.043,.193,.224,.19)
          a.ball('ink',j*.674,.154,.059,.132,.146,.114)
          a.ball('gold',j*.704,.153,.143,.067)
        }else if(name==='Lassoo')a.ball(shade(c,.71),j*.621,-.043,-.043,.182,.523,.187).rotation.z=j*.556
        else a.ball(shade(c,.71),j*.573,.041,-.028,.168,.409,.199).rotation.z=j*.372
        if(has('tripleHead')||k==='panther')a.rod('cream',[j*.191,-.321,.633],[j*.23,-.637,.786],.069,0)
      }
    }
    if(k==='owl')for(const j of sides){
      if(has('glasses')){
        a.ring('ink',j*.243,.047,.666,.218,.026)
        a.rod('ink',[j*.448,.047,.666],[j*.548,.079,.094],.022)
      }
      a.rod(c,[j*.328,.348,-.051],[j*.61,.671,-.067],.191,.012)
      a.ball('cream',j*.246,.048,.419,.257,.293,.165)
    }
    if(k==='frog')for(const j of sides)a.ball('green',j*.388,.473,.15,.265)
    if(k==='lion')around(16,(x,v)=>a.ball(name==='Richie'?'lilac':'ochre',x*.614,v*.614,0,.292,.313,.22))
    a.ball(c,0,0,0,.653,.644,.604)
    if(!bird&&!is('frog','panther','dog','lion'))for(const j of sides){
      const ear=k==='rabbit'?.648:elephant?.481:.24
      const ey=k==='rabbit'?.736:elephant?0:.422
      a.ball(elephant?c:shade(c),j*.546,ey,-.132,elephant?.413:.184,ear,.162).rotation.z=-j*.371
      if(k==='cow')a.rod('cream',[j*.398,.337,0],[j*.746,.912,0],.136,0)
    }
    if(name==='Taroimo'){
      for(const j of sides){
        a.rod(c,[j*.393,.389,0],[j*.617,.849,-.038],.221,0)
        a.rod('pink',[j*.404,.477,.121],[j*.58,.747,.036],.111,0)
      }
      a.ball('silver',0,.113,.453,.627,.216,.233)
      for(let i=-2;i<=2;i++){
        a.box('red',i*.171,.115,.688-i*i*.011,.125,.203,.023).rotation.y=i*.123
      }
    }else eyes(a,k==='frog'?.382:.243,k==='frog'?.457:.047,k==='frog'?.359:.546,k==='owl'?.177:.111)
    if(k==='panther'||k==='lion'||has('tripleHead'))for(const j of sides)a.rod('ink',[j*.117,.108,.611],[j*.436,.239,.414],.055,.019)
    if(name==='Zunesha'){
      for(const j of sides)for(let i=0;i<5;i++)a.line(shade(c,.671),.014,[j*.09,.207+i*.054,.561-i*.03],[j*.213,.167+i*.063,.562-i*.036],[j*.431,.189+i*.047,.389-i*.019])
      sweep(a,shade(c,.857),[[0,-.183,.477,.183],[0,-.641,.844,.163],
        [-.048,-1.461,1.123,.133],[-.026,-2.148,1.276,.116],
        [.309,-2.537,1.452,.103],[.629,-2.395,1.511,.089]])
      a.ball(shade(c,.46),.63,-2.357,1.52,.07,.042,.063)
    }
    if(elephant){
      if(name!=='Zunesha')a.line(c,.155,[0,-.133,.433],[0,-.553,.799],[.299,-1.319,.937],[.609,-1.016,.878])
      if(name!=='Zunesha')for(let i=0;i<6;i++)a.ring(shade(c,.78),.013*i,-.454-i*.093,.759+i*.031,.155,.009,true)
      for(const j of sides)a.line(shade(c),.034,[j*.129,.115,.592],[j*.25,.145,.594],[j*.411,.091,.456])
      for(const j of sides)a.rod('cream',[j*.321,-.254,.41],[j*.537,-.809,1.137],.091,.002)
    }else if(bird){
      if(k==='vulture'||k==='owl')sweep(a,'gold',[[0,-.073,.479,.178],[0,-.173,.853,.121],[0,-.456,.953,0]])
      else if(name==='Hattori'){
        a.rod('pink',[0,-.115,.522],[0,-.252,.825],.146,.008,6)
      }else a.ball('orange',0,-.164,.591,k==='duck'?.398:.247,.11,k==='duck'?.504:.297)
      if(name!=='Hattori')a.ball('ochre',0,-.242,.587,k==='duck'?.369:.219,.075,k==='duck'?.437:.236)
    }else if(name==='Taroimo'){
      a.ball(c,0,-.213,.484,.447,.295,.286)
      a.ball('brown',0,-.087,.745,.082,.062,.059)
      a.ball('ink',0,-.296,.71,.344,.104,.079)
      for(let i=-3;i<=3;i++){
        const d=i%2===0?1:-1
        a.rod('white',[i*.082,-.296+.067*d,.787-i*i*.003],[i*.082,-.296-.059*d,.788-i*i*.003],.055,0,4)
      }
    }else if(name==='Lassoo'){
      a.ball('cream',0,-.224,.593,.351,.238,.437)
      a.ball('ink',0,-.116,.971,.154,.103,.096)
      a.line('brown',.016,[-.186,-.304,.935],[0,-.356,.956],[.186,-.304,.935])
    }else if(name==='Chouchou'){
      for(const j of sides){
        a.ball(c,j*.136,-.217,.526,.232,.251,.276)
        a.rod('gray',[j*.114,.112,.621],[j*.371,.214,.473],.026,.008)
        a.line('brown',.012,[0,-.181,.774],[j*.062,-.249,.799],[j*.197,-.343,.762])
      }
      a.ball('ink',0,-.102,.775,.128,.071,.094)
    }else if(k==='frog'){
      a.line('ink',.024,[-.464,-.161,.418],[0,-.219,.59],[.464,-.161,.418])
    }else{
      a.ball(k==='cow'?'pink':'cream',0,-.259,.441,.43,.288,.301)
      a.ball('ink',0,-.151,.719,.117,.094,.076)
      a.line('brown',.016,[-.189,-.319,.708],[0,-.376,.731],[.189,-.319,.708])
    }
    if(k==='duck'){
      a.ball('navy',0,.337,-.055,.687,.452,.667)
      a.ring('cream',0,.282,-.045,.681,.021,true)
      a.rod('cream',[-.069,.498,.594],[.069,.498,.594],.031)
      for(const j of sides){
        a.ball('navy',j*.605,-.003,-.054,.112,.411,.297)
        a.ring('red',j*.241,.514,.557,.189,.041)
        a.ball('navy',j*.241,.514,.554,.177,.177,.063)
        a.ball('ice',j*.241-.062,.588,.606,.037,.046,.017)
        a.line('cream',.023,[j*.435,.509,.523],[j*.641,.485,.237],[j*.657,.438,-.119])
      }
    }else if(has('top')){
      a.drum('ink',0,.697,0,.469,.487,.514)
      a.drum('ink',0,.454,0,.699,.682,.068)
      a.drum(name==='Hattori'?'gray':'red',0,.562,0,.496,.496,.097)
    }
    if(name==='Chouchou'){
      a.drum('brown',0,-.584,0,.446,.483,.168)
      around(10,(x,z)=>a.rod('silver',[x*.439,-.584,z*.439],[x*.542,-.584,z*.542],.051,.004))
    }else if(name==='Taroimo'){
      a.drum('silver',0,-.537,0,.54,.589,.14)
      around(16,(x,z)=>a.ball('ink',x*.562,-.537,z*.562,.032))
    }else if(k==='dog'||k==='rabbit'||k==='lion'){
      a.drum('red',0,-.591,0,.424,.457,.137)
      a.ball('gold',0,-.648,.447,.086)
    }
    if(k==='otter')for(const j of sides)a.ring('gold',j*.243,.047,.617,.168,.022)
    if(k==='vulture')a.line('red',.068,[-.457,-.408,.12],[0,-.637,.423],[.457,-.408,.12])
  }
  if(name==='Lassoo'&&has('cannon')){
    // Keep the muzzle above the ears and support the barrel on the saddle.
    box('brown',0,y+.51,-.39,.69,.32,.72)
    rod('bronze',[0,y+.65,-.42],[0,y+1.41,-.42],.21)
    rod('olive',[0,y+1.52,-1.13],[0,y+1.52,.62],.277)
    rod('sand',[0,y+1.52,.56],[0,y+1.52,.77],.32)
    rod('ink',[0,y+1.52,.77],[0,y+1.52,.78],.208)
  }else if(has('cannon')){
    const span=has('robot')?.826:.521
    box(has('robot')?'ink':'brown',0,y+.482,0,span*2,.238,.481)
    for(const s of sides){
      const x=span*s
      rod('silver',[x,y+.523,-.695],[x,y+.54,.663],.136)
      rod('gray',[x,y+.54,.548],[x,y+.54,.67],.161)
      rod('ink',[x,y+.54,.67],[x,y+.54,.675],.107)
    }
  }
  if(has('blade'))rod('silver',[0,y,-.711],[0,y,-2.588],.181,.006,4)
}

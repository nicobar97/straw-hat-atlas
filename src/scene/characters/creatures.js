import {sweep,form} from './crew/sculpt.js'
import {around,pi,sides,shade} from './shapes.js'

export function creature(root,{parts,build:k,hair:c,has,name}){
  const p=parts(root)
  const {ball,box,rod,line,ring,drum,star}=p
  const is=(...kinds)=>kinds.includes(k)
  function eyes({ball},x,y,z,r){
    for(const s of sides){
      ball('white',s*x,y,z,r,r*1.12,r*.75)
      ball(shade(c,.45),s*x,y,z+r*.574,r*.734,r*.911,r*.433)
      ball('ink',s*x,y,z+r*.743,r*.472,r*.64,r*.337)
      line('ink',r*.088,[s*(x-r*.79),y+r*.479,z+r*.389],[s*x,y+r*1.061,z+r*.203],[s*(x+r*.82),y+r*.461,z+r*.361])
      ball('white',s*x-r*.192,y+r*.294,z+r*1.041,r*.213)
    }
  }
  if(is('sun','cloud','star','slime','bicorne','tree')){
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
      if(k==='sun')rod(i%2?'orange':'red',[x*.619,1+z*.619,0],[x*1.149+.167,1+z*1.294,0],.198,.001)
      else ball(c,x*.803,1+z*.616,0,.334+.051*(i%3))
    })
    ball(k==='sun'?'yellow':c,0,1.152,0,.873,.817,.774)
    eyes(p,.288,1.258,.721,.147)
    line('ink',.033,[-.39,1,.689],[0,.852,.733],[.39,1,.689])
    if(k==='sun'||k==='slime'||k==='cloud')around(19,(x,z,i)=>{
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
    if(k==='cloud'){drum('red',0,1.969,0,.377,.511,.224);ball('gold',0,2.151,0,.125)}
    if(k==='star')for(const s of sides)ball('ink',s*.29,1.281,.866,.24,.161,.064)
    return
  }
  if(is('whale','shark','sea','snake')){
    const serpent=is('snake','sea'),whale=k==='whale'
    if(serpent){
      sweep(p,c,[[0,1.88,0,.527],[-.568,.671,-.211,.479],[.452,.444,-.511,.414],
        [1.22,.456,-.342,.337],[1.794,.288,-.021,.18],[2.181,.244,.391,0]],28)

      for(let i=0;i<5;i++)ball('cream',-.512+i*.113,.709+i*.218,.191+i*.039,.271,.155,.077)
    }else{
      sweep(p,c,[[0,1.054,.443,.536],[0,1.051,-.314,.983,.845],[0,1.136,-1.079,.717,.623],[0,1.308,-1.987,.173]],32)
      for(const s of sides){
        sweep(p,c,[[0,1.308,-1.987,.159],[s*.423,1.423,-2.083,.252,.131],[s*1.017,1.644,-2.168,0]])
        ball(c,s*.978,.812,-.115,.573,.157,.327).rotation.z=-s*.474
      }
      rod(c,[0,1.596,-.412],[0,2.237,-.633],.31,0)
    }
    const a=parts(p.group('Head',0,serpent?2.104:1.123,serpent?.062:.359))
    const r=serpent?.78:1
    a.ball(c,0,0,0,r,r*.984,r)
    a.ball('cream',0,-r*.433,.233,.837*r,.526*r,.765*r)
    eyes(a,.534*r,.13*r,.813*r,.126*r)
    a.ball('wine',0,-.309*r,.907*r,.607*r,.264*r,.161*r)
    for(let i=-5;i<=5;i++){
      const y=.023*i*i
      a.drum('white',i*.102*r,(-.165-.101*y)*r,(1.029-y*.172)*r,.052,0,.147*r)
      a.drum('white',i*.102*r,(-.446+.127*y)*r,(1.026-y*.172)*r,0,.052,.118*r)
    }
    if(whale)for(let i=-2;i<=2;i++)a.line('gray',.024,[i*.108,.884,.397],[i*.131,.694,.716],[i*.122,.4,.91])
    if(k==='sea'){
      for(const s of sides){
        a.line('pine',.055,[s*.204,.329,.682],[s*.463,.249,.613],[s*.637,.373,.333])
        a.rod('pine',[s*.258,.573,0],[s*.424,1.038,-.163],.176,0)
        for(let i=0;i<5;i++)a.ball('pine',s*.747,.218-i*.092,-.069+i*.06,.047)
      }
    }
    if(k==='snake')a.drum('red',0,.52,0,.603,.637,.125)
    if(name==='Salome'){a.ball('white',0,.729,.116,.342);for(const s of sides)a.ball('ink',s*.126,.747,.409,.083)}
    return
  }
  const bird=is('duck','vulture','bird','owl'),elephant=k==='elephant',horse=is('horse','cow')||has('horse')
  const biped=bird&&!horse||is('otter','rabbit','frog')
  const leg=has('stilts')?1.874:horse||elephant?1.026:.495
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
  }
  if(biped)ball('cream',0,y-.095,.194,.526,.601,.391)
  const h=y+(horse||biped?.866:.512)
  const z=biped?.147:.798
  if(k==='spider'){
    for(const s of sides)for(let i=-2;i<2;i++)line('ink',.088,[0,y,0],[s*1.017,1.288,i*.411],[s*1.654,0,i*.592])
  }else for(const s of sides){
    for(const j of biped?[0]:[-1,1]){
      const x=s*.367,t=j*.624
      const r=elephant?.236:horse?.136:.178
      const bend=elephant?.034:bird?-.093:j*.116
      sweep(p,bird?'orange':c,[[x,.096,t,r*.773],[x,y*.318,t,r*.793],
        [x,y*.531,t+bend,r*.893],[x,y*.782,t+bend*.55,r*1.251],[x,y,t,r*1.154]],18)
      ball(bird?'orange':horse?'ink':c,x,.124,t+.084,r*1.121,.144,.264)
      for(let i=-1;i<=1;i++)ball(elephant?'cream':shade(c),x+i*r*.57,.098,t+.287,r*.319,.081,.065)
    }
    if(biped||bird){
      ball(c,s*.557,y+.021,0,.169,.516,.354).rotation.z=s*.342
      if(bird)for(let i=0;i<6;i++)sweep(p,i%2?c:shade(c,.88),[[s*.521,y+.267,.216-i*.057,.094],
        [s*.704,y-.013,.131-i*.071,.112],[s*(.846-i*.033),y-.279-i*.039,-.184-i*.065,0]])
    }
  }
  if(!biped)sweep(p,c,[[0,y,-.831,.108],[0,y+.045,-1.391,.079],[.141,y+.597,-1.544,.042],[.241,y+.673,-1.491,0]])
  if(horse)rod(c,[0,y,.548],[0,h,.835],.388,.317)
  for(const s of has('tripleHead')?[-1,0,1]:[0]){
    const a=parts(p.group('Head',s*1.016,h-Math.abs(s)*.196,z))
    if(k==='lion')around(16,(x,v)=>a.ball('ochre',x*.614,v*.614,0,.292,.313,.22))
    a.ball(c,0,0,0,.653,.644,.604)
    if(!bird&&!is('frog','spider'))for(const j of sides){
      const ear=k==='rabbit'?.648:elephant?.481:.24
      const ey=k==='rabbit'?.736:elephant?0:.422
      a.ball(elephant?c:shade(c),j*.546,ey,-.132,elephant?.413:.184,ear,.162).rotation.z=-j*.371
      if(k==='cow')a.rod('cream',[j*.398,.337,0],[j*.746,.912,0],.136,0)
    }
    eyes(a,.243,.047,.546,.111)
    if(elephant){
      a.line(c,.155,[0,-.133,.433],[0,-.553,.799],[.299,-1.319,.937],[.609,-1.016,.878])
      for(let i=0;i<6;i++)a.ring(shade(c,.78),.013*i,-.454-i*.093,.759+i*.031,.155,.009,true)
      for(const j of sides)a.line(shade(c),.034,[j*.129,.115,.592],[j*.25,.145,.594],[j*.411,.091,.456])
      for(const j of sides)a.rod('cream',[j*.321,-.254,.41],[j*.537,-.809,1.137],.091,.002)
    }else if(bird){
      a.ball('orange',0,-.164,.591,.28,.11,.274)
      a.ball('ochre',0,-.242,.587,.251,.075,.237)
    }else{
      a.ball(k==='cow'?'pink':'cream',0,-.259,.441,.43,.288,.301)
      a.ball('ink',0,-.151,.719,.117,.094,.076)
      a.line('brown',.016,[-.189,-.319,.708],[0,-.376,.731],[.189,-.319,.708])
    }
    if(has('top')||k==='duck'){
      a.drum('ink',0,.637,0,.469,.487,.395)
      a.drum(k==='duck'?'blue':'ink',0,.454,0,.699,.682,.068)
      a.drum('red',0,.562,0,.496,.496,.097)
      if(k==='duck')for(const j of sides)a.ring('gold',j*.204,.508,.501,.149,.032)
    }
    a.drum('red',0,-.591,0,.424,.457,.163)
    a.ball('gold',0,-.648,.447,.104)
  }
  if(has('cannon')){box('brown',0,y+.482,0,.638,.317,.625);for(const s of sides)rod('silver',[.521*s,y+.523,-.695],[.521*s,y+.54,.663],.136)}
  if(has('blade'))rod('silver',[0,y,-.711],[0,y,-2.588],.181,.006,4)
}

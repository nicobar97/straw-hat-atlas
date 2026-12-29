import {pi,shade,sides} from '../shapes.js'
import {surface,sample,sweep,ink} from './sculpt.js'

// Eyelids, irises and lip shapes follow the sculpt. Get height along the same
// cubic used for the head so a smile cannot detach from the cheek in profile.
export function face(q,who,c,features,gear,early,child){
  const luffy=who==='Luffy',robin=who==='Robin',nami=who==='Nami'
  const zoro=who==='Zoro',sanji=who==='Sanji',angular=zoro||sanji
  const guided=zoro||robin
  const jaw=sanji?.292:luffy?.286:.263
  // Measure from the bare skull. Glasses, hair and portrait tilt do not
  // participate in these local coordinates.
  const crown=.56,chin=-.501
  const level=fraction=>crown-(crown-chin)*fraction
  const eyeLine=level(.5),noseBase=level(.75)
  // The drawings place the lip seam above the final eighth guide.
  const mouth=level(robin ? .832 : .824)
  const tip=guided ? noseBase+.035 : sanji ? -.178 : -.158
  const lower=guided?[
    [chin,0,0,.307],[-.482,zoro?.107:.068,.102,.227],
    [-.422,zoro?.216:.159,.176,.165],[-.359,zoro?.298:.224,.233,.126],
    [-.278,zoro?.344:.29,.295,.08],[noseBase,zoro?.353:.312,.315,.067],
    [-.123,zoro?.376:.365,.369,.021],[-.055,.389,.395,.009]
  ]:[[-.501,0,0,.227],[-.486,.091,.101,.159],[-.426,.17,.183,.124],
    [-.338,jaw,.291,.065],[-.193,.363,.369,.021],[-.055,.389,.395,.009]]
  const rows=[...lower,
    [.134,.398,.401,.003],[.286,.38,.376,0],[.447,.283,.293,-.015],[.538,.108,.122,-.036],[crown,0,0,-.041]]
  function depth(x,y,w,d,z){
    const u=Math.min(.99999,Math.abs(x)/Math.max(w,.00001))
    const cheek=z+d*Math.sqrt(1-u*u)*(1+.267*u*u)
    // An angular anime nose with a shallow bridge and a narrow, blended tip.
    const a=zoro?.097:robin?.087:sanji?.112:nami?.054:.063
    const bridge=Math.max(0,1-Math.abs(y-tip)/(y>tip?.237:.038))
    const radius=angular ? .076 : robin ? .068 : .052
    const r=radius*(guided ? .78+.22*bridge : .57+.43*bridge)
    return cheek+a*bridge*Math.max(0,1-Math.abs(x)/r)**(guided?1.24:1.56)
  }
  const skinSurface=surface(q,c,144,106,(u,t)=>{
    const [y,w,d,z]=sample(rows,t),x=w*Math.sin(u*2*pi)
    return [x,y,Math.cos(u*2*pi)<0?z+Math.cos(u*2*pi)*d:depth(x,y,w,d,z)]
  })
  if(guided)skinSurface.name='Face surface'
  const cache=new Map()
  function project(x,y,lift=.005){
    if(!cache.has(y)){
      let lo=0,hi=1
      for(let i=0;i<15;i++){
        const mid=(lo+hi)/2
        if(sample(rows,mid)[0]<y)lo=mid
        else hi=mid
      }
      cache.set(y,sample(rows,(lo+hi)/2))
    }
    const [,w,d,z]=cache.get(y)
    return [x,y,depth(x,y,w,d,z)+lift]
  }
  function fill(color,fn,offset=.007){
    surface(q,color,36,9,(u,t)=>project(...fn(u,t),offset),true)
  }
  function oval(color,x,y,w,h,off){
    fill(color,(u,t)=>[x+w*Math.cos(u*pi),y+h*Math.sin(u*pi)*(2*t-1)],off)
  }
  function pen(color,r,pts,off=.012){
    const knots=[]
    for(let i=0;i<13;i++){
      const [x,y]=sample(pts,i/12)
      knots.push([...project(x,y,off),r*(.2+.8*Math.sin(i*pi/12)**.54)])
    }
    sweep(q,color,knots,7)
  }
  if(features)return features({pen,oval,fill,project,eyeLine,noseBase,mouth})
  if(guided){
    guidedFace(q,c,zoro,{pen,oval,fill},{eyeLine,noseBase,tip,mouth},early,child)
    return
  }
  if(sanji){
    cookFace(q,c,{project,pen,oval,fill},early,child)
    return
  }
  for(const s of sides){
    const mirror=pts=>pts.map(([x,y])=>[x*s,y])
    if(luffy){
      const fierce=gear&&gear!=='base'&&gear!=='g5'
      const mask=['g4','snakeman','tankman'].includes(gear)
      if(fierce){
        const lid=(u,t)=>[s*(.049+.239*u),-.088+.103*u+.067*Math.sin(Math.PI*u)*(2*t-1)]
        if(mask)oval(ink,s*.178,-.036,.143,.098,.005)
        fill('white',lid,.011)
        oval(mask?0xb31632:ink,s*.158,-.039,.028,.041,.016)
        oval(ink,s*.158,-.039,.016,.029,.019)
        pen(ink,.014,[0,.28,.61,1].map(u=>lid(u,1)),.021)
        pen(ink,.017,mirror([[.039,-.021],[.129,.048],[.261,.113],[.326,.124]]),.021)
        pen(ink,.005,mirror([[.083,-.113],[.185,-.133],[.279,-.061]]))
      }else{
        const x=s*.175
        oval(ink,x,-.045,.106,.096,.006)
        oval(0xfffcf6,x,-.045,.101,.091,.009)
        if(gear==='g5')oval(0xc4375d,s*.168,-.041,.051,.055,.012)
        oval(ink,s*.168,-.041,.029,.033,.014)
        const brow=gear==='g5'?[[.041,.069],[.112,.108],[.212,.12],[.267,.087],[.23,.066],[.216,.084]]:[[.045,.003],[.119,.038],[.238,.08],[.314,.091]]
        pen(ink,.009,mirror(brow))
      }
    }else{
      const top=[[.077,-.063],[.114,.002],[.19,.042],[.267,.034],[.296,.008]]
      const bottom=[[.077,-.063],[.114,-.103],[.19,-.12],[.267,-.09],[.296,.008]]
      fill(0xfffdfb,(u,t)=>{
        const [x,y]=sample(top,u)
        return [s*x,y+(sample(bottom,u)[1]-y)*t]
      })
      const x=s*.187,y=-.039,r=.071,h=.077
      oval(ink,x,y,r,h,.01)
      oval(0x9a4220,x,y-.004,r*.823,h*.876,.014)
      oval(ink,x,y+h*.152,r*.537,h*.704,.017)
      oval('white',x+.019,y+h*.352,.019,.021,.021)
      oval('cream',x-.025,y-h*.454,.006,.007,.021)
      pen(ink,.011,mirror(top),.023)
      pen(ink,.004,mirror(bottom))
      const lashes=[[.246,.039],[.286,.025],[.32,.051]]
      pen(ink,.009,mirror(lashes),.018)
      for(let i=0;i<3;i++){
        const [x,y]=sample(top,.605+i*.098)
        pen(ink,.005,mirror([[x,y],[x+.015,y+.009],[x+.021,y+.026]]),.021)
      }
      pen(0x724536,.0035,mirror(top.map(([x,y])=>[x,y+.036])))
      pen(0x833615,.006,mirror([[.065,.086],[.137,.113],[.231,.129],[.299,.106]]))
    }
    if(luffy){
      q.ball(c,s*.384,-.12,.001,.087,.133,.067).rotation.z=-s*.328
      q.line(shade(c,.51),.007,[s*.391,-.124,.069],[s*.426,-.063,.059],[s*.419,-.133,.06],[s*.371,-.209,.057])
    }else if(nami){
      q.ball('white',s*.373,-.193,.126,.031)
      q.rod('gold',[s*.373,-.199,.126],[s*.369,-.268,.156],.01,.018)
    }
  }
  pen(0x754738,.004,[[.008,-.086],[-.004,-.109],[-.027,tip],[-.012,tip-.017]],.007)
  oval(0x944e38,.026,tip-.015,.007,.004,.009)
  if(nami){
    const top=[[-.153,-.239],[-.083,-.228],[0,-.222],[.082,-.217],[.153,-.215]]
    const bottom=[[-.153,-.239],[-.083,-.338],[0,-.373],[.082,-.321],[.153,-.215]]
    function band(color,a,b,off){
      fill(color,(u,t)=>{
        const [x,y]=sample(a,u)
        return [x,y+(sample(b,u)[1]-y)*t]
      },off)
    }
    band(0x571e2b,top,bottom,.007)
    band('white',top,[[-.153,-.239],[-.083,-.272],[0,-.263],[.082,-.257],[.153,-.215]],.011)
    band(0xf38083,[[-.1,-.321],[-.041,-.292],[.029,-.291],[.093,-.31]],
      [[-.1,-.321],[-.041,-.358],[.029,-.364],[.093,-.31]],.014)
    pen(ink,.005,top,.015)
    pen(ink,.005,bottom,.015)
  }else if(luffy&&['g5','base','nightmare'].includes(gear)){
    const grin=(u,t)=>{
      const x=u*2-1
      const laugh=gear==='g5'
      return [(laugh?.254:.211)*x,-.214-(1-x*x)*(.029+(laugh?.137:.083)*t)]
    }
    fill(ink,grin)
    if(gear==='g5'){
      fill(0x612333,(u,t)=>grin(u,.049+.89*t),.01)
      fill('white',(u,t)=>grin(u,.047+.327*t),.015)
      fill('white',(u,t)=>grin(u,.807+.128*t),.015)
      oval(0xff7985,0,-.333,.074,.019,.016)
    }else{
      fill('white',(u,t)=>grin(u,.069+.84*t),.013)
      pen(ink,.003,[grin(.035,.46),grin(.5,.46),grin(.965,.46)],.016)
    }
  }else if(gear==='g3'||gear==='g4'||gear==='tankman'||gear==='snakeman'){
    const shout=gear==='g3'||gear==='g4',tight=gear==='tankman'
    const lip=(u,t)=>{
      const x=u*2-1
      return [(tight?.123:.194)*x,-.291+.043*(1-x*x)-(shout?.122:tight?.036:.067)*Math.sin(pi*u)*t]
    }
    fill(ink,lip)
    fill('cream',(u,t)=>lip(u,.094+t*(shout?.239:.766)),.012)
    if(shout)fill(0xe4666b,(u,t)=>lip(.181+.638*u,.726+t*.176),.013)
    pen(ink,.006,[[.036,-.207],[.065,-.211],[.087,-.227]])
  }else if(luffy){
    pen(ink,.008,[[-.146,-.272],[-.077,-.254],[.046,-.258],[.146,-.277]])
  }else{
    pen(0x532a21,.0065,[[-.207,-.232],[-.111,-.266],[.014,-.274],[.121,-.265],[.186,-.246]])
    pen(shade(c,.51),.004,[[-.061,-.313],[0,-.32],[.052,-.311]])
  }
  if(luffy){
    pen(0x6b3225,.006,[[.109,-.172],[.191,-.185],[.25,-.171],[.296,-.143]])
    for(const x of [.164,.239])pen(0x6b3225,.006,[[x-.004,-.203],[x+.003,-.158]])
  }
}

function cookFace(q,c,{project,pen,oval,fill},early,child){
  const fold=shade(c,.42)
  for(const s of sides){
    q.ball(c,s*.388,-.096,.007,.084,.144,.069).rotation.z=-s*.237
    q.line(fold,.008,[s*.39,-.156,.069],[s*.431,-.066,.062],[s*.395,-.062,.07])
    if(s===1){
      const top=[[.074,-.063],[.153,-.014],[.228,-.006],[.313,-.014]]
      const bottom=[[.074,-.063],[.153,-.096],[.228,-.083],[.313,-.014]]
      fill(0xfffdf9,(u,t)=>{
        const [x,y]=sample(top,u)
        return [s*x,y+(sample(bottom,u)[1]-y)*t]
      })
      const x=.176,y=-.053
      oval(ink,x,y,.032,.041,.012)
      oval(0x39435b,x,y+.002,.024,.036,.014)
      oval(ink,x,y,.012,.021,.017)
      oval('white',x-.006,y+.01,.004,.005,.021)
      pen(ink,.0085,top,.019)
      pen(ink,.0048,bottom)
      pen(fold,.004,[[.113,-.108],[.192,-.111],[.271,-.074]])
      pen(fold,.004,[[.083,-.033],[.158,.006],[.265,.028]])
    }
  }
  pen(0x703732,.005,[[.012,.013],[-.009,-.092],[-.028,-.166],[-.008,-.185]])
  pen(0x71352c,.005,[[.012,-.188],[.024,-.183],[.041,-.18]])
  pen(fold,.004,[[-.062,-.321],[0,-.329],[.061,-.318]])
  pen(ink,.008,[[.073,.092],[.064,.108],[.043,.098],[.049,.069],[.086,.066],[.107,.097],[.087,.133],[.041,.124]])
  pen(ink,.008,[[.058,.064],[.114,.061],[.21,.087],[.292,.088],[.337,.068]])
  pen(ink,.006,[[-.131,-.249],[-.056,-.273],[.079,-.27],[.18,-.226]])
  if(child)return
  for(let i=-5;i<=5;i++){
    const x=i*.021,y=-.229+.012*Math.abs(i/5)
    if(!early)pen(0x542a22,.0034,[[x,y],[x+.005,y-.017]])
    const h=-.433+.037*Math.abs(i/5)
    pen(ink,.005,[[x*.743,h],[x*.69,h-.045]])
  }
  if(!early)for(let i=-4;i<=4;i++){
    const x=i*.014
    sweep(q,ink,[[...project(x,-.471),.009],[x*.73,-.505,.248,.01],[x*.61,-.537+.009*Math.abs(i),.241,.001]])
  }
  const tip=[.461,-.304,.754]
  q.rod('white',project(.113,-.26),tip,.015)
  q.rod(0x695245,[.444,-.302,.735],tip,.016)
  q.ball(0xeb5e24,...tip,.014)
}

// The halfway mark locates the top lid. Leave room below it for the
// iris, and attach the ear between that line and the base of the nose.
function guidedFace(q,c,zoro,{pen,oval,fill},{eyeLine,noseBase,tip,mouth},early,child){
  const fold=shade(c,.46)
  const earY=(eyeLine+noseBase)/2
  for(const s of sides){
    const local=points=>points.map(([x,y])=>[s*x,eyeLine+y])
    const earX=zoro?.384:.378,earZ=zoro?.019:.105
    q.ball(c,s*earX,earY,earZ,.082,(eyeLine-noseBase)/2,.072).rotation.z=-s*.32
    q.line(fold,.006,[s*.376,earY-.066,earZ+.068],[s*.414,earY+.04,earZ+.064],[s*.442,earY+.05,earZ+.048],[s*.429,earY-.024,earZ+.056])
    if(zoro&&s===1&&!early){
      pen(0x872f24,.011,[[.212,.267],[.192,.076],[.183,-.052],[.165,-.243]],.004)
      pen(0xffbe88,.003,[[.206,.113],[.194,-.052],[.175,-.201]],.006)
      pen(ink,.01,local([[.077,-.087],[.167,-.074],[.251,-.053],[.317,-.025]]),.009)
      pen(fold,.004,local([[.12,-.101],[.224,-.08],[.284,-.061]]),.004)
    }
    if(zoro&&s===1&&!child){
      for(let j=0;j<3;j++){
        const x=.361+j*.032
        q.ring('gold',x,noseBase+.007,.067,.041,.009).rotation.y=.678
        q.rod('gold',[x,noseBase-.028,.068],[x,noseBase-.151,.074],.014,.011)
      }
    }
    if(!zoro||s!==1||early){
      const top=zoro?[[.071,-.081],[.141,-.046],[.219,-.018],[.301,-.004]]:
        [[.073,-.055],[.134,-.031],[.21,-.027],[.264,-.041],[.307,-.075]]
      const bottom=zoro?[[.071,-.081],[.141,-.1],[.219,-.083],[.301,-.004]]:
        [[.073,-.055],[.134,-.097],[.21,-.119],[.264,-.106],[.307,-.075]]
      fill(0xfffdf9,(u,t)=>{
        const [x,y]=sample(top,u)
        return [s*x,eyeLine+y+(sample(bottom,u)[1]-y)*t]
      },.003)
      const x=s*(zoro?.176:.188),y=eyeLine-(zoro?.062:.073)
      const w=zoro?.024:.053,h=zoro?.03:.047
      oval(ink,x,y,w,h,.005)
      oval(zoro?0x504438:0x0c7785,x,y-.002,w*.818,h*.88,.007)
      oval(ink,x,y+.006,w*.538,h*.75,.009)
      oval('white',x+.014*(zoro?-.5:1),y+.018,zoro?.005:.012,zoro?.005:.014,.011)
      pen(ink,zoro?.008:.01,local(top),.007)
      pen(ink,.004,local(bottom),.006)
      if(zoro){
        pen(fold,.004,local([[.113,-.126],[.192,-.13],[.271,-.093]]),.003)
        pen(fold,.004,local([[.083,-.052],[.158,-.013],[.265,.009]]),.003)
      }else{
        oval('ice',x-.021,y-.021,.006,.007,.012)
        pen(ink,.009,local([[.249,-.037],[.303,-.067],[.332,-.048]]),.007)
        for(let i=0;i<3;i++){
          const [x,y]=sample(top,.62+i*.102)
          pen(ink,.0045,local([[x,y],[x+.014,y+.009],[x+.022,y+.025]]),.006)
        }
        pen(fold,.0035,local(top.map(([x,y])=>[x,y+.031])),.003)
      }
    }
    if(zoro){
      pen(ink,.014,local([[.031,-.032],[.087,-.013],[.218,.052],[.319,.062],[.356,.043]]),.009)
      pen(fold,.004,local([[.018,.069],[.024,.007],[.053,-.033]]),.004)
    }else{
      pen(ink,.006,local([[.064,.034],[.168,.066],[.253,.063],[.308,.049]]),.004)
    }
  }
  pen(0x71352c,.0045,[[.006,eyeLine-.026],[-.008,tip+.09],[-.027,tip],[-.006,noseBase+.012]],.004)
  pen(0x71352c,.004,[[.012,noseBase+.009],[.023,noseBase+.014],[.034,noseBase+.014]],.004)
  const lip=points=>points.map(([x,y])=>[x,mouth+y])
  pen(zoro?ink:0x60262a,.0065,lip(zoro?
    [[-.144,-.011],[-.071,.003],[.02,.005],[.116,-.002],[.151,-.014]]:
    [[-.129,.018],[-.047,-.002],[.053,.001],[.135,.028]]),.003)
  pen(fold,.0035,lip([[-.055,-.035],[0,-.041],[.056,-.033]]),.0025)
}

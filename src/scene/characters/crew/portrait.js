import {headwear} from './outfits.js'
import {face} from './faces.js'
import {pi,sides,shade,around} from '../shapes.js'
import {form,ink,strip,sweep} from './sculpt.js'

// The front surface is flatter than the cranium. Keep the ink strokes just above
// that surface even at the outer corners of the eyes and along the jaw.
export function portrait(p,parts,who,c,at,scale=1,gear,look){
  const g=p.group('Portrait',...at),q=parts(g)
  g.scale.setScalar(scale)
  g.scale.y*=g.parent.scale.x
  const hair=who==='Franky'?0x5dd8ec:(gear==='g5'||gear==='laugh')?0xfafaff:who==='Zoro'?0x51af62:who==='Sanji'?0xffd352:who==='Nami'?0xff781c:0x171420
  if(who==='Usopp')usoppFace(q,c,look?.early)
  else face(q,who,c,undefined,gear,look?.early,look?.has('child'))
  if(look?.early&&who==='Sanji')g.scale.x*=-1
  if(who==='Luffy'&&gear==='aged')oldHair(q)
  else hairSculpt(q,who,hair,parts,look,gear)
  if(look)headwear(q,look)
  return g
}

function oldHair(p){
  const white=0xfffcf6
  p.ball(white,0,.179,-.236,.411,.354,.267)
  for(const s of sides){
    for(let i=0;i<5;i++){
      const z=.143-i*.105,x=s*(.347+.062*Math.sin(i*.776))
      sweep(p,white,[[x*.871,.204,z,.115],[x,.268,z,.118],[x*1.138,.19,z-.04,.103],
        [x*1.164,.084,z-.024,.09],[x*1.258,.033,z+.027,.053],[x*1.249,.106,z+.042,0]])
    }
    for(let i=0;i<5;i++){
      const x=s*(.024+i*.061),y=-.455+.006*i*i,z=.249-.006*i*i
      sweep(p,white,[[x,y+.116,z,.067],[x,y,z+.04,.099],[x*1.14,y-.097,z+.062,.072],
        [x*1.36,y-.139,z+.126,0]])
    }
  }
  for(let i=-1;i<=1;i++)sweep(p,white,[[i*.084,.379,.231,.068],[i*.087,.462,.267,.098],
    [i*.102+.088,.543,.197,.082],[i*.083+.193,.594,.074,0]])
}

function usoppFace(q,c,early){
  const rows=[[-.507,.008,.01,0,.259],[-.47,.113,.156,0,.169],[-.342,.289,.312,0,.062],
    [-.192,.371,.384,0,.016],[.012,.394,.409],[.237,.406,.409],[.398,.338,.331],[.518,.157,.171],[.545,0,0]]
  form(q,c,rows,{distort:([x,y,z],a)=>[x,y,z+(z>0?.06*Math.sin(a)**2*Math.cos(a):0)]})
  function front(x,y,offset=0){
    const i=Math.max(1,rows.findIndex(r=>r[0]>=y)),a=rows[i-1],b=rows[i]
    const t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])))
    const f=j=>(a[j]||0)*(1-t)+(b[j]||0)*t
    const u=Math.min(.99,Math.abs(x)/f(1))
    return f(4)+Math.sqrt(1-u*u)*(f(2)+.06*u*u)+.005+offset
  }
  const arc=(points,off=0)=>points.map(([x,y])=>[x,y,front(x,y,off)])
  function stroke(col,w,points,off=.006){q.line(col,w,...arc(points,off))}
  for(const s of sides){
    q.ball(c,s*.396,-.085,.002,.078,.147,.079).rotation.z=-s*.222
    q.line(shade(c,.47),.01,[s*.399,-.021,.075],[s*.438,-.039,.061],[s*.398,-.139,.072])
    const ex=s*.185,ey=-.054
    q.ball(ink,ex,ey,.369,.126,.118,.043).rotation.y=s*.352
    q.ball('white',ex,ey,.371,.12,.112,.045).rotation.y=s*.352
    q.ball(ink,ex,ey,.416,.033,.039,.011)
    q.ball('white',ex-.011,ey+.017,.427,.008)
    const brow=[[.043,.034],[.139,.083],[.278,.14],[.342,.114]]
    stroke(ink,.012,brow.map(([x,y])=>[x*s,y]),.022)
    if(!early)for(let i=0;i<5;i++){
      const x=s*(.024+i*.023),y=-.424+.006*i
      stroke(ink,.005,[[x,y],[x*.86,y-.031]])
    }
  }
  sweep(q,c,[[0,-.106,.371,.054],[0,-.124,.512,.047],[0,-.064,1.121,.029],[0,-.06,1.146,.001]])
  const w=.288,h=.185
  const edge=(amount,dy=0)=>Array.from({length:13},(_,i)=>{
    const u=(i-6)/6,y=-.21+dy-(.038+amount*h)*(1-u*u)
    return [u*w,y,front(u*w,y,.008+dy*.3)]
  })
  strip(q,0x561f28,edge(0),edge(1))
  strip(q,'white',edge(.08,.005),edge(.371,.005))
  strip(q,0xf2767b,edge(.703,.006),edge(.96,.006))
  for(const a of [0,1])q.line(ink,.008,...edge(a))
}

function hairSculpt(p,who,hair,parts,look,gear){
  const nami=who==='Nami',robin=who==='Robin',sanji=who==='Sanji',zoro=who==='Zoro',usopp=who==='Usopp'
  const long=nami||robin
  const tint=i=>shade(hair,1+.173*Math.sin(i*12.74))
  p.ball(hair,0,.172,-.071,.443,.443,.431)
  if(zoro)p.ball(hair,0,.092,-.124,.422,.425,.362)
  else p.ball(hair,0,.023,-.182,.44,.468,.342)
  if(who==='Luffy'&&look?.has('boxing')){
    // A continuous cap curls down the temples and leaves the brow clear.
    form(p,hair,[[-.315,.026,.037,0,-.344],[-.194,.473,.387,0,-.324],
      [.071,.721,.581,0,-.213],[.316,.859,.718,0,-.137],[.644,.914,.808,0,-.119],
      [.994,.797,.716,0,-.126],[1.271,.524,.487,0,-.132],[1.414,0,0,0,-.133]],
      {distort:([x,y,z],a,t)=>{
        const lift=.255*Math.max(0,Math.cos(a))**2*Math.max(0,1-t*2)
        const ripple=.019*Math.sin(29*a+5*t)*Math.sin(33*t+3*a)*Math.sin(pi*t)
        return [x*(1+ripple),y+lift,z*(1+ripple)]
      },segments:96})
    around(27,(x,z,i)=>p.ball(tint(i),x*.439,.019+.19*z+.022*Math.sin(i*9),z*.399-.085,.114,.135,.119))
    return
  }
  if(usopp){
    around(18,(x,z,i)=>{if(z<.38)p.ball(hair,x*.433,-.025,-.116+z*.5,.195,.227,.211)})
    around(13,(x,z,i)=>p.ball(tint(i),x*.323,-.361+z*.22,-.525,.19))
    return
  }
  if(zoro){
    p.ball(hair,0,.248,-.009,.424,.331,.428)
    for(let j=0;j<5;j++)around(26,(x,z,i)=>{
      const a=.238+.356*Math.min(0,z)+j*(.269-.09*Math.min(0,z)),r=Math.cos(a),y=Math.sin(a)
      const point=[x*r*.489,.124+y*.536+.057*Math.sin(i*17+j),z*r*(z<0?.541:.472)-.039]
      p.rod(tint(i+j),[x*r*.372,.156+y*.43,z*r*.363],point,.087,.002,7)
    })
    around(22,(x,z,i)=>{
      if(z<-.38)return
      const y=z>.36?.142+.04*Math.cos(i*8):-.134+.034*Math.cos(i*9)
      p.rod(tint(i),[x*.373,.278,z*.351],[x*.428,y,z*.41],.079,.001)
    })
    return
  }
  if(long&&look?.early){
    for(let i=-10;i<=10;i++){
      const a=i*.162,x=Math.sin(a),z=-Math.cos(a),end=(nami?-.536:-.932)+.068*Math.sin(i*4)
      sweep(p,tint(i),[[x*.291,.311,z*.316,.104],[x*.426,-.074,z*.46-.03,.101],[x*.46,end+.11,z*.502-.072,.086],[x*.475,end,z*.541-.09,.003]])
    }
  }else if(long&&!look?.has('bun'))for(let i=-11;i<=11;i++){
    const a=i*(robin?.136:.159),x=Math.sin(a),z=-Math.cos(a),l=(robin?1.77:1.946)+.179*Math.cos(i*6.79)
    const w=nami?.154:.122
    sweep(p,tint(i),[[x*.175,.427,z*.151,.052],[x*.399,.132,z*.418-.042,w],[x*.465,-.412,z*.468-.106,w*.918],
      [x*.524,-.812,z*.417-.261,w],[x*(robin?.593:.76),-1.232,z*.359-.36,w*1.074],
      [x*.704+.087*Math.sin(i),-l+.178,z*.224-.524,.078],[x*.768,-l,z*.216-.55,.002]])
  }
  if(nami&&!look?.early&&!look?.has('bun'))for(const s of sides){
    sweep(p,hair,[[s*.277,.358,.213,.086],[s*.39,.061,.16,.09],[s*.352,-.325,.138,.074],[s*.474,-.595,.34,.06],[s*.366,-.847,.453,.045],[s*.476,-1.041,.411,.001]])
  }
  if(long){
    p.ball(hair,0,.276,-.056,.437,.342,.425)
    for(const s of sides)for(let i=0;i<6;i++){
      const a=i/6
      sweep(p,tint(i),[[s*.064,.469,.165,.058],[s*.204,.468,.196-.143*a,.095],[s*.341,.344,.202-.183*a,.105],[s*.401,.194,.147-.186*a,.087],[s*.416,robin?-.03:-.149,.068-.214*a,.032]])
    }
  }
  if(robin&&(look?.early||look?.has('bangs'))){
    for(let i=-5;i<=5;i++){
      const x=i*.064,z=.462-x*x*.91
      sweep(p,hair,[[x*.68,.427,.244,.065],[x,.244,z-.033,.062],[x,.106,z,.042],[x,.079,z,.007]])
    }
    return
  }
  if(robin&&(look||gear==='demonio'))return
  if(robin){
    for(const s of sides)sweep(p,hair,[[s*.291,.346,.235,.054],[s*.348,.067,.216,.041],[s*.329,-.184,.239,.023],[s*.267,-.361,.243,.015],[s*.317,-.589,.181,.001]])
    for(const s of sides){
      const lens=p.group('Sunglass lens',s*.184,.316,.384)
      lens.rotation.order='YXZ'
      lens.rotation.y=s*.398
      lens.rotation.x=-.332
      lens.rotation.z=-s*.193
      const glass=parts(lens)
      glass.ring(0xffdf96,0,0,0,.159,.012).scale.y=.855
      glass.ball(0x9f3c14,0,0,0,.159,.136,.037)
      glass.ball('cream',-.048,.067,.033,.036,.009,.009).rotation.z=.73
      p.line('gold',.009,[s*.333,.335,.326],[s*.404,.332,.155],[s*.424,.163,-.071])
    }
    p.rod('gold',[-.043,.335,.447],[.043,.335,.447],.011)
    return
  }
  if(who==='Luffy'){
    // Break the cap into swept tufts, keeping the ears and the eye scar clear.
    if(gear==='g5'||gear==='laugh')return
    for(const [x,y,lean] of [[-.347,-.119,-.078],[-.278,.071,.047],[-.149,.113,-.028],[-.042,.016,.06],[.102,.098,.061],[.231,.04,.034],[.347,-.106,-.055]]){
      const z=.441-.839*x*x
      sweep(p,hair,[[x*.64,.414,.206,.109],[x*.88-lean*.55,.292,z-.104,.078],[x-lean*.53,.184,z-.021,.069],[x,y,z,0]])
    }
    around(23,(x,z,i)=>{
      if(z>.527)return
      const t=Math.sin(i*12.98),lift=.079*Math.cos(i*8)
      const y=(z>.166?-.071:-.245)+lift
      const out=.522
      sweep(p,tint(i),[[x*.237,.381,z*.222,.124],[x*.386,.147,z*.414-.049,.104],
        [x*.444+.044*t,y+.146,z*.447-.087,.077],[x*out+.067*t,y,z*.531-.096,0]])
    })
    return
  }
  if(nami){
    const tips=[-.343,-.208,-.061,.08,.189,.301]
    tips.forEach((x,i)=>{
      const h=[.057,.128,.145,.096,.131,.091][i]
      const a=x+.106
      const z=.441-.839*x*x
      sweep(p,tint(i),[[a*.41,.472,.171,.072],[a*.732,.353,.324-.473*x*x,.081],[(x+a)/2,.222,z-.029,.051],[x,h,z,.001]])
    })
    if(nami)return
  }
  around(19,(x,z,i)=>{
    const y=z>.61?.123+.053*Math.cos(i*9.3):z>.2?-.119:-.329
    const dx=Math.cos(i*14)*.079
    if(sanji&&z>.442||long&&z<.66)return
    sweep(p,tint(i),[[x*.193,.45,z*.198,.093],[x*.383,.248,z*.384,.107],[x*.448+dx*.6,y+.102,z*.421,.062],[x*.468+dx,y,z*.438,.002]])
  })
  if(sanji)for(let i=0;i<9;i++){
    const t=i/8
    sweep(p,tint(i),[[.161,.529,.112,.105],[.113-.379*t,.376,.399-.123*t,.102],[-.067-.314*t,.142,.466-.143*t,.083],[-.147-.267*t,-.125+.054*Math.cos(i),.431-.206*t,.043],[-.214-.264*t,-.256+.152*t+.032*Math.sin(i*4),.394-.226*t,.001]])
  }
}

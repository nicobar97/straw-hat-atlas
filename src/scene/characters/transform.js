import {emit} from './effects.js'
import {workshop,sides,shade} from './shapes.js'
import {sweep,ink,form,strip} from './crew/sculpt.js'

function dragon(p,pink){
  const c=pink?0xfa849f:0x3385bb
  const spine=[[1.99,.306,-.36,0],[1.019,.447,-.65,.247],[-1.42,.421,.041,.404],
    [-1.884,1.203,.107,.464],[-.636,1.91,.261,.491],[1.49,2.411,-.231,.519],
    [1.731,3.575,-.314,.498],[.441,4.241,-.32,.491],[-.288,4.377,.243,.427]]
  sweep(p,c,spine,34)
  sweep(p,'cream',spine.map(([x,y,z,r])=>[x,y-.163,z+r*.692,r*.516]),22)
  for(let i=1;i<spine.length-1;i++){
    const [x,y,z,r]=spine[i]
    p.rod('gold',[x,y,z],[x-.192,y+r+.36,z-.061],.164,0)
  }
  for(const s of sides){
    for(const [x,y,z] of [[.727,2.403,.062],[.56,4.075,-.04]]){
      const end=[x+s*.928,y-.694,z+.571]
      sweep(p,c,[[x,y,z,.216],[x+s*.722,y-.231,z+.171,.153],[...end,.088]])
      for(let j=-1;j<=1;j++)p.rod('cream',end,[end[0]+j*.163,end[1]-.183,end[2]+.198],.067,0)
    }
  }
  const h=workshop()(p.group('Head',-.368,4.495,.507))
  h.ball(c,0,0,0,.667,.59,.664)
  h.ball(c,0,-.157,.64,.501,.319,.634)
  h.ball('wine',0,-.382,.738,.514,.133,.478)
  h.ball('cream',0,-.536,.657,.49,.136,.559)
  for(const s of sides){
    h.ball('gold',s*.381,.069,.51,.154,.119,.087)
    h.ball(ink,s*.379,.073,.592,.027,.077,.022)
    h.ball(ink,s*.192,-.133,1.227,.061,.043,.028)
    sweep(h,'cream',[[s*.391,.312,0,.157],[s*.734,.591,-.074,.146],[s*.896,1.137,-.334,0]])
    for(let i=0;i<6;i++)sweep(h,pink?'cream':ink,[[s*.456,.292-i*.139,0,.193],[s*.761,.44-i*.165,-.161,.179],[s*1.152,.531-i*.218,-.393,0]])
    h.line('gold',.033,[s*.311,-.159,1.12],[s*.899,-.096,1.266],[s*1.474,.416,.877],[s*1.846,.247,.46])
    for(let i=0;i<4;i++)h.rod('white',[s*(.113+i*.105),-.298,1.196-i*.066],[s*(.113+i*.105),-.477,1.19-i*.066],.054,0)
  }
}

// All edits are confined to a fresh figure and its private workshop.
export function transform(root,name,key,look){
  const parts=workshop(),p=parts(root)
  if(key==='dragon'){dragon(p,name!=='Kaido');return root}
  const head=root.getObjectByName('Head')??root.getObjectByName('Reindeer')
  const upper=root.getObjectByName('Upper body')
  if(key==='sulong'){
    const q=parts(head)
    for(const s of sides){
      q.ball('red',s*.252,-.06,.661,.116,.089,.051)
      q.ball(ink,s*.252,-.06,.713,.029,.067,.012)
      for(let i=0;i<11;i++){
        const a=i*.257
        sweep(q,i%3?'white':0xd9e8fc,[[s*.356,.458,-.096,.279],[s*.784*Math.cos(a),.681-i*.077,-.426,.301],
          [s*1.084*Math.cos(a),.237-i*.139,-.652,.27],[s*1.346*Math.cos(a),-.689-i*.212,-.927,0]])
      }
      emit(q,'bolt',s*1.124,.859,.232,.329,.721,'sky','ice')
    }
    root.scale.y=1.154
  }else if(key==='gigante'||key==='demonio'){
    const q=parts(upper),dark=key==='demonio'
    for(const s of sides){
      for(let i=0;i<5;i++){
        const a=i*.466-.918,x=s*(.708+1.548*Math.cos(a)),y=5.171+1.876*Math.sin(a)
        const c=dark?0x412138:0xffd0ad
        sweep(q,c,[[s*.349,5.251,-.093,.138],[x*.632,(5.1+y)/2,-.394,.129],[x,y,-.367,.079]])
        q.ball(c,x,y,-.367,.109,.133,.071)
        for(let j=-2;j<=2;j++)q.rod(c,[x,y+j*.04,-.367],[x+s*.241*Math.cos(a),y+.243*Math.sin(a)+j*.073,-.367],.026,.018)
      }
      if(dark){
        q.rod(ink,[s*.241,6.239,0],[s*.614,6.951,-.162],.134,0)
        for(let i=0;i<8;i++)q.ball(0x442236,s*(.725+i*.153),5.381+i*.091,-.587,.266,.971-i*.074,.109).rotation.z=-s*.416
      }
    }
  }else if(key==='giant'){
    root.scale.setScalar(2.44)
    giantScene(p,parts)
  }
  return root
}

// A small two-sail vessel between the feet establishes scale.
function giantScene(p,parts){
  const vessel=p.group('Scale reference',-.298,.101,1.948),ship=parts(vessel)
  vessel.rotation.y=-.241
  const wood=0x844025,gold=0xf7b840
  ship.ball(0x3498b7,0,-.071,0,.579,.03,.257)
  for(const s of sides)ship.ball('ice',s*.319,-.054,0,.138,.027,.154)
  form(ship,wood,[[-.072,.226,.059],[0,.352,.112],[.098,.431,.137],[.114,.406,.115],[.109,.002,.001]])
  ship.ball(gold,0,.08,0,.431,.024,.138)
  for(let j=-2;j<=2;j++)ship.ball(ink,j*.108,.02,.113-.005*j*j,.021)
  for(const s of sides){
    const x=s*.163,h=s<0?.669:.501
    ship.rod(wood,[x,.096,0],[x,h,0],.014)
    ship.rod(wood,[x-.174,h-.112,0],[x+.174,h-.112,0],.011)
    const edge=k=>[[x+k*.147,h-.112,0],[x+k*.124,h*.635,.085],[x+k*.141,.166,0]]
    strip(ship,'cream',edge(-1),edge(1))
    strip(ship,'red',[[x,h,0],[x+.097,h-.008,.014],[x+.186,h+.014,0]],
      [[x,h-.077,0],[x+.097,h-.087,.014],[x+.186,h-.052,0]])
  }
  for(const s of sides)for(let i=0;i<15;i++){
    const a=i*.251,r=.161+.063*Math.sin(i*2.39)
    emit(p,'cloud',s*(.12+i*.114),.183+.154*Math.sin(a),-1.47-.219*Math.cos(a),r*1.51,r*.81,0xaecae3,0xf6fcff)
  }
}

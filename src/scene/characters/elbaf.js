import {sides} from './shapes.js'
import {face} from './crew/faces.js'
import {form,sweep,ink,brass,fist} from './crew/sculpt.js'
import {wings} from './beasts.js'

const obsidian=0x211c33,edge=0x484057,ivory=0xffedcf

function horns(p,size){
  for(const s of sides){
    // Taper from the helmet rim, then curve the tip back inwards.
    const path=[[s*.36,.29,-.04,.136],[s*.69,.39,-.08,.129],[s*.9,.74,-.13,.09],[s*.934,1.14,-.17,.041],[s*.831,1.39,-.19,0]]
    sweep(p,obsidian,path.map(row=>row.map(v=>v*size)))
    for(let i=0;i<5;i++){
      const y=.44+.048*i,x=.733+.029*i
      p.rod(s===-1?ivory:edge,[s*x*size,y*size,-.09*size],[s*(x+.029)*size,(y+.042)*size,-.097*size],(.135-i*.007)*size,(.128-i*.007)*size)
    }
  }
}

export function lokiHead(q){
  face(q,'Zoro',0xc17b60,({pen,oval,mouth,fill})=>{
    for(const s of sides){
      oval(ink,s*.163,-.02,.121,.052)
      oval(0xffcb45,s*.163,-.02,.089,.036,.012)
      oval(ink,s*.163,-.02,.014,.036,.018)
      pen(ink,.031,[[s*.045,-.012],[s*.173,.055],[s*.312,.094]])
      pen(ink,.008,[[s*.106,-.076],[s*.232,-.091],[s*.306,-.057]])
    }
    oval(ink,0,mouth+.051,.239,.083)
    for(let j=-4;j<=4;j++)fill(ivory,(u,t)=>[(j+(u-.5)*(1-t))*.047,mouth+.108-.002*j*j-(.064+.014*(j%2))*t],.016)
  })
  q.ball(ink,0,.298,-.031,.454,.346,.462)
  q.ring(brass,0,.137,0,.443,.021,true)
  horns(q,1)
  for(let i=-5;i<=5;i++){
    const x=i*.072
    sweep(q,i%2?0xe990a4:0xf6b3bb,[[x,.214,-.262,.124],[x*1.214,-.219,-.422,.13],[x*1.46,-.612,-.641,.106],[x*1.72,-1.114+.057*Math.abs(i),-.788,0]])
  }
  for(const s of sides){
    for(let j=0;j<7;j++){
      const z=.2-j*.084
      sweep(q,j%2?0xe990a4:0xf6b3bb,[[s*.339,.182,z,.103],[s*.446,-.211,z,.132],[s*(.55+.031*j),-.448,z-.146,.082],[s*(.608+.035*j),-.658-.053*j,z-.262,0]])
    }
    for(let j=0;j<5;j++)sweep(q,0x552c37,[[s*j*.055,-.38+j*.017,.269,.054],[s*j*.058,-.503,.298,.059],[s*j*.061,-.721+j*.039,.331,0]])
  }
}

export function nidhogg(p,parts){
  const c=0x191729
  sweep(p,c,[[0,3.98,1.09,.39],[0,3.23,.56,.47],[0,2.25,.04,.931],[0,1.84,-1.47,.69],[.36,1.41,-2.61,.381],[1.54,.73,-3.47,.204],[2.52,1.11,-3.59,.102],[2.89,1.87,-3.48,0]],28)
  for(let i=0;i<9;i++){
    const t=i/8
    p.ball(i%2?edge:0x3c374f,0,3.59-t*2.08,1.32-.46*t,.34+.21*t,.213,.129).rotation.x=.22
  }
  wings(parts(p.group('Wing roots',0,2.73,-.51)),c,true)
  for(const s of sides){
    for(const rear of [false,true]){
      const z=rear?-1.61:.38,x=s*(rear?.86:.723)
      sweep(p,c,[[x*.61,2.19,z,.353],[x,1.67,z+.04,.398],[x*1.14,.91,z-.33,.239],[x,.31,z+.1,.179]])
      p.ball(c,x,.203,z+.243,.315,.203,.416)
      for(let j=-1;j<=1;j++)sweep(p,ivory,[[x+j*.196,.197,z+.467,.085],[x+j*.219,.161,z+.626,.068],[x+j*.27,.038,z+.781,0]])
    }
    for(let i=0;i<7;i++)sweep(p,edge,[[s*.36,3.811-i*.231,.729-i*.227,.167],[s*.703,4-i*.218,.506-i*.228,.106],[s*.82,4.35-i*.243,.172-i*.223,0]])
  }
  const q=parts(p.group('Head',0,3.95,1.117))
  q.parent.rotation.x=.175
  q.ball(c,0,.04,0,.615,.616,.738)
  horns(q,1.43)
  sweep(q,c,[[0,.054,.19,.516],[0,-.045,.674,.393],[0,-.065,1.041,.297],[0,-.061,1.241,0]])
  q.ball(0x751730,0,-.417,.764,.343,.142,.456)
  q.ball(c,0,-.538,.721,.353,.128,.537)
  for(const s of sides){
    q.ball(0xffbb39,s*.354,.108,.577,.144,.082,.084).rotation.z=s*.31
    q.ball(ink,s*.354,.114,.653,.019,.063,.021)
    sweep(q,edge,[[s*.185,.119,.73,.027],[s*.416,.259,.592,.113],[s*.779,.477,.004,0]])
    q.ball(ink,s*.14,.087,1.119,.061,.039,.043)
    for(let j=0;j<7;j++){
      const z=.532+j*.103,x=s*(.346-.004*j*j)
      q.rod(ivory,[x,-.26,z],[x,-.438-.055*(j%3===0),z-.035],.058,0)
    }
  }
}

export function revealedImu(p,parts){
  const skin=0x9b443f,robe=0x171427,trim=0xb48c59
  // The revealed figure has a mantle open over the torso, unlike the throne silhouette.
  form(p,robe,[[.12,1.43,1.27,0,-.719,1.27],[2,1.102,.92,0,-.351,1.21],[4.64,.869,.689,0,-.213,1.4],[5.446,.946,.568,0,0,.941],[5.65,.23,.231,0,0,.492]],{folds:14,ripple:.074})
  form(p,skin,[[3.18,.49,.32],[4.04,.446,.306],[5.11,.75,.39],[5.386,.734,.346],[5.636,.187,.178]])
  for(const s of sides){
    p.ball(skin,s*.309,5.083,.265,.359,.235,.153)
    for(let i=0;i<4;i++)p.ball(skin,s*.139,4.729-i*.229,.314-i*.017,.152,.147,.079)
    for(const r of [.107,.157])p.ring(ink,s*.37,5.092,.418,r,.014)
    const leg=[[.389,.121,.137,s*.593],[.866,.174,.179,s*.572],[1.381,.289,.302,s*.551],[1.714,.398,.402,s*.517],[2.266,.448,.436,s*.451],[3.32,.353,.331,s*.297],[3.6,.241,.234,s*.218]]
    form(p,0x423045,leg,{folds:8,ripple:.041})
    for(let j=0;j<9;j++){
      const a=j*Math.PI*2/9
      sweep(p,ink,leg.map(([y,w,d,x])=>[x+w*Math.sin(a),y,d*Math.cos(a),.028]))
    }
    sweep(p,ink,[[s*.593,.617,0,.162],[s*.593,.22,.036,.201],[s*.603,.136,.412,.125],[s*.641,.257,.759,0]])
    for(let j=0;j<11;j++){
      const a=j*.304
      sweep(p,ivory,[[s*.656*Math.sin(a),3.667,.405*Math.cos(a),.127],[s*.73*Math.sin(a),3.49,.5*Math.cos(a),.126],[s*.83*Math.sin(a),3.12+.15*Math.cos(j*2),.6*Math.cos(a),0]])
    }
    for(let j=0;j<5;j++){
      const x=s*(.87+.315*Math.sin(j*.83)),y=5.7-.27*j
      p.ball(ink,x,y,-.197,.312,.313,.253)
      if(j%2===0){
        p.ball('white',x,y,.046,.128,.071,.036)
        p.ball('red',x,y,.075,.05)
        p.ball(ink,x,y,.12,.025)
      }
    }
  }
  sweep(p,ink,[[0,3.2,-.4,.1],[.8,2,-1,.07],[2,2.3,-1,.05],[2.4,3.4,-.7,.04]])
  p.rod(ink,[2.4,3.4,-.7],[2.5,3.8,-.6],.18,0)
  p.rod(ink,[-1.24,0,1.08],[-1.24,7.3,1.08],.06).name='Polearm'
  for(const y of [.4,6.2,6.3,6.9])p.drum(trim,-1.24,y,1.08,.08,.08,.07)
  sweep(p,ink,[[-1.24,6.6,1.08,.1],[-1.7,7,1.08,.2],[-2,6.8,1.08,.15],[-2.8,6.2,1.08,0]])
  p.drum(skin,0,5.69,0,.198,.164,.61)
  for(const s of sides){
    sweep(p,skin,[[s*.414,5.36,0,.204],[s*.714,5.22,.034,.189],[s*.818,4.441,.122,.129],[s*1.082,4.166,.578,.163],[s*1.214,4.368,.979,.09]])
    for(let i=0;i<3;i++)p.rod(trim,[s*(1.16+i*.016),4.281+i*.021,.826+i*.043],[s*(1.173+i*.016),4.302+i*.021,.864+i*.043],.145)
    if(s<0){fist(p,parts,[-1.238,4.439,1.033],skin,1.17); continue}
    p.ball(skin,s*1.238,4.439,1.033,.162,.179,.097)
    for(let j=-2;j<=2;j++){
      const x=s*(1.238+j*.057),y=4.773-.032*j*j
      sweep(p,skin,[[x,4.452,1.053,.039],[x+s*j*.029,y-.094,1.071,.031],[x+s*j*.036,y,1.123,.023]])
      p.rod(ink,[x+s*j*.036,y,1.123],[x+s*j*.04,y+.081,1.182],.027,0)
    }
    p.ring(ink,s*1.238,4.433,1.13,.059,.012)
    p.rod(ink,[s*1.238,4.31,1.126],[s*1.238,4.539,1.126],.011)
    for(let i=0;i<11;i++){
      const t=i/10
      p.ball(trim,s*.551*t,4.736+.752*t,.377-.187*t,.039)
    }
  }
  const q=parts(p.group('Portrait',0,6.237,.072))
  q.parent.scale.setScalar(1.216)
  face(q,'Zoro',skin,({pen,oval,mouth})=>{
    for(const s of sides){
      const x=s*.162
      oval(ink,x,0,.13,.081)
      oval('white',x,0,.116,.068,.011)
      for(const [i,c] of ['red',ink,0xff4834,ink].entries())oval(c,x,0,.066-i*.016,.066-i*.016,.016+i*.005)
      pen(ink,.012,[[s*.04,.036],[s*.159,.098],[s*.301,.112]])
      pen(ink,.011,[[s*.207,-.047],[s*.239,-.159],[s*.204,-.29]])
    }
    pen(ink,.024,[[-.124,mouth+.019],[0,mouth],[.124,mouth+.019]])
  })
  q.ball('white',0,.263,-.128,.469,.367,.443)
  for(let j=-3;j<=3;j++)sweep(q,ink,[[j*.025,-.419,.36,.028],[j*.021,-.517,.417,.026],[j*.011,-.781,.461,0]])
  for(const s of sides){
    for(let i=0;i<12;i++){
      const a=i*.211,x=s*.434*Math.cos(a),z=.142-.559*Math.sin(a)
      sweep(q,i%3?'white':0xe1e0f0,[[x*.53,.442,z,.123],[x,.026,z,.119],[x*1.382,-.573,z-.242,.113],[x*1.696,-1.201,z-.432,.098],[x*1.541,-1.748-i*.071,z-.731,0]])
    }
    sweep(q,ink,[[s*.326,.31,-.01,.167],[s*.691,.568,-.119,.179],[s*.807,1.183,-.132,.081],[s*.609,1.549,-.016,0]])
  }
}

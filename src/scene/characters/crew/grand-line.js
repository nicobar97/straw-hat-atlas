import {form,sweep,fist,joint,ink,brass} from './sculpt.js'
import {around,pi,sides} from '../shapes.js'
import {head} from '../head.js'

export function moria(root,d){
  const {parts,look}=d,p=parts(root),pale=0xe3def7
  const mantle=look?.id==='ford'
  const upper=parts(p.group('Upper body'))
  for(const s of sides){
    const x=s*.367
    p.ball(ink,x,.097,.097,.209,.097,.328)
    p.rod('orange',[x,.16,0],[x,1.105,0],.168,.309)
    for(let i=0;i<5;i++)p.drum('yellow',x,.349+i*.138,0,.219+i*.021,.212+i*.022,.06)
  }
  form(upper,0x405250,[[.564,.723,.497],[1.08,.824,.593],[1.855,.467,.36],[2.227,.493,.264]])
  for(const s of sides)for(let i=0;i<6;i++)upper.line(ink,.009,[s*.43,1.047+i*.133,.489-i*.029],[0,1.328+i*.133,.543-i*.044],[-s*.319,1.562+i*.133,.37-i*.029])
  form(upper,ink,[[.183,1.211,.785,0,-.116,.721],[1.031,.957,.696,0,0,.738],[1.841,.562,.407,0,0,.506],[2.217,.671,.356,0,0,.301],[2.491,.461,.301,0,0,.931]],{folds:11,ripple:.033})
  if(mantle)form(upper,0x363144,[[.113,1.588,.913,0,-.409,1.124],[1.077,1.331,.698,0,-.312,1.093],[2.247,.742,.413,0,-.081,.925]],{folds:16,ripple:.077})
  for(const s of sides){
    for(let i=0;i<6;i++)upper.ball(brass,s*(.579-.057*i),.994+.213*i,.569-.044*i,.028)
    if(mantle)for(let i=0;i<9;i++)upper.ball('cream',s*(.169+i*.071),2.143+.137*(i/8)**2,.267-i*.025,.096)
    const a=joint(upper,parts,'Shoulder',s*.513,2.139,0)
    sweep(a,ink,[[s*.411,2.084,0,.174],[s*.878,2.446,.062,.141],[s*1.061,2.817,.129,.19],[s*1.151,3.291,.164,.102]])
    for(let i=0;i<2;i++)a.drum('purple',s*1.051,2.804+.107*i,.127,.211,.195,.055)
    fist(a,parts,[s*1.151,3.336,.164],ink,.811)
    for(let i=0;i<4;i++)a.rod(ink,[s*(1.053+i*.06),3.411,.161],[s*(1.017+i*.079),3.681-.034*i,.093],.044,.009)
  }
  upper.drum('orange',0,.983,0,.811,.844,.163,.755)
  for(let j=0;j<3;j++)form(upper,j%2?'silver':0xdddbee,[[1.384+j*.224,.514-j*.084,.144,0,.483-.04*j],[1.917+j*.116,.238,.089,0,.394],[2.203,.107,.081,0,.334]],{folds:9,ripple:.177})
  upper.rod('purple',[0,1.851,.617],[0,2.274,.41],.035)
  upper.rod('purple',[-.221,2.131,.509],[.221,2.131,.509],.033)
  form(upper,pale,[[2.164,.182,.199],[2.697,.147,.162],[3.075,.184,.174]])
  for(let i=0;i<7;i++)for(const s of sides)upper.rod('brown',[-.066,2.302+i*.088,.195],[.066,2.302+i*.088+s*.072,.195],.009)
  const g=upper.group('Head',0,3.19,0),q=parts(g)
  q.ball(pale,0,0,0,.223,.431,.229)
  q.ball('wine',0,.341,-.053,.204,.218,.204)
  q.ball('wine',0,-.111,.219,.169,.217,.048)
  for(const s of sides){
    q.rod(pale,[s*.184,.04,0],[s*.31,.213,0],.069,0)
    sweep(q,'white',[[s*.122,.269,.086,.051],[s*.204,.332,.048,.036],[s*.171,.456,.027,0]])
    q.ball('white',s*.091,.136,.211,.077,.04,.021).rotation.z=s*.37
    q.ball(ink,s*.083,.137,.231,.019)
    q.rod(ink,[s*.017,.147,.241],[s*.174,.216,.213],.021,.009)
    for(let i=-3;i<=3;i++)q.rod('white',[i*.039,-.115+s*(.184-.006*i*i),.248],[i*.039,-.115+s*(.112-.004*i*i),.262],.024,0,4)
  }
  sweep(q,'wine',[[0,.437,0,.13],[.066,.618,0,.079],[-.008,.837,0,0]])
}

export function pica(root,d){
  const {parts,look}=d,p=parts(root),c=0xbc7954,early=look?.id==='family'
  const u=parts(p.group('Upper body'))
  form(u,c,[[1.253,.436,.343],[1.669,.613,.414],[2.288,.934,.511],[2.643,1.049,.541],[2.852,.55,.416],[3.033,.237,.242]])
  u.drum('purple',0,1.332,0,.607,.403,.339,.771)
  for(const s of sides){
    const x=s*.385
    p.ball(brass,x,.106,.106,.192,.106,.348)
    p.rod(brass,[x,.144,0],[x,.801,.048],.122,.182)
    p.ball(brass,x,.693,.213,.183,.199,.114)
    p.ring('ochre',x,.693,.313,.117,.027)
    p.rod(c,[x,.768,0],[s*.263,1.314,0],.201,.278)
    u.ball(c,s*.438,2.463,.351,.482,.321,.216)
    if(early)u.rod('wine',[s*.324,1.484,.239],[s*.759,2.801,.246],.177,.304)
    else for(let j=0;j<5;j++){
      const y=1.521+j*.143
      u.rod(brass,[s*.042,y,.471],[s*(.517+j*.047),y+.086,.213],.07,.062)
      u.ball('gold',s*.166,y,.441,.124,.091,.068)
    }
    const a=joint(u,parts,'Shoulder',s*1.019,2.661,0)
    a.ball(c,s*1.115,2.651,0,.497,.496,.493)
    for(let i=-1;i<=1;i++)a.rod(c,[s*1.115,2.651,0],[s*(1.115+.77*Math.sin(i)),2.651+.813*Math.cos(i),0],.247,0)
    const x1=s*1.115
    for(const side of sides)a.ball(ink,x1+side*.063,2.651,.496,.088,.106,.019)
    a.rod(ink,[x1,2.651,.492],[x1,2.838,.486],.142,0,4)
    a.rod(ink,[x1,2.483,.476],[x1,2.633,.497],.068,.022)
    a.rod(c,[x1,2.491,0],[s*1.303,1.413,.059],.359,.244)
    a.drum(brass,s*1.206,2.163,.031,.411,.384,.156)
    a.rod('purple',[s*1.321,1.647,.067],[s*1.362,.896,.156],.382,.281)
    fist(a,parts,[s*1.369,.811,.188],'purple',1.852)
  }
  u.rod(c,[0,2.724,.077],[0,3.156,.277],.221,.141)
  const g=u.group('Head',0,3.267,.298)
  g.scale.setScalar(.316)
  head(g,{...d,skin:c,top:'gold',style:'bald',has:k=>!k.split(' ').includes('helmet')&&d.has(k)})
  const q=parts(g)
  q.ball(brass,0,.535,-.046,.793,.507,.773)
  q.drum('gold',0,.379,0,.811,.828,.195)
  around(16,(x,z)=>q.ball('ochre',x*.814,.383,z*.814,.044))
  for(const s of sides){
    q.rod(brass,[s*.694,.457,.189],[s*.719,-.243,.266],.123,.086)
    for(let i=0;i<5;i++){
      const x=s*(.624+i*.169),z=-.251-i*.124
      sweep(q,0x888294,[[s*.421,.534,z,.223],[x,.113,z,.223],[x+s*.162,-.352,z,.169],[x+s*.474,-.384,z,.128],[x+s*.637,-.961,z,.063],[x+s*.933,-1.053,z,0]])
    }
    u.rod('brown',[s*.039,2.456,.58],[s*.672,2.941,.334],.059)
    u.rod(brass,[0,2.531,.591],[s*.179,2.386,.603],.023)
  }
  q.rod(brass,[0,.762,0],[0,1.484,0],.316,0)
  for(const s of sides)q.rod(brass,[s*.371,.658,0],[s*1.194,.879,0],.172,0)
}

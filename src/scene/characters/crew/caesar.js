import {sample,form,sweep,stance,ink,trousers,joint,mix} from './sculpt.js'
import {face} from './faces.js'
import {pi,sides} from '../shapes.js'

const skin=0xe8d8dc,white=0xe5f2fb,lining=0xe0b6ef,glove=0x251d44
function lettering(p,coat){
  const paths=[
    [[[1,.84],[.78,1],[.21,1],[0,.79],[0,.18],[.24,0],[1,0],[1,.46],[.54,.46]]],
    [[[0,0],[.5,1],[1,0]],[[.24,.39],[.76,.39]]],
    [[[1,.94],[.238,1],[0,.78],[.091,.63],[.892,.432],[1,.23],[.871,.059],[0,0]]]
  ]
  for(const s of sides)for(const [i,letter] of paths.entries())for(const path of letter){
    p.line(0xb72d53,.029,...path.map(([u,v])=>{
      const t=.467+.057*v
      const [y,w,d,,,gap]=sample(coat,t)
      const a=s*(gap+.126+.326*(s>0?i+u*.631:2-i+(1-u)*.631))
      const f=1.014+.034*Math.cos(11*a+t*1.35)
      return [w*f*Math.sin(a),y,d*f*Math.cos(a)]
    }))
  }
}

function portrait(q,gastino){
  face(q,'Zoro',skin,({pen,oval,fill,mouth})=>{
    for(const s of sides){
      const eye=(u,t)=>[s*(.064+.225*u),-.046+.126*u+.053*t*Math.sin(u*pi)]
      fill(ink,(u,t)=>eye(u,2.7*t-1.42),.006)
      fill('white',(u,t)=>eye(u,1.9*t-.98),.011)
      oval(0xd99822,s*.159,.007,.036,.041,.016)
      oval(ink,s*.159,.007,.016,.027,.02)
      pen(ink,.012,[[s*.064,.029],[s*.158,.088],[s*.287,.177]])
      pen(0x675369,.007,[[s*.078,-.103],[s*.192,-.068],[s*.288,.032]])
    }
    const grin=(u,t)=>[.243*u,mouth+.138*u*u+t*(1-u*u)]
    fill(ink,(u,t)=>grin(2*u-1,.183*t-.087),.014)
    fill('white',(u,t)=>grin(1.94*u-.97,.117*t-.049),.019)
    for(let i=-4;i<=4;i++)pen(ink,.004,[grin(i/5,-.05),grin(i/5,.068)],.024)
    pen(ink,.005,Array.from({length:11},(_,i)=>grin(i/5-1,0)),.023)
  })
  q.ball(ink,0,.323,-.092,.473,.354,.444)
  for(const s of sides){
    if(!gastino)sweep(q,0x765633,[[s*.281,.371,-.134,.115],[s*.441,.689,-.193,.104],[s*.618,.934,-.182,.082],[s*.692,.867,-.061,.066],[s*.631,.764,.022,.006]])
    for(let i=0;i<6;i++){
      const a=i/5
      sweep(q,ink,[[s*.201,.325,-.162,.214],[s*(.453+.071*a),.386-a*.24,-.21,.217],
        [s*(.877-.38*a),.564-a*.494,-.254,.096],[s*(1.076-.291*a),.809-a*.718,-.273,0]])
    }
    sweep(q,ink,[[s*.316,.362,.101,.135],[s*.372,-.189,.109,.113],[s*.263,-.836,.238,.063],[s*.295,-1.152,.361,0]])
    for(let i=0;i<3;i++)sweep(q,ink,[[s*.093,.49,.204,.128],[s*(.048+i*.091),.311,.331,.074],[s*(.043+i*.098),.065+.057*i,.41-.042*i,0]])
  }
  for(let i=-4;i<=4;i++){
    const x=i*.101
    if(gastino)sweep(q,ink,[[x,.454,-.123,.154],[x*1.151,.948,-.142,.128],[x*1.53,1.681-.122*Math.abs(i),-.419,0]])
    else sweep(q,ink,[[x,.263,-.314,.193],[x*1.876,-.669,-.531,.321],[x*2.365,-1.387,-.762,.319],[x*3.771,-1.519-.206*Math.cos(i),-.826,0]])
  }
}

export function caesar(parent,parts,gastino){
  const [legs,p]=stance(parent,parts,3.8,1,.956)
  trousers(legs,parts,gastino?ink:0x705482,{spread:.496})
  p.drum(skin,0,5.785,0,.132,.197,.674)
  const shirt=[[3.63,.536,.381],[4.539,.443,.316],[5.344,.654,.338],[5.651,.332,.219]]
  form(p,gastino?0x4467a9:0xe9a332,shirt)
  if(gastino){
    for(const s of sides)p.line(ink,.046,[s*.277,3.713,.321],[s*.236,4.571,.272],[s*.398,5.37,.282],[s*.36,5.549,0],[s*.315,5.384,-.312],[s*.264,3.676,-.342])
    for(let j=0;j<4;j++)p.ball(0x6ee5da,0,5.574-j*.151,.373,.241-j*.033,.132,.085)
    p.drum(ink,0,3.801,0,.552,.551,.185,.744)
  }else{
    for(let i=0;i<6;i++){
      const y=3.747+i*.302
      p.line(0x632429,.062,[-.373,y-.195,.233],[0,y,.379],[.369,y+.196,.239])
    }
    const coat=[[.146,1.313,.877,0,-.077,.476],[.497,1.142,.882,0,-.072,.457],[2.697,.838,.656,0,0,.384],[4.673,.741,.532,0,0,.323],[5.514,.931,.539,0,0,.42],[5.69,.502,.394,0,0,.513],[6.282,1.132,.651,0,-.181,.786],[6.899,1.501,.824,0,-.352,1.126]]
    for(const [color,f] of [[lining,.946],[white,1]])form(p,color,coat.map(([y,w,r,...rest])=>[y,w*f,r*f,...rest]),{folds:11,ripple:.034})
    lettering(p,coat)
    for(let i=0;i<21;i++){
      const a=.48+i*.265
      p.ball(i%3?white:lining,1.241*Math.sin(a),.247+.117*Math.cos(3*a),.811*Math.cos(a)-.073,.245,.129,.19)
    }
  }
  for(const s of sides){
    const arm=joint(p,parts,'Shoulder',s*.632,5.409,0)
    const hand=[s*(gastino?.952:1.482),3.782,.262]
    const elbow=[s*1.042,4.619,.058]
    sweep(arm,gastino?0x4467a9:white,[[s*.474,5.467,0,.263],[s*.798,5.293,0,.283],[...elbow,gastino?.197:.344],[...mix(elbow,hand,.526),gastino?.139:.454]])
    arm.rod(skin,elbow,hand,.133,.079)
    const q=parts(arm.group('Hand',...hand))
    q.drum(glove,0,.163,0,.173,.142,.252)
    q.ball(glove,0,0,0,.161,.192,.117)
    for(let i=-2;i<=1;i++)sweep(q,glove,[[i*.057,-.083,0,.044],[i*.113,-.256,.079,.041],[i*.121,-.364+.027*i,.152,.013]])
    q.rod(glove,[-s*.076,.042,0],[-s*.236,-.108,.111],.068,.038)
  }
  const h=p.group('Head',0,6.287,.124)
  h.scale.set(.919,1.094,1)
  portrait(parts(h),gastino)
}

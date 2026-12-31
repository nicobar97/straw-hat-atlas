import {form,sweep,stance,shoe,ink,surface,sample} from './sculpt.js'
import {face} from './faces.js'
import {pi,sides} from '../shapes.js'

const skin=0xca8a69,white=0xf5f2ee,wine=0x932048,blond=0xf5dd75

function portrait(h){
  face(h,'Zoro',skin,({pen,fill})=>{
    pen(0x592f2b,.009,[[-.209,-.214],[-.144,-.273],[.082,-.279],[.194,-.228]])
    for(const s of sides){
      pen(0x805047,.013,[[s*.21,-.155],[s*.165,-.188],[s*.201,-.244]])
      pen(0x805047,.012,[[s*.021,.093],[s*.107,.182],[s*.181,.244]])
      pen(0x805047,.008,[[s*.031,.197],[s*.087,.146],[s*.142,.151]])
      for(const [color,f,z] of [[white,1,.032],[0x961935,.816,.041]]){
        fill(color,(u,t)=>[s*(.179+(u-.5)*.291*f),.034+(u-.5)*.133*f+(2*t-1)*Math.sin(pi*u)*.084*f],z)
      }
      pen(white,.012,[[s*.045,-.012],[0,.029]],.042)
    }
  })
  h.ball(blond,0,.05,-.221,.393,.386,.239)
  h.ball(blond,0,.331,-.117,.431,.265,.42)
  for(const s of sides){
    h.line(white,.014,[s*.315,.101,.368],[s*.419,.126,.112],[s*.421,.069,-.066])
    h.ball(skin,s*.392,-.008,.032,.069,.121,.055)
    h.ring(gold,s*.413,-.144,.063,.042,.011)
    h.ball(blond,s*.375,.192,-.073,.066,.188,.243)
  }
  for(let i=0;i<50;i++){
    const a=pi*i*.764,r=Math.sqrt(i/50),x=r*Math.sin(a),z=r*Math.cos(a),y=Math.sqrt(1-r*r)
    h.rod(blond,[x*.352,.349+y*.171,z*.359-.062],[x*.481,.31+y*.413,z*.491-.095],.075,0,5)
  }
}

const gold=0xe6a43b
function feathers(p){
  const colors=[0xf7b7cc,0xffcbdb,0xf6a3bd,0xec99b2]
  for(let j=0;j<7;j++)for(let i=0;i<21;i++){
    const a=1.153+i*.199+.056*Math.sin(13*i+j*3)
    const x=Math.sin(a),z=Math.cos(a),t=j/6
    const w=1.197+1.283*Math.sin(pi*(t*.827+.063))
    const y=6.607-3.681*t+.143*Math.cos(23*a+2*j)
    sweep(p,colors[(i+3*j)%4],[[x*w*.716,y-.172,z*.69-.318,.142],[x*w,y,z*.927-.273,.313],
      [x*(w+.351),y-.386,z*1.061-.257,.272],[x*(w+.622),y-.271-.684*t+.194*Math.cos(3*i),z*1.317-.257,0]],8)
  }
}

export function doflamingo(parent,{parts}){
  const [legs,p]=stance(parent,parts,3.988,1,1)
  for(const s of sides){
    const x=s*.581
    shoe(legs,parts,x,0,s,0x2d1f3a,'shoe',1.22)
    sweep(legs,skin,[[x,.214,0,.097],[s*.692,1.061,.079,.132],[s*.842,1.969,.194,.17]])
    const rows=[[1.668,.171,s*.793,.178],[1.846,.203,s*.833,.201],[2.233,.197,s*.892,.22],[3.254,.258,s*.564,.106],[3.974,.279,s*.261,0]]
    form(legs,wine,rows.map(([y,w,c,z])=>[y,w,w,c,z]))
    for(let i=0;i<8;i++){
      surface(legs,0xf1a9c8,40,4,(u,t)=>{
        const a=u*pi*2
        const [y,w,c,z]=sample(rows,(i+.436+.306*Math.sin(2*a+i)+.193*t)/8)
        return [c+(w+.008)*Math.sin(a),y,z+(w+.008)*Math.cos(a)]
      })
    }
  }
  form(legs,wine,[[3.431,.161,.143],[3.598,.459,.311],[3.769,.554,.332],[4.023,.537,.363]])
  for(let i=0;i<2;i++)legs.line(0xeaa4bf,.024,[-.372,3.669+i*.172,.26],[0,3.591+i*.178,.338],[.367,3.624+i*.19,.262])
  feathers(p)
  form(p,skin,[[3.872,.521,.365],[4.61,.511,.359],[5.304,.65,.464],[5.937,.902,.507],[6.282,.732,.366],[6.513,.246,.206],[6.766,.229,.196]])
  form(p,white,[[3.863,.693,.474,0,0,.913],[4.652,.624,.437,0,0,.836],[5.716,.948,.572,0,0,.598],[6.191,.936,.514,0,0,.541],[6.389,.538,.381,0,0,.731]])
  for(const s of sides){
    for(let i=0;i<4;i++){
      const y=4.578+i*.361,z=[.36,.414,.464,.511][i]
      p.line(0x975e49,.013,[s*.033,y+.113,z+.012],[s*.183,y,z-.007],[s*.416,y-.015,z-.074])
    }
    for(let j=0;j<3;j++)p.ball(ink,s*(.441+j*.056),6.204-j*.219,.468,.052)
  }
  p.drum(wine,0,4.004,0,.596,.591,.301).scale.z=.713
  for(let i=-2;i<=2;i++){
    const x=i*.215,z=.437-.037*i*i
    p.box(0xde842e,x,4.014,z,.177,.198,.037).rotation.y=i*.297
    for(const s of sides)p.line(ink,.012,[x-.067,4.013+s*.059,z+.048],[x+.067,4.013-s*.059,z+.048])
  }
  for(const s of sides)p.line(0x168386,.026,[0,4.037,.501],[s*.081,3.895,.531],[s*.054,3.638,.524])
  sweep(p,white,[[.821,6.057,.04,.235],[1.102,5.041,.217,.177],[.656,4.296,.413,.141]])
  p.ball(skin,.601,4.185,.447,.142,.209,.118)
  sweep(p,white,[[-.802,6.081,0,.234],[-1.126,5.013,.228,.176],[-1.293,4.913,.436,.165],[-1.461,5.689,.843,.167]])
  p.ball(wine,-1.471,5.524,.944,.057)
  p.ball(skin,-1.491,5.873,.896,.204,.259,.141)
  for(let i=0;i<5;i++){
    const x=-1.674+.088*i,y=6.192+.149*Math.sin(pi*i/4)
    sweep(p,skin,[[x,5.917,.964,.054],[x+.061*(i-2),y,.994,.044],[x+.086*(i-2),y+.061,1.087,.026]])
  }
  const h=p.group('Head',0,6.759,.403)
  h.rotation.x=.106
  h.scale.set(.834,.87,.824)
  portrait(parts(h))
}

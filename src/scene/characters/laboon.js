import {surface,sweep} from './crew/sculpt.js'
import {pi,sides} from './shapes.js'

// Project brush strokes onto the same ellipsoid as the brow.
export function laboon(p,parts){
  const hide=0x172b3d,white=0xf5f3ef,black=0x0d0c12
  const head=parts(p.group('Head',0,1.087,.359))
  surface(head,hide,96,60,(u,t)=>{
    const a=pi*(t-.5),r=Math.cos(a)
    return [r*Math.sin(2*pi*u),1.061*Math.sin(a),r*Math.cos(2*pi*u)]
  })
  sweep(p,hide,[[0,1.07,.227,.768],[0,1.026,-.314,.902,.841],[0,1.127,-1.176,.621,.534],[0,1.318,-2.066,.136]],36)
  for(const s of sides){
    sweep(p,hide,[[0,1.318,-2.01,.137],[s*.364,1.402,-2.134,.217,.105],[s*.831,1.454,-2.232,.008]])
    sweep(p,hide,[[s*.612,.893,-.128,.223,.126],[s*1.056,.627,-.21,.207,.093],[s*1.365,.539,-.451,.017]])
  }
  const point=(x,y,d)=>{
    const u=(x-184)/172,v=(191-y)/172
    return [u,v,Math.sqrt(Math.max(.001,1-u*u-(v/1.061)**2))+d]
  }
  const oval=(color,x,y,w,h,d,angle=0)=>surface(head,color,36,9,(u,t)=>{
    const a=2*pi*u,b=w*t*Math.cos(a),c=h*t*Math.sin(a)
    return point(x+b*Math.cos(angle)-c*Math.sin(angle),y+c*Math.cos(angle)+b*Math.sin(angle),d)
  })
  function stroke(color,width,d,...points){
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[a,b]=points[i]
      const n=Math.ceil(Math.hypot(a-x,b-y)/7)
      const angle=Math.atan2(b-y,a-x)
      surface(head,color,2,n,(u,t)=>{
        const offset=(u*2-1)*width
        return point(x+(a-x)*t-offset*Math.sin(angle),y+(b-y)*t+offset*Math.cos(angle),d)
      },true)
    }
  }
  const scars=[[[41,211],[76,133],[118,64],[154,38]],[[49,85],[91,49],[143,81],[273,128],[333,188]],[[35,188],[95,208],[165,241],[241,258]],[[63,169],[131,136],[191,83],[254,52],[289,49]],[[203,31],[251,50],[292,113],[312,191],[328,233]],[[217,279],[238,241],[282,192],[328,167]],[[94,258],[161,183],[227,158],[298,132],[328,139]],[[53,132],[68,207],[89,263]],[[112,44],[179,55],[254,44]],[[259,96],[275,167],[272,252]]]
  scars.forEach((path,i)=>{
    stroke(0x756775,1.64+i%3,.006,...path)
    path.slice(1,-1).forEach(([x,y],j)=>{
      stroke(0x8c7c82,1.013,.009,[x-12,y+18],[x,y],[x+11,y-13-j*2])
      stroke(0x81737a,.874,.009,[x,y],[x-11,y-17])
    })
  })
  for(const [x,y,a,b] of [[152,154,86,85],[227,142,278,78],[227,154,302,214],[203,241,94,261]]){
    stroke(white,5,.017,[x,y],[a,b])
    for(const s of sides)oval(white,a+s*8,y>b?b-5:b+4,9,16,.021,s*.557)
  }
  oval(white,212,206,36,69,.024,.319)
  oval(white,182,135,63,49,.027,.175)
  oval(black,141,151,26,34,.033,.68)
  oval(black,227,126,31,17,.033,-.555)
  oval(black,185,148,6,7,.034)
  stroke(black,1.21,.038,[169,182],[212,183],[244,163],[251,146])
  stroke(black,1.17,.038,[177,201],[211,221],[243,227])
  stroke(black,1.18,.038,[178,199],[224,192],[255,172])
  for(let i=0;i<4;i++)stroke(black,1.12,.039,[182+i*21,179-3*i*i],[186+i*22,205+7*i])
  surface(head,0xe4ac36,28,12,(u,t)=>{
    const a=pi*u
    return point(186+52*Math.cos(a)*t,102-39*Math.sin(a)*t,.041)
  },true)
  stroke(0x9b2623,6,.046,[139,97],[187,96],[232,93])
  stroke(0xe1aa39,3,.049,[102,104],[166,104],[224,106],[298,113])
  for(const s of sides){
    oval(white,184+s*137,280,7.11,21,.011,s*.326)
    oval(black,184+s*137,280,4.33,16,.018,s*.326)
  }
  oval(0x452736,184,329,96,16,.012)
  for(let i=-6;i<=6;i++){
    const x=184+i*14,y=335-i*i*.12
    surface(head,white,5,4,(u,t)=>point(x+(u-.5)*13*t,y-11+11*t,.022),true)
  }
}

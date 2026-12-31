import {chartPoint,chartTilt,W,H,reverseMountain} from './chart.js'
import {journey} from './places.js'

// Intermediate dots from XADS181, indexed by arrival. Keep the two
// crossings of the sea train and the two visits to Sabaody distinct.
const bends={
  1:[[3570,417],[3532,398],[3514,335],[3480,345]],
  2:[[3438,371],[3398,391],[3310,424],[3252,442]],
  3:[[3199,465],[3181,486],[3151,496]],
  4:[[3068,516],[3023,526],[2970,526],[2932,519]],
  5:[[2899,504],[2881,538],[2879,591]],
  6:[[2818,650],[2770,610],[2704,579],[2600,548],[2568,535],[2548,509],[2554,477],[2572,465]],
  7:[[2569,470],[2509,476],[2462,514],[2420,576],[2322,625],[2285,654]],
  8:[[2224,711],[2180,721],[2144,733],reverseMountain.inlet],
  9:[reverseMountain.outlet],
  10:[[2301,1060],[2328,1040]],
  11:[[2364,986],[2412,971]],
  12:[[2492,959],[2540,961]],
  13:[[2629,953],[2689,967],[2748,974],[2781,973]],
  14:[[2844,986],[2876,991],[2930,986],[2957,1009]],
  15:[[3000,1032],[3024,1053],[3042,1054],[3070,1041]],
  16:[[3113,1014],[3153,1055]],
  17:[[3261,1091],[3310,1040],[3390,1026],[3424,1042]],
  18:[[3532,1107],[3605,1133]],
  19:[[3625,1124],[3563,1102],[3510,1094]],
  20:[[3526,1066],[3580,1056],[3620,1045]],
  21:[[3692,1037],[3753,1049],[3800,1046],[3837,1059]],
  22:[[3816,1124],[3736,1191]],
  23:[[3707,1253],[3742,1245]],
  24:[[3822,1219],[3860,1192]],
  25:[[3910,1144],[3883,1258],[3846,1272],[3726,1278],[3654,1261],[3621,1224]],
  26:[[3635,1226],[3661,1235],[3628,1154],[3637,1122],[3670,1102],[3741,1086],[3826,1079]],
  27:[[3940,1066]],
  28:[[4096,1057],[144,1040],[175,1047],[211,1076]],
  29:[[311,1131],[366,1123],[423,1115],[491,1100],[541,1102],[595,1109]],
  30:[[685,1112],[768,1126],[847,1125],[952,1121]],
  31:[[1052,1092],[1043,1066],[1013,1040],[977,1027],[935,1021]],
  32:[[963,1011],[985,1031],[1043,1039],[1095,1033],[1156,1007],[1198,970],[1234,937]],
  33:[[1287,941],[1306,988]],
  34:[[1368,1041],[1408,1015],[1448,1006]]
}

// Parameterize by distance so a long straight and a cluster of bends
// have the same sailing speed. Unwrap the Fish-Man Island crossing.
export function course(from,to){
  const id=Math.max(from.id,to.id)
  const via=Math.abs(from.id-to.id)===1?bends[id]:[]
  const points=(via??[]).map(([x,y])=>chartPoint(x,y))
  if(from.id>to.id)points.reverse()
  const path=[from,...points,to]
  // Round the two rail bends so the front and rear axles stay on the
  // same track. Never apply this to the sea return from Enies Lobby.
  if(id===18&&points.length)return through(roundBends(path))
  return through(path)
}
function roundBends(points){
  const rail=[points[0]]
  for(let i=1;i<points.length-1;i++){
    const a=points[i-1],b=points[i],c=points[i+1]
    const fraction=p=>Math.min(.4,18/Math.hypot(p.x-b.x,p.y-b.y))
    for(let j=0;j<=12;j++){
      const t=j/12,left=fraction(a)*(1-t)**2,right=fraction(c)*t*t
      rail.push({x:b.x+(a.x-b.x)*left+(c.x-b.x)*right,y:b.y+(a.y-b.y)*left+(c.y-b.y)*right})
    }
  }
  return [...rail,points.at(-1)]
}

function through([from,...points]){
  const stops=[{x:from.x,y:from.y,d:0}]
  for(const p of points){
    const a=stops.at(-1),dx=p.x-a.x
    const x=p.x-W*Math.round(dx/W)
    const length=Math.hypot(x-a.x,p.y-a.y)
    if(length)stops.push({x,y:p.y,d:a.d+length})
  }
  const length=stops.at(-1).d
  function at(t){
    if(t<=0||!length)return stops[0]
    if(t>=1)return stops.at(-1)
    const i=stops.findIndex(p=>p.d>=length*t)
    const a=stops[i-1],b=stops[i],f=(length*t-a.d)/(b.d-a.d)
    return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f}
  }
  return {length,at}
}
export const legs=journey.map((p,i)=>i?course(journey[i-1],p):null)
export const knockUp=chartPoint(...bends[15][1])

// The government line, Shift Station and the commercial branches on
// XADS181’s chart. Rocketman and both projections use the same centerline.
export const shiftStation=chartPoint(3413,1119)
const poplar=chartPoint(3497,1163)
export const railway=[
  legs[18],
  through([journey[17],shiftStation,chartPoint(3358,1067)]),
  through([shiftStation,chartPoint(3381,1180)]),
  through([shiftStation,poplar,journey[17]]),
  through(roundBends([poplar,chartPoint(3574,1159),journey[18]]))
]
const railOffset=(port,width)=>(width(port)+14)/legs[18].length

// Berths in the island model's local east/south axes. Enter the southern
// edge of the protective bubble and tie up beside Zunesha's west foreleg.
export const shipBerths={
  // Dock 1 opens west. Approach from north of the Shift Station branch.
  17:[-1.42,-.24,-1.32],
  27:[0,.961,0],
  30:[-.49,.718,-.19]
}

function joined(a,b){
  const length=a.length+b.length,split=a.length/length
  return {length,first:a,second:b,at:t=>t<split?a.at(t/split):b.at((t-split)/(1-split))}
}

// Chart bends were drawn to island centers. At deck scale, join the open
// water part to each berth along the short arc around its coastline.
export function anchorage(port,width,globe=true){
  if(shipBerths[port.id]){
    const [east,south]=shipBerths[port.id],r=width(port)
    if(!globe)return {x:port.x+east*r,y:port.y+south*r*Math.sin(chartTilt),id:port.id}
    // Invert the island's tangent frame at the waterline. The atlas
    // measures model widths on a sphere of radius 536, not in degrees.
    const lat=port.y*Math.PI/H,u=east*r/536,v=south*r/536
    const normal=Math.sqrt(1-u*u-v*v)
    const x=port.x+Math.atan2(u,normal*Math.cos(lat)-v*Math.sin(lat))*W/(2*Math.PI)
    const y=Math.asin(normal*Math.sin(lat)+v*Math.cos(lat))*H/Math.PI
    return {x,y,id:port.id}
  }
  if(port.id===18){
    const train=legs[18]
    const offset=railOffset(port,width)
    return {...train.at(1-offset),id:port.id}
  }
  // The tracking camera looks north. Berth in front of tall buildings.
  const west=[0,13,21,25,26].includes(port.id)
  const south=[3,4,7,9,22,23,24,28].includes(port.id)
  const angle=port.id===19?-.38:south?Math.PI/2:west?Math.PI-.52:.52
  const distance=width(port)+18
  return {x:port.x+distance*Math.cos(angle)/Math.cos(port.y*Math.PI/H),
    y:port.y+distance*Math.sin(angle),id:port.id}
}
export function sailingCourse(from,to,width,river=null,globe=true){
  const start=anchorage(from,width,globe),end=anchorage(to,width,globe)
  if(from.id===26&&to.id===27){
    // Drop beneath the surface before the western cliff. Stay clear of
    // the roots at Sabaody and follow the southern lip of the reef.
    const mouth={x:from.x+34,y:from.y+34}
    return joined(through(roundBends([start,{x:from.x-17,y:from.y+48},
      {x:from.x+12,y:from.y+47},mouth])),through(roundBends([mouth,
      {x:to.x-58,y:to.y+20},{x:to.x-38,y:end.y-8},{x:to.x-23,y:end.y},end])))
  }
  if(from.id===27&&to.id===28){
    // The New World side of the tunnel lies beyond the chart seam.
    // Keep x continuous until the ship is safely east of the cliffs.
    const mouth=chartPoint(4096+178,1056)
    const tunnel=through(roundBends([start,{x:from.x+26,y:start.y},
      {x:from.x+59,y:from.y+2},chartPoint(4096,1057),chartPoint(4096+143,1040),
      {x:mouth.x-7,y:mouth.y-11},mouth]))
    const x=to.x+W
    const sea=through(roundBends([mouth,{x:x-63,y:to.y-55},{x:x-53,y:to.y-13},
      {x:x-48,y:to.y+33},{x:x-27,y:end.y},{x:end.x+W,y:end.y}]))
    return joined(tunnel,sea)
  }
  if(from.id===29&&to.id===30){
    return through(roundBends([start,...bends[30].slice(1).map(pair=>chartPoint(...pair)),
      {x:to.x-44,y:to.y+10},{x:to.x-31,y:end.y-2},end]))
  }
  if(from.id===30&&to.id===31){
    // Round the legs to the west without crossing the trunk or the town.
    return through(roundBends([start,{x:from.x-31,y:from.y+22},
      {x:from.x-37,y:from.y+5},{x:from.x-33,y:from.y-23},
      {x:from.x-19,y:from.y-42},...bends[31].slice(1,4).map(pair=>chartPoint(...pair)),end]))
  }
  if(river&&from.id===7&&to.id===8){
    // Leave room between the headland and the ship until the entry gates.
    const mouth=river.at(0)
    const turns=bends[8].map(p=>chartPoint(...p)).filter(p=>p.y>start.y&&p.y<mouth.y-45)
    return through(roundBends([start,...turns,{x:mouth.x+19,y:mouth.y-28},mouth]))
  }
  if(river&&from.id===8&&to.id===9){
    // Twin Cape is right against the outlet on paper. Round its west
    // shore before turning toward the lighthouse, in both projections.
    const outlet=river.at(1)
    const corner={x:Math.min(to.x-width(to)-8,outlet.x+24),y:end.y-10}
    return through(roundBends([outlet,corner,end]))
  }
  if(from.id===17&&to.id===18){
    const line=legs[18]
    const a=railOffset(from,width),b=1-railOffset(to,width)
    return {length:line.length*(b-a),at:t=>line.at(a+t*(b-a))}
  }
  if(from.id===14&&to.id===15){
    // Arrive above the offshore geyser, then cross the White Sea. Avoid
    // doubling back to Jaya between the rise and the eastward crossing.
    const cloud=through([knockUp,chartPoint(3042,1054),chartPoint(3070,1064),chartPoint(3109,1057),end])
    const sea=through([start,knockUp])
    const length=sea.length+cloud.length,split=sea.length/length
    return {length,sea,cloud,at:t=>t<split?sea.at(t/split):cloud.at((t-split)/(1-split))}
  }
  if(from.id===16&&to.id===17){
    // Dock 1 lies outside the usual coastal arc. Turn into the berth
    // directly so the Merry does not double back at the end of the leg.
    const yaw=shipBerths[17][2]
    const lead={x:end.x-24*Math.cos(yaw),y:end.y+24*Math.sin(yaw)}
    return through(roundBends([start,...bends[17].slice(0,-1).map(pair=>chartPoint(...pair)),lead,end]))
  }
  const line=course(from,to)
  const count=Math.ceil(line.length/4)
  const points=Array.from({length:count+1},(_,i)=>line.at(i/count))
  function approach(port,berth){
    const cos=Math.cos(port.y*Math.PI/H)
    const radius=width(port)+12
    const dx=p=>(p.x-port.x-W*Math.round((p.x-port.x)/W))*cos
    const edge=points.findIndex(p=>Math.hypot(dx(p),p.y-port.y)>=radius)
    if(edge<0)return false
    points.splice(0,edge)
    const angle=p=>Math.atan2(p.y-port.y,dx(p))
    const a=angle(berth),delta=angle(points[0])-a
    const turn=Math.atan2(Math.sin(delta),Math.cos(delta))
    const n=Math.ceil(Math.abs(turn)/.18)
    const arc=Array.from({length:n},(_,i)=>{
      const theta=a+turn*i/n
      return {x:port.x+radius*Math.cos(theta)/cos,y:port.y+radius*Math.sin(theta)}
    })
    points.unshift(berth,...arc)
    return true
  }
  if(!approach(from,start))return through([start,end])
  points.reverse()
  if(!approach(to,end))return through([start,end])
  return through(points.reverse())
}

// Follow the forward tangent in the ship’s local horizontal plane. Use
// a finite lookahead to keep the bow steady around closely spaced bends.
export function sailingHeading(path,t,globe){
  const step=Math.min(.09,8/path.length)
  const a=path.at(Math.max(0,t-step)),b=path.at(Math.min(1,t+step))
  const dx=(b.x-a.x)*(globe?Math.cos(a.y*Math.PI/H)*2*H/W:1)
  return {yaw:Math.atan2(a.y-b.y,dx),pitch:0,tilt:globe?.78:1.02}
}

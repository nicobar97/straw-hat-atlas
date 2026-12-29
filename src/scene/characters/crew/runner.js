import {emit} from '../effects.js'
import {limb,shoe,sweep,sample} from './sculpt.js'

const thigh=1.37,shin=1.52
// Ankle height, forward distance and sole pitch. Both sides sample this
// same closed path half a cycle apart. Positive Z is forward.
const stride=[
  [1.32,1.81,-.32],[.696,1.61,-.19],[.258,1.035,-.035],
  [.239,.315,0],[.263,-.43,.052],[.59,-1.322,.666],
  [1.19,-1.978,1.19],[1.68,-1.853,1.61],[1.739,-1.081,1.466],
  [1.48,-.241,.939],[1.336,.538,.58],[1.282,1.264,.078]
]
const path=[stride.at(-1),...stride,stride[0],stride[1]]
export const bounce=t=>.139*Math.cos(4*Math.PI*t)
export function runningPose(t){
  const [height,z,pitch]=sample(path,(1+(t%1)*stride.length)/(path.length-1))
  const down=3.89*.765+bounce(t)-bounce(0)-height
  const bend=Math.acos(Math.max(-1,Math.min(1,(down*down+z*z-thigh*thigh-shin*shin)/(2*thigh*shin))))
  const hip=Math.atan2(-z,down)-Math.atan2(shin*Math.sin(bend),thigh+shin*Math.cos(bend))
  return [hip,bend,pitch-hip-bend]
}

export function runningLeg(p,parts,s,skin,cloth,ratio){
  // Cancel the standing figure's non-uniform leg scale before rotating bones.
  const socket=p.group('Hip socket',s*.218,3.89,0)
  socket.scale.set(1/1.116,1/ratio,1/1.116)
  const upper=parts(socket).group('Running thigh')
  const q=parts(upper),joint=[0,-thigh,0]
  limb(q,cloth,[0,0,0],joint,[[0,.274],[.19,.364],[.62,.347],[.85,.381],[1,.246]])
  limb(q,'white',[0,0,0],joint,[[.821,.374],[.878,.409],[.959,.38],[1,.18]])
  for(let i=0;i<18;i++){
    const a=2*Math.PI*i/18
    q.ball('white',.359*Math.sin(a),-thigh*.916,.359*Math.cos(a),.076,.105,.082)
  }
  q.ball(skin,...joint,.179)
  const lower=q.group('Running shin',...joint),f=parts(lower)
  limb(f,skin,[0,0,0],[0,-shin,0],[[0,.173],[.27,.185],[.63,.133],[.91,.105],[1,.128]])
  const ankle=f.group('Running ankle',0,-shin,0)
  const sandal=shoe(parts(ankle),parts,0,0,s,skin,'sandal',1.17)
  sandal.position.y=-.237
  const pose=runningPose(s<0?.5:0)
  upper.rotation.x=pose[0]
  lower.rotation.x=pose[1]
  ankle.rotation.x=pose[2]
}

export function runTrail(p,parts){
  const trail=parts(p.group('Road dust'))
  for(let i=0;i<11;i++){
    const distance=.57+i*.231
    emit(trail,'dust',.18*Math.cos(i*2.39),.068,-distance,.104+i*.024,.35,0xb6cbe8,0xfdfbff,[0,.25+i*.042,-.78])
  }
  // The strokes turn in the sagittal plane behind the runner. Nothing on
  // this frame inherits a joint rotation or the body's vertical bounce.
  const wheel=parts(p.group('Speed trails',-.48,1.714,0))
  for(let i=0;i<9;i++){
    const r=1.31+i*.047
    const arc=Array.from({length:11},(_,j)=>{
      const a=i*2.39996+j*(.136+.031*(i%3))
      return [0,r*Math.sin(a),r*Math.cos(a),.023*Math.sin(j*Math.PI/10)]
    })
    sweep(wheel,i%3?0xfffeff:0xc2e9ff,arc,7)
  }
}

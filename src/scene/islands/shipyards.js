import {railway} from '../../data/course.js'
import {pi,wood,chalk,blue,ink,gold,tile} from './palette.js'

const sides=[-1,1],copper=0x9e542d,iron=0x505568,glass=0x6abbd3

// Use the first section of track as the station's long axis. Tracks and
// wheels stay in the shared rail mesh. The pier sits below the sleepers.
export function blueStation({parts,detail,box,ball,bend,drum,beam}){
  const first=railway[0],a=first.at(0),b=first.at(.01)
  const angle=-Math.atan2(b.y-a.y,b.x-a.x)
  const start=parts.length
  box(1.032,-.006,0,.382,.031,.416,wood)
  for(const d of sides){
    box(1.03,.044,d*.154,.424,.058,.094,0xd4a362)
    box(1.03,.081,d*.154,.432,.019,.106,chalk)
    for(const x of [.902,1.027,1.152]){
      drum(x,-.06,d*.182,.016,.147,wood)
      box(x,.232,d*.124,.028,.328,.026,chalk)
      box(x,.374,d*.124,.042,.033,.042,blue)
      if(detail)beam([x,.312,d*.124],[x+.062,.398,d*.124],.006,ink)
    }
    box(1.01,.389,d*.129,.376,.029,.035,blue)
    box(.917,.217,d*.181,.187,.245,.086,0xffd69a)
    box(.917,.342,d*.181,.201,.026,.097,chalk)
    if(detail)for(let j=0;j<4;j++)box(.854+j*.042,.239,d*.225,.019,.107,.009,ink)
  }
  // Barrel vault in longitudinal panes with white arched ribs.
  const profile=t=>[.398+.118*Math.sin(t),.13*Math.cos(t)]
  for(let i=0;i<10;i++){
    const [y,z]=profile((i+.5)*pi/10)
    box(1.018,y,z,.335,.014,.043,i%2?glass:0x418ec1,0,0,(i+.5)*pi/10)
  }
  for(const x of detail?[.851,.936,1.021,1.106,1.191]:[.851,1.191]){
    bend(Array.from({length:11},(_,i)=>[x,...profile(i*pi/10)]),.012,chalk)
  }
  // Keep the hanging clock clear of the smokestack.
  ball(1.193,.46,0,.016,.048,.048,ink)
  ball(1.199,.46,0,.015,.04,.04,chalk)
  if(detail){
    beam([1.216,.46,0],[1.216,.49,0],.004,ink)
    beam([1.216,.46,0],[1.216,.45,.019],.004,ink)
  }
  for(const part of parts.slice(start))part.rotateY(angle)
}

// Broken hulls, stacked timber and a salvage crane on a low spur behind
// the city. Face the workshop out to sea, away from the tiered fountain.
export function scrapIsland({detail,isle,box,ball,beam,bend,drum,gable,rim}){
  isle(-.21,-.941,.283,.108,0xba8d59,0x836955)
  const x=-.177,z=-.966
  box(x,.197,z,.208,.18,.142,0xdd8a57)
  gable(x,.284,z,.221,.095,.152,0xecc270,0x268b98)
  box(x,.177,z-.075,.095,.129,.013,ink)
  for(const d of sides){
    box(x+d*.08,.208,z-.076,.04,.059,.011,glass)
    beam([x+d*.112,.28,z-.089],[x,.38,z-.089],.01,chalk)
  }
  rim(x,.302,z-.095,.035,.01,gold,true)
  drum(x+.071,.207,z,.022,.19,iron)
  drum(x+.071,.396,z,.03,.021,copper)
  for(const d of sides){
    const u=-.368+d*.024
    beam([u,.12,-.895],[u,.413,-.958],.011,copper)
    beam([u,.38,-.948],[u+.073,.447,-1.099],.011,copper)
    if(detail)beam([u,.259,-.929],[u+.068,.444,-1.095],.006,iron)
  }
  beam([-.327,.437,-1.088],[-.258,.459,-1.135],.015,copper)
  beam([-.258,.459,-1.135],[-.258,.213,-1.135],.004,ink)
  ball(-.258,.204,-1.135,.02,.02,.02,iron)
  for(let i=0;i<4;i++){
    const x=-.378+.021*i
    bend([[x-.028,.188,-1.072],[x-.027,.133,-1.015],[x-.018,.121,-.966],[x+.01,.215,-.938]],.009,wood)
    if(detail)box(-.016,.134+i*.019,-.896,.081,.017,.024,i%2?wood:0xd59962,1.2+i*.096)
  }
  if(detail){
    for(let i=0;i<8;i++){
      const u=-.127+i*.021
      drum(u,.114,-1.082,.013,.024+i%3*.01,i%2?iron:tile,.013,8)
    }
    box(x,.258,z-.089,.118,.023,.016,tile)
  }
}

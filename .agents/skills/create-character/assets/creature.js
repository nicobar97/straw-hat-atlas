// ATLAS_STUDY — neutral quadruped. Rebuild the species silhouette, anatomy,
// markings and signature accessories before removing the review marker.
import {sides,shade} from '../shapes.js'
import {sweep,limb,ink} from '../crew/sculpt.js'

const fur=0xc3854a,cream=0xffe6be
export default function build(p,parts){
  // Head toward +Z, rump toward -Z. Set fore and hind pivots independently.
  p.ball(fur,0,.982,-.143,.584,.592,1.049)
  p.ball(cream,0,.818,.171,.484,.445,.806)
  for(const s of sides){
    for(const z of [-.775,.397]){
      const x=s*.369,legZ=z+s*.057
      const knee=[x,.482,legZ+(z<0?-.112:.031)]
      p.ball(fur,x,.893,legZ,.231,.445,.292)
      p.ball(fur,...knee,.137)
      limb(p,fur,[x,.856,legZ],knee,[[0,.221],[.59,.195],[1,.13]])
      sweep(p,fur,[[...knee,.132],[x,.31,legZ,.128],[x,.15,legZ,.142]])
      p.ball(cream,x,.134,legZ+.059,.166,.134,.234)
      for(let j=-1;j<=1;j++)p.ball(cream,x+.083*j,.088,legZ+.229,.065,.072,.097)
    }
  }
  sweep(p,fur,[[0,.994,-.914,.143],[.27,1.119,-1.301,.144],[.592,1.569,-1.354,.124],[.738,1.657,-1.197,.004]])
  p.ball(fur,0,1.278,.57,.427,.544,.404)
  const head=p.group('Portrait',0,1.578,.854)
  head.rotation.z=-.064
  const q=parts(head)
  q.ball(fur,0,0,0,.582,.549,.527)
  for(const s of sides){
    q.ball(fur,s*.413,.28,-.056,.203,.301,.145).rotation.z=-s*.474
    q.ball(shade(fur,.4),s*.445,.348,.046,.128,.187,.055).rotation.z=-s*.474
    q.ball(ink,s*.223,.01,.478,.071,.104,.049)
    q.ball('white',s*.223-.016,.043,.522,.019)
    q.ball(cream,s*.097,-.197,.425,.204,.161,.191)
    q.line(ink,.009,[0,-.179,.599],[s*.079,-.219,.618],[s*.15,-.186,.614])
  }
  q.ball(ink,0,-.136,.604,.102,.069,.056)
}

import {around,sides} from '../shapes.js'
import {sweep,brass,ink} from './sculpt.js'

export function portrait(p,{name,look,hair,skin,costume}){
  const {drum,rod,ball,box}=p
  if(name==='Mr. 9'){
    const r=look?.472:.371
    drum(brass,0,.751,0,r,r*.818,.241)
    around(8,(x,z)=>{
      rod(brass,[x*r*.925,.823,z*r*.925],[x*r*1.218,1.161,z*r*1.218],.109,.023)
      ball(brass,x*r*1.218,1.161,z*r*1.218,.045)
      const gem=box('navy',x*r*.95,.764,z*r*.95,.088,.088,.038)
      gem.rotation.order='YXZ'
      gem.rotation.y=Math.atan2(x,z)
      gem.rotation.z=Math.PI/4
    })
    if(look)for(const s of sides)for(let j=0;j<3;j++)
      sweep(p,hair,[[s*.416,.213-j*.197,.09,.247],[s*.749,.023-j*.181,.061,.219],[s*1.042,.059-j*.169,.011,.116],[s*(1.189-j*.087),.364-j*.218,0,0]])
  }
}

export function clothing(p,{name,look},radius){
  if(name==='Mr. 9'&&look){
    around(18,(x,z)=>p.ball('pink',x*.375,.927,z*.324,.155,.171,.143))
    sweep(p,'pink',[[.23,.883,.362,.137],[.156,.681,.466,.142],[.091,.329,.381,.137],[.176,-.04,.399,.146]])
  }
}

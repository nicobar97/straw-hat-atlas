import {face} from './faces.js'
import {ink} from './sculpt.js'
import {sides,shade} from '../shapes.js'

// Hair, earrings and hats use the older head coordinates. Keep the projected
// features together under a single transform inside that accessory frame.
export function castFace(p,d){
  const {parts,has,slim,build,skin,hair}=d
  const young=build==='kid'||build==='tiny',elder=build==='elder'
  const stern=has('stern sword armor open scarEye')&&!has('grin')&&!young
  const wide=build==='round'||build==='giant'
  const g=p.group('Portrait',0,-.018,.021)
  g.scale.set(wide?1.716:1.602,young?1.389:1.479,1.493)
  const q=parts(g)
  face(q,slim?'Robin':young?'Luffy':'Zoro',skin,({pen,oval,fill,mouth})=>{
    const fold=shade(skin,.52)
    for(const s of sides){
      const h=young?.079:slim?.062:elder?.029:stern?.032:.045
      const x=s*.175,y=-.031,tilt=stern?.073:slim?.028:.011
      const lid=(u,t)=>[s*(.061+.228*u),y+tilt*(u-.5)+Math.sin(Math.PI*u)*h*t]
      if(has('blind')||has('scarEye eyePatch')&&s===1){
        pen(ink,.009,[0,.51,1].map(u=>lid(u,-.162)))
        if(has('eyePatch'))oval(ink,x,y,.113,.108,.021)
      }else{
        fill('white',(u,t)=>lid(u,t*2-1),.01)
        oval(ink,x,y,h*.654,h*.939,.013)
        oval(slim?'brown':shade(hair,.66),x,y,h*.472,h*.77,.016)
        oval(ink,x,y,h*.342,h*.631,.018)
        oval('white',x-.009,y+.011,h*.154,h*.148,.021)
        pen(ink,slim?.012:.008,[0,.27,.54,.79,1].map(u=>lid(u,1)),.017)
        pen(fold,.004,[0,.33,.67,1].map(u=>lid(u,-1)),.013)
        if(slim||has('lashes'))for(let j=0;j<3;j++){
          const [a,b]=lid(.727+.091*j,1)
          pen(ink,.005,[[a,b],[a+s*.034,b+.03]])
        }
      }
      pen(shade(hair,.427),slim?.009:.015,[[s*.063,stern?.018:.078],[s*.194,.114],[s*.302,.096]])
      if(elder)for(let j=0;j<2;j++)pen(fold,.004,[[s*.129,-.097-j*.027],[s*.234,-.107-j*.019],[s*.301,-.067-j*.014]])
      if(has('blush'))oval('rose',s*.237,-.161,.046,.017,.007)
      if(has('freckles'))for(let j=0;j<3;j++)oval('brown',s*(.164+j*.043),-.158+.027*(j%2),.009,.008)
    }
    const smile=has('grin shark teeth vampire')
    if(smile){
      const arc=(u,t)=>{
        const x=u*2-1
        return [x*.228,mouth+.043+.066*x*x+t*(1-x*x)]
      }
      fill(ink,(u,t)=>arc(u,.122*t-.064))
      fill('white',(u,t)=>arc(u,.089*t-.046),.014)
      if(has('teeth vampire shark'))for(let j=1;j<10;j++)
        pen(ink,.004,[arc(j*.1,-.047),arc(j*.1+.034,.042)],.019)
    }else{
      const k=has('smile sly')?.041:stern?-.012:.012
      if(has('lips')||slim)oval('rose',0,mouth,.092,.017,.008)
      pen(ink,.006,[[-.128,mouth+k],[0,mouth],[.128,mouth+k]])
    }
  })
}

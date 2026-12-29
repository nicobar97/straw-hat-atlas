import {face} from './faces.js'
import {ink,sweep} from './sculpt.js'
import {sides,shade} from '../shapes.js'

export function emperorPortrait(p,d){
  const {name,skin,parts,hair}=d
  const red=name==='Shanks',clown=name==='Buggy',teach=name==='Marshall D. Teach'
  const mom=name==='Charlotte Linlin',white=name==='Edward Newgate',kaido=name==='Kaido'
  if(red||kaido)p.ball(hair,0,.423,-.025,.704,.506,.681)
  if(white)p.ball('black',0,.493,0,.712,.433,.688)
  if(mom||teach)for(const s of sides)for(let i=0;i<5;i++)
    p.ball(hair,s*(.622+.13*Math.sin(i*.8)),.31-i*.195,-.139,.218,.243,.336)
  if(teach||clown||mom){
    const trim=clown?'blue':mom?'rose':'red'
    for(const s of sides){
      p.line(trim,.035,[s*.18,.68,.746],[s*.462,.73,.752],[s*.793,.834,.671])
      if(teach){
        p.ball('white',s*.257,.706,.771,.105,.104,.047)
        for(const i of sides)p.ball(ink,s*.257+i*.041,.716,.812,.026)
      }
    }
  }
  const g=p.group('Portrait',0,-.045,.04)
  g.scale.setScalar(1.59)
  const q=parts(g)
  const lipstick=0xbc193d
  face(q,'Zoro',skin,({pen,oval,fill,eyeLine,noseBase,mouth})=>{
    if(red)for(let i=0;i<3;i++){
      const x=.106+i*.044
      pen(0x9e4236,.009,[[x+.068,.209-i*.018],[x,.01],[x-.048,-.187+i*.017]],.004)
    }
    for(const s of sides){
      const x=s*.175,y=eyeLine-.046
      const h=clown?.065:mom?.054:teach?.045:.033
      const arc=(u,t)=>[s*(.064+.225*u),y+.075*(u-.5)+Math.sin(Math.PI*u)*h*t]
      if(mom||clown)oval(mom?0x852456:0x256fa6,x,y+.019,.128,.09,.005)
      fill('white',(u,t)=>arc(u,t*2-1),.01)
      oval(ink,x,y,h*.51,h*.89,.014)
      oval(mom?'rose':kaido?'gold':'brown',x,y,h*.35,h*.65,.017)
      oval(ink,x,y,h*.21,h*.51,.02)
      oval('white',x-.006,y+.009,.005,.006,.023)
      pen(ink,.009,[0,.3,.65,1].map(u=>arc(u,1)),.016)
      pen(ink,.004,[0,.4,.7,1].map(u=>arc(u,-1)),.014)
      pen(red?hair:ink,kaido?.029:.018,[[s*.042,.031],[s*.14,.075],[s*.264,.127],[s*.324,.106]])
      if(mom)for(let i=0;i<4;i++)pen(ink,.007,[[s*(.21+i*.024),.055],[s*(.232+i*.026),.105]])
      if(white||kaido||teach)for(let i=0;i<2;i++)
        pen(shade(skin),.005,[[s*.131,-.073-i*.027],[s*.23,-.09-i*.026],[s*.305,-.051-i*.019]])
      pen(shade(skin),.005,[[s*.018,noseBase],[s*.048,noseBase+.01]])
      if(red)for(let i=0;i<12;i++){
        const a=.024+i*.018,b=-.433+a*a*1.72
        pen(ink,.003,[[s*a,b],[s*(a+.009),b+.024]])
      }
    }
    d.marks?.({pen,oval,fill,eyeLine})
    if(clown||teach||mom||d.has?.('grin')){
      const smile=(u,t)=>{
        const x=2*u-1
        return [.272*x,mouth+.051+.1*x*x+(1-x*x)*t]
      }
      fill(clown||mom?lipstick:ink,(u,t)=>smile(u,t*.174-.096),.012)
      fill(ink,(u,t)=>smile(u,t*.135-.076),.016)
      fill('white',(u,t)=>smile(u,t*.069-.021),.021)
      for(let i=-3;i<=3;i++){
        const u=.5+i*.115
        pen(ink,teach&&(i===-2||i===1)?.027:.002,[smile(u,-.023),smile(u,.05)],.025)
      }
    }else pen(ink,.006,[[-.151,mouth+.022],[0,mouth],[.143,mouth+(red?.037:.012)]])
  })
  if(clown)q.ball('red',0,-.156,.473,.112)
  for(const s of sides){
    q.ball(skin,s*.392,-.072,0,.068,.107,.068)
    q.ball(shade(skin),s*.409,-.068,.046,.032,.066,.027)
    if(mom||teach)q.ring('gold',s*.412,-.195,.044,.061,.012)
    if(white)sweep(q,'white',[[0,-.269,.411,.043],[s*.241,-.251,.415,.066],[s*.514,-.146,.372,.042],[s*.744,.113,.309,0]])
    if(kaido)sweep(q,ink,[[0,-.258,.409,.022],[s*.251,-.269,.406,.041],[s*.41,-.412,.36,.027],[s*.565,-.897,.28,0]])
    if(red)for(let i=0;i<3;i++)sweep(q,hair,[[s*.034,.366,.269,.038],[s*(.176+i*.045),.277,.328,.052],[s*(.29+i*.028),.137,.269,.029],[s*(.278+i*.035),-.047+i*.032,.282,0]])
    if(teach||kaido)for(let i=0;i<6;i++){
      const x=s*(i+.5)*.064
      sweep(q,ink,[[x,-.406+x*x*1.19,.259-x*x,.081],[x,-.511+x*x,.297-x*x,.077],[x*1.14,-.793+x*x*2+.06*(i%2),.341-x*x,0]])
    }
  }
}

import {face} from './faces.js'
import {ink,sweep} from './sculpt.js'
import {sides,shade} from '../shapes.js'

export function emperorPortrait(p,d){
  const {name,skin,parts,hair}=d
  const agent=d.basePose&&name==='Rob Lucci'
  const red=name==='Shanks',clown=name==='Buggy',teach=name==='Marshall D. Teach'
  const mom=name==='Charlotte Linlin',white=name==='Edward Newgate',kaido=name==='Kaido'
  if(red||kaido)p.ball(hair,0,.423,-.025,.704,.506,.681)
  if(white)p.ball('black',0,.493,0,.712,.433,.688)
  if(mom||teach)for(const s of sides)for(let i=0;i<5;i++)
    p.ball(hair,s*(.622+.13*Math.sin(i*.8)),.31-i*.195,-.139,.218,.243,.336)
  if(teach||mom){
    const trim=mom?'rose':'red'
    for(const s of sides){
      p.line(trim,.035,[s*.18,.68,.746],[s*.462,.73,.752],[s*.793,.834,.671])
      if(teach){
        p.ball('white',s*.257,.706,.771,.105,.104,.047)
        for(const i of sides)p.ball(ink,s*.257+i*.041,.716,.812,.026)
      }
    }
  }
  const g=p.group('Portrait',0,-.045,.04)
  const senior=['Monkey D. Garp','Silvers Rayleigh','Benn Beckman','Sengoku','Issho','Sakazuki','Borsalino','Gol D. Roger','Dr. Vegapunk'].includes(name)
  const relaxed=['Kuzan','Marco','Borsalino'].includes(name)
  const koby=name==='Koby',young=koby||name==='Sabo'
  const broad=teach||kaido||white||mom||['Bartholomew Kuma','Arlong','Monkey D. Garp','Lucky Roux','Sakazuki'].includes(name)
  g.scale.set(broad?1.716:young?1.524:1.59,relaxed?1.711:young?1.494:1.59,1.59)
  const q=parts(g)
  const lipstick=0xbc193d
  face(q,'Zoro',skin,({pen,oval,fill,eyeLine,noseBase,mouth})=>{
    if(red)for(let i=0;i<3;i++){
      const x=.106+i*.044
      pen(0x9e4236,.009,[[x-.033,.209-i*.018],[x+.043,.01],[x+.117,-.187+i*.017]],.004)
    }
    for(const s of sides){
      const x=s*.175,y=eyeLine-.046
      const h=agent?.022:red?.026:clown?.065:mom?.054:teach?.045:koby?.077:young?.062:relaxed?.028:senior?.032:.041
      const arc=(u,t)=>[s*(red?.084+.182*u:.064+.225*u),y+(red?.029:relaxed?.019:koby?.006:young?.038:.075)*(u-.5)+Math.sin(Math.PI*u)*h*t]
      if(name==='Bon Clay')oval(0x169674,x,y+.04,.139,.085,.005)
      if(mom||clown)oval(mom?0x852456:0x256fa6,x,y+.019,.128,.09,.005)
      fill('white',(u,t)=>arc(u,t*2-1),.01)
      oval(ink,x,y,h*.51,h*.89,.014)
      oval(mom?'rose':kaido?'gold':'brown',x,y,h*.35,h*.65,.017)
      oval(ink,x,y,h*.21,h*.51,.02)
      oval('white',x-.006,y+.009,.005,.006,.023)
      pen(ink,.009,[0,.3,.65,1].map(u=>arc(u,1)),.016)
      pen(ink,.004,[0,.4,.7,1].map(u=>arc(u,-1)),.014)
      if(koby)pen(ink,.008,[[s*.069,.079],[s*.166,.104],[s*.28,.082]])
      else if(red)pen(ink,.011,[[s*.064,.002],[s*.154,.027],[s*.278,.068]])
      else pen(ink,kaido?.029:.018,[[s*.042,.031],[s*.14,.075],[s*.264,.127],[s*.324,.106]])
      if(mom)for(let i=0;i<4;i++)pen(ink,.007,[[s*(.21+i*.024),.055],[s*(.232+i*.026),.105]])
      if(!red&&!clown){
        pen(shade(skin,.548),.004,[[s*.071,.036],[s*.183,h+.025],[s*.282,.064]])
        if(senior){
          pen(shade(skin,.518),.005,[[s*.316,-.012],[s*.344,-.039]])
          pen(shade(skin,.579),.005,[[s*.086,-.207],[s*.157,-.236],[s*.211,-.323]])
        }
        if(name==='Dracule Mihawk'){
          oval('gold',x,y,.029,.035,.023)
          oval(ink,x,y,.016,.026,.027)
          oval('yellow',x,y,.009,.017,.031)
        }
      }
      if(white||kaido||teach||senior)for(let i=0;i<2;i++)
        pen(shade(skin),.005,[[s*.131,-.073-i*.027],[s*.23,-.09-i*.026],[s*.305,-.051-i*.019]])
      pen(shade(skin),.005,[[s*.018,noseBase],[s*.048,noseBase+.01]])
      if(red)for(let i=0;i<12;i++){
        const a=.024+i*.018,b=-.433+a*a*1.72
        pen(ink,.003,[[s*a,b],[s*(a+.009),b+.024]])
      }
    }
    d.marks?.({pen,oval,fill,eyeLine})
    if(name==='Sakazuki'){
      oval(ink,0,mouth,.195,.054,.013)
      oval('white',0,mouth,.181,.045,.017)
      pen(ink,.005,[[-.176,mouth],[0,mouth+.014],[.18,mouth-.012]],.025)
      if(!d.look)for(const s of sides)pen(ink,.035,[[s*.264,-.295],[s*.183,-.401],[s*.108,-.45],[0,-.441]],.028)
    }else if(koby){
      pen(ink,.007,[[-.113,mouth],[0,mouth+.014],[.113,mouth]])
    }else if(name==='Portgas D. Ace'&&d.costume){
      pen(ink,.012,[[-.156,mouth+.014],[0,mouth+.033],[.164,mouth+.009]])
    }else if(name==='Portgas D. Ace'){
      fill('white',(u,t)=>[.39*(u-.5),mouth+.047*u+.053*(2*u-1)**2+t*.044*Math.sin(Math.PI*u)])
      pen(ink,.009,[[-.2,mouth+.058],[0,mouth+.019],[.197,mouth+.101]])
    }else if(name==='Arlong'||name==='Dr. Vegapunk'){
      const shark=name==='Arlong'
      const edge=(u,t)=>{
        const x=2*u-1
        return [x*(shark?.308:.194),mouth+.079*x*x+(1-x*x)*t]
      }
      fill(ink,(u,t)=>edge(u,.171*t-.081),.013)
      if(shark)for(let i=0;i<11;i++)for(const s of sides){
        fill('white',(u,t)=>edge((i+u)/11,s*(.073-.079*t*(1-Math.abs(2*u-1)))),.021)
      }
    }else if(name==='Rocks D. Xebec'||name==='Bon Clay'){
      const rocks=name==='Rocks D. Xebec'
      const laugh=(u,t)=>{
        const x=2*u-1
        return [.274*x,mouth+.014+.119*x*x+t*(1-x*x)]
      }
      fill(rocks?ink:lipstick,(u,t)=>laugh(u,t*.207-.139),.015)
      fill(ink,(u,t)=>laugh(u,t*.181-.125),.019)
      fill('rose',(u,t)=>laugh(.18+.64*u,-.104+.054*Math.sin(Math.PI*u)*t),.022)
      for(const row of [-.114,.002]){
        fill('white',(u,t)=>laugh(.035+.93*u,row+.044*t),.024)
        if(rocks)for(let i=1;i<8;i++){
          const u=i/8
          pen(ink,.002,[laugh(u,row),laugh(u,row+.044)],.027)
        }
      }
      if(rocks)for(const s of sides)for(let i=1;i<=9;i++){
        const x=.023*i,y=-.231+.051*(i/9)**2
        pen(ink,.003,[[s*x,y],[s*(x+.007),y-.016]],.017)
        pen(ink,.004,[[s*(.113+.014*i),-.457+.012*i],[s*(.119+.014*i),-.476+.012*i]])
      }
    }else if(clown||teach||mom||d.has?.('grin')){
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
    }else if(red){
      pen(ink,.006,[[-.17,mouth-.012],[-.145,mouth+.004],[0,mouth],[.145,mouth+.004],[.17,mouth-.012]])
      for(const s of sides)for(let i=0;i<7;i++){
        const x=s*(.018+i*.02)
        pen(ink,.003,[[x,mouth+.027],[x+s*.004,mouth+.043]])
      }
    }else if(kaido&&d.basePose){
      pen(ink,.011,[[-.181,mouth-.053],[-.051,mouth-.012],[.051,mouth-.012],[.181,mouth-.053]])
      for(const s of sides)pen(ink,.007,[[s*.064,-.096],[s*.188,-.142],[s*.24,-.211]])
    }else if(agent){
      pen(ink,.008,[[-.108,mouth-.017],[0,mouth],[.108,mouth-.017]])
      for(const s of sides)pen(ink,.012,[[s*.094,mouth-.045],[s*.074,-.414],[0,-.463]])
    }else pen(ink,.006,[[-.151,mouth+.022],[0,mouth],[.143,mouth+.012]])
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

import {climaTact,discharge} from './zeus.js'
import {around,pi,sides} from './shapes.js'
import {fist} from './crew/sculpt.js'

export function strikeMove(ctx){
  const {body,parts,p,k,c,h,l,head,mouth,named,hide,point,offset,fade,arc,bolt,flame,burst,sword,cloud,face,palm,paw,beam,spiral,shards,punch,rings,crack}=ctx
  const {ball,rod,line,ring,box,star}=p
  const tip=[3.45,4.35,2.1],low=[2.5,.4,1.56]
  const foot=point(named('Footwear').at(-1),[1,.3,.2])
  function cut(color){arc(color,[.28,3.8,1.1],3.54,-1.34,1.16,.22,1.4)}
  function leg(to){
    rod('ink',[.3,2.75,0],to,.3,.15)
    ball('black',...to,.45,.21,.23)
  }
  function quake(at){fade(ball('ice',...at,.68));crack(at,'sky',2.2)}
  function cannon(at,r=.5){
    rod('navy',at,offset(at,.6,0,1.2),r,r)
    ball('ink',...offset(at,.64,0,1.27),r*.85,r*.85,r*.3)
  }
  switch(k){
    case 'pistol':
      hide('Left shoulder')
      punch([-.54,4.25,0],[-4.32,4.7,3.28],'skin',.54)
      break
    case 'gatling':
      hide('Left shoulder');hide('Right shoulder');hide('Hand')
      for(const s of sides)for(let i=0;i<4;i++)
        punch([s*.52,4.25,0],[s*(1.55+1.62*Math.sin(i*pi/3)),2.35+i*1.17,2.6-i%2*.94],'skin',.41)
      break
    case 'balloon':
      ball('skin',0,2.95,0,2.33,2.07,2.15)
      for(const s of sides){
        ball('red',s*1.52,3.37,-.3,1,1.61,1.73)
        punch([s*1.92,3.85,0],[s*3.23,4.12,.4],'skin',.23)
      }
      break
    case 'axe':
      rod('skin',[.42,2.24,0],[1.51,8.35,1.1],.22,.25)
      ball('skin',1.52,8.48,1.25,.36,.33,.7)
      ball('brown',1.56,8.72,1.24,.39,.11,.73)
      arc('cream',[-1,4,0],5,-.35,1.03,.067)
      break
    case 'kong':
      punch([1,4,.1],[2,4.25,2.54],'ink',1.24)
      for(let i=0;i<3;i++)ring('red',1.67,4.2,.9+i*.33,1.02,.08)
      break
    case 'oni':case 'worlds':case 'hell':case 'twister':case 'enma':case 'wither':{
      const drain=k==='wither'||k==='enma'
      hide('Sword shoulder')
      const a=[-.58,4.45,0],b=[-1.25,3.75,.6],d=drain?[-1.95,3.5,1.06]:[.48,4.14,1.06]
      const w=k==='wither'?.072:.18
      rod('green',a,b,.23,w);rod('skin',b,d,w,w*.64)
      fist(p,parts,d,'skin',1.25)
      if(drain){
        sword(d,[-4.28,5.51,1.33],'purple')
        for(let i=0;i<3;i++)bolt(d,[-3+i*.55,6+i*.32,1.15],'violet')
        break
      }
      sword(offset(mouth,.32,0,0),offset(mouth,3,.12,.19))
      if(k==='oni'){
        sword(d,[2.49,2.24,1.22])
        sword(h,[-1.95,4.86,1.11])
      }else for(const s of sides){
        const at=s<0?d:h
        sword(at,[s*3.14,3.65,1.45])
        if(k==='worlds')arc('silver',[s*1.82,3.45,1.13],1.47,-2.16,2.82,.094,.72)
        if(k==='hell')for(let i=0;i<3;i++)bolt(at,[s*(2.5+i*.33),5.4+i*.52,.7],'mint')
      }
      if(k==='twister')spiral([0,.31,0],'mint',2.54,6.42,2.6)
      break
    }
    case 'asura':
      for(let i=0;i<9;i++)rod(i%2?'gold':'silver',[(i%3-1)*2.1,2+Math.floor(i/3)*1.75,1],[.5,3.4,4],.09,.008)
      break
    case 'slash':
      cut(c)
      if(c==='ink'||c==='red')for(let i=0;i<4;i++)bolt(h,[3.32,1.1+i*1.77,1.7],c)
      break
    case 'impact':case 'galaxy':
      if(k==='galaxy'){
        fade(ball('sky',0,.1,0,4.32,2.31,4.32))
        for(let i=0;i<3;i++)ring('ice',0,.14+i*.36,0,4.4-i*.44,.06,true)
        crack([0,1.22,2.9],'ink',2.7)
      }else{
        burst(tip,c,1.5)
        shards(tip,'gray',1.65)
        if(c==='sky')palm([3.54,2.88,1.22],.91,'gray')
      }
      break
    case 'zeus-strike':
      // Discharge directly from the storm body without a second cloud.
      discharge(p,[0,1.31,.51],4.8,1.29)
      break
    case 'zeus-cloud':case 'mace':
      climaTact(p,parts,point,k==='mace',named('Hand'))
      break
    case 'storm':case 'bolt':
      cloud([1.66,6.76,.25],'gray')
      for(let i=0;i<3;i++)bolt([1.68,6.61,.26],[1.97+i*.63,.15+i%2,1.1],'yellow',.14-i*.025)
      if(k==='storm')rod('sky',h,[1.34,6.32,.29],.052)
      break
    case 'knives':case 'claws':case 'fingers':case 'needles':case 'spikes':
      for(const s of sides){
        const a=s<0?l:h
        const at=k==='knives'?offset(a,1.7*s,0,1.64):a
        if(k==='knives')fist(p,parts,at,'white',2)
        for(let i=-2;i<=2;i++)rod(k==='needles'?'ice':k==='fingers'?'brown':'silver',
          offset(at,0,.115*i,0),offset(at,s*(k==='spikes'?2.2:1.28),.41*i,1.16),k==='spikes'?.22:.077,.006)
      }
      break
    case 'firebird':
      line('orange',.075,l,[-1.6,5.74,1.42],[-3,5.1,2])
      flame([-3,5.12,2],.54)
      for(const s of sides)for(let i=0;i<6;i++)
        rod(i%2?'yellow':'orange',[-3+s*.21,5.11,2],[-3+s*(1.18+i*.24),5.03+i*.38,1.43],.24,.01)
      rod('yellow',[-3,5.18,2],[-3,5.02,3.2],.27,.01)
      break
    case 'sniper':
      line('cream',.038,h,l,[-2.26,4.89,1.78]);ball('skin',-2.26,4.89,1.78,.65)
      face([-2.26,4.89,2.41],.65);ball('ink',-2.26,4.7,2.42,.16,.22,.07)
      break
    case 'hammer':
      rod('brown',h,tip,.13)
      box('ink',...tip,1.81,2.24,1.58).rotation.z=.34
      star('gold',tip[0],tip[1],tip[2]+.82,.54)
      break
    case 'kick':case 'lightkick':
      if(k==='lightkick'){leg(tip);burst(tip,'yellow',1.2);beam(tip,[5,4.3,3],'yellow')}
      else{
        burst(foot,c,1.34)
        for(let i=0;i<4;i++)flame(offset(foot,-.24*i,-.41*i,-.22*i),.32,c)
      }
      break
    case 'heel':case 'stonekick':case 'drillkick':case 'legbolt':case 'swan':{
      const at=k==='heel'?[1.32,6.47,1.56]:k==='drillkick'?low:tip
      leg(at)
      if(k==='heel')cut('cream')
      if(k==='stonekick')shards(at,'gray')
      if(k==='drillkick')crack(at,'red',1.74)
      if(k==='legbolt'){sword(at,[4,5,3]);bolt(foot,at,'ice')}
      if(k==='swan'){
        line('white',.15,at,[3.81,5.25,2],[3.58,5.62,2]);ball('white',3.58,5.62,2,.29)
        rod('orange',[3.58,5.62,2],[4.15,5.54,2],.13,.02)
      }
      break
    }
    case 'inferno':case 'aura':
      around(15,(x,z,i)=>flame([x*(k==='aura'?2.54:1.44),.6+i%4,z*1.52],k==='aura'?1:.54))
      break
    case 'tonfa':
      for(const s of sides){
        const a=s<0?l:h,b=offset(a,s*1.24,.85,.66)
        rod('silver',a,b,.09);ball('gray',...b,.52);ring('silver',...b,.51,.048)
      }
      break
    case 'spear':case 'spears':case 'lance':case 'staff':
      for(let i=0;i<(k==='spears'?5:1);i++){
        const a=offset(h,2.4,2-i*.88,1)
        rod(k==='staff'?'ink':'brown',offset(h,-.73,-.62,0),a,.094)
        if(k==='staff')spiral(a,'gold',.13,.65)
        else rod(k==='lance'?'orange':'silver',a,offset(a,.92,.44,.28),.28,0,5)
      }
      break
    case 'knife':case 'gamma':
      sword(h,offset(h,.57,.72,.44),c??'mint')
      if(k==='gamma')bolt(h,offset(h,.93,1.25,.57),'mint')
      break
    case 'dart':body.rotation.z=-1.24;body.position.x-=2*ctx.stage.scale.x;rings(mouth,'ice');break
    case 'saw':
      sword(h,tip)
      for(let i=0;i<8;i++)rod('gray',offset(h,i*.31,i*.15,i*.17),offset(h,i*.31,.53+i*.15,i*.17),.16,0,4)
      break
    case 'six':case 'eight':
      around(k==='six'?6:8,(x,y)=>sword([x,3.2+y,1],[x*3.52,3.2+y*3.13,1.5],k==='six'?'silver':'violet'))
      break
    case 'spray':
      for(let i=1;i<=9;i++)ball('sky',...offset(mouth,.41*i,-.022*i*i,.31*i),.21-i*.011)
      break
    case 'punch':case 'waterfist':case 'waterpunch':case 'uppercut':{
      const at=k==='uppercut'?[2,7.3,1]:tip
      punch(h,at,c??(k==='waterfist'?'ink':'sky'),k==='waterpunch'?.49:.9)
      if(c==='orange'||c==='red'||c==='ochre')for(let i=-2;i<=2;i++)flame(offset(at,.38*i,.59,-.34),.48,c)
      if(c==='white')for(let i=0;i<6;i++)ball(c,...offset(h,.36*i,.16*i,.21*i),.43)
      if(c==='black')around(10,(x,y)=>rod('ink',at,offset(at,x*1.61,y*1.61,0),.26,0))
      if(c==='gray')shards(at,'gray',1.24)
      if(!c)rings(at,k==='uppercut'?'cream':'ice')
      break
    }
    case 'peacock':
      for(const s of sides)for(let i=0;i<4;i++)line('silver',.04,s<0?l:h,[s*(1.53+i*.29),3.7,1],[s*(2.46+i*.31),2.22+i*.68,1.7])
      break
    case 'draw':case 'frost':
      hide('Shark guitar')
      rod('ink',l,offset(l,2.32,-1.84,.5),.084)
      if(k==='draw'){arc('white',[0,3,-.88],3.14,-1.42,1.2,.058);sword(l,offset(l,.36,-.23,.1))}
      else{sword(l,[-3.14,6,1],'ice');crack([-2.41,5.27,1],'ice',1)}
      break
    case 'guns':case 'ports':case 'cannons':
      for(const s of sides)for(let i=0;i<(k==='cannons'?1:3);i++)
        cannon(k==='cannons'?s<0?l:h:k==='guns'?offset(head,s*.77,i*.38,0):[s*1.25,2.73+i*.69,.75],.24)
      break
    case 'pellet':case 'dumpling':
      ball(k==='pellet'?'ink':'cream',...offset(h,.41,.42,.3),.31)
      if(k==='pellet')burst(tip,'orange')
      else line('skin',.08,mouth,offset(mouth,.62,-.1,.12),h)
      break
    case 'roseo':
      for(const s of sides)ball('brown',s*.46,3.28,2.35,.49,.59,.63)
      around(5,(x,y)=>ball('rose',.89*x,3.28+.89*y,3,.36,.39,.077))
      ring('pink',0,3.28,2.93,1.37,.063)
      break
    case 'palm':palm(tip,1.09,c);rod(c,h,tip,.47,.68);break
    case 'sun':
      flame([0,8.6,0],2.08)
      ring('red',0,7,0,2.6,.15,true)
      for(const s of sides)line('orange',.16,s<0?l:h,[s*2.15,5.27,0],[s*.76,7.42,0])
      break
    case 'bullets':case 'arrows':
      for(const s of sides)for(let i=0;i<5;i++){
        const at=[s*(1.5+i*.53),2.38+i*.92,2.56]
        rod(c,s<0?l:h,at,.021,.054)
        if(k==='bullets')ball(c,...at,.157,.157,.31)
        else rod(c,at,offset(at,s*.24,0,.65),.15,0,4)
      }
      break
    case 'blade':case 'saber':case 'quakesword':case 'firecut':
      sword(h,tip,c??'silver')
      if(k==='blade')arc(c,[.11,0,1],3.33,0,1.23,.46)
      if(k==='quakesword')quake(tip)
      if(k==='firecut')for(const s of sides)flame(offset(tip,s*.74,0,0),.61)
      break
    case 'crack':case 'ground':case 'decay':
      for(let i=0;i<10;i++){
        const a=i*pi/5
        const m=box(c??'gray',1.63*Math.cos(a),.04,1.63*Math.sin(a),1.92,.17,.92)
        m.rotation.y=-a
        m.rotation.z=k==='decay'?.41:i%2*.16
        bolt([0,.19,0],[3*Math.cos(a),.32,3*Math.sin(a)],'ink',.044)
      }
      if(k==='ground')burst(low,'gold')
      break
    case 'drill':case 'scythes':
      for(const at of [h,l]){
        for(let i=0;i<3;i++)arc(c??'ice',at,.95,i*2.1,1.7+i*2.1,.15,.4)
        ring('gray',...at,.57,.071)
      }
      break
    case 'baseball':case 'shell':case 'bomb':case 'cannonball':{
      const at=k==='bomb'?[0,-.8,0]:tip,r=k==='cannonball'?1.69:k==='bomb'?1.14:.59
      ball('ink',...at,r);ring('gray',...at,r,.041,true)
      if(k==='baseball')rod('brown',h,tip,.1,.33)
      if(k==='cannonball')line('gray',.091,h,[2.48,2.17,1.54],tip)
      else{rod('sand',at,offset(at,0,r+.39,0),.067);star('orange',...offset(at,0,r+.4,0),.33)}
      break
    }
    case 'rings':case 'wink':case 'sound':rings(k==='wink'?head:k==='sound'?[0,3,1]:mouth,c??'rose',1.38);break
    case 'dial':ring('cream',...h,.47,.15);rings(h,'white');burst(tip,'sand');break
    case 'jet':punch(h,tip,'brown');flame(h,.45);break
    case 'whip':case 'ribbon':case 'rope':case 'trunk':
      line(c??(k==='rope'?'tan':'gray'),k==='trunk'?.31:k==='ribbon'?.19:.075,h,[2.62,2,1],[3.52,5.78,1.5],[1.89,5.33,2],tip)
      if(k==='trunk')sword(tip,[5.45,4.71,2.45])
      if(k==='rope')spiral([3,1,1],'tan',1,2.2)
      break
    case 'laser':case 'air':case 'shock':{
      const a=[.12,3.89,2.32]
      if((k==='laser'&&c==='yellow')||k==='air'){
        hide('Battle arm')
        for(const s of sides)punch([2.17*s,4.04,0],[.57*s,3.89,2.15],'red',.56)
      }
      if(k==='shock')for(const s of sides)fist(p,parts,offset(a,0,s*.32,0),'tan',1.72)
      if(k==='laser')beam(a,[3.6,4.71,5],c)
      else rings(a,c??'ice',1.5)
      break
    }
    case 'chain':case 'winch':{
      const a=k==='chain'?[-2.31,4.68,1.48]:h,s=k==='chain'?-1:1
      for(let i=0;i<10;i++)ring('silver',...offset(a,s*.31*i,-.33*Math.sin(pi*i/10),i*.22),.233,.053,i%2)
      fist(p,parts,offset(a,3.1*s,0,2.2),k==='chain'?'red':'green',4.6,-1.3)
      break
    }
    case 'finger':rod('tan',h,tip,.12,.065);burst(tip,'white',.59);break
    case 'disc':case 'gust':
      for(let i=0;i<3;i++)arc('ice',[0,3,1+i*.36],3+i*.31,-1.3,1.3,.087,i*.22)
      break
    case 'puncture':sword(h,[.88,-3,1.62],'sky');spiral([.88,-2.98,1.4],'ice',.4,6.7,4);break
    case 'shockbolt':for(const a of [h,l])bolt(a,[.35,4,2.14],'yellow');burst([.35,4,2.14],'sky');break
    case 'railgun':
      for(const s of sides){
        const at=[2.2,3.88+s*.49,1.77]
        box('navy',...at,4.43,.57,1.29)
        for(let i=0;i<6;i++)box('gold',.42+i*.61,at[1],2.47,.26,.41,.18)
      }
      for(let i=0;i<4;i++)ring('gray',.48+i*.63,3.88,1.77,1.07,.15).rotation.y=pi/2
      beam([3.7,3.88,1.77],[6,3.88,1.77],'sky')
      break
    case 'scrap':case 'island':
      palm(tip,1.12,k==='scrap'?'gray':'tan')
      rod('gray',h,tip,.4,.81)
      shards(tip,k==='scrap'?'red':'green',1.31)
      break
    case 'quake':quake(h);break
    case 'tilt':
      for(const s of sides){
        box('sky',s*2.55,1.33,0,4,.44,3.2).rotation.z=s*.62
        crack(s<0?l:h,'ice',1.67)
      }
      break
    case 'talons':case 'pawbolt':case 'electro':
      for(const s of sides){
        const a=s<0?l:h
        for(let i=-1;i<=1;i++)rod('gold',offset(a,.12*i,0,0),offset(a,.41*i,-.63,.67),.112,0)
        if(k==='talons')flame(a,.56,'sky')
        else bolt(a,[s*2.75,5,1],'ice')
      }
      break
    case 'meteor':
      for(let i=0;i<(c==='red'?5:1);i++){
        const a=[2.2-i*1.26,6.91+i%2,1],r=c==='red'?.74:1.48
        flame(a,r);ball('brown',...offset(a,0,-.11,r*.34),r*.83)
        ring(c,...a,r*1.13,.084)
      }
      break
    case 'throw':case 'axes':
      for(const s of k==='axes'?sides:[1]){
        const a=[3*s,5,1]
        rod('brown',s<0?l:h,a,.094)
        arc('silver',a,.74,-1.3,1.3,.42)
      }
      break
    case 'bubblefist':fade(ball('mint',...h,.87));ring('teal',...h,.87,.04);break
    case 'headbutt':burst(offset(head,.33,.31,.73),'red',1.15);break
    case 'club':
      rod('ink',h,tip,.12,.43)
      for(let i=0;i<5;i++)rod('gray',offset(tip,-.22*i,-.57,.1),offset(tip,-.22*i,.57,.1),.113,0)
      for(let i=0;i<4;i++)bolt(tip,[4.62,1+i*1.63,1],c)
      break
    case 'cross':
      for(const s of sides)rod('red',[2*s,1.5,2],[-2*s,5.6,2],.15,.048)
      break
    case 'blast':case 'breath':
      beam(k==='breath'?mouth:h,[4.97,3.44,2.96],c)
      if(k==='blast')rings(h,c,1.3)
      else for(let i=0;i<4;i++)flame([3.35+i*.55,3.67,2.25+i*.18],.38+i*.11,c)
      break
    case 'fangshot':for(const s of sides)rod('cream',offset(mouth,s*.43,0,0),offset(mouth,s*.46,-.71,2),.23,0);break
    case 'blades':for(const s of sides)sword(s<0?l:h,[-s*.83,5.38,1.44]);break
    case 'freeze':beam(h,tip,'ice');shards(tip,'sky');break
    default:return false
  }
  return true
}

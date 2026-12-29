import {around,pi,sides} from './shapes.js'
import {fist} from './crew/sculpt.js'

export function constructMove(ctx){
  const {body,stage,parts,p,k,c,h,l,head,mouth,named,point,offset,fade,echo,arc,bolt,flame,burst,sword,cloud,face,palm,paw,beam,spiral,shards,punch,rings,crack}=ctx
  const {ball,rod,line,ring,box,star,drum}=p
  const a=[2.65,3.54,1.58]
  function teeth(at,r){
    around(14,(x,y)=>rod('cream',offset(at,x*r,y*r,0),offset(at,x*r*.68,y*r*.68,.12),r*.13,0,5))
  }
  function creature(at,r,color){
    ball(color,...at,r)
    face(offset(at,0,0,r*.98),r)
    for(const s of sides){
      rod(color,offset(at,s*.66,0,0),offset(at,s*r*1.52,-r*.55,.18),.16,.11)
      ball(color,...offset(at,s*.46*r,-r*.92,0),r*.37,r*.51,r*.47)
    }
  }
  function book(at,r){
    for(const s of sides){
      const center=offset(at,s*r*.56,0,0)
      box('wine',...center,r*1.13,r*1.46,r*.2).rotation.y=s*.23
      box('cream',...offset(center,0,0,.11*r),r*1.05,r*1.34,.14*r).rotation.y=s*.23
      for(let j=-2;j<=2;j++)box('tan',...offset(center,0,j*.21*r,.2*r),r*.74,.035,.025).rotation.y=s*.23
    }
  }
  function bird(at,r){
    ball('ink',...at,.24*r,.39*r,.31*r)
    rod('gray',at,offset(at,0,0,.67*r),.15*r,0)
    for(const s of sides)for(let i=0;i<3;i++)
      rod('ink',at,offset(at,s*r*(1.21-i*.22),r*(.64-i*.35),-.19),r*.26,0,5)
  }
  function blossom(at,r){
    around(6,(x,y)=>ball('rose',...offset(at,x*r,y*r,0),.57*r))
    ball('yellow',...offset(at,0,0,.33*r),r*.67)
  }
  function thorns(at,end){
    for(let i=0;i<8;i++){
      const b=at.map((v,j)=>v+(end[j]-v)*i/8)
      rod('pine',b,offset(b,i%2?.42:-.42,.39,.2),.12,0)
    }
    rod('green',at,end,.09)
  }
  function panel(at,w,height,color){
    fade(box(color,...at,w,height,.14),.29)
    for(const s of sides){
      box(color,...offset(at,s*w/2,0,0),.086,height,.15)
      box(color,...offset(at,0,s*height/2,0),w,.086,.15)
    }
  }
  switch(k){
    case 'smoke':case 'gas':case 'foam':case 'bubbles':
      around(14,(x,z,i)=>{
        const at=[x*1.69,.67+i%4*1.34,z*1.67]
        fade(ball(c??'ice',...at,k==='bubbles'?.48:.83),.54)
        if(k==='foam'||k==='bubbles')ball('white',...offset(at,.16,.17,.42),.1)
      })
      break
    case 'mirage':case 'warp':case 'shadow':case 'army':
      for(const s of k==='shadow'?[1]:sides){
        const copy=echo(s*2.15,k==='shadow'?'ink':k==='army'?'ochre':'sky')
        copy.rotation.y+=s*.63
        copy.position.z-=stage.scale.x*.54
        if(k==='mirage'||k==='warp')copy.traverse(o=>{if(o.isMesh)fade(o,.27)})
      }
      break
    case 'mini':
      for(const group of named('Head'))group.scale.multiplyScalar(2.1)
      body.scale.y*=.54
      for(const at of [h,l])fist(p,parts,[at[0],1.22,1.31],'white',2.92)
      break
    case 'plant':
      line('green',.27,[-3,.16,0],[-3.72,2,.56],[-2.65,4.41,1])
      ball('green',-2.65,4.41,1,1.47)
      ball('wine',-2.65,4.41,1.91,1.32,1.32,.49)
      teeth([-2.65,4.41,2.24],1.26)
      for(const s of sides)rod('mint',[-3.63,2,.5],[-3.61+s*1.62,3,.54],.43,0)
      break
    case 'hypnosis':
      rod('gray',h,offset(h,0,-1.47,0),.02)
      for(let i=0;i<5;i++)ring(i%2?'white':'red',...offset(h,0,-1.47,0),.14*(i+1),.084)
      break
    case 'shield':case 'press':case 'turtle':
      ball(k==='turtle'?'green':'silver',0,2.47,1.41,1.91,2,.43)
      for(let i=1;i<=3;i++)ring('gold',0,2.47,1.87,i*.56,.054)
      if(k==='shield')around(10,(x,y)=>flame([1.76*x,2.47+1.76*y,1.75],.32))
      if(k==='press')body.position.y+=stage.scale.y
      break
    case 'parasol':
      rod('brown',h,[1.34,6.83,0],.062)
      drum('pink',1.34,6.77,0,.16,2.26,.91,1,10)
      around(10,(x,y)=>ball('cream',1.34+2.25*x,6.34,2.25*y,.094))
      break
    case 'clutch':case 'puppet':case 'toy':case 'rescue':case 'straw':{
      const color=k==='straw'?'sand':k==='toy'?'yellow':'gray'
      const at=k==='straw'?offset(h,.61,0,.31):a
      const r=k==='straw'?.31:.63
      creature(at,r,color)
      if(k==='clutch')for(const s of sides)for(let i=0;i<3;i++){
        const end=offset(a,s*.42,i*.64-.86,.69)
        line(c??'skin',.14,offset(a,s*.42,-1,0),offset(a,s*1.17,i*.41-.67,.33),end)
        palm(end,.22,c??'skin')
      }
      if(k==='puppet')for(let i=-2;i<=2;i++)line('white',.019,h,[1.6+i*.29,6,1],offset(a,i*.39,0,0))
      if(k==='toy'){box('red',...offset(a,0,-.96,0),1.24,.91,.85);star('gold',...offset(a,0,-.96,.46),.33)}
      if(k==='rescue')rod('white',h,a,.34)
      break
    }
    case 'stomp':
      for(let i=-2;i<=2;i++){
        rod('skin',[2.71+i*.29,1,1],[2.67+i*.31,6.21,1],.18,.24)
        ball('peach',2.72+i*.39,.51,2.21,.23,.26,.4)
      }
      ball('skin',2.68,.7,1.45,1.04,.42,1.07)
      break
    case 'wings':
      for(const s of sides)for(let i=0;i<7;i++){
        const at=[s*(1.95+i*.32),2.73+i*.52,-.72]
        rod(c,[0,4,-.23],at,.22,.15)
        if(c==='skin')palm(at,.21)
        else ball('violet',...at,.48,.59,.19)
      }
      break
    case 'wax':
      for(let i=0;i<4;i++)drum('cream',2.63,.43+i*.87,.37,1.82-.36*i,1.82-.36*i,.84)
      rod('ink',[2.63,3.1,.37],[2.63,3.98,.37],.058);flame([2.63,4,.37],.28)
      break
    case 'paint':case 'art':case 'jewels':
      around(9,(x,y,i)=>{
        const at=offset(a,x*1.34,y*1.34,.16)
        const color=['red','sky','gold','mint'][i%4]
        if(k==='jewels')drum(color,...at,.01,.32,.6,1,5)
        else if(k==='paint')ball(color,...at,.52,.52,.09)
        else box(color,...at,.73,.81,.41).rotation.z=i
      })
      if(k==='paint')rod('brown',h,a,.061,.16)
      break
    case 'factory':
      for(const s of sides){
        box('gray',s*1.38,3,1,.91,1.52,.83)
        for(let i=0;i<3;i++)rod('ink',[s*1.38,2.53+i*.44,1],[s*1.72,2.53+i*.44,2.21],.14)
      }
      break
    case 'tufts':case 'slime':case 'golems':
      around(7,(x,y,i)=>{
        const at=[x*2.13,k==='tufts'?3.74+y*1.63:.59,1.4+y]
        if(k==='tufts'){ball('ink',...at,.39);bolt(h,at,'yellow',.031)}
        else creature(at,.38+i%2*.13,k==='slime'?'violet':'tan')
      })
      break
    case 'tornado':case 'vacuum':{
      const at=k==='tornado'?h:mouth
      const path=Array.from({length:76},(_,i)=>{
        const r=.15+i*.017
        return offset(at,r*Math.cos(i*.39)+i*.016,r*Math.sin(i*.39)+i*.041,i*.018)
      })
      line(c??'white',.13,...path)
      shards(path[68],c??'gray')
      break
    }
    case 'tunnel':case 'bite':case 'pool':case 'swamp':case 'ripples':case 'boil':case 'fin':
      for(let i=0;i<4;i++)ring(k==='pool'?'purple':k==='swamp'?'olive':k==='boil'?'orange':'sky',0,.19-i*.046,0,1.27+i*.42,.072,true)
      if(k==='pool'||k==='swamp')ball(k==='pool'?'ink':'olive',0,.11,0,2.44,.09,2.44)
      if(k==='bite'||k==='tunnel'){ball('brown',...a,1.29,1.27,.54);ball('ink',...offset(a,0,0,.39),1.14,1.15,.42);teeth(offset(a,0,0,.72),1.11)}
      if(k==='fin')drum('blue',2,.87,0,0,.82,1.66,.25,3)
      if(k==='boil')around(16,(x,y,i)=>ball('orange',x*1.81,.32+i%3*.38,y*1.81,.22))
      if(k==='ripples'||k==='fin')body.position.y-=stage.scale.y*1.73
      break
    case 'cage':
      around(c==='ink'?9:24,(x,z)=>{
        if(c==='ink')line(c,.09,[2+x,0,z],[2+x,3,z],[2,4,0])
        else line(c,.024,[3.94*x,0,3.94*z],[3.23*x,4,3.23*z],[0,7,0])
      })
      break
    case 'spring':case 'pasta':
      for(const s of sides){
        if(k==='spring')spiral([s*.61,-1.13,0],'gray',.36,2.61,6)
        else rod('yellow',[s*.68,3,0],[s*3.86,.13,.61],.24,.11)
      }
      break
    case 'vortex':case 'dual':
      for(let i=0;i<5;i++)arc(i%2?'purple':'ink',h,1.03+i*.18,i*1.27,i*1.27+2.2,.23,.42)
      ball('ink',...h,.92)
      if(k==='dual')crack(l,'ice',1.84)
      break
    case 'mountain':case 'rubble':case 'rupture':case 'gravity':
      around(13,(x,y,i)=>{
        const at=k==='mountain'?[x*1.24,7.23+y*.91,.42]:k==='rupture'?[x*2,.47+i%2,y*2]:[x*3.52,3+y*3.19,i%2]
        box('gray',...at,.73,1.16,.84).rotation.set(i,.77*i,.61*i)
      })
      if(k==='mountain')ball('brown',0,7.18,0,1.72,1.35,1.53)
      if(k==='gravity')rings(h,'violet',1.57)
      break
    case 'disease':case 'venom':
      around(7,(x,y)=>{
        const at=offset(h,x*1.12,y*1.11,1)
        ball('purple',...at,.26)
        if(k==='disease')around(6,(u,v)=>rod('violet',at,offset(at,u*.46,v*.46,0),.036,.061))
        else rod('violet',at,offset(at,0,.87,0),.24,0)
      })
      break
    case 'thunderball':
      ball('navy',0,8.73,0,2.51)
      around(9,(x,y)=>bolt([0,8.73,2.55],[2.78*x,8.73+2.78*y,1.7],'sky'))
      break
    case 'flowers':case 'flowershot':
      rod('gray',h,a,.08)
      for(let i=0;i<5;i++)blossom(offset(a,(i-2)*.49,i%2*.54,0),.31)
      break
    case 'glacier':case 'icetomb':case 'diamond':
      around(14,(x,y,i)=>{
        const r=k==='diamond'?1.32:2
        fade(rod('ice',[x*r,0,y*r],[x*r*1.48,1.62+i%4*(k==='icetomb'?1.55:.63),y*r*1.48],.59,0,5),.71)
      })
      if(k==='glacier')drum('sky',0,.06,0,3.61,3.62,.12,1,9)
      break
    case 'depleted':
      for(const g of named('Battle arm'))g.rotation.x-=.92
      for(const g of named('Portrait'))g.rotation.x+=.51
      line('sky',.26,head,offset(head,0,.42,.49),offset(head,.32,-.24,1.13),offset(head,.52,-1,1.26))
      break
    case 'door':case 'mirror':case 'wall':case 'walltilt':case 'silent':case 'room':
      if(k==='room'||k==='silent'){
        const color=k==='room'?'sky':'lilac'
        fade(ball(color,0,3,0,4.08),.115)
        ring(color,0,3,0,4.08,.038,true)
        ring(color,0,3,0,4.08,.028)
        if(k==='room')shards([0,3,0],'gray',3.24,7)
      }else if(k==='mirror'){
        ring('gold',...a,1.61,.14).scale.y=1.51
        fade(ball('ice',...a,1.58,2.39,.14))
      }else if(k==='door'){
        panel([1.45,3,-.74],3.08,5.91,'brown')
        box('brown',3.43,3,.58,.17,5.94,3.12).rotation.y=.34
        ball('gold',3.93,3,1.91,.16)
      }else{
        panel([.42,3,2],5.14,4.96,'mint')
        stage.rotation.y=k==='walltilt'?.81:.21
        if(k==='walltilt')stage.rotation.x=-.24
      }
      break
    case 'hair':case 'snakes':case 'hydra':case 'roots':case 'dragon':case 'hound':{
      const color=c??(k==='hydra'?'violet':k==='roots'?'brown':k==='hound'?'red':'ink')
      const count=k==='dragon'||k==='hound'?1:k==='hydra'?3:6
      for(let i=0;i<count;i++){
        const s=i%2?1:-1
        const at=k==='roots'?[s*(2+i*.29),.24,1.13]:[s*(2.03+.34*i),4.63+i*.62,1.31]
        line(color,k==='roots'?.12:.29,k==='snakes'||k==='hair'?head:h,[s*1.96,3.81,-.96],[s*3.22,at[1]-.4,.1],at)
        if(k==='hair')palm(at,.31)
        else if(k==='roots')thorns(at,offset(at,s*.93,.53,.2))
        else{
          ball(color,...at,.57,.53,.77);ball('wine',...offset(at,0,-.18,.66),.39,.28,.18)
          for(const j of sides){
            ball('yellow',...offset(at,j*.23,.17,.65),.103)
            rod('cream',offset(at,j*.25,0,.81),offset(at,j*.25,-.32,.89),.079,0)
          }
          if(k==='dragon'||k==='hound')flame(offset(at,0,.42,-.22),.46)
        }
      }
      break
    }
    case 'rust':sword(h,a,'ochre');shards(a,'auburn',.73);break
    case 'bats':case 'crows':
      for(let i=0;i<9;i++)bird([i%2?2.16+i*.18:-2.16-i*.18,1.28+i*.63,i%3*.55],k==='bats'?.57:.82)
      break
    case 'ghost':case 'ghosts':
      for(let i=0;i<(k==='ghost'?3:8);i++){
        const at=[i%2?2.21:-2.21,1.7+i*(k==='ghost'?1.66:.64),1.27],r=k==='ghost'?.67:.31
        ball('white',...at,r,r*1.23,r);face(offset(at,0,0,r),r)
        ball('pink',...offset(at,0,-r*.45,r),r*.17,r*.32,r*.11)
        line('white',r*.37,at,offset(at,.22,-r*1.3,0),offset(at,-.47,-r*1.54,0))
      }
      break
    case 'plates':for(let i=0;i<7;i++)ball('cream',...offset(h,i*.43,i*.27,i*.29),.53,.08,.51).rotation.z=i*.31;break
    case 'web':
      for(let i=1;i<=5;i++)ring('white',0,3,2,i*.69,.027)
      around(10,(x,y)=>rod('white',[0,3,2],[3.47*x,3+3.47*y,2],.03))
      break
    case 'ursus':paw([0,3.5,2],.66);for(const at of [h,l])line('pink',.05,at,[at[0],3.71,1.58],[0,3.5,2]);break
    case 'pain':paw([3.62,3,0],2.08);break
    case 'pads':for(let i=0;i<4;i++)paw(offset(h,.81*i,.25*i,.76*i),.32+.076*i);break
    case 'magnet':for(const s of sides){box(s>0?'red':'blue',2.54*s,3,0,1.31,2,1.54);shards([s*2.54,3,0],'gray',1.51)}break
    case 'hearts':
      for(let i=1;i<=3;i++){
        const r=i*.61
        line('pink',.076,...Array.from({length:45},(_,j)=>{
          const u=j*pi/22
          return [1.71+r*Math.sin(u)**3,3.76+r*(.81*Math.cos(u)-.31*Math.cos(2*u)-.13*Math.cos(3*u)-.06*Math.cos(4*u)),1.44+i*.55]
        }))
      }
      break
    case 'bow':arc('green',h,1.67,-1.57,1.57,.14);rod('white',offset(h,0,1.67,0),offset(h,0,-1.67,0),.025);sword(h,a);break
    case 'wave':case 'scroll':case 'sweep':
      if(k==='scroll'){box('cream',...h,1.64,1.42,.14);for(const s of sides)rod('red',offset(h,s*.83,-.84,0),offset(h,s*.83,.84,0),.13)}
      for(let i=0;i<6;i++)line(i%2?'ice':'sky',.18,[-3.41,.2,i*.27],[-2.84,4.66,i*.22],[-1.85,6.37,i*.21],[1.36,6.85,i*.12],[3.41,4.7,i*.22])
      if(k==='sweep')line('gray',.41,mouth,[1,1,1],[3,2.66,1],[4.12,5,1])
      break
    case 'scissors':for(const s of sides)rod('silver',offset(h,-s*.55,0,0),offset(h,s*1.41,2.45,.41),.23,.02,4);break
    case 'healing':case 'flame':case 'homie':
      flame(a,k==='flame'?1.4:.85,k==='healing'?'sky':'orange')
      if(k==='homie')face(offset(a,0,0,.88),.82)
      if(k==='healing')around(6,(x,y)=>star('ice',...offset(a,x*1.25,y*1.25,0),.18))
      break
    default:return extra(ctx,{creature,book,thorns})
  }
  return true
}

function extra(ctx,{creature,book,thorns}){
  const {body,stage,parts,p,k,h,l,head,mouth,named,offset,fade,flame,face,bolt,shards}=ctx
  const {ball,rod,line,ring,box,star,drum}=p
  const a=[2.6,3.54,1.58]
  switch(k){
    case 'threads':
      around(16,(x,y)=>{
        const tip=[x*2.9,3.46+y*2.86,2.1]
        line('white',.073,[0,0,-1],[x*3.47,3+y*3.61,-1.34],tip)
        rod('ink',tip,[x*1.95,3.46+y*1.97,3],.127,0)
      })
      break
    case 'knot':case 'release':
      line('sand',.088,l,[0,3.73,1],[.3,4.25,1.2],[-.34,4.22,1],[.23,3.79,1.1],h)
      if(k==='release')around(9,(x,y)=>bolt([0,4,1],[4*x,4+4*y,1.5],'ink'))
      else for(let i=0;i<3;i++)line('ice',.05,h,[2,4+i*.52,1],[3,5+i*.4,1],[4,4+i*.31,1])
      break
    case 'eyes':
      for(const s of sides){
        ball('navy',3.31*s,4,-1,2.03,2.43,1.21)
        ball('yellow',2.92*s,4.47,.1,.79)
        ball('ink',2.72*s,4.47,.82,.22,.52,.11)
      }
      break
    case 'aged':
      body.scale.multiplyScalar(.78)
      body.scale.x*=.73
      body.rotation.x=.39
      for(const g of named('Shoulder'))g.scale.multiplyScalar(.73)
      for(const g of named('Head')){
        g.scale.multiplyScalar(1.37)
        g.rotation.x-=.33
      }
      body.updateMatrixWorld(true)
      {
        const at=ctx.point(named('Head')[0],offset(head,0,-1,1))
        for(const s of sides){
          ball('white',...offset(at,s*.5,.13,0),.24,.5,.38)
          for(let i=0;i<3;i++)line('umber',.016,offset(at,s*.14,-.13-i*.06,.51),offset(at,s*.26,-.17-i*.06,.49),offset(at,s*.37,-.13-i*.06,.41))
        }
        rod('brown',[1.21,0,1.6],[1.21,2.58,1.6],.073)
        line('brown',.078,[1.21,2.56,1.6],[1,2.79,1.6],[.76,2.62,1.6])
      }
      break
    case 'camo':
      body.traverse(o=>{
        if(o.isMesh)Object.assign(o.material,{transparent:true,opacity:.27,depthWrite:false})
      })
      for(let i=-3;i<=3;i++)box(i%2?'sand':'tan',i*.66,0,0,.66,.1,3)
      break
    case 'igloo':
      for(let j=0;j<4;j++)around(16,(x,z,i)=>{
        if(j<3&&(i<2||i===15))return
        box('ice',x*(2.72-j*.21),.41+j*.81,z*(2.72-j*.21),1.04-j*.071,.78,.47).rotation.y=i*pi/8
      })
      break
    case 'missile':
      drum('silver',0,3,1,.69,.69,3.41)
      drum('red',0,5.22,1,0,.69,1.14)
      for(const s of sides)box('red',.73*s,1.38,1,.37,1.23,.16).rotation.z=s*.48
      break
    case 'propeller':case 'rotor':case 'wheel':{
      const center=k==='rotor'?head:k==='wheel'?a:h
      if(k==='wheel')rod('brown',h,a,.11)
      around(k==='wheel'?12:5,(x,y)=>{
        const at=offset(center,2*x,k==='rotor'?0:2*y,k==='rotor'?2*y:0)
        rod(k==='wheel'?'brown':'gray',center,at,.074,k==='wheel'?.061:.27)
        if(k==='wheel')flame(at,.34)
      })
      ring(k==='wheel'?'orange':'silver',...center,2,.07,k==='rotor')
      break
    }
    case 'spirit':flame([2.81,3.51,-1],2.08,'red');face([2.81,3.51,1.19],1.47);break
    case 'glue':case 'wring':case 'tears':
      for(let i=-2;i<=2;i++){
        const at=offset(h,i*.28,-1.31-i%2*.71,.39)
        rod(k==='glue'?'olive':'sky',h,at,k==='glue'?.14:.019,.05)
        ball(k==='glue'?'olive':'ice',...at,.19,.3,.19)
      }
      if(k==='wring')ctx.spiral(offset(h,0,-.87,0),'pink',.63,1.82)
      if(k==='tears')star('yellow',...offset(h,.21,.45,.5),.34)
      break
    case 'vision':case 'fangs':
      for(const s of sides){
        if(k==='vision'){ring('skin',...offset(head,s*.25,0,.57),.22,.05);line('rose',.034,head,[s*1.39,4.81,1],[s*3,5.84,2])}
        else rod('cream',offset(mouth,s*.14,.12,.08),offset(mouth,s*.14,-.24,.15),.085,0)
      }
      break
    case 'stitch':
      rod('silver',h,a,.067,0)
      for(let i=0;i<5;i++)for(const s of sides)rod('rose',[i*.54,.13,s*.39],[i*.54+.46,.13,-s*.39],.062)
      line('rose',.037,h,[2.73,2,1.31],[2.5,.14,.32])
      break
    case 'wash':
      rod('tan',[-4,5,-1],[4,5,-1],.042)
      for(const s of sides){
        box('white',s*2.53,3.95,-1,1.56,2.03,.12)
        for(const j of sides)box('brown',s*2.53+j*.52,5,-1,.16,.42,.22)
        face([s*2.53,4.31,-.92],.74)
      }
      break
    case 'tusks':case 'horns':
      for(const s of sides){
        const at=k==='tusks'?mouth:h
        line('cream',.171,at,offset(at,s*1,-.93,1),offset(at,s*1.51,-.82,1.89))
        rod('cream',offset(at,s*1.51,-.82,1.89),offset(at,s*1.6,.41,2.67),.171,0)
      }
      break
    case 'soul':
      line('lilac',.16,h,[2.61,4,1],[3.32,2.46,1],[2.37,1.41,1])
      ball('white',...a,.54);face(offset(a,0,0,.51),.51)
      break
    case 'film':
      for(let i=0;i<7;i++){
        const at=offset(head,.67+i*.61,.41*Math.sin(i),1)
        box('ink',...at,.63,1.03,.065)
        box('sand',...offset(at,0,0,.05),.53,.61,.03)
        for(const s of sides)box('white',...offset(at,0,s*.41,.05),.14,.11,.022)
      }
      break
    case 'mochi':
      for(const s of sides)for(let i=0;i<2;i++){
        const at=[s*(2.51+i*.65),2.52+i*2.82,-.5]
        ring('cream',...at,1,.31)
        ctx.punch(at,offset(at,0,0,2.15),'ink',.74)
      }
      break
    case 'candy':
      for(let i=-4;i<=4;i++){
        const y=3.12+Math.cos(i)*.83
        fade(box(i%2?'pink':'rose',i*.65,y/2,1.73,.69,y,.44),.68)
        ball('pink',i*.65,y,1.73,.34)
        ball('rose',i*.65,y-.41,2,.17,.48,.16)
      }
      break
    case 'prosthesis':ctx.punch(l,offset(l,-1.42,.51,1),'pink',.41);break
    case 'genie':
      line('sky',.32,[0,2.58,.42],[3,2,0],[3.26,4.54,.41])
      creature([3.26,5.26,.46],1.26,'blue')
      rod('gold',[4.53,2,1],[4.53,7.63,1],.094)
      ctx.arc('silver',[4.53,6.64,1],1,-1.24,1.24,.37)
      break
    case 'book':case 'books':
      book(a,1.51)
      if(k==='books')book(l,.47)
      else creature(offset(a,0,0,.37),.51,'gray')
      break
    case 'slingshot':for(const s of sides)line('red',.051,offset(head,s*.44,0,0),[s*2,4,-1],[0,4,-3]);break
    case 'brachio':
      line('ochre',.54,[0,2,0],[3.5,1,0],[4,4,0],[2.61,6,1])
      ball('yellow',2.61,6,1,.73,.68,1.13);face([2.61,6,2.1],.63)
      break
    case 'brain':
      for(const s of sides)for(let i=0;i<6;i++)ball('pink',...offset(head,s*.46,.74+i*.59,0),.69,.55,.88)
      break
    case 'gloves':
      for(const at of [h,l]){fist(p,parts,at,'red',4.38);star('gold',...offset(at,0,0,.81),.42)}
      break
    case 'mask':
      ball('cream',...offset(head,.51,0,.71),.61,.71,.24)
      face(offset(head,.51,0,.96),.62)
      break
    case 'paths':
      for(const s of sides){
        line('red',.12,[0,3,0],[s*2,2,1],[s*3,4,0],[s*2.5,6,1])
        rod('red',[s*2.5,6,1],[s*2,6.94,1.4],.42,0,4)
      }
      break
    case 'thorns':for(const s of sides)thorns([s*1.96,0,1],[-s*2.74,5.71,1]);break
    case 'flag':
      rod('brown',h,[1.69,7,0],.07)
      for(let i=0;i<10;i++)box('red',1.8+i*.29,6.1,.21*Math.sin(i),.31,1.74,.19)
      star('gold',3.08,6.1,.41,.61)
      break
    case 'fold':
      for(let i=0;i<9;i++)box('tan',i*.48,Math.pow(i/4,2),0,.76,.44,3.21).rotation.z=i*.16
      break
    default:return false
  }
  return true
}

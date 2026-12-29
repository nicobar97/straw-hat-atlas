import {sides,shade} from './shapes.js'
import {sweep,fist,ink,mix,sample} from './crew/sculpt.js'

function sword(p,parts,at,angle){
  const blade=parts(p.group('Poison sword',...at))
  blade.parent.rotation.z=angle
  blade.drum('brown',0,0,0,.056,.055,.62)
  blade.drum('gold',0,.298,0,.144,.146,.039)
  sweep(blade,'silver',[[0,.312,0,.067],[.023,1.31,0,.057],[.11,1.93,0,0]],4)
  blade.line(0x9fe680,.016,[.056,.315,0],[.067,1.181,0],[.108,1.91,0])
}

// The six load-bearing arms grasp the blades beyond the contact patch.
export function octopus(p,parts,h){
  for(const s of sides)for(let i=0;i<3;i++){
    const q=parts(p.group('Tentacle'))
    const z=(1-i)*1.04,x=s*(1.134+i*.436)
    const end=[x+s*.452,.627+i*.61,z]
    const contact=.017+i*.014
    const path=[[s*.173,h-.026,0,.281],[s*.52,h*.55,z*.738,.252],[x*.813,.181+contact,z,.182],[x,.147+contact,z,.146],[...end,.108],[x+s*.294,end[1]+.137,z+.07,.064],[x+s*.216,end[1]+.046,z+.096,0]]
    sweep(q,0xbd5269,path,22)
    for(let j=0;j<9;j++){
      const [a,b,d,r]=sample(path,.154+j*.054)
      q.ball('rose',a,b,d+r*.88,.055,.055,.046)
    }
    sword(q,parts,end,-s*(1.732-.583*i))
  }
}

function squidArm(p,parts,s,i,y,c){
  const a=parts(p.group('Power arm'))
  const start=[s*.572,y-.289*i,-.133]
  const elbow=[s*(1.041+i*.286),y+.769-i*.579,-.584+i*.236]
  const hand=[s*(1.311+i*.452),y+1.178-i*.582,.212]
  sweep(a,c,[[...start,.264],[...mix(start,elbow,.51),.245],[...elbow,.154],[...mix(elbow,hand,.44),.211],[...hand,.111]])
  fist(a,parts,hand,c,1.124)
  a.rod('gold',mix(elbow,hand,.72),mix(elbow,hand,.89),.164,.147)
  a.ball(c,s*.362,y-.402-i*.309,.396,.384,.195,.184)
}

export function officerGear(p,d,hand,s,y,c){
  const {name,parts}=d
  if(name==='Hyouzou')sword(p,parts,hand,-s*.235)
  if(name==='Ikaros Much'){
    for(let i=0;i<3;i++)squidArm(p,parts,s,i,y,c)
    const spear=parts(p.group('Squid spear',...hand))
    spear.parent.rotation.z=-s*.486
    spear.parent.rotation.x=.449
    spear.drum('navy',0,.438,0,.046,.057,2.77)
    spear.rod('silver',[0,1.777,0],[0,2.521,0],.164,0,5)
  }
  if(name==='Zeo'){
    for(let j=0;j<=16;j++){
      const t=j/16
      const link=p.ring('gray',hand[0]+s*.792*t,hand[1]-.771*Math.sin(t*2.18),hand[2]+.502*t,.089,.028)
      link.rotation.y=j%2?1.19:0
    }
    p.ball(ink,hand[0]+s*.792,hand[1]-.632,hand[2]+.502,.251)
    for(let j=0;j<5;j++){
      const x=s*(.555+j*.106)
      sweep(p,ink,[[x,y+.188,.173,.016],[x+s*.068,y-.055,.347,.052],[x-s*.147,y-.312,.407,0]])
    }
  }
  if(name==='Dosun'&&s===-1){
    const mallet=parts(p.group('War hammer',...hand))
    mallet.parent.rotation.z=.415
    mallet.drum('brown',0,.623,0,.058,.078,3.54)
    mallet.rod('gray',[-.793,2.086,0],[.793,2.086,0],.383)
    for(const j of sides)mallet.rod('silver',[j*.651,2.086,0],[j*.851,2.086,0],.441)
  }
  if(name==='Hody Jones'){
    for(let i=0;i<8;i++){
      const x=s*(.371+i*.104)
      sweep(p,'gold',[[x,y+.102,-.338,.183],[x*1.099,y+.216,-.136,.119],[x*1.187,y+.307-i*.046,.072,0]])
    }
    sweep(p,ink,[[s*.584,y+.094,-.176,.321],[s*1.017,y-.374,-.482,.451],[s*.873,y-1.621,-.531,.382],[s*.987,y-2.513,-.771,0]])
    for(let i=0;i<6;i++)p.ring('white',s*.994,y-.391-i*.223,-.876,.091,.022)
    p.line(shade(c,.71),.017,[s*.883,y+.046,.417],[s*1.139,y-.078,.436],[s*1.217,y-.149,.388])
  }
}

export function officerHead(q,name,c){
  const wide=name==='Dosun',squid=name==='Ikaros Much'
  if(wide){
    q.rod(c,[-1.31,.048,.017],[1.31,.048,.017],.342)
    q.ball(c,0,.033,.475,.539,.212,.211)
    for(const s of sides){
      q.ball('white',s*1.214,.035,.311,.126,.091,.072)
      q.ball(ink,s*1.214,.035,.38,.037,.067,.018)
    }
  }
  if(name==='Zeo'){
    for(let i=0;i<8;i++)sweep(q,'white',[[0,.478,.4-i*.106,.146],[0,.991,.348-i*.119,.104],[0,1.682-i*.053,.252-i*.142,0]])
  }
  if(name==='Hody Jones'){
    for(const s of sides)for(let i=0;i<10;i++){
      const z=.31-i*.102
      sweep(q,'white',[[s*.357,.732,z,.144],[s*.734,.507,z,.163],[s*.849,.145,z,.136],[s*.763,-.175,z,.144],[s*.981,-.507,z,.125],[s*.928,-.753,z,.016]])
    }
  }
  if(squid){
    q.ball(c,0,-.116,.719,.214,.187,.241)
    for(let j=-4;j<=4;j++){
      const x=j*.127
      sweep(q,c,[[x,-.214,.512,.088],[x*1.199,-.608,.712,.104],[x*1.378,-1.318+.044*j*j,.884,.068],[x*1.704,-1.47+.042*j*j,.747,0]])
      for(let k=0;k<4;k++)q.ball('rose',x*(1.17+.049*k),-.568-k*.162+.018*j*j,.806+.034*k,.034)
    }
  }
  if(name==='Daruma'){
    for(const s of sides){
      q.ball('white',s*.238,.076,.594,.133,.122,.079)
      q.ball(ink,s*.238,.076,.669,.049)
    }
    q.ball('wine',0,-.216,.624,.556,.274,.223)
    for(const s of sides)for(let j=-5;j<=5;j++){
      const x=j*.089,z=.815-.004*j*j
      q.rod('cream',[x,-.216+s*(.24-.004*j*j),z],[x,-.216+s*.044,z+.031],.059,0)
    }
  }
  for(const s of sides)for(let j=0;j<7;j++){
    const curl=name==='Hody Jones'?.163:0
    const length=wide||curl?1.486:name==='Hyouzou'?1.04:.574
    const x=s*(.561-j*.064),z=.111-j*.102
    sweep(q,'white',[[x,.426,z,.153],[x*1.227,.585,z-.336,.177],[x*1.426,.341,z-.746,.148],[x*1.519+s*curl,.114-length*.47,z-.907,.144],[x*1.68,.041-length,z-1.102,0]])
  }
}

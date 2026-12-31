import {form,sweep,fist,joint,ink,brass} from './sculpt.js'
import {around,sides} from '../shapes.js'

export function duke(root,d){
  const {name,parts,look}=d,p=parts(root),dog=name==='Inuarashi'
  const moon=d.form==='sulong',raid=moon||look?.id==='raid',injured=!raid&&!look
  const fur=moon?'white':dog?0x855039:0xf9bd29
  const width=dog?.61:.914,hip=dog?1.31:.776,top=dog?'navy':'white'
  const u=parts(p.group('Upper body'))
  for(const s of sides){
    const x=s*(dog?.276:.464)
    if(dog&&s===1&&(injured||raid)){
      p.drum('white',x,1.103,0,.197,.159,.463)
      for(let j=0;j<4;j++)p.drum('silver',x,.942+.089*j,0,.189,.181,.017).rotation.z=j%2?.13:-.13
      if(raid){
        p.drum(brass,x,.909,0,.249,.242,.067)
        p.rod('silver',[x,.912,0],[x+.171,0,.195],.102,0,4)
      }else{
        p.rod('brown',[x+.228,0,.079],[x+.262,2.073,.026],.052)
        p.box('brown',x+.258,2.064,0,.237,.066,.123)
      }
      continue
    }
    p.ball(dog?ink:'brown',x,.076,.067,.191,.076,.278)
    p.rod(dog?'white':fur,[x,.098,0],[x,.687,0],.122,.158)
    if(!dog)for(let j=-1;j<=1;j++)p.ball(fur,x+j*.089,.142,.209,.061,.071,.11)
    sweep(p,top,[[x,.354,.022,.182],[x,.57,0,dog?.224:.372],[x*.86,hip,0,dog?.217:.346],[x*.68,hip+.154,0,.203]])
  }
  form(u,top,[[hip-.079,width*.838,.354],[hip+.168,width,.462],[1.658,width,.486],[2.116,width*.849,.408],[2.341,width*.343,.243]])
  form(u,dog?'wine':'red',[[.242,width*1.497,.641,0,-.398,1.154],[1.372,width*1.42,.633,0,-.263,1.191],[2.148,width*1.187,.493,0,-.105,.994],[2.355,.362,.331,0,-.057,.623]],{folds:12,ripple:.059})
  if(dog){
    for(let i=-3;i<=3;i++)u.line('gray',.008,[i*.126,1.31,.398-.017*i*i],[i*.127,1.71,.491-.014*i*i],[i*.109,2.146,.421-.014*i*i])
    if(injured)for(let i=0;i<6;i++)u.box('white',0,1.617+i*.091,.471,.414,.106,.047).rotation.z=.041*(i%3)
    for(const s of sides)for(let j=0;j<17;j++)u.ball('cream',s*(.343+.032*j),2.338-.119*j,.189-.026*j,.097)
    u.drum('blue',0,1.327,0,.647,.652,.124,.739)
    u.box(brass,0,1.33,.478,.217,.168,.044)
    u.box('navy',0,1.33,.512,.138,.093,.027)
    sweep(u,fur,[[0,1.299,-.348,.147],[.341,1.036,-.791,.159],[.763,1.087,-1.227,.211],[.862,1.627,-1.286,0]])
  }else{
    u.drum(0xe17293,0,1.043,0,.977,.936,.531,.529)
    around(27,(x,z)=>u.rod('wine',[x*.934,.791,z*.503],[x*.977,1.303,z*.522],.009))
    for(const s of sides)for(let j=0;j<5;j++)u.ring('yellow',s*1.081,.617+j*.343,.044,.094,.026)
    for(const s of sides)for(let i=0;i<3;i++)u.line('brown',.031,[s*.714,2.001-i*.115,.117],[s*.897,1.959-i*.115,.221],[s*1.092,1.929-i*.115,.166])
    const tail=t=>[1.192*Math.sin(t*2.519),.699+1.141*t,-.613-.874*t]
    for(let j=0;j<14;j++)u.rod(j%2?'brown':fur,tail(j/14),tail((j+1)/14),.258,.273)
    u.ball(fur,...tail(1),.264)
  }
  for(const s of sides){
    const x=s*(width+.093),arm=joint(u,parts,'Shoulder',x,2.113,.011)
    const elbow=[x*1.107,1.643,.203],hand=[x*.919,1.157,.365]
    sweep(arm,dog?'navy':fur,[[x*.793,2.151,.027,.206],[x,1.956,.083,.234],[...elbow,.166]])
    if(s===1&&!dog&&(injured||raid)){
      arm.rod(raid?ink:'white',elbow,[x*.773,1.381,.469],.193,.181)
      // Anchor Sulong effects on the replacement hand between the barrels.
      if(raid)arm.group('Hand',x*.684,1.382,.728)
      if(raid)for(const side of sides){
        arm.rod('gray',[x*.784+side*.074,1.39,.463],[x*.684+side*.074,1.382,.91],.074)
        arm.ball(ink,x*.684+side*.074,1.382,.911,.051,.051,.019)
      }
      else for(let j=0;j<4;j++)arm.ball('white',x*.823-j*.042,1.432-j*.039,.433+j*.042,.185,.161,.147)
    }else{
      arm.rod(fur,elbow,hand,.163,.128)
      fist(arm,parts,hand,fur,.881)
      if(dog&&s<0&&!injured){
        arm.rod('brown',[x*.91,.963,.385],[x*.91,1.369,.385],.052)
        arm.drum(brass,x*.91,1.37,.385,.121,.121,.037)
        arm.rod('silver',[x*.91,1.37,.385],[x*1.623,2.854,.483],.054,.003,4)
      }
    }
  }
  const g=u.group('Head',0,2.607,.234),q=parts(g)
  g.scale.setScalar(dog?.61:.764)
  if(!dog)around(29,(x,y,i)=>{
    const r=1.177+.137*Math.sin(i*9)
    sweep(q,fur,[[x*.426,y*.426,-.259,.278],[x*.816,y*.816,-.241,.211],[x*r-y*.114,y*r+x*.114,-.146,0]])
  })
  q.ball(fur,0,0,0,.707,.719,.633)
  for(const s of sides){
    if(dog){
      q.ball(ink,s*.627,-.127,-.093,.204,.687,.263)
      q.ball('white',s*.162,-.472,.478,.286,.404,.241)
      if(!moon){
        q.ring(brass,s*.259,.026,.642,.149,.021)
        q.ball('navy',s*.259,.026,.641,.144,.123,.039)
      }
    }else{
      q.rod(fur,[s*.426,.399,0],[s*.734,.936,.014],.204,.008)
      q.line(ink,.031,[s*.066,.017,.656],[s*.281,.113,.641],[s*.437,.126,.52])
      for(let j=0;j<3;j++)q.line('brown',.012,[s*.221,-.256,.736],[s*.489,-.199-j*.056,.713],[s*.972,-.113-j*.131,.649])
    }
  }
  if(dog&&injured)q.ball('white',0,.579,0,.543,.251,.49)
  if(!dog)for(let j=0;j<9;j++){
    const a=3.46+j*.311
    sweep(q,fur,[[.556*Math.cos(a),.524*Math.sin(a),.261,.144],[.831*Math.cos(a),.795*Math.sin(a),.24,.177],[1.196*Math.cos(a),1.128*Math.sin(a),.137,0]])
  }
  q.ball('cream',0,-.211,.579,.448,.281,dog?.411:.215)
  q.ball(ink,0,-.121,dog?.942:.786,.128,.081,.064)
  q.ball(ink,0,-.353,dog?.887:.749,.384,.162,.083)
  for(let i=-3;i<=3;i++)for(const s of sides)q.rod('white',[i*.091,-.353+s*(.137-.006*i*i),dog?.946:.817],[i*.091+.021*s,-.349,dog?.967:.836],.049,0,4)
  if(dog&&injured)for(let i=0;i<5;i++)q.drum('white',0,.336+.091*i,0,.72-i*.054,.742-i*.049,.126,.92).rotation.z=i%2?.061:-.081
  if(dog&&!injured&&!moon){
    q.ball('silver',0,.449,0,.787,.521,.69)
    q.drum(brass,0,.381,0,.81,.81,.133)
  }
  if(!dog)q.line('brown',.021,[.367,.419,.43],[.254,.149,.631],[.266,-.288,.749])
}

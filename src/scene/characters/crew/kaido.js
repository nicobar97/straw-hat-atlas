import {form,sweep,surface,fist,joint,shoe,ink,mix} from './sculpt.js'
import {emperorPortrait} from './emperors.js'
import {pi,shade,sides} from '../shapes.js'

const skin=0xc48b69,mane=0x171420,cloth=0x292344,rope=0xe0dce1,scar=0x763e36
function dragonArm(p,d,s){
  const elbow=[s*1.859,2.994,.276],hand=s<0?[-1.95,2.361,1.049]:[1.912,1.691,.412]
  const arm=joint(p,d.parts,'Shoulder',s*1.221,3.911,.071)
  const mesh=sweep(arm,skin,[[s*1.024,4.059,0,.485],[s*1.548,3.804,.073,.603],[s*1.807,3.348,.163,.501],
    [...elbow,.316],[...mix(elbow,hand,.39),.406],[...mix(elbow,hand,.859),.244],[...hand,.217]],36)
  const wrist=mix(elbow,hand,.737)
  arm.rod(ink,mix(elbow,hand,.585),mix(elbow,hand,.904),.385,.356)
  for(let i=0;i<9;i++){
    const a=2*pi*i/9
    arm.rod(0xbea05b,[wrist[0]+.337*Math.sin(a),wrist[1],wrist[2]+.337*Math.cos(a)],
      [wrist[0]+.598*Math.sin(a),wrist[1]+.109,wrist[2]+.598*Math.cos(a)],.108,0)
  }
  fist(arm,d.parts,hand,skin,2.052,s*.047).scale.x*=-s
  if(s>0){
    const pos=mesh.geometry.attributes.position,cols=pos.count/31
    // Interpolate the actual arm mesh so scale markings stay flush with the skin.
    function patch(row,col){
      const i=Math.floor(row),j=Math.floor(col),v=row-i,u=col-j
      const a=i*cols+(j%cols),b=i*cols+((j+1)%cols)
      return [0,1,2].map(k=>{
        const at=n=>pos.array[3*n+k]
        return (1-v)*((1-u)*at(a)+u*at(b))+v*((1-u)*at(a+cols)+u*at(b+cols))+(k===2?.014:.006)
      })
    }
    for(let i=2;i<21;i+=2)for(let j=0;j<cols;j+=cols/12){
      const col=j+(i%4)*cols/48
      const [x,,z]=patch(i,col)
      if(x<1.38||z<.104)continue
      surface(arm,0xb44928,8,4,(u,t)=>patch(i-1+t*(1.34+.67*Math.sin(pi*u)),col+u*cols/12),true)
    }
    arm.ball(rope,2.041,2.824,.578,.194,.226,.103)
    for(const t of sides)arm.ball(ink,2.041+t*.084,2.848,.668,.047,.061,.023)
    for(let i=-2;i<=2;i++)arm.rod(rope,[2.041+i*.059,2.766,.628],[2.041+i*.081,2.493,.592],.026)
  }else{
    const g=arm.group('Hassaikai',...hand),q=d.parts(g)
    g.rotation.z=.064
    q.rod(ink,[0,-2.116,0],[0,.601,0],.164,.106)
    q.ring(ink,0,.681,0,.134,.051)
    q.drum(ink,0,-1.472,0,.199,.281,1.424)
    for(let i=0;i<6;i++)for(let j=0;j<7;j++){
      const a=j*2*pi/7+i*.489,y=-.863-i*.23
      q.rod(0x413b4d,[0,y,0],[.439*Math.sin(a),y-.107,.439*Math.cos(a)],.112,.001)
    }
  }
}

export function kaidoBase(p,d){
  const legs=d.parts(p.group('Lower body')),body=d.parts(p.group('Upper body'))
  body.parent.userData.hip=2.173
  form(body,cloth,[[.662,2.609,.958,0,-.726,1.367],[2.402,2.511,1.062,0,-.658,1.343],[4.093,2.006,.862,0,-.279,1.233],[4.565,1.274,.639,0,-.221,.742]],{folds:18,ripple:.062,segments:96})
  form(body,skin,[[1.991,.924,.598],[2.651,1.013,.685],[3.261,1.244,.744],[3.912,1.579,.838],[4.141,1.466,.711],[4.467,.512,.329],[4.676,.227,.162]])
  for(const s of sides){
    const x=s*.919
    shoe(legs,d.parts,x,0,s,ink,'shoe',1.117)
    legs.rod(ink,[x,.161,0],[s*.898,.953,.021],.104,.219)
    sweep(legs,0x353639,[[s*.382,2.072,0,.448],[s*.709,1.546,0,.537],[s*.887,1.063,.078,.426],[s*.9,.89,.059,.166]])
    for(let i=0;i<4;i++)for(let j=0;j<7;j++){
      const x=s*(.624+j*.22+.169*i),y=4.694-j*.111-i*.468
      sweep(body,i%2?cloth:shade(cloth,1.269),[[x*.78,y-.332,-.39,.186],[x,y,-.283,.21],[x+s*.345,y-.22,-.28,.012]])
    }
    body.ball(skin,s*.588,3.873,.53,.76,.447,.362).rotation.z=s*.121
    for(let j=0;j<3;j++)body.ball(skin,s*.336,3.442-.331*j,.57-j*.014,.396,.226,.221)
    dragonArm(body,d,s)
  }
  for(const path of [[[-1.103,3.369,.408],[-.667,3.12,.742],[-.248,2.751,.779]],[[-.888,2.831,.489],[-.616,3.206,.771],[-.146,3.461,.799],[.119,3.556,.807]]]){
    body.line(scar,.046,...path)
    for(const [x,y,z] of path.slice(1,-1))body.rod(scar,[x-.043,y+.112,z],[x+.073,y-.091,z+.043],.009,.014)
  }
  form(body,0x602538,[[1.541,1.101,.742],[1.932,1.036,.679],[2.287,1.058,.697]],{folds:38,ripple:.032,segments:114})
  for(let i=0;i<24;i++){
    const a=i*pi/12
    body.ball(rope,1.039*Math.sin(a),2.374+.047*Math.sin(6*a),.738*Math.cos(a),.177,.198,.146).rotation.z=-.49
  }
  for(const s of sides){
    for(let i=0;i<4;i++)body.box(rope,s*.606,2.171-i*.193,.691,.104,.192,.041).rotation.z=i%2?.472:-.472
    for(let i=0;i<8;i++){
      const a=i*pi/7
      body.ring(0xbba05d,s*(.971+.457*i/7),1.898-.31*Math.sin(a),.439,.096,.029).rotation.y=i%2?.894:0
    }
    sweep(body,0x693b72,[[s*.877,2.392,.352,.181],[s*1.106,2.278,.499,.228],[s*1.298,1.851,.493,.199],[s*1.449,1.741,.199,.111]])
  }
  const h=body.group('Head',0,4.833,.321),q=d.parts(h)
  h.scale.set(.358,.403,.381)
  emperorPortrait(q,{...d,skin,hair:mane})
  q.ball(mane,0,.22,-.318,.784,.754,.626)
  for(const s of sides){
    sweep(q,'cream',[[s*.584,.234,.061,.177],[s*1.423,-.087,.083,.237],[s*2.013,-.089,.046,.262],[s*2.064,.587,.029,.177],[s*1.796,1.324,.11,.086],[s*1.875,1.819,.125,0]])
    for(let i=0;i<7;i++){
      const v=i*.305
      sweep(body,mane,[[s*.576,4.621,-.317,.138],[s*1.729,4.263-v,-.398,.187],[s*2.236,4.184-v,-.175,.166],[s*2.613,4.436-v,-.321,0]])
    }
    for(let i=0;i<6;i++)sweep(q,mane,[[s*.361,.642,-.26,.261],[s*(.844+.189*i),.478,-.463,.31],[s*(1.421+.334*i),.376-i*.243,-.695,.214],[s*(1.656+.376*i),.717-i*.259,-.878,0]])
    sweep(body,mane,[[s*.136,4.694,.544,.027],[s*.567,4.389,.734,.048],[s*.772,4.059,.948,.067],[s*.736,3.612,.964,.049],[s*1.133,3.116,.831,.071],[s*1.398,2.24,.692,.008]])
  }
}

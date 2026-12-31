import {lawFinish} from './heart-pirates.js'
import {kobySpec} from './koby.js'
import {sabo} from './sabo.js'
import {doflamingo} from './doflamingo.js'
import {hancock} from './hancock.js'
import {dragon} from './dragon.js'
import {garp} from './garp.js'
import {katakuri} from './katakuri.js'
import {admiralBorsalino} from './borsalino.js'
import {rayleigh} from './rayleigh.js'
import {bonClay} from './bon-clay.js'
import {standingVivi} from './vivi.js'
import {standingKuma} from './kuma.js'
import {swordFinish} from '../../../data/treasures.js'
import {ace} from './ace.js'
import {face} from './faces.js'
import {surface,joint,stance,form,sample,sweep,strip,fist,shoe,trousers,sash,ink,skin,tan,brass,mix} from './sculpt.js'
import {chest,jacket} from './east-blue.js'
import {emperorPortrait} from './emperors.js'
import {hairdo,headwear} from '../head.js'
import {equipment} from '../props.js'
import {sides,shade} from '../shapes.js'
import {mantle} from './captains.js'

// A fitted double-breasted front closes below the tie. Keep the two
// rows of buttons on the panel so they follow the same chest motion.
function admiralSuit(p,color,stripes,buttons=brass){
  const sections=[[3.69,.526,.394],[3.93,.529,.412],[4.32,.459,.37],
    [4.75,.594,.382,0,0,.105],[5.16,.735,.416,0,0,.341],
    [5.432,.724,.405,0,0,.419],[5.625,.331,.274,0,0,.651]]
  form(p,color,sections)
  for(const s of sides){
    const seam=[[s*.211,5.641,.224],[s*.293,5.426,.389],[s*.241,5.15,.415],[s*.06,4.747,.392],[-s*.076,4.547,.388]]
    const edge=[[s*.358,5.641,.178],[s*.427,5.426,.355],[s*.491,5.15,.33],[s*.212,4.747,.371],[-s*.068,4.547,.386]]
    strip(p,shade(color,1.126),seam,edge)
    p.line(shade(color,.49),.013,...seam)
    for(let i=0;i<3;i++)p.ball(stripes?0x673c16:buttons,s*(.184+i*.028),4.006+i*.28,i===1?.348:.377,.044)
    if(stripes)for(let i=0;i<4;i++){
      const angle=.13+i*.216
      const path=sections.filter(row=>!(row[5]>angle)).map(([y,w,r])=>[s*w*Math.sin(angle),y,r*Math.cos(angle)+.004])
      p.line(0xb28123,.012,...path)
    }
  }
}

export const featured={
  'Yasopp':{width:1.074,leg:.945,spread:.615,pose:[[-1.077,4.293,.469],[.585,3.994,.425]],skin:0xbd7652,sash:0x81392a,turn:.24,
    finish(p,q){
      for(const s of sides)for(let i=0;i<6;i++)p.star(brass,s*(.415+.031*i),4.169+i*.213,.256,.052)
      for(let j=0;j<13;j++){
        const a=1.136+j*.329
        sweep(q,'ochre',[[.58*Math.sin(a),.413,.607*Math.cos(a),.11],[.741*Math.sin(a),-.346,.759*Math.cos(a),.081],[.833*Math.sin(a),-1.529+.269*Math.sin(7*j),.833*Math.cos(a)-.209,.033]])
      }
      p.line('brown',.056,[-.491,5.431,.301],[-.038,4.898,.358],[.383,4.192,.287])
    }},
  'Lucky Roux':{width:1.689,leg:.653,spread:.438,pose:[[-1.088,5.024,.658],[.872,4.173,.575]],coat:0xbaa04e,size:.902,
    finish(p,q,d,legs,{left}){
      for(let j=0;j<10;j++){
        const rows=[]
        for(let i=0;i<5;i++){
          const a=(j+i*.25)*.21
          rows.push([3.556+a,.859-.301*(a-.887)**2,.704-.233*(a-.846)**2])
        }
        form(p,j%2?'green':'cream',rows)
      }
      for(const s of sides){
        q.ball('black',s*.264,-.023,.702,.221,.173,.058)
        q.ring(brass,s*.264,-.023,.709,.196,.026)
      }
      left.ball('brown',-1.144,5.416,.695,.197,.256,.17)
    }},
  'Benn Beckman':{width:1.209,leg:.925,spread:.514,pose:[[-1.077,4.876,.617],[.629,3.892,.399]],shirt:'navy',coat:0x393a4c,skin:tan,turn:-.212,
    marks({pen}){pen('wine',.009,[[.146,.23],[.181,.042],[.218,-.148]])},
    finish(p,q){
      q.rod('cream',[-.118,-.618,.608],[-.583,-.655,.934],.023)
      q.ball('red',-.583,-.655,.934,.025)
      for(let j=0;j<7;j++)p.rod(brass,[-.386+j*.115,3.789,.388],[-.386+j*.115,4.018,.388],.032)
      q.ball('silver',0,.213,-.753,.192,.204,.221)
      sweep(q,'silver',[[0,.121,-.841,.123],[.093,-.378,-.936,.15],[.229,-.936,-.968,0]])
    }},
  'Imu':{silhouette:true},
  'Rocks D. Xebec':{width:1.381,leg:.837,spread:.692,pose:[[-1.126,4.783,.462],[1.016,3.994,.521]],skin:tan,sash:'wine',coat:ink,turn:.24,bare:true,cuff:'red',
    marks({pen}){
      pen(0x75318b,.016,[[.237,.291],[.14,.11],[.253,.146],[.197,.048]])
      pen(0x75318b,.014,[[.198,-.085],[.143,-.17],[.227,-.149],[.172,-.288]])
    },
    finish(p,q,d){
      q.ball('navy',0,.327,-.254,.739,.647,.594)
      for(let j=0;j<24;j++){
        const a=j*Math.PI/12,x=Math.sin(a),z=Math.cos(a),h=.73+.52*Math.cos(3*a)+.24*Math.sin(7*a)
        const c=x<-.35||j%5===0?'white':0x194484
        sweep(q,c,[[.408*x,.391,.41*z-.121,.248],[.839*x,.708,.663*z-.156,.206],
          [1.223*x,h,.876*z-.414,.13],[1.658*x,h+.429,.931*z-.682,0]])
      }
      sweep(q,'navy',[[-.391,.714,.278,.091],[-.457,.327,.568,.046],[-.536,-.21,.615,.029],[-.481,-.646,.568,0]])
      for(const s of sides)q.ring(brass,s*.638,-.297,.036,.086,.02)
      if(d.form!=='reversi')for(const s of sides)for(let i=0;i<11;i++){
        const x=s*(.38+i*.067),y=5.63-.052*i
        sweep(p,ink,[[x,y,-.273,.156],[x+s*.176,y+.283,-.277,.179],[x+s*.409,y+.444+.174*Math.cos(i*3),-.411,0]])
      }
      for(let i=0;i<13;i++)p.ring(brass,-.206-.033*i,3.874-.297*Math.sin(i*Math.PI/12),.351-i*.017,.046,.014)
    }},
  'Dr. Vegapunk':{width:1.04,leg:.566,spread:.42,pose:[[-1.138,4.997,.476],[.731,4.271,.471]],shirt:'pink',size:.934,
    finish(p,q){
      sweep(q,'rose',[[0,-.491,.68,.122],[0,-.713,.859,.179],[.081,-1.092,.969,.136],[.126,-1.173,.991,0]])
      q.rod('brown',[0,.884,0],[.105,1.269,-.041],.056)
      q.ball('green',.273,1.172,-.021,.239,.066,.132).rotation.z=.34
      q.ball('red',0,.812,0,.635,.289,.626)
      for(const s of sides){
        sweep(q,'white',[[0,-.389,.71,.089],[s*.289,-.461,.682,.139],[s*.677,-.374,.456,.076],[s*.871,-.211,.334,0]])
        for(let i=0;i<4;i++)q.rod('white',[s*.506,.156-i*.089,0],[s*(1.027-i*.058),.466-i*.156,-.021],.162,0)
      }
      form(p,'white',[[2.539,.738,.479,0,0,.446],[3.929,.533,.396,0,0,.447],[4.243,.476,.353,0,0,.548]],{folds:11,ripple:.042})
    }},
  'Bon Clay':{width:.912,leg:1.021,spread:.703,pose:[[-1.332,5.541,.186],[1.359,5.321,.152]],belt:'rose',shirt:'blue',turn:.24,
    marks({oval}){for(const s of sides)oval('rose',s*.261,-.147,.052,.054,.021)},
    finish(p,q){
      q.drum('white',0,.517,0,.692,.715,.142,.91)
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8
        q.ball('green',.714*Math.sin(a),.516,.651*Math.cos(a),.056)
      }
      for(const s of sides){
        p.line('sky',.043,[s*.304,5.095,.346],[s*.159,5.154,.359],[s*.131,4.918,.357],
          [s*.285,4.657,.316],[s*.217,4.463,.308],[s*.062,4.344,.307])
        for(let i=0;i<6;i++)p.ball('white',s*(.47+i*.065),5.528-i*.033,-.006,.136)
      }
      form(p,'pink',[[3.364,.885,.689],[3.478,.808,.613],[3.874,.411,.328]],{folds:24,ripple:.091})
      for(const s of sides){
        sweep(p,'white',[[s*.612,5.312,0,.172],[s*.931,5.803,0,.098],[s*1.012,6.42,.047,.076],[s*.836,6.521,.183,.112]])
        p.rod('orange',[s*.836,6.521,.182],[s*.69,6.413,.391],.067,0)
        p.ball(ink,s*.823,6.554,.269,.027)
        for(let i=0;i<8;i++)p.ball('white',s*(.641+i*.088),5.494-i*.072,-.171,.103,.341,.071).rotation.z=-s*.753
      }
    }},
  'Arlong':{width:1.415,leg:.783,spread:.618,pose:[[-1.171,4.049,.541],[.673,3.98,.392]],shorts:true,sash:0x665281,skin:0xa3a5db,size:.706,
    finish(p,q,d,legs,{left,right}){
      q.rod(0xa3a5db,[0,-.224,.629],[0,-.176,1.726],.113,.041)
      for(const s of sides){
        for(let j=0;j<7;j++)q.rod(0x747cb0,[0,-.196,.792+j*.132],[s*(.226-j*.016),-.136,.846+j*.132],.078,0)
        for(let j=0;j<3;j++)q.line(0x434669,.016,[s*(.46+j*.057),-.32,.419-j*.066],[s*(.39+j*.063),-.59,.33-j*.04])
        for(let i=0;i<5;i++){
          const x=s*[.373,.366,.408,.534,.508][i],y=4.14+.291*i,z=[.192,.174,.215,.265,.277][i]
          p.star(ink,x,y,z,.138)
        }
      }
      if(d.has('cap')){
        q.drum(0x54382c,0,.661,0,.544,.746,.517)
        q.drum('cream',0,.432,0,.751,.754,.178)
        q.rod(0x9296c7,[0,.893,0],[0,1.256,-.159],.139,0)
        for(const s of sides)q.ball(0x54382c,s*.673,.243,.027,.093,.37,.31)
      }
      const red=0x931a30
      p.ball(red,.239,5.225,.324,.095,.138,.016)
      for(let j=0;j<9;j++){
        const a=j*.698
        p.rod(red,[.239+.117*Math.cos(a),5.225+.16*Math.sin(a),.326],[.239+.17*Math.cos(a+.18),5.225+.216*Math.sin(a+.18),.323],.029,.003)
      }
      left.rod(brass,[-1.097,4.196,.406],[-1.135,4.122,.473],.161,.155)
      for(let j=0;j<3;j++)right.line(red,.021,[.713+j*.05,4.21,.457],[.793+j*.043,4.319,.404],[.753+j*.06,4.38,.359])
    }},
  'Aramaki':{width:1.101,leg:1.036,spread:.59,pose:[[-1.137,4.969,.501],[.615,3.719,.414]],bare:true,coat:'white',skin:tan,
    finish(p,q,d,legs,{left}){
      for(const s of sides)q.ball(ink,s*.259,-.034,.691,.199,.114,.036).rotation.z=s*.189
      q.rod(ink,[-.096,-.042,.701],[.096,-.042,.701],.018)
      for(let j=0;j<6;j++){
        const a=j*1.047,x=-1.324+.562*Math.sin(a),z=.623+.459*Math.cos(a)
        sweep(left,j%2?'olive':'green',[[-1.133,4.915,.493,.091],[x,5.51,z,.077],[x-.299,6.14,z-.066,.041],[x+.009,6.434,z,0]])
        left.ball('green',x-.193,5.627,z,.091,.253,.039).rotation.z=.913
      }
    }},
  'Issho':{width:1.203,leg:.843,spread:.496,pose:[[-.731,3.947,.653],[.641,3.921,.411]],shirt:'purple',coat:'white',sash:ink,skin:tan,
    marks({pen,oval}){
      for(const s of sides){
        oval(tan,s*.179,-.019,.157,.082,.026)
        pen(ink,.007,[[s*.063,-.034],[s*.166,-.026],[s*.282,.015]],.031)
        pen('brown',.013,[[s*.252,.221],[s*.186,-.014],[s*.16,-.179]],.035)
      }
    },
    finish(p,q,d,legs,{left}){
      form(p,'purple',[[1.046,.906,.563],[2.94,.681,.483],[3.91,.516,.384]],{folds:18,ripple:.059})
      left.rod('brown',[-.731,3.947,.653],[-.754,.616,.664],.045)
      left.ball(brass,-.731,4.157,.653,.077)
    }},
  'Sengoku':{width:1.324,leg:.844,spread:.591,pose:[[-.642,4.063,.426],[.392,4.631,.659]],coat:'white',shirt:'cream',tie:ink,skin:tan,
    finish(p,q){
      for(const s of sides){
        q.ring(ink,s*.27,-.052,.692,.174,.017)
        q.ball('white',s*.236,1.235,.009,.286,.054,.107).rotation.z=s*.433
        for(let i=0;i<3;i++)p.box(['red','blue','gold'][i],s*(.372+i*.071),5.226,.306,.066,.136,.049)
      }
      q.rod(ink,[-.096,-.052,.692],[.096,-.052,.692],.014)
      q.ball('white',0,1.117,0,.187,.113,.311)
      q.rod('gold',[0,1.146,.21],[0,1.118,.507],.074,0)
      for(let j=0;j<7;j++)q.ball(ink,.031*Math.sin(j*3),-.686-j*.114,.451,.121-j*.008,.126,.118)
    }},
  'Enel':{width:1.021,leg:.946,spread:.544,pose:[[-1.147,4.52,.411],[1.121,5.067,.566]],bare:true,sash:'blue',cuff:'gold',turn:.224,
    finish(p,q,d,legs,{left,right}){
      p.ring(brass,0,5.496,-.461,1.331,.053)
      for(const s of sides){
        sweep(p,skin,[[s*.394,6.163,.118,.049],[s*.422,5.731,.412,.043],[s*.347,5.147,.475,.04],[s*.308,4.466,.39,.065]])
        p.ring(brass,s*.308,4.411,.395,.078,.021)
        p.ball(brass,s*.308,4.349,.398,.059)
        const arm=s<0?left:right,hand=s<0?[-1.147,4.52,.411]:[1.121,5.067,.566],elbow=[s*.932,4.52,hand[2]*.266]
        for(let i=0;i<5;i++){
          arm.rod(brass,mix(elbow,hand,.29+i*.11),mix(elbow,hand,.375+i*.11),.194-i*.007)
          legs.drum(brass,s*.544,.268+i*.054,0,.159,.159,.041)
        }
      }
      for(let j=0;j<4;j++){
        const a=(j-1.5)*.873,x=1.331*Math.sin(a),y=5.496+1.331*Math.cos(a)
        p.ball('cream',x,y,-.442,.347,.346,.12)
        p.ring(brass,x,y,-.439,.347,.038)
        for(let i=0;i<3;i++){
          const point=(angle,r,w)=>[x+r*Math.cos(angle+i*2.094),y+r*Math.sin(angle+i*2.094),-.321,w,.018]
          p.ball(ink,x+.15*Math.cos(i*2.094),y+.15*Math.sin(i*2.094),-.319,.096,.096,.022)
          sweep(p,ink,[point(-.43,.133,.037),point(0,.162,.134),point(.514,.214,.088),point(1.37,.282,0)])
        }
      }
      form(p,0x459995,[[2.486,.73,.697,0,0,.462],[2.738,.703,.667,0,0,.444],[3.869,.566,.407,0,0,.15]],{distort:([x,y,z])=>[x,y+x*.49,z]})
      left.rod(brass,[-1.59,6.767,.411],[-.334,.399,.411],.04)
      left.ball(brass,-1.59,6.767,.411,.059)
    }},
  'Smoker':{width:1.266,leg:.847,spread:.589,pose:[[-1.056,4.059,.417],[.762,3.718,.413]],cuff:0x485644,skin:tan,
    marks({pen}){pen('wine',.009,[[.237,.164],[.156,.027],[.218,-.141]])},
    finish(p,q,d){
      if(!d.look){
        for(const s of sides){
          q.box(ink,s*.249,-.041,.706,.413,.153,.069).rotation.z=s*.211
          q.rod(ink,[s*.442,0,.7],[s*.661,.037,.021],.019)
          for(let i=0;i<5;i++){
            const t=i*.027
            q.line(0x65382f,.01,[s*(.199-t),.197-t,.671],[s*(.228-t),.166-t,.677])
          }
        }
        q.rod(ink,[-.061,-.074,.71],[.061,-.074,.71],.022)
        mantle(p,'white',brass,.847)
        for(const [x,y,z] of [[-.677,4.234,-1.04],[.402,5.699,-.786]]){
          p.rod('brown',[x,y,z],[x,y,-.269],.093)
          p.ring('brown',x,y,z,.082,.022).rotation.y=1.57
        }
        p.rod('silver',[-1.056,3.719,-1.126],[.941,6.488,-.671],.068)
        p.rod('brown',[.941,6.488,-.671],[1.472,7.213,-.61],.072)
        p.line('silver',.048,[.911,6.432,-.679],[1.081,6.31,-.61],[.819,5.948,-.61])
      }
      p.ball('navy',0,3.698,0,.447,.228,.255)
      p.box(brass,0,3.85,.374,.219,.156,.044)
      p.box(ink,0,3.85,.396,.161,.099,.022)
      for(const s of sides)q.rod('brown',[s*.079,-.598,.597],[s*.227,-.693,1.221],.042)
      for(let j=0;j<20;j++){
        const a=j*.314
        p.ball(d.look?0x648476:0x15494a,.599*Math.sin(a),5.557-.171*Math.cos(a),.291*Math.cos(a),d.look?.136:.207)
      }
      for(let j=0;j<5;j++)p.rod('brown',[.401+j*.057,4.748,.279],[.411+j*.057,5.121,.306],.027)
    }},
  'Rob Lucci':{width:1.074,leg:.986,spread:.459,pose:[[-.566,3.682,.273],[.802,4.539,.695]],shirt:'white',tie:ink,turn:.262,belt:ink,
    finish(p,q,d){
      const dock=d.look?.id==='dock'
      if(d.look)p.ball(dock?'brown':ink,0,3.681,0,.441,.246,.243)
      if(dock)for(const s of sides){
        p.line(ink,.04,[s*.271,3.916,.263],[s*.24,4.57,.246],[s*.351,5.24,.294],[s*.352,5.512,.227],[s*.321,5.527,-.17],[s*.211,4.51,-.212],[s*.243,3.891,-.259])
        p.box(brass,s*.27,3.997,.288,.105,.147,.036)
      }
      const hat=d.basePose?'white':ink
      q.rod(ink,[0,-.644,.509],[0,-.988,.405],.099,.003)
      p.ball('white',-.702,5.739,.041,.163,.241,.15)
      p.ball('white',-.683,5.959,.095,.116)
      p.rod('orange',[-.683,5.946,.167],[-.683,5.929,.311],.056,0)
      for(const s of sides)p.ball(ink,-.683+s*.071,5.972,.177,.019)
      if(dock)return
      p.drum(hat,-.683,6.072,.095,.156,.154,.031)
      p.drum(hat,-.683,6.148,.095,.114,.111,.144)
      if(d.basePose){
        p.drum(ink,-.683,6.113,.095,.116,.116,.034)
        p.line(ink,.016,[-.786,5.881,.129],[-.702,5.769,.213],[-.607,5.881,.129])
        p.rod(ink,[-.702,5.787,.21],[-.702,5.622,.195],.022,.031)
      }
    }},
  'Bartholomew Kuma':{width:1.946,leg:.567,spread:.438,pose:[[-1.126,4.987,.685],[.717,4.194,.512]],shirt:ink,cuff:'white',size:.734,skin:tan,
    finish(p,q,d,legs,{left,right}){
      form(p,ink,[[3.485,.521,.378],[3.841,.685,.446],[4.438,.846,.572],[4.986,.914,.563],[5.396,.892,.49],[5.64,.306,.242]])
      for(const s of sides)for(let j=0;j<5;j++)p.ball('white',s*(.447+.027*j),3.817+j*.116,.326+.009*j,.044,.061,.031)
      p.ring('white',0,4.592,.569,.261,.029)
      for(const s of sides)p.line('white',.034,[s*.218,4.726,.584],[s*.413,4.871,.506],[s*.673,4.889,.367])
      if(d.costume==='pacifista'||d.costume==='father'||d.costume==='warlord'){
        q.drum('white',0,.647,0,.753,.812,.53)
        q.ball('white',0,.865,0,.74,.211,.719)
        q.ball('white',0,.396,.489,.89,.074,.652)
        for(let i=0;i<11;i++)q.ball(ink,.778*Math.sin(i*2.39),.692+.107*Math.cos(i*3),.778*Math.cos(i*2.39),.069)
        for(const s of sides){
          q.ball('white',s*.62,.927,0,.18)
          q.ball(ink,s*.62,.944,.069,.118,.123,.11)
          q.ball(ink,s*.26,-.063,.738,.211,.106,.064)
          q.ball(d.costume==='pacifista'?'red':'white',s*.26,-.063,.799,.068,.046,.039)
          for(let j=0;j<4;j++)q.ball('black',s*(.591+.044*Math.sin(j)),.191-j*.177,.021,.246,.233,.251)
        }
      }
      if(d.costume==='pacifista'){
        // A metal emitter in the palm replaces Kuma's paw pad and book.
        const palm=d.parts(left.group('Laser emitter',-1.126,5.062,.779))
        palm.ball('silver',0,0,0,.232,.235,.137)
        palm.ring(ink,0,0,.119,.149,.032)
        palm.ball('yellow',0,0,.151,.117,.123,.051)
        palm.star('cream',0,0,.199,.116)
        for(const s of sides)right.box('silver',.726+s*.098,4.27,.649,.071,.129,.15)
        q.ball(ink,0,-.394,.688,.18,.121,.072)
        q.ball('yellow',0,-.399,.736,.126,.083,.061)
        return
      }
      left.ball(tan,-1.126,5.067,.721,.22,.346,.131)
      left.ball('pink',-1.126,5.082,.844,.122,.153,.036)
      for(let j=0;j<4;j++)left.ball('pink',-1.265+j*.092,5.279,.823,.039,.068,.025)
      if(d.costume==='father'){
        // After the climb and the attack at Mary Geoise, his face and
        // coat are damaged and he has no book in his striking hand.
        for(let i=0;i<5;i++){
          q.ball(i%2?0x503839:0x282737,.462+.122*Math.sin(i),.079*i,.56,.154,.121,.094)
          p.line(0x93534c,.025,[-.549+i*.093,5.197,.427],[-.419+i*.066,5.31,.506])
        }
        right.ball(ink,.739,4.217,.57,.204,.223,.201)
        return
      }
      right.box(0x693b38,.729,4.267,.684,.351,.736,.153)
      right.box(brass,.729,4.267,.776,.042,.431,.027)
      right.box(brass,.729,4.33,.776,.22,.052,.027)
    }},
  'Charlotte Katakuri':{bare:true,width:1.45,leg:1.036,spread:.594,pose:[[-1.171,4.528,.378],[.796,3.719,.493]],belt:ink,cuff:'silver',skin:tan,
    finish(p,q,d,legs,{left}){
      form(p,ink,[[3.844,.506,.349,0,0,.282],[4.511,.438,.307,0,0,.451],[5.042,.658,.366,0,0,.878],[5.404,.683,.379,0,0,.731],[5.502,.58,.333,0,0,.634]])
      for(let j=0;j<4;j++)p.line('wine',.033,[.116,5.189-j*.089,.314],[.321,5.066-j*.087,.316],[.411,5.119-j*.087,.287])
      for(let i=0;i<6;i++)left.rod('silver',[-.636-i*.046,5.261-i*.058,.033],[-.836-i*.058,5.467-i*.071,.061],.074,0)
      if(d.costume==='mirror-world'){
        // The scarf and trident are gone by the last exchange.
        q.ball(0x571d33,0,-.394,.677,.484,.107,.095)
        for(const s of sides){
          q.line(0x702433,.023,[s*.34,-.32,.71],[s*.52,-.216,.542],[s*.645,-.172,.281])
          for(let i=0;i<5;i++)q.rod('white',[s*(.041+i*.079),-.318,.743],[s*(.041+i*.079),-.45,.757],.045,.002)
        }
        p.line('wine',.033,[-.509,4.132,.141],[-.353,4.219,.281],[-.236,4.126,.294])
        return
      }
      for(let j=0;j<3;j++)for(let i=0;i<32;i++){
        const a=i*.196,r=.857-j*.141
        p.ball(i%4?'cream':'white',r*Math.sin(a),5.429+j*.197+.041*Math.cos(i*7),(.459+j*.024)*Math.cos(a),.173,.161,.163)
      }
      for(let j=-4;j<=4;j++)p.ball('silver',j*.104,3.855,.379-j*j*.009,.036)
      p.rod('wine',[-1.171,4.528,.378],[-.512,1.142,.378],.035)
    }},
  'Marco':{width:1.027,leg:.915,spread:.551,pose:[[-1.386,4.983,.245],[1.346,5.27,.418]],sash:'sky',turn:.248,
    finish(p,q){
      p.ring('blue',0,5.197,.319,.121,.023)
      p.box('blue',0,4.928,.317,.047,.541,.026)
      p.box('blue',0,5.045,.324,.414,.051,.035)
      for(const s of sides)for(let j=0;j<9;j++){
        const x=s*(3.174-j*.179)
        sweep(p,j%2?'sky':'teal',[[s*.612,5.217,-.159,.163],[s*1.263,5.634-j*.145,-.186,.217],[x,6.677-j*.324,-.513,0]])
      }
      for(let j=-4;j<=4;j++)q.rod('blond',[j*.093,.55,0],[j*.154,1.116-.067*Math.abs(j),-.076],.124,0)
    }},
  'Kozuki Oden':{width:1.381,leg:.79,spread:.649,shorts:true,sash:0x7962a8,pose:[[-1.126,4.676,.53],[1.182,4.419,.567]],skin:tan,
    baseHands:[[-1.097,4.997,.604],[1.126,4.035,.488]],
    finish(p,q,d,legs,{left,right}){
      if(d.basePose){
        // Twisted cord returns to the front of the obi below the sword arms.
        for(const s of sides)for(let j=0;j<20;j++){
          const a=j*Math.PI/10,x=s*(.298+.303*Math.cos(a)),y=4.026+.301*Math.sin(a)
          const b=p.ball(j%2?'white':'purple',x,y,.489+.032*Math.sin(2*a),.112,.141,.131)
          b.rotation.z=s*a+.37
        }
        p.ball('purple',0,3.951,.59,.146,.155,.132)
      }else for(const s of sides)p.ring('purple',s*.614,4.959,-.397,.646,.187).scale.y=1.293
      q.drum(ink,0,.681,0,1.071,.923,.446)
      form(p,'orange',[[2.865,.831,.523],[3.581,.572,.451],[3.842,.493,.338]],{folds:12,ripple:.039})
      const hands=d.basePose?this.baseHands:this.pose
      for(const [arm,name,hand,s] of [[left,'Ame no Habakiri',hands[0],-1],[right,'Enma',hands[1],1]]){
        const {color}=swordFinish(name)
        const grip=arm.group(name,...hand)
        grip.rotation.z=-s*(d.basePose&&s>0?.791:.47)
        const blade=d.parts(grip)
        blade.drum(color,0,0,0,.066,.066,.61)
        for(let i=-3;i<=3;i++)blade.drum(brass,0,i*.083,0,.072,.072,.018)
        for(let i=0;i<3;i++)blade.ball(brass,.09*Math.cos(i*2.094),.31,.09*Math.sin(i*2.094),.113,.036,.113)
        blade.rod('silver',[0,.32,0],[.09*s,2.14,0],.068,.011,4)
      }
    }},
  'Yamato':{court:true,width:1.168,leg:.897,pose:[[-.967,4.717,.513],[.514,4.086,.378]],dress:'white',trim:'purple',turn:-.171},
  'Nefertari Vivi':{court:true,width:1.027,leg:.831,pose:[[-.291,4.982,.449],[.769,4.366,.424]],dress:0xf58ba8,trim:'cream',turn:.178},
  'Boa Hancock':{court:true,width:1.074,leg:.914,pose:[[-.369,4.128,.306],[.713,3.728,.263]],dress:0xa81537,trim:'gold',turn:-.285},
  'Monkey D. Dragon':{width:1.168,leg:.939,spread:.569,pose:[[-.74,3.737,.332],[.423,4.918,.595]],shirt:'black',skin:tan,sash:'wine',turn:-.296,
    marks({pen}){for(let i=0;i<3;i++){
      const x=.127+i*.063
      pen(0x9d2728,.012,[[x,.211],[x+.059,.089],[x,-.011],[x+.049,-.132],[x,-.218]])
    }},
    finish(p,q){
      form(p,0x243f2e,[[.764,1.392,.858,0,-.339,.736],[3.856,1.052,.602,0,-.166,.829],[5.41,.917,.523,0,0,.68],[5.717,.45,.432,0,0,.646],[5.992,.599,.481,0,0,.763]],{folds:18,ripple:.044})
      for(let j=-4;j<=4;j++)q.rod(ink,[j*.113,.419,0],[j*.189,1.088-.037*Math.abs(j),-.819],.222,0)
    }},
  'Kuzan':{width:1.021,leg:1.032,spread:.533,pose:[[-.543,3.686,.264],[1.08,4.745,.669]],shirt:'navy',tie:'yellow',skin:0xbc744e,turn:.243,
    finish(p,q,d,legs,{right}){
      for(const s of sides)q.ball('green',s*.243,.378,.762,.256,.139,.054)
      for(let j=0;j<7;j++){
        const a=j*.898
        right.rod('ice',[1.083,4.637,.684],[1.085+.351*Math.sin(a),5.562+.29*Math.sin(j),.712+.376*Math.cos(a)],.143,0,5)
      }
    }},
  'Borsalino':{width:1,leg:1.074,spread:.426,pose:[[-.542,3.713,.283],[.718,5.712,.704]],shirt:0x24583e,coat:'white',tie:'purple',skin:tan,turn:-.248,
    finish(p,q,d,legs,{right,kicking}){
      admiralSuit(p,d.top,true)
      for(const s of sides){
        q.ball('gold',s*.256,-.064,.712,.204,.137,.028)
        q.ball(0x995227,s*.256,-.064,.73,.182,.119,.039)
        for(let i=-1;i<=1;i++)(s>0&&kicking?kicking:legs).line(0xb28123,.009,[s*.426+i*.071,.339,.181],[s*.322+i*.071,2.01,.248],[s*.235+i*.071,3.611,.246])
      }
      q.rod(brass,[-.096,-.059,.733],[.096,-.059,.733],.019)
      q.ball(ink,0,-.719,.468,.123,.114,.069)
      right.star('yellow',.727,5.863,.922,.189)
    }},
  'Sakazuki':{width:1.291,leg:.898,spread:.59,pose:[[-.874,3.713,.321],[1.021,4.823,.784]],shirt:0x9d372b,coat:'white',skin:tan,turn:.217,
    finish(p,q,d,legs,{right}){
      if(d.look?.id==='ohara'){
        admiralSuit(p,0xe0e5ef,false,ink)
        form(q,'white',[[-1.064,.691,.637,0,-.116,.451],[-.274,.846,.947,0,-.073,.725],[.45,.942,1.076,0,0,.599],[.93,.783,.846,0,0,.317],[1.273,.34,.422],[1.311,.003,.003]])
        q.drum('white',0,.613,0,.69,.74,.541)
        q.ball('navy',0,.244,.648,.69,.062,.609).rotation.x=.211
        for(const s of sides)p.line('navy',.028,[s*.259,5.641,.252],[s*.274,5.242,.408],[s*.103,4.987,.424])
        return
      }
      const fleet=!d.look
      admiralSuit(p,fleet?0xe0e5ef:0x9b2024,false,fleet?0x777e8a:brass)
      if(fleet){
        for(const s of sides){
          strip(p,0xab2828,[[s*.127,5.631,.217],[s*.171,5.392,.41],[0,5.053,.42]],[[s*.293,5.642,.28],[s*.458,5.305,.414],[s*.231,5.198,.43]])
          for(let j=0;j<3;j++)p.star(0xf89145,s*(.153+j*.059),5.191+.112*j,.439,.065)
          for(let j=0;j<2;j++)q.line('navy',.014,[s*(.411+j*.056),.455,.631],[s*(.316+j*.053),.892,.568])
        }
        q.rod(0x693c28,[.146,-.392,.636],[.49,-.328,1.015],.056)
        q.ball(0xc7bcb8,.49,-.328,1.015,.057)
      }
      q.drum('white',0,.68,0,.655,.779,.517)
      q.ball('white',0,.899,0,.662,.174,.652)
      q.ball('navy',0,.359,.621,.665,.049,.535)
      q.box('white',0,.627,.683,.729,.263,.083)
      // Letter the curved Marine cap in the same tiny block style as the ships.
      const letters=['101111111101101','010101111101101','110101110101101','111010010010111','101111111111101','111100110100111']
      letters.forEach((bits,i)=>{
        for(let j=0;j<15;j++)if(bits[j]==='1')q.box('navy',(i-2.5)*.114+(j%3-1)*.029,.637+(2-Math.floor(j/3))*.031,.731,.029,.031,.019)
      })
      for(const s of sides)for(let j=0;j<4;j++)p.ball(0xee7733,s*(.121+.03*j),5.226+.074*j,.335,.04,.05,.024)
      for(let j=0;j<7;j++)p.ball('rose',.469+.107*Math.cos(j*.897),5.24+.099*Math.sin(j*.897),.429,.084)
      p.ball(0xd94e79,.469,5.24,.461,.089)
      if(fleet)return
      for(let j=0;j<11;j++)right.ball(j%3?0x442528:0xf54b18,1.016+.197*Math.sin(j*2.39),4.588+j*.056,.773+.213*Math.cos(j*2.39),.142)
    }},
  'Koby':kobySpec(),
  'Monkey D. Garp':{width:1.415,leg:.796,spread:.626,pose:[[-1.056,5.193,.825],[.917,3.664,.386]],coat:'white',shirt:'blue',tie:ink,skin:tan,size:.719,
    marks({pen}){pen('wine',.009,[[.25,.148],[.196,.021],[.129,-.14]])},
    finish(p,q,d,legs,{left}){
      for(let j=-5;j<=5;j++)q.ball('silver',j*.094,-.714+j*j*.011,.38-j*j*.006,.124,.173,.129)
      left.ball(ink,-1.056,5.193,.825,.274,.359,.295)
      for(let j=0;j<4;j++)left.ball(0x302a41,-1.056,5.41-j*.141,1.034,.239,.088,.131)
    }},
  'Donquixote Doflamingo':{width:1.04,leg:1.109,spread:.792,pose:[[-1.222,5.121,.629],[1.437,4.637,.574]],bare:true,sash:'red',turn:.287,
    finish(p,q){
      for(const s of sides){
        q.ball('white',s*.272,-.041,.682,.244,.114,.048).rotation.z=s*.283
        q.ball(0xaa163e,s*.268,-.041,.707,.213,.091,.052).rotation.z=s*.283
      }
      q.rod('white',[-.081,-.04,.711],[.081,-.04,.711],.024)
      for(let j=0;j<5;j++)for(let i=0;i<19;i++){
        const a=1.09+i*.229,x=Math.sin(a),z=Math.cos(a),r=.819+j*.096,y=5.776-j*.548
        sweep(p,[0xfe7dbc,0xf65598,0xff99ca][(i+j)%3],[[x*r*.72,y,z*r*.63,.107],[x*r,y-.25,z*r*.74,.265],[x*r*1.16,y-.627,z*r*.869,.184],[x*r*1.314,y-1.026-.218*Math.sin(i*9),z*r,0]],10)
      }
    }},
  'Crocodile':{width:1.198,leg:.958,spread:.488,pose:[[-.763,3.719,.269],[.917,4.876,.664]],coat:ink,shirt:0x74204f,sash:'black',
    marks({pen}){pen('brown',.009,[[-.33,-.141],[-.17,-.163],[0,-.157],[.17,-.163],[.33,-.141]])
      for(let i=-5;i<=5;i++)pen('brown',.005,[[i*.059,-.181],[i*.059+.007,-.124]])},
    finish(p,q,d,legs,{right}){
      for(const s of sides)for(let i=0;i<4;i++){
        const y=4.05+i*.298
        p.line('silver',.018,[s*.269,y,.243],[0,y+.153,.324+i*.009],[-s*.259,y+.299,.277])
      }
      q.rod('brown',[-.118,-.624,.601],[-.716,-.689,1.083],.052)
      q.ball('orange',-.717,-.689,1.083,.053)
      right.drum(brass,.917,4.855,.664,.233,.192,.431)
      sweep(right,brass,[[.917,5.024,.664,.092],[1.046,5.419,.714,.086],[.857,5.637,.762,.066],[.689,5.437,.771,0]])
      for(let i=0;i<32;i++)p.ball(0x636077,.887*Math.sin(i*.196),5.541+.055*Math.sin(i*9),.373*Math.cos(i*.196),.163,.196,.146)
    }},
  'Dracule Mihawk':{width:1.034,leg:1.013,spread:.496,pose:[[-.64,3.951,.381],[.684,3.967,.414]],sash:ink,turn:.189,
    marks({oval}){for(const s of sides){oval('gold',s*.175,-.016,.025,.027,.027);oval(ink,s*.175,-.016,.009,.012,.029)}},
    finish(p,q,d,legs,{left}){
      q.rod(ink,[0,-.624,.569],[0,-1.039,.504],.13,0)
      for(let i=0;i<9;i++)sweep(q,'cream',[[.48,.446,.238,.035],[.771,.887,.111,.099],[1.381-i*.051,1.56-i*.105,-.121,0]])
      form(p,0x39162c,[[1.31,1.049,.628,0,-.187,.784],[2.943,.699,.504,0,-.16,.629],[3.892,.531,.39,0,0,.652]],{folds:11,ripple:.039})
      p.line(brass,.018,[-.264,5.576,.164],[0,5.097,.369],[.264,5.576,.164])
      p.box(brass,0,4.969,.387,.063,.361,.037)
      p.box(brass,0,5.023,.387,.243,.059,.046)
      left.box(brass,-.76,4.201,.384,1.331,.113,.113).rotation.z=.193
    }},
  'Silvers Rayleigh':{width:1.021,leg:.874,spread:.48,shorts:true,pose:[[-1.029,4.223,.538],[.637,3.789,.468]],coat:'cream',shirt:0x493834,
    marks({pen}){pen('brown',.007,[[.207,.212],[.168,.041],[.16,-.163]])},
    finish(p,q){
      for(const s of sides){
        q.ring(ink,s*.266,-.061,.709,.173,.013)
        q.line(ink,.012,[s*.443,-.061,.714],[s*.593,-.045,.381],[s*.662,-.076,.071])
      }
      q.rod(ink,[-.094,-.052,.702],[.094,-.052,.702],.013)
      for(let j=-4;j<=4;j++)sweep(q,'silver',[[j*.083,-.52+j*j*.009,.498-j*j*.008,.094],[j*.079,-.758+j*j*.012,.457,.072],[j*.082,-.933+j*j*.017,.444,0]])
    }},
  'Gol D. Roger':{width:1.324,leg:.815,spread:.643,pose:[[-1.171,4.379,.477],[.654,4.087,.479]],coat:'red',sash:'gold',skin:tan,size:.711,
    finish(p,q,d,legs,{right}){
      const young=d.look?.id==='young',prison=d.look?.id==='execution'
      for(const s of sides){
        if(!young)sweep(q,ink,[[0,-.358,.716,.058],[s*.311,-.321,.691,.104],[s*.661,-.374,.526,.072],[s*.851,-.241,.493,0]])
        if(!d.look)p.line(brass,.035,[s*.307,5.646,.311],[s*.512,5.182,.329],[s*.383,4.228,.304])
      }
      if(young){
        p.drum('ochre',0,5.57,-.62,.782,.782,.117).rotation.x=1.28
        p.ball('ochre',0,5.528,-.719,.488,.467,.279)
      }else if(prison){
        for(const s of sides)p.drum('silver',s*.242,4.186,.622,.172,.181,.159)
        for(let i=-2;i<=2;i++)p.ring(ink,i*.076,4.159+.011*i*i,.719,.068,.017).rotation.y=(i%2)*1.153
      }else{
        q.ball('wine',0,.916,.188,.821,.621,.586)
        q.ball('white',0,.959,.781,.196,.168,.041)
        for(const s of sides){
          q.ball(ink,s*.078,.964,.819,.043)
          q.rod('white',[s*.338,.738,.769],[-s*.338,1.174,.769],.027)
          q.line(ink,.023,[0,.884,.843],[s*.153,.838,.843],[s*.253,.902,.841])
          p.rod(brass,[s*.674,5.422,0],[s*.501,5.906,-.106],.151,.074)
        }
        for(let j=-2;j<=2;j++)sweep(p,'white',[[j*.043,5.649,.263,.064],[j*.071,5.364,.422,.063],[j*.103,4.928+.024*j,.469,.089]])
        for(let i=0;i<3;i++)q.ball('white',.708+i*.094,1.111-i*.109,.151,.117,.415,.066).rotation.z=-.736
        right.rod('wine',[.566,4.016,.428],[.816,5.019,.387],.071)
        right.ring(brass,.693,4.517,.417,.218,.042).scale.y=2.31
        right.rod(ink,[.566,4.016,.428],[.88,1.148,-.621],.088)
        right.drum(brass,.566,4.016,.428,.216,.224,.103)
      }
    }},
  'Eustass Kid':{width:1.26,leg:.79,spread:.636,pose:[[-.763,3.669,.352],[1.263,4.987,.776]],coat:0x9e1d36,sash:0x7d5636,
    marks({pen}){pen(0x9d3e2d,.014,[[.269,.176],[.14,.046],[.197,-.117],[.102,-.326]])},
    finish(p,q,d,legs,{right}){
      for(let i=0;i<17;i++){
        const a=i*.392
        q.rod('red',[.443*Math.sin(a),.487,.423*Math.cos(a)],[.963*Math.sin(a),1.236+.198*Math.sin(i*9),.779*Math.cos(a)],.204,0)
      }
      for(let i=0;i<7;i++){
        const x=.939+.054*i,y=4.519+.078*i,z=.201+.096*i
        right.rod(i%2?ink:'silver',[x,y,z],[x+.065,y+.097,z+.113],.301,.31,8)
      }
      for(let j=0;j<4;j++)right.box('silver',1.312,4.821+j*.112,1.076,.371,.095,.197)
      for(let i=0;i<24;i++)p.ball(0x7e1420,.91*Math.sin(i*.262),5.555+.066*Math.sin(i*7),.364*Math.cos(i*.262),.163,.226,.173)
    }},
  'Trafalgar Law':{width:.988,leg:.945,spread:.539,pose:[[-1.056,4.935,.485],[.616,3.994,.516]],shirt:'yellow',cuff:ink,
    finish:lawFinish},
  'Sabo':{shirt:ink,width:1,leg:.946,spread:.451,pose:[[-1.064,4.76,.545],[.911,4.369,.669]],cuff:ink,
    marks({pen}){for(let i=0;i<4;i++)pen(0xa74938,.012,[[.139+i*.036,.18],[.218+i*.028,.066],[.167+i*.041,-.121]])},
    finish(p,q,d,legs,{left}){
      if(d.costume==='finalist'){
        // The disguise has come off in the ring. Leave the blond hair,
        // scar and pipe visible, with Lucy's red cape behind the fighter.
        form(p,0xb12129,[[2.17,1.31,.619,0,-.331,1.221],[3.3,1.08,.51,0,-.286,1.237],
          [5.12,.913,.398,0,-.1,.97],[5.514,.746,.411,0,0,.457],[5.699,.297,.249,0,0,.481]],{folds:11,ripple:.057})
        p.ball(brass,0,5.526,.437,.093)
        return
      }
      form(p,ink,[[1.31,.943,.521,0,-.139,1.14],[2.883,.649,.41,0,-.057,1.012],[3.898,.499,.354,0,0,.767]],{folds:11,ripple:.034})
      for(let i=0;i<4;i++)p.ball('white',0,5.559-i*.157,.321,.213-i*.026,.157,.088)
      p.ball('sky',0,5.483,.423,.088)
      left.line('silver',.054,[-1.332,6.171,.545],[-1.364,6.296,.545],[-1.211,6.384,.545])
    }},
  'Portgas D. Ace':ace
}

// Sample the same cross sections for the cloth and its printed motifs.
function printedTrousers(legs,parts,name,spread){
  const enel=name==='Enel',kid=name==='Eustass Kid'
  for(const s of sides){
    const x=s*spread
    shoe(legs,parts,x,0,s,enel?skin:ink,enel?'bare':'shoe')
    const rows=enel?[[.233,.131,.131,x],[.456,.154,.147,x],[.654,.361,.407,x],
      [1.731,.483,.549,x],[2.614,.42,.424,x*.819],[3.62,.26,.279,s*.243],[3.916,.203,.203,s*.212]]:
      [[.216,.177,.176,x],[.421,.215,.206,x],[1.121,.189,.201,x*.927],
        [2.019,.194,.193,(x+s*.221)*.5,.073],[3.441,.248,.251,s*.227],[3.838,.204,.203,s*.21]]
    const sections=rows.map(([y,w,r,a,z=0])=>[y,w,r,a,z])
    form(legs,enel?ink:kid?0xb49738:0xbd376d,sections)
    function cloth(t,a){
      const [y,w,r,c,z]=sample(sections,t)
      return [c+(w+.004)*Math.sin(a),y,z+(r+.004)*Math.cos(a)]
    }
    if(enel){
      for(const t of [.423,.673])for(let i=0;i<4;i++){
        const a=i*Math.PI/2
        for(let j=-3;j<=3;j++)surface(legs,0xf3922d,8,6,(u,v)=>{
          const offset=(j+v*.91-.455)*.167
          return cloth(t+offset*.143,a+(u*2-1)*.713*Math.sqrt(1-offset*offset*2.56))
        },true)
        legs.ball('sun',...cloth(t,a+.774),.061)
      }
    }else if(kid){
      for(const sign of sides)for(let j=0;j<4;j++)
        legs.line(ink,.017,...Array.from({length:29},(_,i)=>cloth(.05+i*.031,j*Math.PI/2+sign*i*.32)))
      legs.drum('wine',x,.481,0,.261,.234,.529)
    }else for(let j=0;j<11;j++)for(const back of [0,Math.PI]){
      const t=.106+j*.073
      legs.line('pink',.041,...[-1.54,-.74,0,.74,1.54].map(a=>cloth(t+.053*Math.cos(a),a+back)))
    }
  }
}

export function buildLead(parent,d){
  if(d.basePose&&d.name==='Sabo')return sabo(parent,d)
  if(d.basePose&&d.name==='Donquixote Doflamingo')return doflamingo(parent,d)
  if(d.basePose&&d.name==='Boa Hancock')return hancock(parent,d)
  if(d.basePose&&d.name==='Monkey D. Dragon')return dragon(parent,d)
  if(d.basePose&&d.name==='Monkey D. Garp')return garp(parent,d)
  if(d.basePose&&d.name==='Charlotte Katakuri')return katakuri(parent,d)
  if(d.basePose&&d.name==='Borsalino')return admiralBorsalino(parent,d)
  if(d.basePose&&d.name==='Silvers Rayleigh')return rayleigh(parent,d)
  if(d.basePose&&d.name==='Bon Clay')return bonClay(parent,d)
  if(d.basePose&&d.name==='Nefertari Vivi')return standingVivi(parent,d)
  if(d.basePose&&d.name==='Bartholomew Kuma')return standingKuma(parent,d)
  if(d.name==='Trafalgar Law'&&d.form==='disease')return winnerIslandLaw(parent,d)
  const {name,parts,has,accent,hair}=d
  const law=name==='Trafalgar Law',roger=name==='Gol D. Roger',child=law&&d.look?.has('child')
  const shark=name==='Arlong',fleet=name==='Sakazuki'&&!d.look
  const vice=name==='Sakazuki'&&d.look?.id==='ohara'
  const top=law?d.look?.top??0x203357:roger?d.look?.top??0xd56e89:fleet||vice?0xe0e5ef:shark?0xe3b643:d.top
  const bottom=child?'navy':law?0x8597ae:roger?d.look?.bottom??0xb87027:fleet||vice?top:shark?0x344c31:d.bottom
  const agent=d.basePose&&name==='Rob Lucci'
  const travel=d.basePose&&name==='Portgas D. Ace'
  const dock=name==='Rob Lucci'&&d.look?.id==='dock'
  let spec=featured[name],pants=bottom
  if(law)spec={...spec,shirt:null,leg:child?.661:.945,width:child?.831:.988,size:child?.908:.619,
    pose:child?[[-.793,3.828,.292],[.793,3.828,.292]]:[[-1.04,4.935,.485],[.738,3.814,.28]]}
  else if(roger){
    spec={...spec,shirt:d.look?null:top,coat:d.look?null:'red',turn:.046}
    if(d.look?.id==='execution')spec={...spec,pose:[[-.178,4.111,.644],[.178,4.111,.644]]}
  }else if(vice)spec={...spec,shirt:'navy',turn:-.356,pose:[[-.874,3.713,.321],[.917,3.664,.386]]}
  else if(fleet){
    spec={...spec,marks({pen}){
      for(let i=0;i<3;i++)pen(0x9b4e3e,.021,[[-.405+i*.052,.264],[-.335+i*.052,.174],[-.396+i*.052,.064],[-.341+i*.052,-.15]])
    }}
  }else if(agent){
    spec={...spec,size:.476,turn:-.117,shirt:0xcbd8ee,tie:null,belt:'white',cuff:'white',baseHands:[[-.741,3.664,.113],[.48,3.703,.572]]}
    pants='white'
  }else if(dock){
    spec={...spec,bare:true,tie:null}
    pants='brown'
  }else if(name==='Rob Lucci'&&d.look?.id==='cp9'){
    spec={...spec,tie:'white',shirt:ink}
  }else if(name==='Koby'){
    if(d.look)spec=kobySpec(d.look)
    if(d.look?.id!=='cadet')pants='navy'
  }
  const {width,leg,spread,pose}=spec,c=spec.skin??skin
  if(spec.silhouette)return throne(parent)
  const [legs,p]=stance(parent,parts,3.78,travel?.937:leg,width)
  if(spec.court)return court(legs,p,d,spec)
  const limbs={}
  if(spec.shorts)for(const s of sides){
    const x=s*(travel?.954:spread)
    shoe(legs,parts,x,0,s,ink,'shoe',travel?1.378:1)
    if(travel){
      sweep(legs,c,[[x,.276,0,.112],[s*.924,.788,0,.127],[s*.798,1.48,0,.19],[s*.636,2.264,0,.168]])
      legs.rod(ink,[x,.232,0],[x*.944,.884,0],.208,.225)
      legs.drum(ink,x*.944,.844,0,.254,.215,.173)
      sweep(legs,bottom,[[s*.212,3.89,0,.235],[s*.311,3.49,0,.316],[s*.537,2.541,0,.314],[s*.632,2.107,0,.354],[s*.636,2.023,0,.178]])
      continue
    }
    legs.rod(c,[x,.25,0],[s*.38,2.284,0],.124,.172)
    legs.rod(ink,[x,.179,0],[x*.944,.828,0],.148,.172)
    sweep(legs,bottom,[[s*.212,3.89,0,.235],[s*.265,3.47,0,.291],[s*.389,2.416,0,.25],[s*.42,2.042,0,.291],[s*.42,2.019,0,.154]])
    legs.box(bottom,s*.491,2.74,.184,.267,.434,.121)
    legs.ball(brass,s*.491,2.841,.253,.03)
  }
  else if(d.kick){
    const kicking=joint(legs,parts,'Kicking hip',.21,3.78,0)
    trousers(legs,parts,bottom,{spread,legs:[-1]})
    trousers(kicking,parts,bottom,{spread,legs:[1]})
    limbs.kicking=kicking
  }else if(['Enel','Eustass Kid','Donquixote Doflamingo'].includes(name))printedTrousers(legs,parts,name,spread)
  else trousers(legs,parts,pants,{spread})
  if(name==='Charlotte Katakuri')for(const s of sides){
    const x=s*spread
    legs.drum(ink,x,.786,0,.239,.206,1.234)
    for(let i=0;i<4;i++){
      legs.drum('brown',x,.481+i*.241,0,.251,.253,.123)
      legs.box('silver',x,.481+i*.241,.254,.156,.085,.029)
    }
  }
  chest(p,c,.609)
  if(spec.shirt)form(p,spec.shirt,[[3.765,.463,.326],[4.52,.403,.292],[5.19,.629,.34],[5.483,.576,.329],[5.641,.201,.174]],{distort:([x,y,z])=>[x*(z<0?.85:1),y,z<0?z*.72:z]})
  if(agent){
    admiralSuit(p,0xe8ecf1,false,0x89909a)
    p.drum('white',0,3.682,0,.512,.487,.174,.716)
    sweep(p,c,[[0,5.182,.346,.012],[0,5.43,.335,.121,.049],[0,5.639,.188,.139,.058],[0,5.764,.027,.119]])
    for(const s of sides){
      p.line(0x788494,.013,[s*.033,5.157,.357],[s*.142,5.438,.393],[s*.154,5.598,.264])
    }
    form(p,'white',[[.257,1.614,.898,0,-.499,1.248],[3.56,1.234,.691,0,-.268,1.124],[5.344,.994,.51,0,-.041,.666],[5.646,.621,.387,0,-.049,.539],[5.842,.433,.34,0,0,.719]],{folds:14,ripple:.039})
    for(let i=0;i<9;i++){
      const a=i*2.39
      p.ball(i%2?0x704797:0x9b6abd,.392+.104*Math.cos(a),5.158+.096*Math.sin(a),.413,.068,.071,.046)
    }
    p.ball(0x643881,.392,5.158,.469,.074)
  }else if(!law&&!spec.bare&&name!=='Sakazuki')jacket(p,top,true)
  if(spec.tie){
    p.ball(spec.tie,0,5.536,.319,.08,.096,.073)
    sweep(p,spec.tie,[[0,5.486,.339,.041,.019],[0,4.837,.351,.098,.021],[0,4.571,.316,0,0]])
    for(const s of sides)p.line('white',.034,[s*.18,5.648,.199],[s*.159,5.397,.342],[s*.036,5.563,.336])
  }
  if(spec.coat&&d.form!=='reversi')mantle(p,spec.coat,brass,leg)
  if(spec.sash)sash(p,spec.sash,3.894,.56,.395)
  else if(!law)p.drum(spec.belt??'brown',0,3.854,0,.515,.512,.177,.719)
  const arms=parts(p.group('Arms'))
  const hands=d.basePose&&spec.baseHands?spec.baseHands:d.form==='fire'&&spec.firePose?spec.firePose:pose
  for(const s of sides){
    const hand=hands[s<0?0:1],elbow=travel&&s<0?[-.917,4.41,.331]:[s*.932,4.52,hand[2]*.266]
    const sleeve=agent?'white':spec.bare?c:top
    const p=joint(arms,parts,'Shoulder',s*.441,5.422,0)
    limbs[s<0?'left':'right']=p
    const arm=sweep(p,shark?c:sleeve,[[s*.441,5.422,0,.161],[s*.659,5.308,0,.232],[s*.817,4.927,.039,.18],[...elbow,.156],
      [...mix(elbow,hand,.293),.183],[...mix(elbow,hand,.863),.121],[...hand,.099]],24)
    if(shark){
      sweep(p,top,[[s*.441,5.422,0,.173],[s*.659,5.308,0,.248],[s*.817,4.927,.039,.239],[s*.87,4.779,.063,.242]])
      for(let j=0;j<2;j++)p.star(ink,s*(.69+.126*j),5.304-j*.304,.263,.166)
    }else p.rod(spec.cuff??shade(sleeve),mix(elbow,hand,.693),mix(elbow,hand,.867),.154,.139)
    fist(p,parts,hand,c,1.049,s*.124)
    if(spec===ace&&s>0)ace.lettering(p,arm)
    if(!law&&(!roger||d.look?.id==='young')&&spec!==ace&&!fleet&&!vice&&!(name==='Smoker'&&!d.look))equipment(p.parent,s,hand,{...d,has:k=>!['pigeon gull','vines snakes','wings darkWings batWings swans','drums','book paper cards scroll','swords'].includes(k)&&has(k)})
  }
  const g=p.group('Head',0,6.148,.036),q=parts(g),k=travel?.542:spec.size??.65
  g.scale.set(k/width,k,k/width)
  g.rotation.y=travel?-.055:spec.turn??-.123
  if(travel)g.position.y-=.162
  emperorPortrait(q,{...d,skin:c,marks:name==='Smoker'&&d.look?undefined:spec.marks})
  if(d.style!=='bald')q.ball(hair,0,.434,-.066,.675,.479,.655)
  hairdo(q,d)
  if(agent){
    q.drum('white',0,1.093,0,.739,.647,1.284)
    q.drum('white',0,.447,0,1.012,1.014,.08)
    q.drum(ink,0,.619,0,.68,.682,.209)
    for(const s of sides){
      for(let j=0;j<4;j++){
        const x=s*(.563+.051*j),z=.162-j*.173
        sweep(q,ink,[[x,.38,z,.129],[x*1.059,-.219,z,.122],[x*1.263,-.591,z,.132],[x*1.051,-.86,z,.123],[x*1.315,-1.194,z,.092],[x*1.196,-1.506,z,0]])
      }
      q.line(ink,.031,[s*.243,-.661,.439],[s*.135,-.734,.488],[0,-.733,.506])
    }
    q.rod(ink,[0,-.691,.512],[0,-1.254,.488],.092,.014)
  }else if(!law&&!(roger&&d.look)&&!shark&&!dock&&name!=='Koby'&&name!=='Sakazuki'&&d.costume!=='finalist')headwear(q,{...d,skin:c})
  spec.finish?.(p,q,d,legs,limbs)
}

function court(legs,p,d,spec){
  const {parts,hair,name}=d,{dress,trim,pose,width}=spec
  const arms={}
  const yamato=name==='Yamato',boa=name==='Boa Hancock',c=0xffceac
  for(const s of sides){
    const x=s*.252,z=s*.147
    shoe(legs,parts,x,z,s,dress,'heel',.937)
    sweep(legs,c,[[x,.226,z,.089],[x,1.176,z,.137],[x,1.871,z,.114],[s*.21,3.372,0,.197],[s*.166,3.912,0,.169]])
    const hand=spec===ace&&s>0&&d.form==='fire'?[1.562,5.324,1.176]:pose[s<0?0:1]
    const arm=arms[s]=joint(p,parts,'Shoulder',s*.358,5.331,0)
    sweep(arm,c,[[s*.358,5.331,0,.122],[s*.456,5.212,0,.133],[s*.683,4.603,.057,.091],[...hand,.061]])
    fist(arm,parts,hand,c,.648)
    p.ball(dress,s*.412,5.31,0,.189,.169,.196)
  }
  form(legs,yamato?'red':dress,[[.324,1.041,.749,0,-.093,boa?.713:0],[1.827,.691,.57,0,-.078,boa?.565:0],[3.702,.473,.331,0,0,.001],[3.96,.392,.314,0,0,.001]],{folds:16,ripple:.043})
  form(p,dress,[[3.733,.457,.33],[4.042,.388,.292],[4.46,.267,.211],[4.781,.346,.27],[5.104,.458,.339],[5.361,.439,.244],[5.542,.161,.132]])
  p.drum(c,0,5.721,0,.126,.136,.461)
  sash(p,trim,4.119,.396,.311,-1)
  for(let i=0;i<6;i++)p.ball(trim,0,4.551+i*.147,[.234,.261,.304,.334,.347,.296][i],.027)
  const g=p.group('Portrait',0,6.052,.019),q=parts(g)
  g.scale.set(.952/width,.952,.952/width)
  g.rotation.y=spec.turn
  face(q,'Robin',c)
  q.ball(hair,0,.244,-.073,.436,.362,.436)
  for(const s of sides){
    q.ring(brass,s*.416,-.279,.172,.074,.018)
    q.ball(brass,s*.419,-.419,.172,.039,.096,.043)
    sweep(q,hair,[[s*.043,.502,.123,.114],[s*.256,.378,.251,.128],[s*.37,.109,.221,.079],[s*.348,-.53,.184,.076],[s*.398,-1.333,.215,0]])
  }
  q.ball(hair,0,.039,-.251,.433,.471,.262)
  for(let j=0;j<14;j++){
    const a=2*Math.PI*j/14
    if(boa&&Math.cos(a)>.58)continue
    legs.ball(yamato?'wine':trim,.978*Math.sin(a),.699+.142*Math.cos(a*3),-.093+.697*Math.cos(a),.049,.101,.038)
  }
  if(yamato){
    for(const s of sides){
      sweep(q,'teal',[[s*.348,-.514,.193,.077],[s*.473,-1.226,.298,.105],[s*.614,-1.697,.384,0]])
      for(let i=0;i<3;i++)legs.line('wine',.018,[s*(.104+i*.084),3.702,.304-i*.045],[s*(.181+i*.143),1.876,.482-i*.069],[s*(.236+i*.229),.364,.652-i*.101])
    }
    for(const s of sides){
      sweep(q,'red',[[s*.272,.315,.207,.112],[s*.436,.498,.121,.092],[s*.512,.81,.068,0]])
      q.rod(brass,[s*.394,-.227,.179],[s*.403,-.509,.164],.031)
      p.ring('purple',s*.412,4.911,-.491,.493,.148).scale.y=1.479
    }
    const club=arms[-1].group('Kanabo',...pose[0]),r=parts(club)
    club.rotation.z=.408
    r.rod(ink,[0,-.469,0],[0,2.284,0],.059,.113)
    r.rod(ink,[0,.733,0],[0,2.354,0],.129,.194)
    for(let i=0;i<8;i++)for(let j=0;j<6;j++){
      const a=j*1.047+i*.453
      r.rod('silver',[0,.88+i*.188,0],[.301*Math.sin(a),.889+i*.188,.301*Math.cos(a)],.116,0)
    }
  }else if(!boa){
    q.ring(brass,0,.433,0,.359,.032,true)
    for(let i=0;i<11;i++){
      const a=i*.571
      q.rod(brass,[.339*Math.sin(a),.413,.339*Math.cos(a)],[.39*Math.sin(a),.608,.39*Math.cos(a)],.052,.008)
    }
    for(let j=0;j<3;j++){
      const hoop=legs.ring(brass,0,.397+.101*j,-.093,1.016-.028*j,.023,true)
      hoop.scale.y=.741
    }
    p.line(brass,.031,[-.339,5.449,.163],[0,5.155,.374],[.339,5.449,.163])
    p.ball('sky',0,5.132,.389,.072)
  }else for(let j=0;j<5;j++){
    const x=-.412-.079*j,y=3.149-j*.511
    for(let i=0;i<6;i++)legs.ball(brass,x+.068*Math.sin(i*1.047),y+.081*Math.cos(i*1.047),.217,.041)
  }
  for(let j=-7;j<=7;j++){
    const x=j*(boa?.059:.032)
    if(yamato)sweep(q,'teal',[[x,-1.129,-.363,.144],[x*1.218,-1.846,-.442,.151],[x*1.389,-2.899+.363*Math.sin(j),-.551,0]])
    sweep(q,j%3?hair:shade(hair,1.22),[[x*.67,.338,-.159,.143],[x,-.249,boa?-.241:-.453,.111],[x*1.173,-1.37,-.371,.136],[x*1.322,-2.628+.363*Math.sin(j),-.537,0]])
  }
}

function throne(p){
  const shadow=0x100e1a
  form(p,shadow,[[.012,1.396,1.63,0,-.741],[.187,1.122,1.084,0,-.412],[1.658,.695,.673],[3.776,.463,.429],[4.735,.598,.368],[4.919,.244,.234],[5.542,.226,.194]],{folds:18,ripple:.061,segments:96})
  // The train pools behind the feet. Keep the hem on the floor.
  form(p,shadow,[[.012,1.161,3.162,.24,-2.61],[.076,1.158,3.071,.24,-2.58],
    [.212,.856,2.117,.089,-1.805],[.547,.513,.716,0,-.741]],{folds:11,ripple:.057})
  form(p,shadow,[[3.762,.807,.544],[4.461,.711,.483],[5.387,.496,.418],[5.901,.356,.351],[6.055,.24,.254]],{folds:12,ripple:.029})
  for(const s of sides){
    p.ball(0xec3447,s*.147,5.598,.381,.086,.046,.021).rotation.z=s*.193
    p.ring(0xffad83,s*.147,5.598,.401,.034,.006)
    p.ball(ink,s*.147,5.598,.407,.018,.024,.01)
    sweep(p,shadow,[[s*.397,3.371,0,.118],[s*.641,3.22,.342,.082],[s*.991,3.417,.644,.079]])
    for(let i=0;i<4;i++)sweep(p,shadow,[[s*.947,3.397,.608,.034],[s*(1.053+i*.037),3.466-i*.027,.75,.029],[s*(1.114+i*.058),3.362-i*.041,.832,0]])
  }
  p.drum(shadow,0,6.081,0,.272,.358,.443)
  for(let i=0;i<5;i++){
    const a=i*Math.PI*2/5
    p.rod(shadow,[.178*Math.sin(a),6.152,.178*Math.cos(a)],[.372*Math.sin(a),7.98+.347*(i%2),.372*Math.cos(a)],.109,0)
  }
}

// Doc Q's effect changes the figure beneath Law's familiar hat and clothes.
function winnerIslandLaw(parent,d){
  const {parts,bottom,top}=d
  const [legs,p]=stance(parent,parts,3.8,.95,1)
  const c=0xffc399
  form(legs,bottom,[[3.41,.331,.236],[3.58,.489,.327],[3.77,.468,.321],[4.01,.336,.246]])
  for(const s of sides){
    const x=s*.375,z=s*.112
    shoe(legs,parts,x,z,s,ink,'shoe',.874)
    sweep(legs,bottom,[[s*.21,3.684,0,.231],[s*.243,3.267,0,.236],
      [s*.306,2.482,z,.177],[s*.324,1.97,z+.056,.132],
      [s*.352,1.322,z,.16],[x,.442,z,.103],[x,.224,z,.121]],22)
    for(let i=0;i<5;i++){
      const y=.51+.145*i
      legs.ball(ink,x+s*.041*Math.sin(i*4),y,z+.111+i*.011,.049,.043,.018)
    }
  }
  p.drum(ink,0,3.878,0,.417,.454,.131,.72)
  p.box(brass,0,3.876,.315,.176,.102,.034)
  p.drum(c,0,5.691,0,.139,.149,.432)
  // Shape the front of the shirt continuously across the bust and waist.
  form(p,top,[[3.91,.427,.309],[4.33,.291,.229],[4.69,.351,.246],
    [4.93,.44,.302],[5.104,.479,.341],[5.313,.451,.302],
    [5.427,.463,.237],[5.562,.191,.16]],{
    segments:72,distort:([x,y,z])=>{
      const fullness=Math.exp(-(((y-5.072)/.214)**2+((Math.abs(x)-.212)/.211)**2))
      return [x,y,z+.189*fullness*Math.max(0,z/.327)]
    }
  })
  p.ring(ink,0,4.421,.246,.137,.018)
  p.line(ink,.013,[-.089,4.411,.251],[0,4.36,.253],[.089,4.411,.251])
  for(const s of sides){
    p.ball(ink,s*.047,4.458,.249,.018)
    const hand=s<0?[-.866,4.934,.473]:[.465,3.975,.412]
    const elbow=[s*.712,4.61,.083]
    sweep(p,top,[[s*.334,5.363,0,.119],[s*.485,5.292,0,.163],
      [s*.62,4.963,.046,.138],[...elbow,.116],[...mix(elbow,hand,.36),.138],[...hand,.081]])
    p.rod(ink,mix(elbow,hand,.745),mix(elbow,hand,.94),.115,.096)
    fist(p,parts,hand,c,.815,s*.124)
    if(s===-1)equipment(p.group('Sword'),s,hand,d)
    sweep(p,ink,[[s*.14,5.52,.012,.074],[s*.335,5.531,-.01,.128],
      [s*.406,5.645,-.255,.153],[s*.218,5.654,-.382,.144],[0,5.632,-.381,.147]])
  }
  const g=p.group('Portrait',0,6.037,.031),q=parts(g)
  g.rotation.y=-.116
  face(q,'Robin',c)
  q.ball(ink,0,.114,-.142,.404,.431,.351)
  sweep(q,ink,[[0,.106,-.262,.187],[0,-.331,-.36,.213],[0,-.886,-.51,.207],
    [0,-1.47,-.534,.184],[.034,-1.942,-.513,0]])
  const hat=q.group('Spotted cap',0,.024,0)
  hat.scale.setScalar(.668)
  headwear(parts(hat),{...d,skin:c,accent:'white'})
  for(let i=0;i<17;i++){
    const a=2.4*i
    q.ball(ink,.391*Math.cos(a),.561+.028*Math.sin(i),.391*Math.sin(a),.042)
  }
  for(const s of sides){
    q.ring(brass,s*.356,-.213,.068,.058,.013)
    sweep(q,ink,[[s*.212,.299,.247,.057],[s*.276,.201,.221,.053],
      [s*.3,.126,.213,.035],[s*.28,.061,.215,0]])
    for(let i=0;i<6;i++){
      const u=i/5,x=s*(.098+.285*u),z=-.368+.221*u
      sweep(q,i%2?ink:0x232034,[[x,.214,z,.122],[x*1.14,-.232,z-.061,.138],
        [x*1.43,-.698,z-.264,.148],[x*1.63,-1.215,z-.332,.138],
        [x*1.4,-1.71+.21*u,z-.297,.092],[x*1.78,-2.14+.33*u+.131*Math.sin(i*4),z-.168,0]])
    }
    sweep(q,ink,[[s*.278,.226,.139,.085],[s*.363,-.05,.112,.066],
      [s*.357,-.405,.16,.069],[s*.464,-.737,.223,.071],
      [s*.386,-1.078,.327,.055],[s*.417,-1.395,.309,0]])
  }
}

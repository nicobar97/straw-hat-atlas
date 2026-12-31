// The satellite islands share one district mesh. The chart supplies their
// names and locations. These small landmarks interpret the local ingredients
// so the islands are distinct even when map labels are hidden.
const {sin,cos,PI}=Math
const icing=0xfff4da,berry=0xcf295d,chocolate=0x6a382d,lemon=0xffc530,mint=0x75dfbc
const honey=0xe9952c,crust=0xc2773d,vanilla=0xffdc93,pink=0xf898b2,plum=0x744395
const leaf=0x429b50,sky=0x63c7e9,iron=0x314469,red=0xe3433b,glass=0xc6f5f8

export function treats(s,x,z,name,i){
  const {drum,loft,box}=s
  const r=['Cacao Island','Nuts Island','Candy Island'].includes(name)?7:5.7
  const glaze=[berry,mint,lemon,pink,plum,sky][i%6]
  const top=name==='Cacao Island'?chocolate:name==='Nuts Island'?crust:glaze
  loft(x,z,[[-1,r,0xbc845c],[1,r,0xde8f58],[1.8,r*.94,icing],[2.5,r*.88,top]],10,i,.95,.18)

  function scoop(u,h,v,size,c,stretch=1){
    const t=size*stretch
    loft(u,v,[[h-t,size*.34,c],[h-t*.4,size*.93,c],[h+t*.3,size,c],[h+t*.84,size*.64,c],[h+t,0,c]],8)
  }
  function drops(u,h,v,c,n,radius,size){
    for(let j=0;j<n;j++){
      const a=j*2*PI/n
      drum(u+sin(a)*radius,h,v+cos(a)*radius,size,size*.78,size*.9,c,6)
    }
  }
  function swirl(u,h,v,size,c){
    for(let j=0;j<3;j++){
      const a=h+size*.51*j,b=size*(1-.23*j)
      loft(u,v,[[a,b*.75,c],[a+size*.25,b,c],[a+size*.55,b*.7,c]],9)
    }
    loft(u,v,[[h+1.5*size,size*.4,c],[h+2.1*size,0,c,.39*size]],8)
  }
  function bottle(u,v,size,c,lid){
    const a=2.4
    loft(u,v,[[a,2.1*size,c],[a+size,2.5*size,c],[a+5*size,2.5*size,c],
      [a+6.6*size,1.3*size,c],[a+8.8*size,1.3*size,c]],10)
    drum(u,a+1.5*size,v,2.55*size,2.55*size,2.55*size,icing,10)
    drum(u,a+8.8*size,v,1.53*size,1.53*size,.82*size,lid,10)
  }
  switch(name){
    case 'Sanshoku Island':
      for(let j=0;j<3;j++){
        const h=2.4+j*2.53,b=4.2-j*.88
        drum(x,h,z,b,b,1.96,[mint,vanilla,berry][j],10)
        drum(x,h+1.96,z,b+.19,b,.6,icing,10)
      }
      scoop(x,10.65,z,1.1,red)
      break
    case 'Rokumitsu Island':
      // Open honeycomb cells with raised golden rims.
      for(let j=0;j<=6;j++){
        const a=j*PI/3,u=x+(j?sin(a)*3:0),v=z+(j?cos(a)*3:0),h=j?4+j%3*1.7:10
        drum(u,2.4,v,1.69,1.69,h-2.4,lemon,6,PI/6)
        drum(u,h,v,1.32,1.32,.1,honey,6,PI/6)
      }
      break
    case 'Kinko Island':
      // A sugar vault and stacks of gold coins.
      box(x,2.4,z-1,6.2,6.2,4.3,iron)
      box(x,3,z+1.2,5,5,.25,honey)
      box(x,3.55,z+1.39,3.9,3.9,.2,iron)
      for(let j=0;j<4;j++)box(x+(j-1.5)*.81,5.25,z+1.56,.36,.95,.3,lemon)
      for(const d of [-1,1])for(let j=0;j<4+d;j++)drum(x+d*2.65,2.4+j*.61,z+2.45,1.48,1.48,.57,j%2?honey:lemon,10)
      break
    case 'Fruits Island':
      drum(x,2.4,z,3.25,4.5,3.1,crust,12)
      drum(x,5.4,z,4.7,4.7,.64,vanilla,12)
      for(let j=0;j<5;j++)scoop(x+2.4*sin(j*1.257),6.2,z+2.4*cos(j*1.257),1.68,[red,lemon,leaf,plum,honey][j])
      scoop(x,8.35,z,2.2,0xff7926)
      loft(x,z,[[10,1,leaf],[11.3,0,leaf,1.82]],5)
      break
    case '100% Island':
      loft(x,z,[[2.4,2.65,glass],[3,2.81,honey],[8.7,3.66,0xff8126],[8.75,3.7,glass],[9.46,3.76,glass]],10)
      drum(x,9.46,z,3.3,3.3,.09,lemon,10)
      loft(x-1,z,[[9.5,.4,red],[11,.4,icing,.27],[11.9,.4,red,.46],[12.7,.4,icing,.61],[13.7,.4,red,2]],6)
      scoop(x+2.65,9.35,z+1,1.3,0xff8126)
      break
    case 'Milenge Island':
      for(const d of [-1,1])swirl(x+2.46*d,2.4,z+1.55,2,d===1?pink:vanilla)
      swirl(x,2.4,z-1.25,3.52,icing)
      break
    case 'Potato Island':
      for(let j=0;j<8;j++){
        const u=x+2.2*sin(j*2.4),v=z+2.2*cos(j*2.4)
        box(u,5,v,1.18,3+j%3*1.28,1.19,j%2?lemon:vanilla,j*.35)
      }
      drum(x,2.4,z,2.76,3.92,4.05,red,8)
      drum(x,6.45,z,3.99,4,.58,icing,8)
      break
    case 'Komugi Island':
      // Flour mill with a tapered body and four timber sails.
      drum(x,2.4,z,3.7,2.55,6.5,icing,9)
      drum(x,8.9,z,3.24,0,3.65,red,9)
      for(let j=0;j<4;j++){
        const a=.5+j*PI/2
        loft(x,z+3.06,[[8.1,.24,chocolate],[8.1+cos(a)*4.37,.24,chocolate,sin(a)*4.37]],5,0,.8)
        loft(x,z+3.15,[[8.1+cos(a)*1.62,.45,vanilla,sin(a)*1.62],[8.1+cos(a)*4.15,.85,crust,sin(a)*4.15]],4)
      }
      scoop(x,8.1,z+3.35,.76,chocolate)
      break
    case 'Yakigashi Island':
      // Three baked tartlets, each with a fluted edge and fruit center.
      for(let j=-1;j<=1;j++){
        const u=x+j*2.68,v=z+(j?1.46:-1.6),h=j?5:7.6
        drum(u,2.4,v,1.5,2.23,h-2.4,crust,10)
        drops(u,h-.09,v,vanilla,9,1.8,.56)
        scoop(u,h+.11,v,1.32,j?berry:lemon,.63)
      }
      break
    case 'Noko Island':
      drum(x,2.4,z,3.8,3.8,3.45,glass,10)
      drum(x,3.25,z,3.9,3.9,1.15,sky,10)
      swirl(x,5.7,z,3.58,icing)
      break
    case 'Margarine Island':
      for(let j=0;j<3;j++)box(x,2.4+j*1.53,z,7.3-j*.6,1.53,5.2,j%2?vanilla:lemon,.28*j)
      box(x,6.99,z,3.5,1.62,3.05,icing,-.46)
      break
    case 'Cutlery Island':
      drum(x,2.4,z,3.76,4.63,.98,icing,12)
      drum(x,3.36,z,3.39,3.39,.18,sky,12)
      for(const d of [-1,1])drum(x+2*d,3.45,z,.53,.42,5.97,iron,6)
      box(x-2,9.36,z,3.3,1,.75,glass)
      for(let j=-1;j<=1;j++)box(x-2+j*1.38,10.2,z,.49,2.9,.69,glass)
      loft(x+2,z,[[9.38,.54,glass],[11.4,1.93,glass],[13,1.47,glass],[13.61,0,glass]],9,0,.45)
      break
    case 'Ice Island':
      drum(x,2.4,z,1.5,3.43,5.27,crust,10)
      drum(x,6.82,z,3.51,3.7,.86,vanilla,10)
      scoop(x-1.63,8.6,z,2.24,mint)
      scoop(x+1.63,8.6,z,2.24,pink)
      scoop(x,11.38,z,2.17,icing)
      scoop(x,13.61,z,.78,berry)
      break
    case 'Kibo Island':
      // A risen loaf with a scored crust.
      loft(x,z,[[2.4,3.87,crust],[5,4.6,honey],[7.54,3.85,crust],[8.62,1.94,vanilla]],10,0,.73)
      for(const j of [-1,0,1])box(x+j*1.64,j?7.84:8.42,z,.56,.42,3.2,vanilla,.47)
      break
    case 'Milk Island':
      bottle(x,z,1.12,glass,red)
      box(x,4.6,z+2.85,2.18,1.72,.21,sky)
      break
    case 'Futoru Island':
      // A tasting stack with a syrup waterfall.
      for(let j=0;j<5;j++){
        const h=2.4+j*1.4
        drum(x,h,z,4.14,4.32,.93,crust,12)
        drum(x,h+.93,z,4.25,4.08,.47,vanilla,12)
      }
      drum(x,9.37,z,3.54,3.66,.25,chocolate,9)
      box(x+1.6,6.42,z+3.99,.92,3.27,.64,chocolate)
      box(x,9.59,z,2.38,.83,2,lemon,.28)
      break
    case 'Tanega Island':
      for(let j=-1;j<=1;j++){
        const u=x+j*2.83,v=z+(j?1.57:-1.45),h=j?5.56:9.8
        loft(u,v,[[2.4,1.35,crust],[3.6,2.06,leaf],[h,0,mint,.28]],7)
        for(const d of [-1,1])loft(u,v,[[h-1,.46,leaf],[h+.46,1.17,leaf,d],[h+1.55,0,mint,d*2.26]],6,0,.68)
      }
      break
    case 'Poripori Island':
      drum(x,2.4,z,2.27,4.55,3.67,berry,10)
      drum(x,5.97,z,4.67,4.67,.67,icing,10)
      for(let j=0;j<9;j++){
        const d=Math.sqrt(j)
        scoop(x+d*sin(j*2.4),8.56-.7*d,z+d*cos(j*2.4),1.3,[leaf,vanilla,chocolate][j%3],1.26)
      }
      break
    case 'Jelly Island':
      loft(x,z,[[2.4,4.8,berry],[6,4.1,0xff6497],[7,3.7,berry],[8,2.5,pink]],12)
      drops(x,7.88,z,icing,6,1.94,.62)
      scoop(x,8.52,z,.98,red)
      break
    case 'Liqueur Island':
      bottle(x-1.6,z-.85,1.18,leaf,honey)
      bottle(x+1.96,z+1,.79,plum,lemon)
      break
    case 'Piepie Island':
      drum(x,2.4,z,3.43,4.73,3.42,crust,12)
      drum(x,5.81,z,4.2,4.2,.35,berry,12)
      drops(x,5.8,z,vanilla,16,4.11,.87)
      for(let j=-2;j<=2;j++){
        const w=Math.sqrt(4.21**2-(j*1.57)**2)*2
        box(x,6.18,z+j*1.57,w,.45,.67,vanilla)
        box(x+j*1.57,6.56,z,.67,.42,w,honey)
      }
      break
    case 'Black Island':
      // A cup of black tea, with a saucer and an arched handle.
      drum(x,2.4,z,4.24,4.75,.65,icing,12)
      loft(x-.66,z,[[3,2.13,sky],[5,3.14,glass],[8.65,3.68,icing],[9,3.69,lemon]],12)
      drum(x-.66,8.99,z,3.24,3.23,.12,chocolate,12)
      loft(x,z,[[4,.57,icing,1.5],[5,.53,icing,4.1],[7.25,.53,icing,4.36],[8.04,.64,icing,2.68]],7)
      break
    case 'Biscuits Island':
      for(let j=0;j<4;j++){
        const u=x+.33*sin(j*2.64),h=2.4+j*1.42
        drum(u,h,z,4.05,3.98,1.12,j%2?honey:crust,12)
        drum(u,h+1.12,z,3.56,3.56,.3,j===3?honey:icing,12)
      }
      drops(x,8.02,z,chocolate,7,2.48,.57)
      drops(x,8.02,z,chocolate,3,.94,.46)
      break
    case 'Nuts Island':
      for(let j=-1;j<=1;j++){
        const h=j?6:9,v=z+(j?1:-2),u=x+j*3.1
        loft(u,v,[[2,1.4,0x935435],[h-1,2.1,0xd39844],[h,2.5,chocolate],[h+1.7,1.3,chocolate],[h+2.7,0,crust,.5]],8)
      }
      break
    case 'Candy Island':
      for(let j=-1;j<=1;j++){
        const u=x+j*3.2,v=z+j*j*2,h=j?5:9
        drum(u,2.5,v,.42,.42,h,icing)
        loft(u,v,[[h+1,1,berry],[h+2.3,2.4,icing],[h+3.1,2.5,berry],[h+4.4,1.8,icing],[h+5,0,berry]],10,0,.62)
      }
      break
    case 'Funwari Island':
      // A scalloped chiffon crown with a hollow center.
      for(let j=0;j<10;j++){
        const u=x+3.2*sin(j*PI/5),v=z+3.2*cos(j*PI/5)
        loft(u,v,[[2.4,1.42,crust],[7,1.19,vanilla],[8.52,1.05,icing],[9.2,0,icing]],7)
      }
      break
    case 'Unique Island':
      // An asymmetric confectionery spire.
      for(let j=0;j<8;j++){
        const a=j*.43
        box(x+sin(a)*1.12,2.4+j*1.35,z+cos(a)*1.12,5.9-j*.42,1.38,4.9-j*.33,[mint,plum,pink,icing][j%4],a)
      }
      break
    case 'Kimi Island':
      drum(x,2.4,z,3.68,1.42,1.59,glass,10)
      drum(x,3.95,z,1.39,3.74,2.36,sky,10)
      scoop(x,7.3,z,3.2,icing,1.48)
      scoop(x+.43,7.34,z+2.54,1.58,lemon)
      break
    case 'Cheese Island':
      drum(x,2.4,z,4.8,4.8,5,lemon,7)
      drops(x,7.39,z,crust,5,2.62,.92)
      drum(x,7.39,z,1.15,1,.15,honey)
      break
    case 'Jam Island':
      loft(x,z,[[2.4,2.83,plum],[3.3,3.68,berry],[8,3.68,berry],[9.22,2.9,pink]],10)
      drum(x,4.36,z,3.74,3.74,2.71,icing,10)
      scoop(x,5.64,z+3.58,1.03,red)
      drum(x,9.05,z,3.57,3.56,1.01,red,12)
      drops(x,9.92,z,icing,8,2.54,.53)
      break
    case 'Cacao Island':
      for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){
        const h=3+((k+4*j+5)%4)*1.7,u=x+j*3,v=z+k*2.7
        box(u,2.4,v,2.86,h,2.56,chocolate)
        box(u,2.4+h,v,2.5,.4,2.2,(j+k)%2?0xa05637:icing)
        box(u,3,v+1.3,1,.95,.18,lemon)
      }
      drum(x,7,z,2.6,0,6,berry)
      break
    case 'Topping Island':
      drum(x,2.4,z,3.01,4.14,4.41,berry,12)
      scoop(x,7.36,z,4.22,icing,.77)
      for(let j=0;j<12;j++){
        const a=j*PI/6
        box(x+sin(a)*2.68,9.24,z+cos(a)*2.68,.37,.45,1.05,[red,lemon,sky][j%3],1.46*j)
      }
      scoop(x,10.96,z,1.14,berry)
      break
    case 'Package Island':
      box(x,2.4,z,6.18,5.1,6.18,mint)
      box(x,7.4,z,6.76,1.14,6.76,sky)
      for(const a of [0,PI/2])box(x,2.4,z,1.12,6.32,6.88,red,a)
      for(const d of [-1,1])loft(x,z,[[8.73,.69,red],[9.93,1.54,berry,d*1.83],[11,0,red,d*2.19]],7,0,.69)
      break
    case 'Flavor Island':
      for(let j=-1;j<=1;j++){
        const u=x+j*2.68,v=z+(j?1.55:-1.64),c=[mint,plum,pink][j+1],h=j?4.7:8
        loft(u,v,[[2.4,1.16,c],[h,2.3,c],[h+1.3,1.89,c],[h+2.35,.86,glass],[h+3,.86,glass]],8)
        drum(u,h+3,v,1.07,1.07,1.1,lemon,8)
      }
      break
    case 'Loving Island':
      drum(x,2.4,z,.84,.64,4.1,icing)
      for(const d of [-1,1]){
        loft(x,z,[[5.72,.46,berry],[9.76,2.76,red,d*1.75],[11.52,2.3,berry,d*2.11],
          [12.94,1.33,pink,d*2.08],[13.17,0,pink,d*2.08]],9,0,.72)
      }
      break
    default:throw new Error('Missing Totto Land model for '+name)
  }
  return r
}

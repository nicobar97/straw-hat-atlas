import outlines from '../data/red-line.json' with {type:'json'}

// XADS181's 4096 × 2085 chart. The outer crossing is unwrapped about
// x=0, so its two halves share a single, continuous shoreline.
const reach=60
const grids=[]
export function redLineGrid(side){
  if(grids[side])return grids[side]
  const ring=outlines[side]
  // Keep the terrain grid fixed as the channels move across it.
  const step=side?5:4,half=Math.ceil(410/step)
  const xs=Array.from({length:2*half+1},(_,i)=>(side?0:2028)+(i-half)*step)
  const ys=[0]
  for(let y=1059%step;y<2084;y+=step)ys.push(y)
  ys.push(2085)
  const distances=new Float32Array(xs.length*ys.length).fill(reach*reach)
  // Scan each edge only in its coastal strip. Count crossings separately
  // so a row can enter and leave land several times around a peninsula.
  const crossings=new Uint8Array(distances.length)
  for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
    const x=ring[j],y=ring[j+1],dx=ring[i]-x,dy=ring[i+1]-y
    // The top and bottom of the sheet are not coastlines.
    if(!dy&&(y===0||y===2085))continue
    const left=Math.max(0,Math.ceil((Math.min(x,x+dx)-reach-xs[0])/step))
    const right=Math.min(xs.length-1,Math.floor((Math.max(x,x+dx)+reach-xs[0])/step))
    for(let row=0;row<ys.length;row++){
      const v=Math.min(ys[row],2085-1e-6)-y,base=row*xs.length
      if(v<Math.min(0,dy)-reach||v>Math.max(0,dy)+reach)continue
      if((v>=0)!==(v>=dy)){
        const column=Math.ceil((x+dx*v/dy-xs[0])/step)
        crossings[base+column]^=1
      }
      for(let col=left;col<=right;col++){
        const u=xs[col]-x,k=base+col
        const t=Math.max(0,Math.min(1,(u*dx+v*dy)/(dx*dx+dy*dy)))
        distances[k]=Math.min(distances[k],(u-t*dx)**2+(v-t*dy)**2)
      }
    }
  }
  for(let row=0;row<ys.length;row++){
    let inside=0
    for(let col=0;col<xs.length;col++){
      const k=row*xs.length+col
      inside^=crossings[k]
      distances[k]=(inside?1:-1)*Math.sqrt(distances[k])
      // Allow the ship to round the lighthouse at Twin Cape.
      if(!side)distances[k]=Math.min(distances[k],Math.hypot(xs[col]-2250,ys[row]-1074)-34)
    }
  }
  // Soften the joins of the traced segments before raising the cliffs.
  const shore=distances.slice()
  const n=xs.length
  for(let k=n+1;k<distances.length-n-1;k++){
    shore[k]=.5*distances[k]+.125*(distances[k-1]+distances[k+1]+distances[k-n]+distances[k+n])
  }
  return grids[side]={xs,ys,step,shore}
}

// Signed distance in chart pixels at the closest sample of the traced bank.
export function redLineShore(u,v){
  const side=u<1024||u>3072?1:0
  const {xs,ys,step,shore}=redLineGrid(side)
  const x=Math.round(((u>3072?u-4096:u)-xs[0])/step)
  const y=Math.min(ys.length-1,Math.max(0,1+Math.round((v-ys[1])/step)))
  return x<0||x>=xs.length?-reach:shore[y*xs.length+x]
}

// The chart ends at a point on the sphere. In the last few degrees
// measure across the Red Line in the pole's tangent plane instead.
// The two banks undulate independently, with room for the nearby islands.
export const capRadius=.18
export function capBlend(radius){
  const u=Math.max(0,Math.min(1,(.32-radius)/(.32-capRadius)))
  return u*u*(3-2*u)
}
export function capShore(x,z,south){
  const phase=south?2.7:0
  const center=(south?-.011:0)+.006*Math.sin(29*z+phase)+.003*Math.sin(67*z)
  const width=(south?.057:.069)+.005*Math.sin(39*z-phase)+.002*Math.cos(88*z)
  return (width-Math.abs(x-center))*1500
}

// Sample the very same waterline into the ocean's shallows. Wrap the
// outer crossing across the two ends of the texture, just like the mesh.
export function addRedLineSurf({width,height,data},globe=false){
  function write(i,j,d){
    const depth=Math.round(212*Math.max(0,1-Math.abs(d)/18)**2)
    const index=2*((height-j-1)*width+(i+width)%width)
    data[index]=Math.max(data[index],depth)
  }
  for(const side of [0,1]){
    const {xs,ys,step,shore}=redLineGrid(side)
    const n=xs.length
    const left=Math.ceil(xs[0]*width/4096-.5),right=xs.at(-1)*width/4096-.5
    let row=0
    for(let j=0;j<height;j++){
      const y=(j+.5)*2085/height
      const radius=globe?Math.sin(y*Math.PI/2085):1
      const blend=capBlend(radius)
      // A polar bank can span every longitude. Draw the whole parallel
      // once, including the water between the two chart crossings.
      if(radius<=capRadius){
        if(!side)for(let i=0;i<width;i++){
          const angle=(i+.5)*2*Math.PI/width-Math.PI
          write(i,j,capShore(radius*Math.sin(angle),radius*Math.cos(angle),y>1042.5))
        }
        continue
      }
      while(ys[row+1]<y)row++
      const v=(y-ys[row])/(ys[row+1]-ys[row])
      for(let i=left;i<right;i++){
        const x=((i+.5)*4096/width-xs[0])/step,col=Math.floor(x)
        const k=row*n+col,u=x-col
        if(!blend&&Math.abs(shore[k])>30)continue
        const a=shore[k]*(1-u)+shore[k+1]*u,b=shore[k+n]*(1-u)+shore[k+n+1]*u
        let d=a*(1-v)+b*v
        if(blend){
          const angle=(i+.5)*2*Math.PI/width-Math.PI
          const cap=capShore(radius*Math.sin(angle),radius*Math.cos(angle),y>1042.5)
          d+=(cap-d)*blend
        }
        write(i,j,d)
      }
    }
  }
}

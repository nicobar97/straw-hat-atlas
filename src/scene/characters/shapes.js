import {
  BoxGeometry, CatmullRomCurve3, Color, CylinderGeometry, Group, LatheGeometry,
  Mesh, MeshStandardMaterial, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3
} from 'three'

const palette={
  ink:0x171628, black:0x242439, navy:0x20345a, white:0xfff9ef, cream:0xffe6be, silver:0xc2cfdd,
  gray:0x738095, brown:0x693724, auburn:0x9c4332, tan:0xc88b51, sand:0xe9c281, ochre:0xd38324,
  blond:0xffcf56, yellow:0xffc42c, sun:0xffbd24, butter:0xffed91, gold:0xf9aa32,
  pink:0xff83ac, rose:0xd73769, wine:0x922539, red:0xe32932, orange:0xfe691e,
  blue:0x2858a1, sky:0x41b8e4, ice:0xb1eeff, teal:0x0fa6a1, mint:0x70cc79,
  green:0x379459, olive:0x6a7c3c, pine:0x17523e, lilac:0xc5a7f1, violet:0x8852b9, purple:0x5a3680,
  skin:0xffb279, peach:0xffc59a, bronze:0xc17a4f, umber:0x925439, clay:0xe39764
}
export const pi=Math.PI, sides=[-1,1]
export const color=c=>new Color(palette[c]??c)
export const shade=(c,k=.64)=>color(c).multiplyScalar(k)
export function around(n,fn){
  for(let i=0;i<n;i++)fn(Math.sin(2*pi*i/n),Math.cos(2*pi*i/n),i)
}

// Two hard shadow bands and a narrow ink rim, evaluated in camera space.
// Keep the standard material and its base color for portable GLB exports.
function celShading(shader){
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
    float key = dot(normal, normalize(vec3(-0.49, 0.78, 0.58)));
    float lightBand = smoothstep(0.055, 0.105, key);
    float darkBand = smoothstep(-0.55, -0.5, key);
    vec3 shadeColor = mix(vec3(0.36, 0.28, 0.37), vec3(0.69, 0.55, 0.60), darkBand);
    vec3 paint = diffuseColor.rgb * mix(shadeColor, vec3(1.05, 1.02, 1.0), lightBand);
    float inkEdge = 1.0 - smoothstep(0.13, 0.24, abs(normal.z));
    outgoingLight = mix(paint * 0.93 + outgoingLight * 0.12, vec3(0.012, 0.006, 0.02), inkEdge * 0.9);
    #include <opaque_fragment>
  `)
}

// Cache primitives per figure so the whole figure can be disposed independently.
export function workshop(miniature=false){
  const mats=new Map(), geometries=new Map()
  function material(c){
    const hex=color(c).getHex()
    if(!mats.has(hex)){
      const metal=hex===palette.gold||hex===palette.silver
      const paint=new MeshStandardMaterial({color:hex,metalness:metal?.53:0,roughness:metal?.3:.65})
      paint.onBeforeCompile=celShading
      mats.set(hex,paint)
    }
    return mats.get(hex)
  }
  function geometry(id,create){
    if(!geometries.has(id))geometries.set(id,create())
    return geometries.get(id)
  }
  function parts(parent){
    function add(o,x,y,z){
      parent.add(o)
      o.position.set(x,y,z)
      return o
    }
    function group(name,x=0,y=0,z=0){
      const o=add(new Group(),x,y,z)
      o.name=name
      return o
    }
    function mesh(g,c,x,y,z,w=1,h=1,d=1){
      const m=add(new Mesh(g,material(c)),x,y,z)
      m.scale.set(w,h,d)
      return m
    }
    function ball(c,x,y,z,w,h=w,d=w){
      const large=Math.max(w,h,d)>.27
      if(miniature)return mesh(geometry(large?'large':'small',()=>new SphereGeometry(1,large?14:8,large?10:6)),c,x,y,z,w,h,d)
      return mesh(geometry(large?'large':'small',()=>new SphereGeometry(1,large?40:18,large?28:12)),c,x,y,z,w,h,d)
    }
    function box(c,x,y,z,w,h,d){
      return mesh(geometry('box',()=>new BoxGeometry()),c,x,y,z,w,h,d)
    }
    function drum(c,x,y,z,top,bottom,h,depth=1,n=36){
      if(miniature)n=Math.min(12,n)
      return mesh(geometry([top,bottom,n].join(),()=>new CylinderGeometry(top,bottom,1,n)),c,x,y,z,1,h,depth)
    }
    function ring(c,x,y,z,r,t,flat=false){
      const m=mesh(geometry('ring'+[r,t],()=>new TorusGeometry(r,t,miniature?5:10,miniature?16:40)),c,x,y,z)
      if(flat)m.rotation.x=pi/2
      return m
    }
    function line(c,r,...points){
      const curve=new CatmullRomCurve3(points.map(p=>new Vector3(...p)))
      return mesh(new TubeGeometry(curve,points.length*(miniature?2:5),r,miniature?4:8),c,0,0,0)
    }
    function rod(c,a,b,r,end=r,n=16){
      const v=new Vector3(...b).sub(new Vector3(...a))
      const m=drum(c,a[0]+v.x/2,a[1]+v.y/2,a[2]+v.z/2,end,r,v.length(),1,n)
      m.quaternion.setFromUnitVectors(new Vector3(0,1,0),v.normalize())
      return m
    }
    // A surface of revolution from bottom to top, with an elliptical footprint.
    function profile(c,depth,...rows){
      return mesh(new LatheGeometry(rows.map(([y,r])=>new Vector2(r,y)),miniature?16:48),c,0,0,0,1,1,depth)
    }
    function star(c,x,y,z,r){
      for(let i=0;i<5;i++){
        const a=i*2*pi/5
        drum(c,x+Math.sin(a)*r*.46,y+Math.cos(a)*r*.46,z,0,r*.39,r*1.1,.24,5).rotation.z=-a
      }
    }
    return {parent,miniature,mesh,group,ball,box,drum,rod,line,ring,profile,star}
  }
  parts.material=material
  return parts
}

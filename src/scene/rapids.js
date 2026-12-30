import {reverseMountain as mountain} from '../data/chart.js'

export const passScale=.00275
const point=([x,y])=>`vec2(${x}.,${y}.)`
export const summitPixel=point([mountain.x,mountain.y])

// Both materials sample the same current in chart pixels. Return its
// display color and coverage so the flow runs across the mesh boundary.
export const rapids=`
  vec4 riverMouth(vec2 pixel,sampler2D noiseMap,float t){
    vec2 p=pixel-${summitPixel};
    if(abs(p.x)>285.||abs(p.y)>460.)return vec4(0.);
    bool outlet=abs(p.y)<105.;
    vec2 mouth=outlet?${point(mountain.outlet)}:
      (p.y<0.?(p.x<0.?${point(mountain.north)}:${point(mountain.inlet)}):
              (p.x<0.?${point(mountain.west)}:${point(mountain.south)}));
    vec2 delta=pixel-mouth;
    if(dot(delta,delta)>6400.)return vec4(0.);
    vec2 axis=normalize(mouth-${summitPixel});
    float along=dot(delta,axis);
    float across=dot(delta,vec2(-axis.y,axis.x));
    // The four inlets turn out toward open water. Twin Cape has
    // a shorter, straight run to the lighthouse.
    float turn=outlet?0.:-sign(axis.x*axis.y);
    across-=turn*smoothstep(-22.,55.,along)*35.;
    float spread=smoothstep(-26.,42.,along);
    float flow=(outlet?along:-along)-t*27.;
    vec4 foam=texture2D(noiseMap,vec2(across*.019,flow*.004));
    vec4 curl=texture2D(noiseMap,vec2(across*.031,flow*.01)+foam.rg*.07);
    float width=mix(13.,23.,spread)+(foam.b-.5)*3.;
    float edge=abs(across+(curl.g-.5)*2.)/width;
    float stream=1.-smoothstep(.72,1.2,edge);
    float strands=smoothstep(.42,.85,foam.r*.48+curl.g*.52);
    float eddies=smoothstep(.56,.82,curl.r+.17*(foam.g-.5));
    float rim=smoothstep(.45,1.,edge)*(.55+.45*curl.b);
    vec3 current=mix(vec3(.12,.63,.88),vec3(.06,.78,.81),spread);
    current*=.89+.22*foam.g;
    current=mix(current,vec3(.88,.99,1.),clamp(rim+.58*strands+.32*eddies,0.,1.));
    float reach=outlet?30.:57.;
    float strength=smoothstep(-65.,-24.,along)*(1.-smoothstep(4.,reach,along+8.*(curl.a-.5)));
    return vec4(current,stream*strength*(1.-smoothstep(64.,80.,length(delta))));
  }
`

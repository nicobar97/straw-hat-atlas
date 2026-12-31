// XADS181 fan chart, measured in pixels from its top left corner.
// Preserve the artwork's aspect ratio on paper. On the globe the same
// fractions of the sheet span 360 degrees longitude and 180 latitude.
export const W=3600,H=W*2085/4096
export const chartTilt=.83
export const chartPoint=(u,v)=>({x:(u-2048)*W/4096,y:(v-1042.5)*W/4096})
export const belt=chartPoint(0,1255).y

// Lift the junction 32 chart pixels toward East Blue. The eastern arms
// still meet the measured shore at the inlet and the Twin Cape outlet.
export const reverseMountain={
  x:2028,y:1027,
  inlet:[2116,763],outlet:[2220,1059],
  north:[1826,647],west:[1833,1347],south:[2196,1303]
}

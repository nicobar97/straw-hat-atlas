// XADS181 fan chart, measured in pixels from its top left corner.
// Preserve the artwork's aspect ratio on paper. On the globe the same
// fractions of the sheet span 360 degrees longitude and 180 latitude.
export const W=3600,H=W*2085/4096
export const chartPoint=(u,v)=>({x:(u-2048)*W/4096,y:(v-1042.5)*W/4096})
export const belt=chartPoint(0,1255).y

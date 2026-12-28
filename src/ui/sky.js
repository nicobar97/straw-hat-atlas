// Fixed chart markings sit behind the moving globe and only redraw on resize.
export function drawSky(ctx, width, height, cx, cy, radius) {
  const tau = Math.PI * 2
  const extent = Math.max(width, height)
  const wash = ctx.createRadialGradient(cx, cy, 0, cx, cy, extent * .64)
  wash.addColorStop(0, '#15526b')
  wash.addColorStop(.56, '#0b263e')
  wash.addColorStop(1, '#050e1d')
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, width, height)

  let seed = 812
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  for (let i = 0; i < width * height / 490; i++) {
    const x = width * random(), y = height * random()
    const size = .2 + random() ** 4 * 1.05
    ctx.fillStyle = 'rgba(217,235,255,' + (.12 + random() ** 3 * .72) + ')'
    ctx.beginPath()
    ctx.arc(x, y, size, 0, tau)
    ctx.fill()
    if (i % 82 === 0) {
      ctx.fillStyle = '#ffdda4aa'
      const ray = size * 3 + 2
      ctx.beginPath()
      ctx.moveTo(x, y - ray)
      for (const [dx, dy] of [[.14,-.14],[.8,0],[.14,.14],[0,1],[-.14,.14],[-.8,0],[-.14,-.14]]) {
        ctx.lineTo(x + dx * ray, y + dy * ray)
      }
      ctx.fill()
    }
  }

  ctx.save()
  ctx.translate(cx, cy)
  ctx.lineWidth = 1
  const rim = radius * 1.075
  for (const [factor, color] of [[1,'#e7c18177'],[1.04,'#e7c18140'],[1.29,'#86bfdb21'],[1.72,'#86bfdb15']]) {
    ctx.beginPath()
    ctx.arc(0, 0, rim * factor, 0, tau)
    ctx.strokeStyle = color
    ctx.stroke()
  }
  for (let i = 1; i <= 240; i++) {
    ctx.rotate(tau / 240)
    const major = i % 10 === 0
    ctx.strokeStyle = major ? '#ebc792bc' : '#f7d8a552'
    ctx.beginPath()
    ctx.moveTo(rim, 0)
    ctx.lineTo(rim * (major ? 1.04 : 1.014), 0)
    ctx.stroke()
    if (i % 30 === 0) {
      ctx.beginPath()
      ctx.moveTo(rim * 1.06, 0)
      ctx.lineTo(extent, 0)
      ctx.strokeStyle = '#accce01c'
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(rim - 4, 0)
      ctx.lineTo(rim * 1.04, 4)
      ctx.lineTo(rim * 1.07, 0)
      ctx.lineTo(rim * 1.04, -4)
      ctx.fillStyle = '#e6bb7c'
      ctx.fill()
    }
  }
  ctx.restore()
}

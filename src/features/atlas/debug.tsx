import { locale } from '../../i18n/index.js'

export function DebugMenu() {
  return (
    <dl id="debug" className="surface" aria-label="Debug menu" data-i18n-attrs="aria-label" hidden>
      <div>
        <dt>FPS</dt>
        <dd id="fps">—</dd>
      </div>
      <div>
        <dt data-i18n="">Frame time</dt>
        <dd id="frameTime">—</dd>
      </div>
      <div>
        <dt data-i18n="">Draw calls</dt>
        <dd id="drawCalls" />
      </div>
      <div>
        <dt data-i18n="">Triangles</dt>
        <dd id="triangles" />
      </div>
      <div>
        <dt data-i18n="">Resolution</dt>
        <dd id="resolution" />
      </div>
    </dl>
  )
}

type RenderStats = { calls: number; triangles: number }

export function bindDebugMenu(
  menu: HTMLElement,
  canvas: HTMLCanvasElement,
  frames: () => number,
  stats: () => RenderStats | undefined,
) {
  const number = new Intl.NumberFormat(locale ?? undefined, { maximumFractionDigits: 1 })
  const field = (id: string) => menu.querySelector<HTMLElement>('#' + id)!
  const fps = field('fps'), time = field('frameTime')
  const calls = field('drawCalls'), triangles = field('triangles'), resolution = field('resolution')
  calls.parentElement!.hidden = triangles.parentElement!.hidden = !stats()

  function readScene() {
    const render = stats()
    if (render) {
      calls.textContent = number.format(render.calls)
      triangles.textContent = number.format(render.triangles)
    }
    resolution.textContent = `${canvas.width} × ${canvas.height}`
  }

  let timer: number | undefined
  return function setVisible(visible: boolean) {
    if (visible === !menu.hidden) return
    menu.hidden = !visible
    window.clearInterval(timer)
    if (!visible) return

    let start = performance.now(), previous = frames()
    fps.textContent = time.textContent = '—'
    readScene()
    // Sample completed map draws without scheduling any extra paints.
    timer = window.setInterval(() => {
      const now = performance.now(), total = frames()
      const elapsed = now - start, count = total - previous
      fps.textContent = number.format(count * 1000 / elapsed)
      time.textContent = count ? number.format(elapsed / count) + ' ms' : '—'
      start = now
      previous = total
      readScene()
    }, 1000)
  }
}

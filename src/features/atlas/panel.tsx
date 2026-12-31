import { createRoot, type Root } from 'react-dom/client'
import { flushSync } from 'react-dom'
import type { ReactNode } from 'react'
import { dismiss, reveal } from '../../ui/motion.js'
import { createIcons } from 'lucide'
import { t } from '../../i18n/index.js'

export function PanelContent({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="top">
        {heading}
        <button id="close" title={t('Close')} aria-label={t('Close')}>
          <i data-lucide="x" />
        </button>
      </div>
      {children}
    </>
  )
}

export type ShowPanel = (kind: string, heading: ReactNode, body: ReactNode) => void

export function createPanel(
  panel: HTMLElement,
  viewer: { detach(): void },
  icons: NonNullable<Parameters<typeof createIcons>[0]>['icons'],
) {
  let root: Root | undefined
  let opener: HTMLElement | null
  function clear() {
    viewer.detach()
    root?.unmount()
    root = undefined
    panel.replaceChildren()
  }
  function hide() {
    const restore =
      panel.contains(document.activeElement) || (document.activeElement === document.body && opener)
    clear()
    panel.hidden = true
    panel.className = ''
    if (restore && panel.isConnected) {
      const target =
        opener?.isConnected && !opener.matches(':disabled')
          ? opener
          : document.querySelector<HTMLElement>('#search')!
      target.focus({ preventScroll: true })
    }
    opener = null
  }

  const show: ShowPanel = (kind, heading, body) => {
    const active = (document.activeElement as HTMLElement) ?? document.body
    const replacing = panel.contains(active)
    if (!replacing)
      opener = active === document.body ? document.querySelector<HTMLElement>('#search')! : active
    clear()
    panel.hidden = false
    panel.className = kind
    if (typeof body === 'string') {
      // The location and about controllers still provide HTML fragments.
      panel.innerHTML = `<div class="top">${heading}<button id="close" title="${t('Close')}" aria-label="${t('Close')}"><i data-lucide="x"></i></button></div>${body}`
    } else {
      const view = (root = createRoot(panel))
      flushSync(() => view.render(heading ? <PanelContent heading={heading}>{body}</PanelContent> : body))
    }
    panel.querySelector<HTMLButtonElement>('#close')!.onclick = close
    reveal(panel)
    createIcons({ icons })
    const title = panel.querySelector<HTMLElement>('.top h2')
    if (title && (replacing || active.matches(':focus-visible'))) {
      title.tabIndex = -1
      title.focus({ preventScroll: true })
    }
  }
  function close() {
    if (!panel.hidden) dismiss(panel, hide)
  }
  return { show, hide, close }
}

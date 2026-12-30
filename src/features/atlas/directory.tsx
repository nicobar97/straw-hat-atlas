import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import { PanelContent, type ShowPanel } from './panel'
import { cascade } from '../../ui/motion.js'
import { createIcons } from 'lucide'
import { places, journey } from '../../data/places.js'
import { landmarksByView } from '../../scene/landmark-view.js'
import { matchPlace, normalize as norm, characterFor, relatedOnly } from '../../data/lore-search.js'
import { placeName, t } from '../../i18n/index.js'

type Place = (typeof places)[number]
type Props = {
  route: boolean
  initial: string
  selected: number
  bookmark: number
  pad: (value: number) => string
  hiddenStop: (place: Place) => boolean
  choose: (id: number) => void
  locate?: (id: number) => void
  icons: NonNullable<Parameters<typeof createIcons>[0]>['icons']
}

function Directory({ route, initial, selected, pad, icons, choose, locate, bookmark, hiddenStop }: Props) {
  const [q, setQuery] = useState(initial)
  const input = useRef<HTMLInputElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = scroll.current!
    cascade(root)
    createIcons({ icons, root })
    if (route) root.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'center' })
    else root.scrollTop = 0
  }, [q, route, icons])
  function results() {
    const unknown = norm(q)
    const allBlue = ['allblue', norm(t('All Blue'))].includes(unknown)
    if (allBlue || ['laughtale', 'raftel', norm(t('Laugh Tale'))].includes(unknown)) {
      const message = allBlue
        ? 'Sanji dreams of a sea where fish from all four Blues meet. Its position has yet to be confirmed.'
        : 'The final island has no confirmed coordinates. The Straw Hats need the four Road Poneglyphs to chart its position.'
      return (
        <div className="detail">
          <small>{t('Location unknown')}</small>
          <h3>{t(allBlue ? 'All Blue' : 'Laugh Tale')}</h3>
          <p>{t(message)}</p>
        </div>
      )
    }
    const person = characterFor(q)
    const filtered: Place[] = route
      ? journey
      : places
          .map((p) => ({ p, score: matchPlace(p, q) }))
          .filter((hit) => hit.score)
          .sort((a, b) => b.score - a.score)
          .map((hit) => hit.p)
    const visible = filtered.filter((p) => !hiddenStop(p))
    const direct = (p: Place) => norm(placeName(p)).includes(unknown) || norm(p.name).includes(unknown)
    if (!route && unknown) visible.sort((a, b) => Number(direct(b)) - Number(direct(a)))
    const hasDirect = unknown && visible.some(direct)
    const marks = !route && locate && !person && unknown.length > 1
      ? landmarksByView
          .filter(p=>[p.name, t(p.name), p.alias].some(label=>label && norm(label).includes(unknown)))
          .sort((a,b)=>Number(direct(b))-Number(direct(a)))
      : []
    if (!visible.length && !marks.length)
      return (
        <p role="status" style={{ padding: '0 12px' }}>
          {t('No matches. Try an island, sea or crew member.')}
        </p>
      )
    const ports = visible.map((p, i) => {
      const group = route && visible[i - 1]?.region !== p.region ? <h3>{t(p.region)}</h3> : ''
      const visit = [17, 21].includes(p.id) ? t('First visit') : [19, 26].includes(p.id) ? t('Return') : ''
      const related = relatedOnly(p, person) || (hasDirect && !direct(p))
      const note = route
        ? p.id === bookmark
          ? t('Saved stop')
          : visit
        : [!p.extra && pad(p.id + 1), related ? t('Related') : visit || t(p.region)]
            .filter(Boolean)
            .join(' · ')
      return (
        <Fragment key={p.id}>
          {group}
          <button data-id={p.id} aria-current={p.id === selected} onClick={() => choose(p.id)}>
            {route ? (
              <span className="no">{pad(p.id + 1)}</span>
            ) : (
              <span className="symbol">
                <i data-lucide="map-pin" />
              </span>
            )}
            <span>
              {placeName(p)}
              {note && <small>{note}</small>}
            </span>
          </button>
        </Fragment>
      )
    })
    if (!marks.length) return ports
    const found = marks.map(p => (
      <button key={p.key} data-landmark={p.key} onClick={() => locate?.(p.id)}>
        <span className="symbol"><i data-lucide="locate-fixed" /></span>
        <span>
          {t(p.name)}
          <small>{[p.kind==='district' && placeName(places[p.globe.parent]), t(p.region),
             p.conjecture && t('Unconfirmed location')].filter(Boolean).join(' · ')}</small>
        </span>
      </button>
    ))
    const split=visible.findIndex(p=>!direct(p))
    const before=split===-1?ports.length:split
    return [...ports.slice(0,before),...found,...ports.slice(before)]
  }
  const label = t('Islands, characters or events')
  const heading = route ? (
    <h2>{t('Journey log')}</h2>
  ) : (
    <>
      <i data-lucide="search" />
      <input
        ref={input}
        id="query"
        aria-controls="directory-results"
        placeholder={label}
        aria-label={label}
        autoComplete="off"
        autoFocus
        value={q}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return
          const first = scroll.current?.querySelector('button')
          if (event.key === 'Enter' && first) {
            event.preventDefault()
            first.click()
          }
          if (event.key === 'ArrowDown' && first) {
            event.preventDefault()
            first.focus()
          }
        }}
      />
    </>
  )
  return (
    <PanelContent heading={heading}>
      <div
        className="scroll"
        ref={scroll}
        id="directory-results"
        onKeyDown={(event) => {
          if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
          const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
          const index = buttons.findIndex((button) => button === event.target)
          if (index < 0) return
          event.preventDefault()
          if (index === 0 && event.key === 'ArrowUp') input.current?.focus()
          else buttons[index + (event.key === 'ArrowDown' ? 1 : -1)]?.focus()
        }}
      >
        {results()}
      </div>
    </PanelContent>
  )
}

export function showDirectory(
  route: boolean,
  initial: string,
  { show, ...props }: Omit<Props, 'route' | 'initial'> & { show: ShowPanel },
) {
  show(route ? 'route' : 'search', null, <Directory route={route} initial={initial} {...props} />)
}

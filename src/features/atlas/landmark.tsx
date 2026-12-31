import { places, journey } from '../../data/places.js'
import { playbackAt, sceneKey } from '../../data/playback.js'
import { placeName, t } from '../../i18n/index.js'
import { landmarksByView } from '../../scene/landmark-view.js'
import { sceneTitle } from './scene-picker.js'
import type { ShowPanel } from './panel'

type Landmark = (typeof landmarksByView)[number]
type Props = {
  show: ShowPanel
  choose: (id: number) => void
  play: (id: number, index: number) => void
  search: (query: string) => void
}

// Some destinations are best understood while watching the voyage pass
// through them. Keep scene IDs stable if new fights are added at a port.
const scenes: Record<string, string> = {
  'g-153': 'courtyard',
  'cocoyasi-village': 'help',
  rainbase: 'desert',
  alubarna: 'desert',
  nanohana: 'desert',
  'giant-shadows': 'shadows',
  'knock-up-stream': 'sky',
  'upper-yard': 'bell',
  'blue-station': 'sail',
  'shift-station': 'sail',
  'sea-train': 'sail',
  'florian-triangle': 'florian',
  'rumbar-pirates-ship': 'florian',
  'gates-of-justice': 'bombard',
  'tarai-current': 'gate',
  'corrida-colosseum': 'corrida',
  'royal-palace': 'cage',
  'whale-tree': 'stone',
  'cacao-island': 'mirror',
  onigashima: 'redroc',
  'flower-capital': 'landing',
  'heaven-world': 'elbaf',
  'sun-world': 'elbaf',
  underworld: 'elbaf',
}

export function showLandmark(p: Landmark, { show, choose, play, search }: Props) {
  const parent = p.globe.parent >= 0 ? p.globe.parent : p.stop
  const stop = p.stop
  const beats = journey[stop] && scenes[p.key] ? playbackAt(stop) : []
  const index = beats.findIndex(b => sceneKey(b) === scenes[p.key])
  const name = t(p.name)
  show('landmark', <h2>{name}</h2>, (
    <div className="detail">
      <small>{t(p.region)}{p.conjecture && ' · ' + t('Unconfirmed location')}</small>
      {index >= 0 && (
        <button className="gold" data-scene={scenes[p.key]} onClick={() => play(stop, index)}>
          <i data-lucide="play" /> {sceneTitle(beats[index])}
        </button>
      )}
      {parent != null && (
        <button className="surface" onClick={() => choose(parent)}>
          <i data-lucide="map-pin" /> {placeName(places[parent])}
        </button>
      )}
      <button className="surface" onClick={() => search(name)}>
        <i data-lucide="search" /> {t('Search')}
      </button>
    </div>
  ))
}

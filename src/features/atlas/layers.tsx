import { habitats } from '../../data/wildlife.js'
import { t } from '../../i18n/index.js'
import type { ShowPanel } from './panel'

const labels = {
  safe: 'Hide future stops',
  route: 'Straw Hat route',
  names: 'Location names',
  regions: 'Seas and regions',
  extra: 'Other islands',
  wildlife: 'Sea life',
  motion: 'World animation',
  acceleration: 'Globe acceleration',
}
type Layer = keyof typeof labels
type Props = {
  world: unknown
  show: ShowPanel
  options: Record<Layer, boolean>
  findAnimal: (habitat: (typeof habitats)[number]) => void
  onChange: () => void
  about: () => void
}

function Wildlife({ findAnimal }: Pick<Props, 'findAnimal'>) {
  return (
    <div className="scroll">
      {habitats.map((h) => (
        <button key={h.name} onClick={() => findAnimal(h)}>
          <span className="symbol">
            <i data-lucide="locate-fixed" />
          </span>
          <span>
            {t(h.name)}
            <small>{t(h.waters)}</small>
          </span>
        </button>
      ))}
    </div>
  )
}

function Layers({ world, options, onChange, about, show, findAnimal }: Props) {
  const tip = t('Turn off for precise dragging and no spin after release.')
  const keys = Object.keys(labels) as Layer[]
  return (
    <div className="detail">
      {keys.map((key) => {
        const acceleration = key === 'acceleration'
        if (!world && (key === 'wildlife' || acceleration)) return null
        return (
          <label key={key} title={acceleration ? tip : undefined}>
            {t(labels[key])}
            <input
              type="checkbox"
              data-key={key}
              defaultChecked={options[key]}
              aria-describedby={acceleration ? 'accelerationTip' : undefined}
              onChange={(event) => {
                options[key] = event.currentTarget.checked
                onChange()
              }}
            />
          </label>
        )
      })}
      {Boolean(world) && (
        <>
          <small id="accelerationTip">{tip}</small>
          <button
            className="surface"
            id="findLife"
            onClick={() =>
              show('wildlife', <h2>{t('Find sea life')}</h2>, <Wildlife findAnimal={findAnimal} />)
            }
          >
            <i data-lucide="locate-fixed" />
            {t('Find sea life')}
          </button>
        </>
      )}
      <button className="surface" id="about" onClick={about}>
        <i data-lucide="info" />
        {t('About this atlas')}
      </button>
    </div>
  )
}

export function showLayers(props: Props) {
  props.show('layers', <h2>{t('Map layers')}</h2>, <Layers {...props} />)
}

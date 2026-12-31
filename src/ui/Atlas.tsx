import { DebugMenu } from '../features/atlas/debug'

function MapCanvas() {
  return (
    <>
      <canvas id="sky"></canvas>
      <canvas id="globe"></canvas>
      <canvas
        id="map"
        aria-label="Interactive world map. Drag to navigate, scroll to zoom, or use the island search."
        tabIndex={0}
        data-i18n-attrs="aria-label"
      ></canvas>
      <button id="mapShip" hidden aria-haspopup="dialog" aria-controls="travel"></button>
    </>
  )
}

function MapControls() {
  return (
    <>
      <nav id="modes" className="surface" aria-label="Map projection" data-i18n-attrs="aria-label">
        <button id="sphere" aria-pressed="true">
          <i data-lucide="globe"></i>
          <span data-i18n="">3D Globe</span>
        </button>
        <button id="flat">
          <i data-lucide="map"></i>
          <span data-i18n="">2D Map</span>
        </button>
      </nav>
      <button
        id="layers"
        className="surface"
        title="Map layers"
        aria-label="Map layers"
        data-i18n-attrs="title aria-label"
      >
        <i data-lucide="layers"></i>
        <span data-i18n="">Layers</span>
      </button>
      <button id="compass" title="Reset view" aria-label="Reset view" data-i18n-attrs="title aria-label">
        <img src="/icons/compass.svg" alt="" />
      </button>
      <div id="zoom">
        <button id="shortcuts" className="surface" aria-label="Controls" title="Controls" data-i18n-attrs="aria-label title">?</button>
        <button
          className="surface"
          id="home"
          title="Center on selected island"
          aria-label="Center on selected island"
          data-i18n-attrs="title aria-label"
        >
          <i data-lucide="locate-fixed"></i>
        </button>
        <div className="surface">
          <button id="plus" title="Zoom in" aria-label="Zoom in" data-i18n-attrs="title aria-label">
            <i data-lucide="plus"></i>
          </button>
          <button id="minus" title="Zoom out" aria-label="Zoom out" data-i18n-attrs="title aria-label">
            <i data-lucide="minus"></i>
          </button>
        </div>
      </div>
      <div id="local" hidden>
        <button className="surface" id="backMap">
          <i data-lucide="globe"></i>
          <span data-i18n="">World view</span>
        </button>
        <button className="surface" id="placeName"></button>
      </div>
    </>
  )
}

function JourneyDock() {
  return (
    <>
      <div id="dock" className="surface">
        <button id="ship" aria-haspopup="dialog" aria-controls="travel">
          <img alt="" />
          <span data-i18n="">Crew</span>
        </button>
        <button id="log" title="View current stop" data-i18n-attrs="title">
          <span>
            <small>
              <span id="action"></span>
              <b id="progress"></b>
            </small>
            <strong id="stop" aria-live="polite"></strong>
          </span>
        </button>
        <div className="player">
          <button
            id="prev"
            title="Previous stop"
            aria-label="Previous stop"
            data-i18n-attrs="title aria-label"
          >
            <i data-lucide="skip-back"></i>
          </button>
          <button id="play" title="Play journey" aria-label="Play journey" data-i18n-attrs="title aria-label">
            <i data-lucide="play"></i>
            <span data-i18n="">Watch route</span>
          </button>
          <button
            className="gold"
            id="next"
            title="Next stop"
            aria-label="Next stop"
            data-i18n-attrs="title aria-label"
          >
            <span id="destination"></span>
            <i data-lucide="skip-forward"></i>
          </button>
        </div>
        <button
          id="list"
          aria-label="All journey stops"
          data-i18n-attrs="title aria-label"
          title="All journey stops"
        >
          <i data-lucide="list"></i>
          <span data-i18n="">Journey log</span>
        </button>
        <div id="scrub" role="slider" aria-label="Journey log" data-i18n-attrs="aria-label"
          tabIndex={0} aria-valuemin={1} aria-valuenow={1}><i /></div>
        <div id="peek" aria-hidden="true">
          <div className="islands"><canvas /></div>
          <small /><strong />
        </div>
      </div>
    </>
  )
}

export default function Atlas() {
  return (
    <>
      <main id="atlas">
        <MapCanvas />
        <MapControls />
        <DebugMenu />
        <JourneyDock />
        <aside id="panel" hidden></aside>
        <dialog id="travel" aria-labelledby="travelTitle"></dialog>
      </main>
    </>
  )
}

function ReferenceDirectory() {
  return (
    <>
      <aside>
        <div id="other-results" hidden></div>
        <button id="browse" aria-controls="sections" aria-expanded="false" data-i18n="">Browse sections</button>
        <div id="sections" role="group" aria-label="Reference sections" data-i18n-attrs="aria-label"></div>
        <div className="filters">
          <h2>
            <i data-lucide="map-pin"></i>
            <span data-i18n="">Locations</span>
          </h2>
          <select className="ui-field" id="filter" aria-label="Filter locations" data-i18n-attrs="aria-label">
            <option value="" data-i18n="">
              All locations
            </option>
          </select>
        </div>
        <div id="people-filters" hidden>
          <select className="ui-field" id="category" aria-label="All categories" data-i18n-attrs="aria-label"></select>
          <select className="ui-field" id="subgroup" aria-label="All groups" data-i18n-attrs="aria-label"></select>
        </div>
        <div className="list-summary">
          <div id="count" aria-live="polite"></div>
          <button id="full-list" aria-expanded="false" aria-controls="entries" data-i18n="">
            Full list
          </button>
        </div>
        <button id="reset-directory" data-i18n="">Clear filters</button>
        <nav id="entries" aria-label="Locations" data-i18n-attrs="aria-label"></nav>
      </aside>
    </>
  )
}

function ModelStudies() {
  return (
    <>
      <div id="studies" hidden>
        <div className="panels">
          <section>
            <h2 data-i18n="">Current 3D model</h2>
            <div className="stage">
              <canvas hidden></canvas>
              <img id="model" alt="" hidden />
              <button id="motion" hidden></button>
              <button id="burst" hidden>
                Coup de Burst
              </button>
              <button
                id="expand"
                className="ui-icon"
                aria-label="Enlarge model"
                title="Enlarge model"
                data-i18n-attrs="aria-label title"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />
                </svg>
              </button>
            </div>
            <div className="angles" aria-label="Model angle" data-i18n-attrs="aria-label">
              <button data-view="front" data-i18n="">
                Front
              </button>
              <button data-view="overhead" data-i18n="">
                Top
              </button>
              <button data-view="back" data-i18n="">
                Back
              </button>
              <button data-view="overview" data-i18n="">
                Globe mesh
              </button>
            </div>
            <p id="controls"></p>
            <a hidden id="transformation-catalog" target="_blank" rel="noopener" data-i18n="">
              Transformation catalog ↗
            </a>
          </section>
          <section id="sources">
            <h2 id="refs"></h2>
            <button className="plate" aria-label="Enlarge reference" data-i18n-attrs="aria-label">
              <img id="source" alt="" />
            </button>
            <div className="strip" aria-label="Select reference" data-i18n-attrs="aria-label"></div>
            <p id="missing" data-i18n="">
              No location image yet. Look for an establishing shot before rebuilding the terrain.
            </p>
            <div id="caption">
              <div className="line">
                <strong></strong>
                <a target="_blank" rel="noopener noreferrer" data-i18n="">
                  Source ↗
                </a>
              </div>
              <div id="details"></div>
              <p id="note"></p>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

export default function References() {
  return (
    <>
      <ReferenceDirectory />
      <main>
        <div className="heading">
          <div>
            <div className="waters">
              <i data-lucide="waves"></i>
              <span id="region"></span>
            </div>
            <h1></h1>
            <dl className="character-stats" hidden></dl>
          </div>
          <a id="open" href="/" data-i18n="">
            Open atlas ↗
          </a>
        </div>
        <div id="visits" aria-label="Story visits" data-i18n-attrs="aria-label"></div>
        <div id="reading-mode"></div>
        <div id="memberships" role="group" aria-label="Character groups" data-i18n-attrs="aria-label"></div>
        <section id="field-notes"></section>
        <ModelStudies />
        <div id="connections"></div>
        <article className="lore"></article>
        <footer>
          <span data-i18n="">Unofficial One Piece atlas · Contains story spoilers.</span>{' '}
          <span id="study-rights" hidden data-i18n="">
            Private study images belong to their respective rights holders.
          </span>
        </footer>
      </main>
      <dialog>
        <button aria-label="Close enlarged view" data-i18n-attrs="aria-label">
          ×
        </button>
        <img alt="" hidden />
      </dialog>
    </>
  )
}

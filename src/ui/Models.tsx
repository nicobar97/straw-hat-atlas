function ModelToolbar() {
  return (
    <>
      <div className="toolbar">
        <div className="heading">
          <h1 data-i18n="">Models</h1>
          <div id="grid-zoom" role="group" aria-label="Model size" data-i18n-attrs="aria-label">
            <button id="grid-out" aria-label="Zoom out" title="Zoom out" data-i18n-attrs="aria-label title">
              <i data-lucide="minus"></i>
            </button>
            <button id="grid-reset" aria-live="polite">
              <i data-lucide="layout-grid"></i>
              <span></span>
            </button>
            <button id="grid-in" aria-label="Zoom in" title="Zoom in" data-i18n-attrs="aria-label title">
              <i data-lucide="plus"></i>
            </button>
          </div>
          <button id="animate" className="ui-icon" hidden></button>
          <label className="search ui-field">
            <i data-lucide="search"></i>
            <input
              id="query"
              type="search"
              aria-label="Search models"
              placeholder="Search models"
              data-i18n-attrs="aria-label placeholder"
              aria-keyshortcuts="/"
            />
            <kbd>/</kbd>
          </label>
        </div>
        <div id="filters" role="group" aria-label="Models" data-i18n-attrs="aria-label"></div>
      </div>
    </>
  )
}

function ModelDialog() {
  return (
    <>
      <dialog className="model-dialog" aria-labelledby="name">
        <div className="heading">
          <div aria-live="polite">
            <small id="subtitle"></small>
            <h2 id="name"></h2>
          </div>
          <button id="close" className="ui-icon" aria-label="Close" data-i18n-attrs="aria-label">
            <i data-lucide="x"></i>
          </button>
        </div>
        <dl className="character-stats" aria-live="polite" hidden></dl>
        <div className="stage">
          <div id="preview"></div>
          <canvas hidden></canvas>
          <div className="stage-fruits"></div>
          <button id="motion" hidden></button>
          <button id="conquerors-haki" className="haki-toggle" type="button" aria-pressed="false" hidden>
            <i data-lucide="crown" aria-hidden="true"></i>
            <span data-i18n="">Haki</span>
          </button>
          <button id="burst" hidden>
            Coup de Burst
          </button>
        </div>
        <p id="controls"></p>
        <div className="comparison">
          <button id="compare" data-i18n="">Compare previews</button>
          <div id="pair" aria-live="polite"></div>
        </div>
        <div className="steps">
          <button id="prev" aria-label="Previous model" data-i18n-attrs="aria-label">
            <i data-lucide="chevron-left"></i>
          </button>
          <span id="position"></span>
          <button id="next" aria-label="Next model" data-i18n-attrs="aria-label">
            <i data-lucide="chevron-right"></i>
          </button>
          <a id="reference" data-i18n="">
            View references ↗
          </a>
        </div>
      </dialog>
    </>
  )
}

export default function Models() {
  return (
    <>
      <main>
        <ModelToolbar />
        <div className="summary">
          <span id="result-count" role="status"></span>
          <select id="wardrobe" className="ui-field" aria-label="Appearances" data-i18n-attrs="aria-label" hidden />
          <div className="model-views" role="radiogroup" aria-label="Model display" data-i18n-attrs="aria-label" hidden>
            <label>
              <input id="subjects" name="model-view" value="subjects" type="radio" defaultChecked />
              <i data-lucide="box" aria-hidden="true"></i>
              <span data-i18n="">One per subject</span>
            </label>
            <label title="Compact view" data-i18n-attrs="title">
              <input id="compact" name="model-view" value="compact" type="radio" />
              <i data-lucide="layers" aria-hidden="true"></i>
              <span data-i18n="">Main forms</span>
            </label>
            <label>
              <input id="all-models" name="model-view" value="all" type="radio" />
              <i data-lucide="grid-2x2" aria-hidden="true"></i>
              <span data-i18n="">All models</span>
            </label>
          </div>
        </div>
        <p id="empty" hidden>
          <span data-i18n="">No results</span> · <button data-i18n="">Clear filters</button>
        </p>
        <div id="grid"></div>
        <footer data-i18n="">Unofficial One Piece atlas · Contains story spoilers.</footer>
      </main>
      <ModelDialog />
    </>
  )
}

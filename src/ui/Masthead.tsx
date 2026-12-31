export type Page = 'atlas' | 'references' | 'models'

export function Masthead({ page }: { page: Page }) {
  const atlas = page === 'atlas'
  return (
    <>
      {atlas ? (
        <button
          id="brand"
          className="brand"
          title="About the atlas"
          aria-label="About Straw Hat Atlas"
          data-i18n-attrs="title aria-label"
        >
          <img src="/icons/flag.svg" alt="" />
          <span>Straw Hat Atlas</span>
        </button>
      ) : (
        <a className="brand" href="/" aria-label="Straw Hat Atlas">
          <img src="/icons/flag.svg" alt="" />
          <span>Straw Hat Atlas</span>
        </a>
      )}
      <div className="pages" role="navigation" aria-label="Main navigation" data-i18n-attrs="aria-label">
        <a id="atlas-link" className="atlas-link" href="/">
          <i data-lucide="map"></i>
          <span data-i18n="">Atlas</span>
        </a>
        <a id="references" href="/reference/">
          <i data-lucide="book-open"></i>
          <span data-i18n="">References</span>
        </a>
        <a id="models-link" href="/models/">
          <i data-lucide="box"></i>
          <span data-i18n="">Models</span>
        </a>
      </div>
      <div className="actions">
        {atlas ? (
          <button
            id="search"
            className="lookup ui-field"
            aria-label="Islands, characters or events"
            aria-keyshortcuts="/"
            data-i18n-attrs="aria-label"
          >
            <i data-lucide="search"></i>
            <span data-i18n="">Islands &amp; people</span>
            <kbd>/</kbd>
          </button>
        ) : page === 'references' ? (
          <label className="lookup ui-field">
            <i data-lucide="search"></i>
            <input
              id="query"
              type="search"
              aria-label="Search locations, characters and subjects"
              placeholder="Islands or characters"
              data-i18n-attrs="aria-label placeholder"
            />
            <kbd>/</kbd>
          </label>
        ) : null}
        {!atlas && (
          <button
            id="theme-toggle"
            className="ui-icon"
            type="button"
            aria-label="Dark mode"
            aria-pressed="false"
            title="Toggle dark mode"
          >
            <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
            </svg>
            <svg
              className="sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
            </svg>
          </button>
        )}
        <label className="locale">
          <i data-lucide="languages"></i>
          <select id="language" aria-label="Language"></select>
        </label>
      </div>
    </>
  )
}

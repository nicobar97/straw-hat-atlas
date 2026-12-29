# Straw Hat Atlas · Product and code audit

29 December 2026 · Current working tree, including in-progress changes · Recommendations only

**Start with the three browsing experiences.** The globe, reading page and model grid serve different purposes and already have a recognizable visual identity. The biggest maintenance cost comes from shared behavior scattered across their entry points. Fix the observed interaction problems first, then extract the components that own those behaviors. Keep Vite, plain modules and the current URLs.

## User experience findings

Priority 1 covers reproducible inconsistencies. Priority 2 covers usability improvements to prototype and test.

| Priority | Evidence and impact | Proposed change and acceptance check |
| --- | --- | --- |
| 1 · Atlas keyboard navigation | Click Search, type a query and press Escape. Focus goes from #query to BODY. In src/main.js:168–174, hide destroys the focused subtree. The next keyboard action loses its starting point. | Have the panel remember its opener. Restore focus on dismissal, use a stable toolbar fallback when the opener disappeared, and move focus to the new heading when replacing a panel via keyboard. Check Search, journey list, location and expanded view. Keep the map usable beside an open panel. |
| 1 · Models counts | With no filters, All shows 548 groups and the live region says 963 models. Choose Characters → Outfits and the badges read All 548 and Characters 10 while the live region reports 235 cards. In models/models.js:110–150 the All counter advances before wardrobe exclusions. Switching to All clears wardrobe. Users have to infer which counts describe current results. | Keep category counts in groups. Show a visible, localized summary such as “10 characters · 235 appearances” and use that same text for the live region. Explain that Outfits selects Characters, or make clearing explicit. Test counts against rendered sections and cards for empty, alias and outfit searches. |
| 1 · Translation | On the Italian production preview, both catalog theme buttons expose “Dark mode” and “Switch to dark mode” in English. See src/ui/catalog-theme.js and the two catalog HTML files. | Translate the stable accessible name and both action titles. Check aria-pressed, system preference, persistence across pages and language changes. |
| 2 · Narrow Models toolbar | At 320 px the English search field measures 101 px inside its wrapper. The placeholder cuts off in both English and Italian. Filters wrap over three rows before the first group. | Give search its own flexible row with playback alongside. Keep the most used category choices visible. Check 320 and 390 px with long queries, zoom and localized appearance options. |
| 2 · Finding a place | On mobile References the horizontal location list cuts through the next name. It takes several swipes to scan distant stops. The Atlas has a separate searchable directory. | Keep quick links and add a clearly labeled full-list action with the current location selected. Reuse list interaction behavior while preserving distinct visits and the section filter. Verify Water 7 and Sabaody return to the correct visit. |
| 2 · Browsing many forms | At 390 px the first screen of Models is entirely Luffy variants below the controls. This supports comparing forms but slows browsing by person. | Test an optional compact group view with a named “Show all appearances” control and count. Expand matching forms and deep links automatically. Keep existing order and ensure keyboard next/previous follows the visible results. |

## Ownership and component isolation

Today the public pages live at /, /reference/ and /models/. Vite also builds a transformations tool. The reference directory owns production dependencies, development studies, research assets and command-line tooling. Folder moves alone would leave the coupling intact.

| Current boundary | Recommended owner and interface |
| --- | --- |
| src/main.js (491 lines) handles animation, input, persistence, panels, templates and journey state. choose, directory and show update the same DOM. | Split Atlas into a controller, map input, panel host and individual location, directory, layers and about views. Pass selected visit and callbacks into views. Only the controller changes journey state. The host owns focus and viewer detach. |
| reference/catalog.js imports subgroups from src/ui/character-groups.js, which also builds select options. src/ui/lore.js and character-viewer.js import the catalog back from reference. models/catalog.js depends on it too. | Move subgroup indexing beside group data and put cast, memberships and lookup functions in src/catalog/. Keep localized labels and option creation in the UI. Test catalog imports without a DOM. Preserve IDs and ordering. |
| models/models.js (272 lines) handles query parameters, card construction, filtering, preview playback and dialog navigation. | Extract a pure filter function returning ordered groups, entries and counts. Keep URL parsing and legacy forms links in a route adapter. Let grid, toolbar and dialog consume the same result. Preserve worker previews and pause behavior. |
| reference/gallery.js combines section routing, search, visit selection and development study display. | Separate route parsing, location list and detail rendering. Inject the study renderer only where available. Keep public character and island previews functional without private images. |
| models/render.js imports reference/model-scene.js. Models also imports the reference viewer and form carousel. The Atlas has island and character viewers of its own. | Move the already shared scene setup, viewer and carousel to shared modules with explicit mount, update and dispose responsibilities. Keep map orbit, character selection and catalog navigation separate. Test repeated open, switch and close cycles for stale canvases and listeners. |
| src/scene/models.js (1,603 lines) mixes construction helpers and island geometry. | Defer until a model change needs it. Extract helpers and one island family at a time with fixed-camera comparisons. Keep existing factory signatures. |

Suggested dependency direction is page entry → feature controller → shared UI or scene → catalog and data. Shared modules should be importable without loading another page entry. Keep existing src/data, src/i18n and src/scene. Introduce src/features/atlas, references and models as controllers move. Leave HTML entry paths, generated previews and authoring tools stable. Check capture scripts and repository skills before moving modules they reference.

## Design system

Preserve Newsreader headings, DM Sans controls, the illustrated globe, navy masthead, gold journey cues and teal selection. Preserve the dark map and light/dark reading surfaces. The main opportunity is consistent behavior and legibility.

- **Foundations.** src/ui/base.css defines night, cream and gold. style.css immediately redefines them for Atlas. catalog-theme.css defines them again alongside semantic surface tokens. Assign palette values once, then map canvas, surface, strong text, muted text, border, selected, focus and journey accent per theme. Keep scene materials independent.
- **Cascade.** reference/index.html contains a style block between gallery.css and catalog-theme.css. Move those rules to the corresponding reference components after capturing computed styles. Establish a predictable order for foundations, theme, components and page layout. Scope broad Atlas main and canvas rules to the map before embedding more viewers.
- **Shared controls.** Start with the masthead repeated across three HTML entries. Give it active route, localized links and action slots. Then standardize search, icon button, filter chip, select, result summary and dialog controls. Reuse existing character stats and lore modules. Keep route-specific search semantics and shortcuts in controllers.
- **Review states.** For each control document default, hover, keyboard focus, pressed or selected, disabled, loading and empty states where applicable. Use a small spacing scale, named text sizes and shared radii. Aim for 44 px touch areas on primary mobile actions. Measure clickable wrappers, including labels, before classifying small inputs as failures.

## Implementation sequence for a later pass

1. **Capture behaviors and fix the three priority 1 issues.** Add assertions to tests/atlas.cjs, tests/models.mjs and tests/language.mjs. Save visual baselines separately for production and development.
2. **Isolate catalog and filtering.** Add pure tests for group ordering, aliases, transformations and visit IDs. Run test:catalog, test:models, test:forms, test:wardrobe and test:lore.
3. **Consolidate foundations and masthead.** Migrate one catalog page first, compare both themes, then apply to the other catalog and Atlas. Verify keyboard order, language links and mobile controls.
4. **Extract page components incrementally.** Start with Atlas panel lifecycle, then Models grid and References navigation. Run npm test plus test:sections, test:travel, test:characters and test:motion with the local server. Check deep links, browser Back, reduced motion and WebGL fallback.
5. **Prototype mobile changes separately.** Compare time and actions to find a distant visit, open another character and locate an exact form. Keep any layout change independent of scene refactoring.

## Validation scope

Reviewed source, markup, styles, build entries and test coverage by inspection. Visually sampled all three development routes in Chromium at 320, 390 and 1360 px wide by 820 px high, English, reduced motion. Probed search dismissal and model counts. Built to a temporary directory and sampled all three production routes at 320 px in Italian. Development shows extra study content on References. No page-level horizontal overflow appeared in those samples.

Production build passed with a chunk-size warning, including a 586 kB minified character chunk. Profile first load and viewer opening before changing chunk boundaries. No runtime slowdown was established. Full regression suites, WebKit, assistive technology, contrast measurements, real-device performance and complete locale/theme coverage remain unverified.

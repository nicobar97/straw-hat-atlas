# Atlas UI guide

## Where changes belong

| Change | Owner |
| --- | --- |
| Brand, links, language and header actions | `src/ui/masthead.html` and its partials, composed by `masthead.js` before localization |
| Type, space, focus, radius and shared palette | `src/ui/base.css` |
| Reading surfaces and theme preference | `src/ui/catalog-theme.css` and `catalog-theme.js` |
| Map, camera and journey state | `src/main.js` |
| Pointer gestures, panel lifetime and individual panels | `src/features/atlas/` |
| Location results, return visits and public miniature | `src/features/references/` |
| Model search, filters, route, grid and viewer navigation | `src/features/models/` |
| Shared scene, orbit controls, thumbnails and appearance pickers | `src/viewer/` |
| Memberships, model collections and cast | `src/catalog/` |

Keep page controllers responsible for navigation and storage. Pass state and callbacks to views. Keep catalog filtering importable in Node without a document. Keep public routes and model IDs stable when moving files. Generated preview sheets remain in `models/previews/`. Production excludes private reference studies, so check an island article in a production build as well as in development.

## Visual conventions

Use Newsreader for place names and headings, DM Sans for controls and prose. The globe has a dark background. References and Models share the system or saved theme. Compose surfaces from `--canvas`, `--surface`, `--sidebar`, `--hairline`, `--sea` and `--subtle`. Use `--selected` with `--selected-text`. Gold highlights the voyage and turquoise highlights map controls. Use the four spacing steps (4, 8, 12 and 16 px), control and card radii, and the 44 px touch token for new primary touch controls. Avoid global canvas rules.

## Interaction checks

| Component | Check |
| --- | --- |
| Masthead | One current page, visible keyboard focus and localized links. Theme name is stable, pressed state and action title change together. |
| Search | Slash focuses the field outside dialogs. Enter follows the first relevant result. Escape returns focus from Atlas search. Check mixed case, aliases, empty results and composition input. |
| Filters | Pressed state, counts and URL change together. Badges count groups. The status shows matching groups and individual appearances. Leaving Characters clears outfit filtering. |
| Compact view | Off by default. Expand a group in place. Searches and outfit filters show matches in full. Dialog stepping follows displayed cards. |
| References | Full list keeps the selected visit and active filters. Escape collapses it. Verify the return visits at #19 and #26. |
| Atlas panels | Replace the prior content and detach the viewer. Keep the map interactive. Check the focus target when closing, including when a journey control becomes disabled. |
| Viewer | Check the saved preview during loading, WebGL fallback, pause, reduced motion, drag, keyboard stepping and browser Back. Reopen after switching forms and check for stale effects. |

Run `node tests/catalog-filters.mjs` for the data checks. With Vite running, run `npm test`, `npm run test:sections`, `npm run test:language`, `npm run test:models` and `npm run test:travel`. Check short and long translations at 320, 390 and desktop widths with both themes. Use `npm run build` and `npx vite preview` to check the public article layout.

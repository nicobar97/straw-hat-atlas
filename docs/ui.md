# Atlas UI guide

## React and TypeScript

Run `npm run typecheck` for strict checks on the TS and TSX files. The production build runs this check first. Vite compiles JSX. Existing JavaScript controllers, data and Three.js code are imported through `allowJs`.

Each section mounts once. The router parks inactive containers in document fragments so returning to a tab preserves its canvas and controls. The page components supply stable DOM elements to the controllers. Keep frame updates outside React. The directory and layers panels use separate, short-lived React roots that the panel host unmounts on dismissal or replacement.

## Where changes belong

| Change | Owner |
| --- | --- |
| Brand, links, language and header actions | `src/ui/Masthead.tsx` |
| Section layout and routing | `src/ui/{Atlas,Models,References}.tsx` and `src/navigation.tsx` |
| Palette, type scale, spacing, shape and motion tokens | `src/ui/tokens.css` |
| Fields, filters, cards and icon buttons | `src/ui/controls.css` |
| Fonts, global focus, layout and masthead | `src/ui/base.css` |
| Reading surfaces and theme preference | `src/ui/catalog-theme.css` and `catalog-theme.js` |
| Map, camera and journey state | `src/main.ts` |
| Pointer gestures, panel lifetime and individual panels | `src/features/atlas/` |
| Location results, return visits and public miniature | `src/features/references/` |
| Model search, filters, route, grid and viewer navigation | `src/features/models/` |
| Shared scene, orbit controls, thumbnails and appearance pickers | `src/viewer/` |
| Memberships, model collections and cast | `src/catalog/` |

Keep page controllers responsible for navigation and storage. Pass state and callbacks to views. Keep catalog filtering importable in Node without a document. Keep public routes and model IDs stable when moving files. Generated preview sheets remain in `models/previews/`. Production excludes private reference studies, so check an island article in a production build as well as in development.

## Visual conventions

Use Newsreader for place names and headings, DM Sans for controls and prose. The globe has a dark background. References and Models share the system or saved theme. Compose surfaces from `--canvas`, `--surface`, `--sidebar`, `--hairline`, `--sea` and `--subtle`. Use `--selected` with `--selected-text`. Gold highlights the voyage and turquoise highlights map controls. Use spacing steps 1–4 (4–16 px) for controls and steps 6 and 8 (24 and 32 px) between groups. Reserve `--hairline` for decoration. Use `--edge` on fields and keep selected counts opaque.

Use `.ui-field` on search labels, search triggers and selects. Use `.ui-filter` on filter buttons and section links, `.ui-icon` for icon actions and `.ui-card` for preview cards. The shared sheet owns geometry and selected states. Route styles handle layout. Allow 44 px for primary touch targets, 12 px corners for controls and 18 px for cards. Connected edges can be square. Keep circular actions, model preview tints, scene materials and map gradients local. Avoid global canvas rules.

The Guide build copies the token sheet to `dist/tokens.css`. The masthead, globe and dark viewer menus use dark roles even when the catalog uses light surfaces. Check both foreground and background on nested panels. The [design report](design-system.html) records the pre-migration measurements. Use the live token sheet for new work.

Run `node tests/design-system.mjs` with Vite running to check target sizes, selected text contrast, layout, focus and empty search recovery. Set `ATLAS_URL` to test another server.

## Interaction checks

| Component | Check |
| --- | --- |
| Masthead | One current page, visible keyboard focus and localized links. Theme name is stable, pressed state and action title change together. |
| Search | Slash focuses the field outside dialogs. Enter follows the first relevant result. Escape returns focus from Atlas search. Check mixed case, aliases, empty results and composition input. |
| Filters | Pressed state, counts and URL change together. Badges count groups. The status shows matching groups and individual appearances. Leaving Characters clears outfit filtering. |
| Model display | The segmented control defaults to One per subject. Main forms shows primary forms. All models includes each variant. Animals omits Main forms. Hide the control during searches, appearance filtering and in categories without variants. Keep the saved view on return. |
| Appearances | Show the filter in Characters when it can narrow the results or when a filter is active. Keep empty choices disabled and allow clearing a filter after an empty search. |
| Model pickers | Use `modelField` for standalone model choices and `appearanceSelect` for carousel fields. Preview visible rows with the shared renderer. Verify keyboard selection, pause, reduced motion and focus return. |
| References | Full list keeps the selected visit and active filters. Escape collapses it. Verify the return visits at #19 and #26. |
| Atlas panels | Replace the prior content and detach the viewer. Keep the map interactive. Check the focus target when closing, including when a journey control becomes disabled. |
| Viewer | Check the saved preview during loading, WebGL fallback, pause, reduced motion, drag, keyboard stepping and browser Back. Reopen after switching forms and check for stale effects. |

Run `node tests/catalog-filters.mjs` for the data checks. With Vite running, run `npm test`, `npm run test:sections`, `npm run test:language`, `npm run test:models` and `npm run test:travel`. Check short and long translations at 320, 390 and desktop widths with both themes. Use `npm run build` and `npx vite preview` to check the public article layout.

## Motion

CSS in `src/ui/motion.css` handles hover, press, selection, initial entrances and dialog backdrops. Use the shared helpers in `src/ui/motion.js` when content changes inside an existing component.

- Use `reveal` for new text or panels and `refreshView` for a changed model. Keep map positioning and 3D camera transforms separate from presentation effects.
- Use `cascade` for short staggered lists. The default limit is six children with 22 ms between them. Avoid animating every model in a large collection.
- Use `dismiss` when a close action should complete after the 125 ms exit. Pass the history or cleanup callback for custom panels. Keep direct navigation and rapid replacements interruptible.
- Use `zoomSteps` for buttons and keyboard shortcuts. Cancel pending steps before direct input, camera resets or disposal. Pinch, wheel and drag should track the pointer directly.
- Keep reduced motion instant. The operating system preference controls UI transitions independently of the world animation switch. Cross-page transitions are progressive enhancement.

Run `npm run test:motion` for world and UI behavior in Chromium and WebKit. The UI checks cover quick panel changes, nested outfit dialogs, search results, compact mode and reduced motion.

## Top-bar navigation

Atlas, References and Models share a document and a persistent masthead. The three HTML entry points also work as direct links. Each section exports a synchronous `mount()` that returns `leave()` and `resume(changed)`. Keep module initialization safe to run before a visitor clicks a tab. Load DOM-dependent code when mounting.

The navigation controller retains each section’s nodes and scroll position. Pause render loops on leave and guard global shortcuts and delayed callbacks while a section is detached. Top-bar links return to the last view. Contextual links in content target a specific visit or model. Run `npm run test:navigation` to verify history, state retention and document identity.

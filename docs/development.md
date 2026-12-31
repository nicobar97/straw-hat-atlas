# Developer guide

[Project overview](../README.md) · [Contributing](../CONTRIBUTING.md)

## Development

Use Node 24 for the app and SQLite catalog tools. Run `npm ci`, then `npm run dev` for http://localhost:4187. Run `npm run build` for the static Vercel output in dist.

With the local server running, run `npx playwright install chromium webkit` and `npm test`. Set ATLAS_URL to exercise another deployment. Tests use fresh, isolated browser contexts.

## Island wiki

Open [the wiki](http://localhost:4187/reference/) or select **Story & characters** in any map location. Search for people, aliases and events, or select a name to find related places. The two visits to [Water 7](http://localhost:4187/reference/#17) and [Sabaody](http://localhost:4187/reference/#21) have separate stories and casts. The reference page links back to each visit on the map with `/?place=ID`.

The atlas and wiki share `src/data/lore.js`. Each key matches a place name in `src/data/places.js`. Each entry has an original account, a manga reading guide and links to the corresponding One Piece Fandom articles. Sources include [One Piece Wiki](https://onepiece.fandom.com/wiki/Water_7_Arc) and [SBS Volume 84](https://onepiece.fandom.com/wiki/SBS_Volume_84). Reading ranges can cover a whole arc. Stories include manga spoilers through Elbaf.

- `characters` lists selected appearances, including local flashbacks and nearby waters. The cast is curated and omits some cameos.
- `connections` identifies people associated through reports, origins or plans without a local scene in the account. These results carry a **Related** label.
- Keep spelling consistent between entries and add alternative names to `src/data/lore-search.js`. Update the local data and source links together. Browsing the atlas makes no requests to external wikis.
- Run `npm run test:lore` with Vite running to check coverage, sources, search and navigation. The production build includes the wiki. Private images and study tools are available only in development.

## Models

Open [Models](http://localhost:4187/models/) to browse all figures, transformations, ships, animals and locations. Characters are grouped by name with Standard first and transformations below the same heading. The Straw Hats lead in joining order, followed by characters ranked by appearances and related stops. Search by name, alias, transformation or group, then open a card and step through the results with the arrow keys. The URL includes the active filters and model.

Visible cards share a preview renderer that runs in a worker where supported. The gallery pauses while the viewer is open or the tab is hidden. Use the pause button next to search to stop previews. Reduced-motion mode starts with still images. The gallery and viewer use the same animation setup in `src/viewer/model-scene.js`, including character idle clips, ship motion, wildlife and island effects.

With Vite running, use `npm run capture:models` after adding or changing models. This refreshes the WebP preview sheets and their key index in `models/previews/`. Run `npm run test:models` to check preview coverage, filtering, deep links and the viewer on Chromium and WebKit.

## Character models

Browse [People](http://localhost:4187/reference/#people) or [named animals](http://localhost:4187/reference/#animal-laboon). In a location story, the **3D** button beside each name opens a searchable viewer. Drag to orbit, scroll or pinch to zoom, and use the arrow keys to change figures.

In **People**, combine the category, group and location filters or click a character’s group buttons. Try **Pirates → Straw Hats → Monkey D. Luffy** or **Generations → Old Generation**. The location story viewer also lets you step through one group at a time. Memberships in `src/data/character-groups.js` can overlap and include former affiliations. Old Generation is a curated selection from Roger’s era.

Character builders share a base design across visits. In `src/scene/characters/`, `designs.js` specifies the individual builds, colors and details. `createCharacter(name)` returns a Three.js group in local Y-up space. Call `disposeCharacter(group)` when done. The figures share construction techniques and use illustrative proportions and costumes. They have no skeletal rigs.

The ten Straw Hats have dedicated post-timeskip builders in `src/scene/characters/crew/`. Use the repository skill [`$refine-characters`](../.agents/skills/refine-characters/SKILL.md) for small batches. With Vite running, use `PASS=study-01 node reference/tools/character-study.mjs Zoro Sanji` for four views in `reference/.work/cast/study-01/`. Add `FACE=1` and use a different pass name for close-ups. The viewers apply cel shading and fine outlines. GLB files use standard materials for portability.

Run `npm run test:characters` with Vite running to check cast coverage and exercise the viewer in Chromium and WebKit. Run `node reference/tools/character-sheets.mjs` to render labeled contact sheets under `reference/.work/cast/`. The local research portraits and their `sources.json` index live in the same ignored directory. The models work without those files.

Character profiles show height in centimetres. Select **180 cm** in a live viewer to compare the current figure with a person of that height. The atlas labels estimated heights and uses a compressed scale on islands and decks so small figures remain visible.

Standalone GLBs use metres and share a ground plane at Y = 0. The viewer and exporter measure to the head when available, falling back to the full silhouette. Each exported root stores `height` in its extras with the standing height (`cm`), pose-adjusted height (`posedCm`) and an `estimated` flag.

Run `npm run export:characters` to generate one standalone GLB per character in `reference/.work/cast/models/`. To rebuild selected models, pass names or aliases, for example `npm run export:characters -- Luffy "Nico Robin" Laboon`. The exporter loads each result back into Three.js and compares the bounds with the source model before writing it.

Character steam, flames, electrical arcs and other temporary effects render in the live viewer. Standalone GLBs contain the physical model only. The crown button in Models toggles Conqueror’s Haki for characters with that ability in their atlas record. It stays active across forms of the same character and resets when you close the model or switch characters.

## Repository layout

- `src/main.ts` connects the camera, journey, map controls and preferences.
- `src/data/` contains locations, routes and story notes.
- `src/catalog/` builds shared cast, group and model indexes without a DOM.
- `src/features/` contains Atlas panels and map gestures, References lists and routes, and Models filtering, cards and dialog behavior.
- `src/viewer/` owns shared model scenes, appearance controls, rendering and thumbnails. Existing imports under `reference/` and `models/` forward to these modules.
- `src/scene/islands/` contains the construction helpers and island builders keyed by physical location ID. `src/scene/models.js` dispatches to them.
- [UI conventions](../docs/ui.md) cover shared controls, themes and interaction checks.
- `src/scene/` contains Three.js models, the globe, Red Line, ocean and animation.
- `src/ui/` contains the chart overlay, model viewer and styles.
- `public/` contains the public font files, licenses and icons.
- `tests/` contains Playwright checks.
- `reference/` contains the [image catalog, model previews and local tools](../reference/README.md). Open [Island studies](http://localhost:4187/reference/) while Vite is running.
- `.agents/skills/` contains project skills. Open Codex at the repository root to use them.

## Modeling workflows

- `$refine-island Refine Water 7’s waterfront and canal entrances using the reference catalog.`
- `$refine-all-islands Run pass coastline-v1 to improve shoreline silhouettes on every unique site.`

The second skill uses the first for each location and records progress in the local SQLite database. Return visits share a model. Run `npm run catalog -- check` to see the current coverage.

## Geography and art

- The map is a fan interpretation. Positions and voyage bends are sampled from XADS181’s 4096 × 2085 fan chart. Enter pixel coordinates from the top left in `src/data/places.js` and `src/data/course.js`. The two Red Line crossings are roughly half a world apart. The chart preserves the artwork’s aspect ratio and the globe maps each axis to its angular range. Island footprints and relief are illustrative. Each of the 64 physical sites has a procedural Three.js miniature. Return visits share the same model. Each miniature is a stylized interpretation. It does not represent every building or an explorable interior.
- WebGL 2 renders the globe and planar map. Canvas 2D draws the chart annotations and route. Without WebGL, the atlas falls back to a schematic canvas with markers.
- models.js constructs geometry in local Y-up space at sea level Y=0, with a typical island radius of one unit. world.js orients lightweight meshes on the globe. The globe blends from an orthographic atlas to a perspective view as the camera approaches a location. The high-detail version replaces the overview mesh during the approach. Click a model or scroll over it to zoom to the location. Drag to orbit, Shift-drag to pan and pinch or scroll to zoom. World view or Escape returns to the globe. The location name opens the story. The separate viewer.js module provides an isolated turntable inside the story panel.
- ridge.js builds the continuous Red Line, the two chart meridians and the Reverse Mountain close-up from a shared height field. ocean.js shades the water, Calm Belts and nautical grid.
- Coordinates in places.js are chart units. Reverse Mountain is near the origin. Longitude wraps every 3,600 units. Latitude spans 1,550 units with positive values toward the bottom.
- The journey includes selected return visits and follows Luffy during the separation. It contains story spoilers through Elbaf. The final destination has no invented coordinates.
- Public assets include a custom compass and pirate flag, and DM Sans and Newsreader with their licenses.

## Water, weather and motion

The Map layers menu includes World animation. The preference is saved locally. Reduced motion starts the atlas with ambient animation paused. Hidden tabs stop scheduling ambient frames. The journey playback control is independent.

- tide.js creates a tiled noise texture, shelf masks and a common simulation clock. ocean.js shades wave reflections, shoals, underwater light and the Calm Belts.
- ridge.js models layered cliffs and the Reverse Mountain channels. Fish-Man Island is shown through an illustrative cutaway in the ridge.
- passages.js positions boats and moving clouds over the seas. island-life.js animates local details including sails, gulls, snow, petals, bubbles and lighthouse beams.
- Open **Map layers → Find sea life** to visit a habitat on the globe or chart. The Sea life switch controls visibility. World animation controls movement.
- Run `npm run test:depth` to check the camera transition in both directions and `npm run test:motion` to check animation and the pause setting. Both accept ATLAS_URL.

### Sea life

`src/data/wildlife.js` anchors each encounter to a region or island. The exact positions and sizes are illustrative. Striped, Whiskered, Hooded and Spiked describe the four Sea King models in the guide. Each appears once in each Calm Belt. Run `npm run test:wildlife` to check placement and visibility in both projections.

| Species | Habitat | Story reference |
| --- | --- | --- |
| Sea Kings | Both Calm Belts | [Chapter 101](https://onepiece.fandom.com/wiki/Chapter_101) and [episode 410](https://one-piece.com/anime/410/index.html) |
| Sea Cat | Sandy Island, off Alabasta | [Official species profile](https://one-piece.com/character/SeaCat/index.html) |
| Island Whales | New World entrance beyond Fish-Man Island | [Chapter 654](https://www.grandlinearchives.com/chapters/654) |
| Fighting Fish | Waters north of Dressrosa toward Green Bit | [Chapter 710](https://www.grandlinearchives.com/chapters/710) and [official commentary](https://one-piece.com/greg/o20140917_0265/index.html) |

## Reading

- [Official story archive](https://one-piece.com/story/index.html)
- [Volume 111](https://one-piece.com/comics/73357/index.html)
- [Chapter 22 and Gaimon](https://onepiece.fandom.com/wiki/Chapter_22)
- [Four Blues and Red Line](https://www.grandlinearchives.com/world/four-blues-and-the-red-line)
- [Reverse Mountain](https://onepiece.fandom.com/wiki/Reverse_Mountain)
- [Location index](https://onepiece.fandom.com/wiki/List_of_Locations)


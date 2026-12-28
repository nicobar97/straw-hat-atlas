# Straw Hat Atlas

An unofficial One Piece tribute with a Three.js globe, a flat Canvas chart, a searchable location index and a 35-stop journey. Vite serves plain JavaScript modules. Browser storage retains the last journey stop, projection and layers.

## Development

Use Node 24 for the app and SQLite catalog tools. Run `npm ci`, then `npm run dev` for http://localhost:4187. Run `npm run build` for the static Vercel output in dist.

With the local server running, run `npx playwright install chromium webkit` and `npm test`. Set ATLAS_URL to exercise another deployment. Tests use fresh, isolated browser contexts.

## Repository layout

- `src/main.js` connects the camera, journey, map controls and preferences.
- `src/data/` contains locations, routes and story notes.
- `src/scene/` contains Three.js models, the globe, Red Line, ocean and animation.
- `src/ui/` contains the chart overlay, model viewer and styles.
- `public/` contains the public font files, licenses and icons.
- `tests/` contains Playwright checks.
- `reference/` contains the [image catalog, model previews and local tools](reference/README.md). Open [Island studies](http://localhost:4187/reference/) while Vite is running.
- `.agents/skills/` contains two project skills. Open Codex at the repository root to use them.

## Modeling workflows

- `$refine-island Refine Water 7’s waterfront and canal entrances using the reference catalog.`
- `$refine-all-islands Run pass coastline-v1 to improve shoreline silhouettes on every unique site.`

The second skill uses the first for each location and records progress in the local SQLite database. Return visits share a model. Run `npm run catalog -- check` to see the current coverage.

## Geography and art

- The map is a fan interpretation. Longitude, latitude, scale and paths are illustrative. The two Red Line crossings are antipodal. Each of the 64 physical sites has a procedural Three.js miniature. Return visits share the same model. Each miniature is a stylized interpretation. It does not represent every building or an explorable interior.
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
- Run `npm run test:depth` to check the camera transition in both directions and `npm run test:motion` to check animation and the pause setting. Both accept ATLAS_URL.

## Reading

- [Official story archive](https://one-piece.com/story/index.html)
- [Volume 111](https://one-piece.com/comics/73357/index.html)
- [Chapter 22 and Gaimon](https://onepiecewiki.org/chapters/one-piece-22)
- [Four Blues and Red Line](https://www.grandlinearchives.com/world/four-blues-and-the-red-line)
- [Reverse Mountain](https://one-piecewiki.com/wiki/reverse-mountain/)
- [Location index](https://one-piecewiki.com/wiki/list-of-locations/)


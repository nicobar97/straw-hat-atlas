# Atlas references

Run `npm ci`, `npx playwright install chromium webkit` and `npm run dev` from the repository root using Node 24. Open [the catalog](http://localhost:4187/reference/) or [Water 7](http://localhost:4187/reference/#17). The [island wiki](../README.md#island-wiki) contains story spoilers. In development the private study catalog appears alongside the atlas models.

The wiki covers places, regions, people, animals, ships, Devil Fruits and swords. Browse [Groups](http://localhost:4187/reference/#groups) for rosters and their story appearances. Character pages link to [Transformations](http://localhost:4187/reference/#forms), [Techniques](http://localhost:4187/reference/#techniques), [Outfits](http://localhost:4187/reference/#outfits) and [Story appearances](http://localhost:4187/reference/#scenes). Each variant article opens its own model. Follow the character link for the full interactive wardrobe. Search and filters apply within the current section.

The article index in `src/catalog/wiki.js` uses the Models catalog. Each technique has one article per character, shared across compatible outfits. Edit island and vessel viewing guides in `src/catalog/island-notes.js` and `src/catalog/ship-notes.js`. From the repository root, run `python3 scripts/wiki-notes.py` after updating the move audit. Review the generated move descriptions in `src/catalog/wiki-notes.json`. Run `node tests/reference-wiki.mjs` with the dev server running.

Select a location to load its animated atlas model. Drag to rotate, scroll or pinch to zoom, and use the expand button for a larger view. Dragging or choosing a preset stops the automatic rotation while local effects continue. **Pause** freezes all motion and **Play** resumes the turntable. Reduced motion starts the viewer paused. **Globe mesh** shows the lower-detail model. The people and animal turntables use **Side** for their fourth angle. Without WebGL 2, the location studies and seven sea life entries use saved previews. Character pages still show linked stories.

Click a thumbnail to compare a reference with the current model. Click the reference to enlarge it. Select **Needs a location image** for missing references and context-only charts.

## One Piece Wiki sources

Use [One Piece Wiki on Fandom](https://onepiece.fandom.com/wiki/One_Piece_Wiki) for wiki citations. The [product and data audit](../docs/atlas-product-audit.html) contains the December 2026 comparison and revision browser. Open the HTML locally to use its filters and CSV exports.

`src/catalog/fandom.json` maps stable entity IDs to article titles and revision IDs. Some pages store infoboxes in a separate template with its own revision. The first listed chapter may be a cover or silhouette. A context-only link refers to a related page and supplies no chapter. Keep name lookups in `reference/tools/form-sources.json` aligned with those titles. Run `node tests/fandom.mjs` after edits. Never assign a Fandom URL to a study image obtained elsewhere.

## What's stored

- `sources.json` is the versioned image catalog. Each record includes a caption, dimensions, SHA-256, kind, local file and optional modeling note. Historical studies marked `localOnly` retain their local files and checksums without external links. The Fandom links on articles identify subjects and do not attribute these images to Fandom. Files in `images/` are downloaded originals. Names and notes are for finding and interpreting scenes. Verify period and scale against primary sources.
- `models/` holds four generated views of each physical site. The front, overhead and back show the high-detail mesh. The globe mesh shows the lightweight version. These static previews omit ambient effects.
- `tools/` contains the CLI and the Playwright capture scene. The CLI rebuilds the SQLite index in `.work/atlas.sqlite` from the catalog and project data on each invocation. The append-only revision log stays in the same local database. Use the same checkout to resume a pass. Raw research and temporary images can stay in the ignored `.work/` folder.
- Source art remains the property of its rights holders. Keep the reference collection private. The public wiki uses the turntable code and generated sea life previews. Vite loads the source catalog and the supplied comparison image in `images/sea-kings.png` only in development. The Vercel ignore file excludes the rest of the catalog and project skills. Do not copy reference images into public assets.

## Work from the repository root

```sh
npm run catalog -- check
npm run catalog -- show "Water 7"
npm run --silent catalog -- queue coastline-v1
npm run capture -- 17
npm run capture -- animals
npm run test:sections
npm run test:catalog
```

Use the location's exact name or numeric stop ID for `show`. For `capture`, supply numeric place IDs, a model ID such as `animal-striped`, or `animals` for all sea life. With no arguments it refreshes all site and sea life previews. Capture and browser tests need Vite on port 4187. Display names and aliases come from `src/data/places.js` and the shared `modelId` function. Run `check` to validate hashes, check preview coverage and print gaps. The gallery test opens every file in Chromium and WebKit.

To add a reference, inspect the source, confirm its subject and era, and save the original PNG, WebP or JPEG locally. Use one of `landscape`, `plan`, `detail` or `context`. Reserve context for charts and other evidence that cannot establish local geometry. Record the page URL and direct image URL separately. Both must use HTTPS. The importer verifies image decoding and rejects duplicate URLs and file hashes.

```sh
npm run catalog -- add ID KIND "Caption" PAGE_URL IMAGE_URL LOCAL_FILE "Visible feature and modeling implication"
npm run catalog -- record ID PASS pending "What changed and what needs checking"
npm run catalog -- record ID PASS blocked "What is missing"
npm run catalog -- record ID PASS done "Reference filenames, changes, tests and caveats"
```

Use only the applicable status. `queue PASS` shows pending and blocked locations. The most recent status for each model and pass wins. Give each new revision cycle a new pass name. `show` includes the ten latest revisions across all passes.

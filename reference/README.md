# Island studies

Run `npm ci`, `npx playwright install chromium webkit` and `npm run dev` from the repository root using Node 24. Open [the catalog](http://localhost:4187/reference/) or [Water 7](http://localhost:4187/reference/#17). The catalog is for local study and contains story spoilers. Click a thumbnail to compare it to four angles or levels of detail. Click an image to enlarge it. Select **Needs a location image** for missing references and context-only charts.

## What's stored

- `sources.json` is the versioned image catalog. Each record links a canonical atlas model ID to a caption, source page, direct URL, dimensions, SHA-256, kind, local file and optional modeling note. Files in `images/` are downloaded originals. Names and notes are for finding and interpreting scenes. Verify period and scale against primary sources.
- `models/` holds four generated views of each physical site. The front, overhead and back show the high-detail mesh. The globe mesh shows the lightweight version. These static previews omit ambient effects.
- `tools/` contains the CLI and the Playwright capture scene. The CLI rebuilds the SQLite index in `.work/atlas.sqlite` from the catalog and project data on each invocation. The append-only revision log stays in the same local database. Use the same checkout to resume a pass. Raw research and temporary images can stay in the ignored `.work/` folder.
- Source art remains the property of its rights holders. Keep the reference collection private. The Vite production entry is the atlas alone. The Vercel ignore file excludes this folder and the project skills. Do not copy reference images into public assets.

## Work from the repository root

```sh
npm run catalog -- check
npm run catalog -- show "Water 7"
npm run --silent catalog -- queue coastline-v1
npm run capture -- 17
npm run test:catalog
```

Use the location's exact name or numeric stop ID for `show`. Use numeric IDs for `capture`. It accepts a space-separated list and refreshes all sites if omitted. Capture and browser tests need Vite on port 4187. Display names and aliases come from `src/data/places.js` and the shared `modelId` function. Run `check` to validate hashes, check preview coverage and print gaps. The gallery test opens every file in Chromium and WebKit.

To add a reference, inspect the source, confirm its subject and era, and save the original PNG, WebP or JPEG locally. Use one of `landscape`, `plan`, `detail` or `context`. Reserve context for charts and other evidence that cannot establish local geometry. Record the page URL and direct image URL separately. Both must use HTTPS. The importer verifies image decoding and rejects duplicate URLs and file hashes.

```sh
npm run catalog -- add ID KIND "Caption" PAGE_URL IMAGE_URL LOCAL_FILE "Visible feature and modeling implication"
npm run catalog -- record ID PASS pending "What changed and what needs checking"
npm run catalog -- record ID PASS blocked "What is missing"
npm run catalog -- record ID PASS done "Reference filenames, changes, tests and caveats"
```

Use only the applicable status. `queue PASS` shows pending and blocked locations. The most recent status for each model and pass wins. Give each new revision cycle a new pass name. `show` includes the ten latest revisions across all passes.

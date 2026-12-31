# Transformation pipeline

Run commands from the project root. Start the development server with `npm run dev` for screenshots and browser checks. Set `ATLAS_URL` to use another port.

1. Run `npm run audit:forms` to reconcile the designs roster with the catalog. Review the source links, questions and pending labels in `reference/.work/cast/transformation-review.json`. The checked-in profile index is a snapshot of canonical One Piece Fandom article titles. The audit does not fetch new research. A profile screen without a match is provisional.
2. Add a candidate to `src/data/form-studies.js` as `[key,label,description,'pending']`. Keep the key stable. Add its Fandom title to `form-sources.json` or the official references in `form-review.js`. Record uncertainties in the research list. Run the audit again before modeling.
3. Save a baseline with `BASELINE=1 PASS=before-01 node reference/tools/form-batch.mjs Marco`. Use a fresh pass name each time. Whole-body replacements use `constructs.js` and `beasts.js`. Adaptations of an independent base instance use `states.js`. Remove the pending flag once the renderer is connected.
4. Run `PASS=after-01 node reference/tools/form-batch.mjs Marco` and inspect the four angles and close-ups under the cast directory. Use `PASS=live-01 node reference/tools/form-previews.mjs Marco` for viewer screenshots. Check the [catalog](http://127.0.0.1:4187/reference/tools/transformations.html) for descriptions and direct links.
5. Run `npm run build:forms` for a new full set. It audits first, checks models against their bases and siblings, renders full and face sheets, exports GLBs, reloads geometry and metadata, and tests the ZIP. Each GLB stores the character, key, label, description and any known arc in the root node’s transformation extras.
6. Run `node tests/form-catalog.mjs`, `npm run test:characters`, `npm run test:sections`, `npm run test:lore` and `npm run build` for browser and application regression coverage.

To package existing reviewed images after corrections, use `npm run build:forms -- first-pass corrected-pass`. Supply pass names from oldest to newest. Both sheets must be present for each variant. Only reuse passes that show the current models. The build always regenerates GLBs. The audit’s verified keys indicate technical checks and paired images, not editorial approval.

The local archive is `reference/.work/cast/transformations.zip`. Its manifest links the GLBs and render sheets by relative path. The code-only skill inventory counts all characters outside the form catalog as unclassified, including profiles screened without a match.

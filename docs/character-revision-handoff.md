# Character revisions · 31 December 2026

[Before and after](character-before-after.html) · [Visual tracker](character-revision-queue.html) · [Full list](character-revision-queue.csv) · [Priorities](character-revision-queue.md) · [Wardrobe](character-outfits.csv) · [Gallery](character-gallery.csv)

The ten Straw Hats are accepted. Of the 465 open characters, 57 have comparisons for review and 408 still need detailed review. Decisions stay in the reviewer's browser until exported. The tracker does not automatically import them.

The latest comparisons cover Gecko Moria, Pica, Inuarashi and Nekomamushi. Next up are Mr. 9, Wapol, Charlos, Chinjao and Raizo. Their starting renders are saved locally.

Compare each reference with four views of the face and body. Check clothing across story eras and expose every modeled outfit, shape, transformation and scene variant in the gallery. Follow the [review criteria](base-character-likeness.md) and record unresolved differences.

From the project root, add notes to `docs/character-review-notes.json` and run `sh reference/tools/review-batch.sh 'Mr. 9' Wapol` with the revised names. The page checks for updates every ten seconds. Renders use the local studies under `reference/.work/`. Regenerate the tracker and portable archive with `python3 reference/tools/revision-tracker.py --archive`.

## Paused after Mr. 9

58 comparisons rendered. Mr. 9 needs visual review and tracker sync. Wapol, Charlos, Chinjao and Raizo have partial setup only. Finish portraits, clothing and variants before exporting models, regenerating previews, syncing trackers and testing this batch. No approval inferred.

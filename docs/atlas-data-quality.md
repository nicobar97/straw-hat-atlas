# Atlas data quality

The [product audit](atlas-product-audit.html) records the starting point. The figures below describe the implementation verified on 31 December 2026. Catalog counts change when artists add models.

## What readers can verify

| Coverage | Evidence and limits |
| --- | --- |
| 761 subjects | 475 cast profiles, 64 locations, 11 regions, 7 sea-life models, 32 ships, 154 fruits and 18 swords. Water 7 and Sabaody each use one terrain model for two visits. |
| 840 distinct Fandom revisions | Includes transcluded infoboxes, Haki galleries and the 116 sources used across 66 visit accounts. The verifier checks the title and revision together. |
| 743 first chapter entries | The first manga chapter linked in the subject’s first-appearance field may be a cover or mention. Chapter 0 is valid. The reading range is specific to the visit. Context-only records have no first chapter. |
| 414 birthdays | Month and day come from the character infobox. Mozu and Kiwi share a page with separate dates. |
| Height, bounties and Haki | Base heights are compared in centimeters. Estimated model heights are excluded. The verifier checks last recorded amounts, lower bounds, Cross Guild awards, crew history and numeric island posters. Haki types use the three user galleries with non-canon listings excluded. |
| Equipment | Fruit type and current, previous and artificial users are compared where the fruit has a dedicated source. Sword grade and listed owners are checked where available. Dates of possession, temporary use, missing profiles and editorial scene assignments require human review. |
| 885 linked topics | Model and group entries are generated from the atlas. Group lists are curated. A character source provides context for a model study. It does not certify the sculpt, wardrobe or every move. |

## Updating the data

1. Run `npm run test:data` locally. The production build runs it before type checking. It checks catalog coverage, dates, source hosts, aliases, equipment ranges, model links and regression examples without a network connection.
2. Run `npm run verify:fandom -- --latest` from the repository root with Node, Python 3 and curl. Allow time for batched API requests. Use `--cache /tmp/atlas-fandom-cache` to reuse fetched revisions locally. Omit the cache for a fresh read. The latest check always requests current page IDs from Fandom.
3. Investigate each flagged page at [One Piece Wiki](https://onepiece.fandom.com/wiki/One_Piece_Wiki). Compare the pinned revision and current article, including any transcluded infobox. A newer revision may be a formatting edit. Review the underlying claim before changing it.
4. Update the record and evidence together. Subject IDs live in `src/catalog/fandom.json`, story titles in `story-sources.json` and Haki galleries in `haki-sources.json`. Keep chapter and birthday absent when unsupported. Keep model estimates and story-specific equipment separate from documented measurements and ownership.
5. Rerun both checks. Build and preview on localhost port 4220, then run `npm run test:audit`. Set `ATLAS_URL` to use another preview. The audit covers the six-language phone layout, cross-section search, URL restoration, equipment navigation, limited reading and saved comparison previews without WebGL.

## Product verification

The 320 × 740 return visit to Water 7 displayed its first complete sentence by 654 px in English, 658 in Italian, 649 in French, 658 in Spanish, 690 in German and 669 in Japanese. The limited reader exposes only summaries and place names through the chosen stop. Full profiles, the gallery and the English static guide contain spoilers.

A local Chromium sample at 390 × 844 with reduced motion showed 749 cards in the default gallery and 2,215 with every appearance expanded. The second subject began at 432 px versus 40,625 px. The default gallery had 6,108 DOM elements versus 11,727. Searching Kong Gun returned eight matching appearances. Local LCP was 216 ms for subjects and 288 ms for all appearances, with CLS below 0.001 in both runs. These are single desktop simulations over localhost.

### Outstanding validation

- Test the five directory labels with readers and observe whether they can find a technique, a return visit and a former owner without guidance.
- Check keyboard focus, nested previews and Escape with VoiceOver and at 400% browser zoom. Automated viewport checks cover only part of this.
- Collect field performance at the 75th percentile on physical mid-range phones. Targets are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. No field telemetry was added.
- Review narrative copy, translations, outfit assignments and visual interpretations by hand. Automated checks cannot adjudicate ambiguous scenes or establish that a community-edited source is correct.

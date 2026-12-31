# Journey Mode tracker

Completed 31 December 2026, Europe/Rome. Pushed the saved work through `bb4c7da` to `origin/main` first. The comparison covers the original `fecb675` and the Journey snapshot at `37d6c30`. The report tools landed in `460c1a7`. Separate character, scenery and preview work in the shared checkout is outside this review.

| Measure | Original | Updated |
| --- | ---: | ---: |
| Numbered stops | 35 | 35 |
| Playback scenes | 139 | 200 |
| Fights | 43 | 46 |
| Alternate defender appearances | 1 | 24 |
| Standard defender bodies | 42 | 22 |
| Captured frames across both projections | 834 | 1,200 |

Every original scene has a match. The 61 additions include three fights. The 22 remaining standard bodies use encounter-specific equipment, setting, costume or reaction. For example, Red Roc lands on human Kaido, the sky split uses his hybrid form and the last strike meets the flame-wreathed dragon.

## Latest fixes and review links

- **East Blue** — `2245079` corrected globe proportions while preserving the original chart shoreline. The user confirmed the result.
- **Fish-Man Island** — [Dive from Sabaody](http://localhost:4187/?place=26&scene=dive) · [Enter the bubble](http://localhost:4187/?place=26&scene=sail) · [Arrive](http://localhost:4187/?place=27&scene=visit) · [Surface](http://localhost:4187/?place=27&scene=surface). The Sunny descends west of the cliffs, follows a submerged reef passage to the southern shore, crosses the chart seam under the Red Line and rises in open water on the New World side. The cutaway and berth are based on the atlas models. The source chart does not resolve an underwater channel at ship scale.
- **Zou** — [Sail from Dressrosa](http://localhost:4187/?place=29&scene=sail) · [Moor beside Zunesha](http://localhost:4187/?place=30&scene=visit) · [Leave for Totto Land](http://localhost:4187/?place=30&scene=sail). The Sunny ties up beside the western foreleg, facing the trunk. Its center is now 31.3 model units from Zunesha’s center, previously about 54.
- The passage, reef and shared moorings first landed in `3cac94f` alongside concurrent work. `9a2fbf0` aligned the two projections, ship motion and camera. `ebfb48b` cleared the inspection camera, lowered the Sunny to the waterline and enlarged the bubble to fit the full hull. Both vessels at each stop remain available for inspection.
- **Touch and inspection** — The island pin and Sunny now have separate targets, even on a narrow phone. Verified both destinations and deck links on desktop and phone. `tests/passages.mjs` samples both projections against the Red Line, the bubble, the trunk and all four legs. `tests/harbor.mjs` checks the moving hull and deck selection. Local captures include `approach-before`, `arrivals-final`, `manual4` and `berths-local` under `reference/.work/journey/`.

## Source and constraints

- Use [XADS181’s chapter 1150 chart](https://www.reddit.com/r/OnePiece/comments/1lr2aby/updated_one_piece_world_map_with_luffys_full_path/#lightbox) for geographic comparisons. The private 4096 × 2085 download is in `reference/.work/maps/xads181-ch1150.jpg`. Braces in the artwork indicate speculation.
- Both views use modeled Three.js terrain. The overhead view follows the chart outlines. Raised port details, the canal width, ship clearances, level of detail and label placement account for visible differences from the illustration. At world scale some route segments pass behind raised terrain.
- Totto Land follows the 35 satellite labels on the chart, including Milk and Cheese separately. The [island index](https://onepiece-log.com/?no=1385) informed the individual food themes. Small offsets around Candy and Cutlery keep separate beaches and an open route.
- Preserve the 35 stops, URL keys, aliases, saved bookmarks and spoiler controls. Inspect local and staged changes before committing in a shared checkout.

## Completed milestones

| Commits | Changes |
| --- | --- |
| `72344dd` | Reverse Mountain channel course, pitch and water flow, Water 7 railway and Rocketman |
| `3ed14b5`, `75ec39e` | Raised terrain and settlements in the Blues, Grand Line, Florian Triangle, Tarai Current and Totto Land |
| `2f800b7`, `a29efed`, `6659ecd` | Encounter forms, Red Roc, Corrida Colosseum, Wano districts and Ace’s sacrifice |
| `33abc5d` | Replay controls, scene links and spoiler-aware scene picker |
| `2b22099`, `aa5a0e3`, `dc91480`, `b0f2ce4`, `51cf240`, `b6e1d66`, `683ea62` | Story events and animated passages from the East Blue through Elbaf |
| `e2ea0cb`, `72c4cd8` | Landmark navigation and cameras, Alabasta, Water 7, Shift Station, Elbaf. 188 searchable landmarks including Blue Station and Yuba |
| `5c351a1` | Fight equipment, era-correct outfits, disarm, iron net, mirror, bubble, Tekkai and paw poses |
| `dced768` | Journey copy, landmark names and remaining opponent names in all six languages. [Blue Station](http://localhost:4187/?landmark=blue-station) opens the rail trip |
| `d52b53f` | Wano terrain and separate province models at both detail levels. District cameras for Goa, Corvo, Angel Island, Upper Yard, Acacia, Green Bit, Flower Capital and the provinces |
| `69a50c3` | Matched globe proportions in the remaining Blues and kept the Red Line straits clear |
| `3853bda` | Modeled all 35 Totto Land satellite islands and tested separate beaches and sailing clearance |
| `6b7c619`, `594ccbb` | Separated island and ship taps, fitted the three Elbaf levels, grounded the cast and repaired the gallery Haki check |
| `f56ce2b` | Refreshed all four Reverse Mountain previews with the full channel network |
| `37d6c30`, `460c1a7` | Added repeatable WebKit captures, frame checks, chart comparison, stop reviews and the fight table |

## Completed checks

- [x] **Language and navigation.** Added 132 Journey strings in Italian, French, Spanish, German and Japanese, localized the landmark directory and filled eight Japanese opponent names. The six languages include English. The copy follows atlas naming conventions. See [episode 1144](https://one-piece.com/anime/75128/index.html) for the Japanese attack name. Checked rendered copy, language switching, redirects, bookmarks, spoiler limits and history, including Italian Blue Station to Rocketman and back.
- [x] **Cameras and terrain.** Reviewed 188 landmark views and 35 district views. [Kibi](http://localhost:4187/?landmark=kibi) targets an open valley. Tests raycast the five Wano provinces at both detail levels. The quarry at [Udon](https://one-piece.com/anime/o5305/index.html) has stepped stone terraces. Checked the four Blues’ shorelines, 48 settlement footprints, coast depth, wrap, straits, satellite spacing and both Totto Land courses.
- [x] **Live views.** Compared 45 catalog sources and 24 model previews. Checked both sides of each island, both directions of the detail transition, globe, chart, story and gallery on desktop and phone. Recorded `journey-v1` in the local catalog for Reverse Mountain (8), Alabasta (13), Water 7 (17), Dressrosa (29), Wano (32) and Elbaf (34). Rechecked all six on [localhost:4187](http://localhost:4187/). Evidence includes `all-marks-r2/`, `district-r1/`, `district-r4/`, `capture-verified/`, `orbit-r1/`, `orbit-r2/`, `orbit-phone/` and `orbit-latest/`.
- [x] **Regression checks.** All 27 commands below passed, including reruns after the tap, Elbaf and gallery fixes. The motion suite passed on its own after one timeout during concurrent rendering. Chromium and WebKit covered desktop and mobile, reduced motion, scene links and replay. Checks included 1,326 model playbacks, 1,045 island appearances at 59 locations, 302 moves and 451 outfit pairings. Build and typecheck passed. Vite still warns about the renderer bundle size.
- [x] **Simulation.** WebKit captured 18%, 50% and 82% of every scene on the globe and overhead chart. Reviewed the ten contact sheets. The 1,200 JPEGs are distinct at 600 × 380 with a minimum measured luminance deviation of 11.02. No page, console or WebGL errors were recorded. Frames use a controlled clock and a fixed comparison lens. The live views cover continuous motion and camera transitions.
- [x] **Private report.** Checked the linked and self-contained HTML offline at widths 320, 390, 768 and 1370 in Chromium and WebKit. Each version decoded all 2,034 frames and three 4096 × 2085 maps. Tested keyboard and pointer comparison, region crops, scene pairing, absent-scene notices, zoom, links, search and fight filters. Confirmed the production build excludes the source chart and the review files.

## Reproduce the review

The private directory `reference/.work/` is ignored by Git. Open `Journey-Audit.html` there for the lightweight report or `Journey-Audit-Portable.html` for the self-contained copy. Both show the source chart, earlier atlas, updated atlas, 13 regions, eight highlights, all stops and every fight. The original report remains in `journey/original/Journey-Audit.html`.

1. Start `npm run dev` on port 4187. Use a second terminal for the commands below. Browser tests also accept `ATLAS_URL`.
2. Run `npm run audit:journey -- 4187 implemented` to refresh `journey/implemented/`. The first argument selects the server and the second names the output folder. Use a different name for experiments. The audit protects `original/`.
3. Keep the local `maps/xads181-ch1150.jpg`, `journey/atlas.jpg`, `journey/original/results.json` and its 834 frames for comparison. The report reads the baseline and the `implemented/` captures from this checkout.
4. Run `npm run report:journey -- --check` and `npm run report:journey -- --standalone --check`. The checks open local files with network requests blocked. Opening a live scene link separately can change the active bookmark.

### Regression commands

```sh
npm run typecheck
npm run build
npm test
for suite in depth seas motion catalog journey directory travel route-render models language lore wildlife forms animations wardrobe characters haki shapes navigation sections
do
  npm run "test:$suite" || exit 1
done
node tests/ships.mjs
node tests/harbor.mjs
node tests/island-zoom.mjs
npm run catalog -- check
```

Local logs under `reference/.work/journey/` include `checks-full/`, `checks-controls/`, `checks-viewers/`, `checks-motion-final/`, `checks-verified/`, `build-dist.log` and `report-final.log`. The catalog still identifies Toroa (45) as missing a reference and four context-only sites (42, 50, 51, 64). Those sites are outside the six reviewed stops.

## Quick review links

[Reverse Mountain](http://localhost:4187/?place=8&scene=current) · [Rocketman](http://localhost:4187/?place=17&scene=sail) · [Florian Triangle](http://localhost:4187/?landmark=florian-triangle) · [Marineford](http://localhost:4187/?place=24&scene=ace) · [Corrida](http://localhost:4187/?place=29&scene=corrida) · [Red Roc](http://localhost:4187/?place=32&scene=redroc) · [Komugi Island](http://localhost:4187/?landmark=komugi-island)

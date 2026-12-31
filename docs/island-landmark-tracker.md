# Island landmark tracker

Pass `landmarks-v3` covers the 44 red and orange models from the [landmark audit](island-landmark-audit.md). Skypiea and the other 19 models are outside this pass. Shared return visits use the same model.

**27 of 44 models edited · 17 remaining · 0 fully verified**

## Resume here

**Next model is row 28, [Punk Hazard](http://localhost:4187/reference/#28).** Run `npm run catalog -- show 28` and continue through row 44, one model at a time. Rows 1–27 already have geometry changes. Finish their checks without repeating the modeling pass.

| Batch | Edited | Current checkpoint |
|---|---|---|
| Red, rows 1–16 | 16/16 | Compared all four views against the originals. Live story, globe, zoom in both directions, left and right orbits and chart checks passed. Build and depth passed. Shared tests remain open. |
| Orange, rows 17–27 | 11/11 | Compared all four previews. Live checks and shared tests remain open. Recapture Reverse Mountain after the cast fix. |
| Orange, rows 28–44 | 0/17 | Planned. The work column gives each remaining audit finding. |

### Verification handoff

1. Check `reference/.work/landmarks/red-test.log`. Chromium and WebKit passed the ambient motion, viewer resizing, reduced motion and saved settings checks. Confirm the full motion, catalog and atlas results before closing red rows. The red build log is beside it.
2. Reverse Mountain originally lost a cast position because its new gate mesh was last. Restored the ridge as the last mesh. `node tests/island-cast.mjs` then passed for 1,045 appearances at 59 stops. Run `npm run capture -- 8` with the dev server running. Check the three gates on the local inlet and the unchanged world route.
3. Check orange models in the story viewer, globe, both zoom directions, both orbit directions and chart. The first 11 IDs are `1 2 6 7 8 9 10 11 13 16 25`. Original views and catalog notes are in `reference/.work/landmarks/`. Keep the originals when refreshing captures. Refresh the affected public preview sheets with `npm run capture:models --` followed by the edited model IDs.
4. Run `npm run build`, `npm test`, `npm run test:depth`, `npm run test:motion`, `npm run test:catalog` and `npm run catalog -- check` against the finished changes. Recheck cast support. Record each verified ID with `npm run catalog -- record ID landmarks-v3 done "Evidence, changes, checks and limitations"` and update its row here.

The initial catalog check passed with 64 models and 186 images. All 27 edited sites are recorded as pending in the local catalog. Run `npm run --silent catalog -- queue landmarks-v3` and match the gallery IDs below. Ignore out-of-scope entries. Each link opens a model with `npm run dev` running. The audit lists references and the previous appearance. Distances, hidden facades and small structures are interpreted at miniature scale. District camera additions are separate from this geometry pass.

## Red · layout

| Order | Status | Model | Work |
|---|---|---|---|
| 1 | Checking | [Sabaody Archipelago](http://localhost:4187/reference/#21) | Separated mangroves and numbered six representative groves. Added the auction hall, hillside bar, coating cradle and Marine base around the existing park. |
| 2 | Checking | [Fish-Man Island](http://localhost:4187/reference/#27) | Cleared Gyoncorde Plaza, carved out Mermaid Cove, added the shell café, a dark Fish-Man district and an exterior Sea Forest wreck. |
| 3 | Checking | [Water 7](http://localhost:4187/reference/#17) | Split the lower two tiers into canal blocks with bridges. Added Dock 1, Galley-La headquarters, Franky House and Blueno’s Bar. |
| 4 | Checking | [Enies Lobby](http://localhost:4187/reference/#18) | Separated the green-roofed courthouse from the Tower of Justice with a raised drawbridge. Added the tunnel exit and Bridge of Hesitation. |
| 5 | Checking | [Marineford](http://localhost:4187/reference/#24) | Opened a paved plaza between headquarters and the bay with execution platform, ramps and segmented sea defenses. |
| 6 | Checking | [Whole Cake Island](http://localhost:4187/reference/#31) | Replaced a cake hill with the Seducing Woods, a winding path and Brûlée’s cottage. Opened a rooftop wedding terrace. |
| 7 | Checking | [Jaya](http://localhost:4187/reference/#14) | Replaced the duplicate eastern pier with Cricket’s half-house and salvage derrick. Extended the forest along South Grave. |
| 8 | Checking | [Egghead](http://localhost:4187/reference/#33) | Connected the upper labs and added the Vacuum Rocket line, a lower station and an open scrap yard. |
| 9 | Checking | [Zou](http://localhost:4187/reference/#30) | Opened a forest lane from Kurau City, formed Right Belly Fortress and extended the Whale Tree’s head and flukes. |
| 10 | Checking | [Elbaf](http://localhost:4187/reference/#34) | Identified Ida’s Bar with a porch and keg sign in Western Village. Added the Owl Library, spring and branch path to the Sun World. |
| 11 | Checking | [Dawn Island](http://localhost:4187/reference/#55) | Expanded Gray Terminal outside Goa’s gate, separated the castle precinct and outer homes, and placed Dadan’s hideout on the forest slope. |
| 12 | Checking | [Drum Island](http://localhost:4187/reference/#12) | Split Bighorn and Cocoa Weed along a river valley. Added a crossing, lower station, cable car and ropeway to Drum Castle. |
| 13 | Checking | [Amazon Lily](http://localhost:4187/reference/#22) | Terraced both sides of the Kuja valley and raised the palace. Recessed the arena inside stepped spectator seating. |
| 14 | Checking | [Thriller Bark](http://localhost:4187/reference/#20) | Opened a moat and bridged path behind the mouth gate. Added mansion terraces, a sunken arena and a laboratory wing with copper vents. |
| 15 | Checking | [Syrup Village](http://localhost:4187/reference/#4) | Added two opposing approaches between grassy bluffs and a second landing behind the manor. Kept the inland village and front gate clear. |
| 16 | Checking | [Boin Archipelago](http://localhost:4187/reference/#57) | Densified Greenstone’s fruit forest and placed two smaller carnivorous plants beyond the leaf tips. Satellite sizes and spacing are inferred. |

## Orange · landmarks

| Order | Status | Model | Work |
|---|---|---|---|
| 17 | Checking | [Shells Town](http://localhost:4187/reference/#1) | Opened the restraint yard below the battery and gave Food Foo a red curtain and bowl sign on the quay. |
| 18 | Checking | [Orange Town](http://localhost:4187/reference/#2) | Added Chouchou’s shop with a paw sign and striped awning, and a raised pirate encampment with a cannon. |
| 19 | Checking | [Arlong Park](http://localhost:4187/reference/#6) | Set Bell-mère’s farmhouse behind the orange grove on a separate rise. Added a projecting map room with a lit chart window. |
| 20 | Checking | [Loguetown](http://localhost:4187/reference/#7) | Added a blue Marine compound and a sword shop facing the square with a pair of crossed blades. |
| 21 | Checking | [Reverse Mountain](http://localhost:4187/reference/#8) | Added three banded stone gates to the East Blue inlet in the local ridge model. The world route and shader remain unchanged. |
| 22 | Checking | [Twin Cape](http://localhost:4187/reference/#9) | Placed a second striped light across the open outlet on a detached red headland. Kept Laboon’s southern waters clear. |
| 23 | Checking | [Whisky Peak](http://localhost:4187/reference/#10) | Carved a switchback stair up the western cactus to a cluster of cross-shaped summit graves. |
| 24 | Checking | [Little Garden](http://localhost:4187/reference/#11) | Cleared two camps by the skeletons with separate fires, a shield and a standing axe. Preserved the central lagoon. |
| 25 | Checking | [Alabasta](http://localhost:4187/reference/#13) | Cleared the palace square and added a stepped western gate to the Tomb of the Kings. The crypt stays underground. |
| 26 | Checking | [Long Ring Long Land](http://localhost:4187/reference/#16) | Varied the width of the grass flats and added Tonjit’s tall stilts, footrests and campsite beside the hut. |
| 27 | Checking | [Rusukaina](http://localhost:4187/reference/#25) | Exposed the safe tree’s branching trunk and roots above an open sandy training hollow. |
| 28 | Planned | [Punk Hazard](http://localhost:4187/reference/#28) | Make the main entrance a large sealed gate. Give the surviving Third Research Institute connected halls and a clear route to the lakeshore. The story airlock alone cannot identify the complex. |
| 29 | Planned | [Dressrosa](http://localhost:4187/reference/#29) | Give the trading port and SMILE factory a recessed or cutaway view below town. Preserve the colosseum moat. Avoid placing the factory on an ordinary surface street. |
| 30 | Planned | [Wano Country](http://localhost:4187/reference/#32) | The national layout works. Add recognizable local stops such as the Oden Castle ruins in Kuri and the industrial works by Udon’s quarry. Keep submerged Old Wano separate from present-day streets. |
| 31 | Planned | [Ohara](http://localhost:4187/reference/#35) | Show the library entrance and a lake beside the tree. Leave the book salvage and destruction to a separate period. The current canopy hides most of the ground. |
| 32 | Planned | [Germa Kingdom](http://localhost:4187/reference/#36) | Make the joining decks, gangways and central court readable so the kingdom looks assembled from ships. Keep open seams between the outer hulls. |
| 33 | Planned | [Flevance](http://localhost:4187/reference/#37) | Distinguish Law’s family hospital among the pale houses. Use the intact city before the fire. The location of the hospital within the town needs a reference. |
| 34 | Planned | [Spider Miles](http://localhost:4187/reference/#39) | Give the Donquixote hideout a distinctive upper window and a visible drop into a larger scrap heap. The existing industrial buildings look interchangeable. |
| 35 | Planned | [Minion Island](http://localhost:4187/reference/#40) | Establish the abandoned settlement around the hideout and a route to the shore. Keep the fire tied to the chosen flashback. |
| 36 | Planned | [God Valley](http://localhost:4187/reference/#46) | Widen the rocky base into irregular inland slopes and carry the town into the valley mouth. Verify event-specific sites separately before placing them. |
| 37 | Planned | [Torino Kingdom](http://localhost:4187/reference/#48) | Identify the medicinal library through a small open room or local close-up near the village. Verify its exterior before inventing a monumental building. |
| 38 | Planned | [Shimotsuki Village](http://localhost:4187/reference/#53) | Add a quiet burial plot for Kuina away from the training yard. Confirm the sightline and period before choosing its exact position. |
| 39 | Planned | [Tequila Wolf](http://localhost:4187/reference/#54) | Add a work camp and a visibly unfinished span. The current section reads as a complete bridge with equipment attached. |
| 40 | Planned | [Kuraigana Island](http://localhost:4187/reference/#56) | Spread the ruined kingdom into a broken street or town footprint beyond the keep. The isolated arcade currently looks like part of the castle grounds. |
| 41 | Planned | [Karakuri Island](http://localhost:4187/reference/#58) | Separate Vegapunk’s laboratory entrance from the industrial village. Keep the existing pre-explosion summit and avoid mixing in the later damage. |
| 42 | Planned | [Momoiro Island](http://localhost:4187/reference/#59) | The turrets have no central destination. Give them a recognizable Kamabakka palace and courtyard if using the anime visit. Verify its form before modeling. |
| 43 | Planned | [Mary Geoise](http://localhost:4187/reference/#62) | Keep the new town. Add the upper Bondola landing and cable descent toward Red Port. Strengthen the Celestial Dragon Gate’s pointed stone facade. The regional port is already mapped. |
| 44 | Planned | [Hachinosu](http://localhost:4187/reference/#63) | Distinguish the tied bandana on the skull from a plain ochre cap. Break up the circular housing rows into climbing streets and a denser harbor. |

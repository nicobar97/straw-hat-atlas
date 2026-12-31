# Island landmark tracker

Pass `landmarks-v3` covers the 44 red and orange models from the [landmark audit](island-landmark-audit.md). Skypiea and the other 19 models are outside this pass. Shared return visits use the same model.

**39 of 44 models edited · 5 remaining · 0 fully verified**

Next model is row 40, Kuraigana Island (ID 56). Run `npm run catalog -- show 56` to resume.

Initial checkpoint `4771b52` covers rows 1–27. Each later model has its own commit. The audit lists references and the previous appearance. Distances, hidden facades and small structures are interpreted at miniature scale. District camera additions are separate. Open the model links with `npm run dev` running.

## Verification

- All edited rows have four comparison views. Baselines and inspection notes are in `reference/.work/landmarks/` in the original checkout.
- Red models passed live story, globe, zoom, orbit and chart checks. The build, depth and motion checks passed. Reverse Mountain was recaptured after restoring the ridge as the last mesh for cast placement. Harbor and cast tests passed.
- For pending rows check the local story, globe, both zoom directions, left and right orbits and chart. Refresh affected public preview sheets. Run build, atlas, depth, motion, catalog, cast and harbor checks. Record verified IDs in the catalog and update this table.
- Run `npm run --silent catalog -- queue landmarks-v3` and match IDs below. Ignore out-of-scope entries.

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
| 28 | Checking | [Punk Hazard](http://localhost:4187/reference/#28) | Connected the Third Research Institute halls to an armored double gate and cut a service path toward the lake. |
| 29 | Checking | [Dressrosa](http://localhost:4187/reference/#29) | Raised a street over a cutaway trading port with a blue glass SMILE factory dome. The harbor section is interpretive and leaves the arena moat clear. |
| 30 | Checking | [Wano Country](http://localhost:4187/reference/#32) | Replaced the Kuri furnaces with a broken castle foundation behind the torii and moved industrial stacks to Udon’s quarry edge. |
| 31 | Checking | [Ohara](http://localhost:4187/reference/#35) | Cleared the approach to the library, framed its doors with columns and opened a lakeside clearing to the east. Kept the intact tree. |
| 32 | Checking | [Germa Kingdom](http://localhost:4187/reference/#36) | Split the rear castle decks away from the forward hulls. Added stepped gangways, rails and a projecting tiled court at the main gate. |
| 33 | Checking | [Flevance](http://localhost:4187/reference/#37) | Gave the intact family hospital twin iron gates, stone piers and arched windows from chapter 762. Its position east of the fountain is inferred. |
| 34 | Checking | [Spider Miles](http://localhost:4187/reference/#39) | Raised the Donquixote hideout above a junk pile with a deep open upper window and broken shutters. The drop is interpreted at atlas scale. |
| 35 | Checking | [Minion Island](http://localhost:4187/reference/#40) | Extended the snowbound village around a stepped shore path with shuttered cabins and a broken fence. Fire stays on the hilltop hideout. |
| 36 | Checking | [God Valley](http://localhost:4187/reference/#46) | Widened the twin rocks with staggered foothills and extended the port between them along a narrow valley road. Kept event sites unspecified. |
| 37 | Checking | [Torino Kingdom](http://localhost:4187/reference/#48) | Opened a village library with tiered shelves and a ladder under the great tree. Chapter 595 shows the interior. The roof and placement are inferred. |
| 38 | Checking | [Shimotsuki Village](http://localhost:4187/reference/#53) | Set Kuina’s stepped marker, flowers, sword and lantern in a grove beyond the dojo. The chapter 617 cover leaves the distance to the yard open. |
| 39 | Checking | [Tequila Wolf](http://localhost:4187/reference/#54) | Stopped the deck and vaults one bay short of the end pier. Exposed timber centering and added snow-covered crew huts beside the crane. |
| 40 | Planned | [Kuraigana Island](http://localhost:4187/reference/#56) | Spread the ruined kingdom into a broken street or town footprint beyond the keep. The isolated arcade currently looks like part of the castle grounds. |
| 41 | Planned | [Karakuri Island](http://localhost:4187/reference/#58) | Separate Vegapunk’s laboratory entrance from the industrial village. Keep the existing pre-explosion summit and avoid mixing in the later damage. |
| 42 | Planned | [Momoiro Island](http://localhost:4187/reference/#59) | The turrets have no central destination. Give them a recognizable Kamabakka palace and courtyard if using the anime visit. Verify its form before modeling. |
| 43 | Planned | [Mary Geoise](http://localhost:4187/reference/#62) | Keep the new town. Add the upper Bondola landing and cable descent toward Red Port. Strengthen the Celestial Dragon Gate’s pointed stone facade. The regional port is already mapped. |
| 44 | Planned | [Hachinosu](http://localhost:4187/reference/#63) | Distinguish the tied bandana on the skull from a plain ochre cap. Break up the circular housing rows into climbing streets and a denser harbor. |

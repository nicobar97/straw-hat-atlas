# Model quality audit · 30 December 2026

[All 1,326 entries](model-quality.csv) · Expanded gallery frames [1](model-edges-1.jpg) · [2](model-edges-2.jpg) · [3](model-edges-3.jpg) · [4](model-edges-4.jpg)

## Implementation and verification

[Post-change measurements](model-quality-results.csv) · [Framing comparison](model-framing-comparison.jpg) · [Revised gallery](model-quality-gallery.jpg)

The comparison shows the audited frame on the left and the revised frame on the right of each pair. The yellow outline marks the crop. Each row in the results CSV uses the original catalog key and priority.

| Check | Before | After |
|---|---:|---:|
| Subject loss of 100 pixels or more | 20 | 0 |
| Subject loss of 1–99 pixels | 15 | 0 |
| Undersized poses from the original watchlist | 36 | 0 |
| Character outlines above 95% overlap | 86 | 16 |
| Animal outlines above 95% overlap | 2 | 0 |
| Fruit outlines above 95% overlap | 113 | 3 |
| Sword outlines above 95% overlap | 15 | 0 |

**Framing.** All 37 non-location geometry warnings, including two without visible loss, were rendered again at the original timestamps. No pixels above the audit threshold crossed the card edge. A blank pixel field means that entry was outside this browser retest. All 1,262 non-location entries also passed a vertex check at 14 timestamps. This samples the animation and cannot guarantee every intermediate frame or shader effect. The saved stills use a separate crop. The original 36 small poses now fill at least 68.4% on their longer normalized axis, measured from the refreshed 364 × 312 preview masks. The original estimates used projected geometry with playback margins.

**Model changes.** Updated character proportions, resting poses, hands and cape cuts. Added independent flight feather and tail motion, refined Jumping Point landings and staggered Robin’s arms. All 309 entries with the shared 12-track layout gained weight transfer. Of those, 305 now have 14 tracks and four have 16. The gestures still share rig logic. The number of tracks alone does not measure expressiveness. Revised the 92 procedural fruit studies, tapered all 18 sword profiles and restored the fruit and sword metadata used by animated cards. Mast pennants respond independently of hull roll. Four landmark studies received geometry changes, with separate smoke and gull timing across locations. Atmospheric motion may still cross the frame.

**Remaining matches.** The 19 close matches include ten entries involving Bon Clay’s imitation and Luffy, four involving the circular Nika backdrop and Guard Point, two dragon forms and three artificial fruits. The masks measure outer contours only. I retained the imitated appearance and shared forms. Check internal detail and color when reviewing these pairs. The proportions and unpublished fruit studies are artistic interpretations.

**Repeat the checks.** Run `node reference/tools/card-framing.mjs` after changing an animation or silhouette. It samples 48 phases at three orbit angles, using a subset of vertices on dense meshes. The generated pairs are a scale divisor and vertical offset in units of the original camera half-height. Run `node tests/card-framing.mjs` to check the actual orbit with all vertices. Both commands also accept individual catalog keys. Refresh affected stills with the preview tool described below.

## Original audit

The remaining sections and the original CSV retain the baseline findings for comparison.

Start with **Reframe** in the CSV. The yellow rectangle in each image is the visible gallery card. Captions give the row ID, time in seconds and number of opaque or mostly opaque pixels outside the rectangle at native card resolution. The sheets run from largest to smallest loss. Use the key for future comparisons because catalog ordering can change.

| Catalog | Entries | Geometry crossed | Visible pixels outside | Nearest outline over 95% |
|---|---:|---:|---:|---:|
| Characters including outfits and forms | 1,021 | 28 | 26 | 86 |
| Ships | 32 | 5 | 5 | 0 |
| Animals | 38 | 0 | 0 | 2 |
| Locations | 64 | 55 | 48 | 0 |
| Fruits | 153 | 0 | 0 | 113 |
| Swords | 18 | 4 | 4 | 15 |

## First fixes to consider

The gallery [fits once before playback](../src/viewer/render.js) and then rotates the camera. The [viewer](../src/viewer/model-scene.js) measures rest geometry with extra allowances for some attacks. A fixed per-pose camera fit covering movement and orbit would address several families together. Keep the camera stable during playback. Recheck at 336 × 288 with a small clear margin on all four sides.

| Rows | Evidence | Proposal |
|---|---|---|
| 332 | Jumping Point loses 665 of 9,164 subject pixels at 3 s, across the hat and antlers. | Raise the center of the movement envelope while retaining room for the landing. |
| 974 | Smiley in Axolotl form loses 2,198 of 33,228 pixels at 12 s. Both ends extend beyond the card. | Reserve horizontal room for the head and tail together. Check the tail follow-through at the opposite yaw too. |
| 1324 | Gram loses the blade point at 16 s. | Test the tip and pommel through both display rock and camera orbit. |
| 1024, 1032, 1039, 1052 | Polar Tang, Mini-Merry II, Great Eirik and Pluton lose hull or projecting details near broadside. | Fit the full bow-to-stern sweep including oars and cannon. Keep the deck large enough to read. |
| 4, 142, 172, 196 | Gear 4 loses 499–632 pixels around the upper outline. | Test the same headroom adjustment across all four outfits. |
| 23, 79, 91, 107, 118, 137, 156, 186 | Gigant Jet Shell cuts the hat as Luffy straightens at 1 s. | Include recovery in the shared fit. Preserve the compressed attack pose. |
| 615 | Kaido loses part of the outstretched hand at 6.9 s. | Balance the hand against the club at both extremes. |

These 20 entries lost at least 100 pixels each. Another 15 non-location cards lost 1–99 pixels. Check thin weapon tips at full size before changing their scale. Nine geometry warnings produced zero pixels above the alpha threshold.

**Keep location effects separate.** In Little Garden (1102) the volcanic plume leaves the frame. Punk Hazard (1117) has a similar trail. Many other cards show a passing gull or weather particles above the scene. Keep the terrain scale and consider fading effects at their lifetime boundary. Check the lighthouse and foreground whale at Twin Cape separately from the sky. Avoid shrinking every island to contain the [ambient actors](../src/scene/island-life.js).

## Shape and motion priorities

- **Still scale.** 34 Luffy and two Sanji entries occupy less than 65% on both axes at rest. Gear 3 (2) measures 50% × 44%, White Star Gun (41) 38% × 54%. Use an independently composed still or a more legible held pose. Preserve the moving attack's full reach. In Bajrang Gun (40), the fist dominates so completely that the connecting arm nearly disappears.
- **Character identity.** Hack and Vergo in Full-body Armament match at the measured silhouette resolution. Try changing the neck-to-shoulder slope, forearm mass and stance before adding costume detail. In the winged forms of Marco, Mars and Pell (630, 633, 648), a shallow wing angle leaves little vertical space for the head and torso. Compare lifted and folded poses.
- **Acting.** 309 character entries have 12 idle tracks with the same reported group names of Waist, Head and Shoulder. Timing and actual movement can differ. Start with close outline matches in that group. Give each a distinct anticipation, held gesture and return. Check grip contact and planted feet when scrubbing through the loop. For Robin (365), stagger the extra arms so neighboring wrists remain distinct. For Chopper (332), check knee compression before and after the jump.
- **Animals.** Lassoo and Taroimo share the measured outline. Try contrasting muzzle length, chest width and ear carriage. Zunesha's trunk and long forelegs read as parallel lines. Offset the trunk in depth and make the knees more legible. For surfacing animals check the underside against the water disk at minimum lift.
- **Fruits.** 92 entries use the [seeded fallback](../src/scene/treasures.js). Its six choices share a stem and several body profiles. Compare Sheep SMILE with Elephant SMILE in grayscale. Where interpretation is appropriate, vary the stem attachment, lobe spacing and base shape. Preserve intentional shared designs. Offset display timing on adjacent cards so the entire row does not bob together.
- **Swords.** Shigure and Nidai Kitetsu match in outline, as do Raiu and Kikoku. At gallery size guard cutouts, curvature and tip taper carry more identity than wrap color. Compare side views under raking light. The current blade uses three extruded strips of uniform depth. A tapered cross-section would give the edge a changing highlight.
- **Ships.** Thousand Sunny has roughly 1.16 million rest triangles, Queen Mama Chanter 781k and Going Merry 771k. Profile them together before adding more geometry. Protect recognizable figureheads and rigging gaps if simplifying hidden fittings for cards. Compare flag response against hull roll.
- **Locations.** Check Water 7's channels at map scale and Tequila Wolf's repeating piers at oblique angles. Compare Ohara and Elbaf with the tree crowns in silhouette. Differentiate the supporting trunks and the built areas underneath.

## How to read the measurements

The scope is the [model catalog](../src/catalog/models.js), including 449 base character entries and 572 additional appearances. Standalone world scenery outside that catalog is excluded. All entries built successfully. No nonfinite projected coordinates were observed.

- Inspected the saved front previews as contact sheets. Compared alpha masks at 84 × 72 with a threshold of 128 using intersection divided by union, within category and excluding the same character name before the first middle dot for people. Identical masks can hide different colors, details and depth. The comparison suggests pairs to inspect and does not establish duplicate geometry.
- Measured the live model root at rest and at 0, 0.25, 0.6, 1, 1.6, 2.3, 3, 4, 5, 6.9, 8, 10, 12 and 16 seconds with gallery padding and orbit. Peak edge and part identify the furthest projected vertex. For all 92 candidates, rendered that sampled time in Chromium with 50% extra canvas extent and counted pixels with alpha at least 128 outside the central card. Other edges or effects may contribute to this count.
- Motion span estimates the largest world displacement of every thirteenth vertex on initially visible meshes relative to the larger projected rest dimension. Leading part is the mesh or parent name when available. Root motion counts. Zero can occur when activity comes from newly added actors. Triangle counts are geometry estimates. Neither measure establishes animation quality or frame rate.
- Priorities apply in order of subject cropping, smaller edge contacts, small rest scale, then outline similarity above 95%. The remaining 1,044 rows are labeled Polish. Shape and motion proposals include shared recommendations derived from measurements and rig groups. They are review prompts. This pass cannot certify hidden surfaces, collisions between samples, every loop seam, shader-only motion or source-art fidelity.

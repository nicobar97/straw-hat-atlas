# Model review · 30 December 2026

The starting catalog at `f5e1770` had 1,155 entries. The front-view pass covered 1,021 character appearances, 32 ships, 38 animals and 64 locations. A further 171 fruits and weapons arrived during review and received a separate thumbnail inspection. Counts describe appearances, so one sculpt can occur in several outfits. A front view can show framing, color and silhouette issues. It cannot certify hidden geometry, the accuracy of each costume, or faithfulness to every manga panel.

## Repeating the visual check

Start Vite with `npm run dev` and use a new folder name for every run. The review tool renders directly from the scene. The small sheets are local only. Each index entry records the catalog key, sheet, row and column.

```sh
node reference/tools/model-review.mjs front-before
node reference/tools/model-review.mjs close-list person-crocus animal-karoo ship-baratie 5
PASS=angles-before node reference/tools/character-study.mjs Crocus Karoo
npm run test:haki
```

Use the same keys after a revision. Run `npm run capture:models -- person-crocus animal-karoo` to update the affected public preview sheets. Use a full capture when adding, deleting or reordering entries. The study viewer in `/reference/` requires the development server. Test the production viewer at `/models/`.

## Decisions from the renders

| Subject | Observation and action |
|---|---|
| Conqueror’s Haki | Weapon extent shifted the center, particularly on giant attacks. Share the authored anchor, waist or local body axis between viewers. Check 325 eligible appearances paused and at two moving poses. Test off-axis orthographic cameras too. |
| Gaimon | The old torso stood above the chest. Lowered the body, crossed the arms on the rim, added a beard, feet, brass bands and lock. [Character study](https://one-piecewiki.com/wiki/gaimon/) |
| Genzo | A star stood in for the windmill. Added a four-bladed pinwheel, spindle and pale cap. The local portrait shows a different point in his story. [Genzo](https://onepiecewiki.org/characters/genzo) |
| Crocus | The flower ornament gave no silhouette from behind. Used the striped shirt, cloak, split beard and glasses from the crew-era study. This outfit is era-specific. |
| Borsalino and Sakazuki | The open jackets obscured the double-breasted tailoring. Revised the lapels, buttons and colors in both standard and elemental forms. Checked [Borsalino](https://one-piece.com/character/Borsalino/index.html) and [Sakazuki](https://one-piece.com/character/Sakazuki/index.html). |
| Karoo and Hattori | An almost identical hat and orange bill hid their differences. Added a fitted blue helmet, goggles and flask to Karoo. Gave [Hattori](https://one-piece.com/character/Hattori/index.html) a pointed bill, tie and tall hat. |
| Chouchou | Rounded muzzle and generic red collar. Split the muzzle and added metal studs. |
| Laboon and Lord of the Coast | Removed shark anatomy from Laboon and followed the curve of the forehead with scars. Reworked the [sea monster](https://one-piece.com/character/Local_Sea_Monster/index.html) with a long jaw, raised eyes, fins and a lighter underside. |
| Chopper | The Alabasta wrap, Whole Cake brim and Wano hood crossed the emblem. Moved the wrap clearance and fitted a single green shell. Rebuilt the Elbaf helmet, cape and shorts against [Toei’s official turnaround](https://store.toei-anim.co.jp/shop/g/gONP03894P1/). |
| Baratie | The ship had a dome while its atlas stop had a gable. Used the earlier restaurant study, catalog image 7d3560378922c058.webp. Changed both builds and checked the crew against the new deck. |
| Foosha, Jaya, Water 7, Thriller Bark, Lvneel, Baterilla, Hachinosu and Winner | Oval boats lacked a readable waterline. Rebuilt the shared hull with a tapered bow, deck, curved sail and detail-level rigging. |

## Remaining uncertainties

The minor cast shares anatomy and poses. The largest attacks leave little room for facial detail at catalog scale. Several fruit and blade silhouettes are very similar. Avoid inferring canon colors or markings from those models. For location evidence gaps see [the island review](island-fidelity.md). The reference source images and full-resolution comparisons belong in the local study folder.

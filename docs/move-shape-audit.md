# Signature moves and aftereffects

Story spoilers through Elbaf. [Open the full audit](move-shape-audit.csv). Filter **Decision** to A for the first 84 picks across 67 characters. The shortlist favors moves you can recognize in a paused, rotatable model by the outline, weapon, construct or contact point. Test each at thumbnail size from the front and three-quarter view.

## First 12 builds

Start with the ten Straw Hats, then try two powers with unusual geometry. Each row describes the frame to hold in the viewer.

| Character | Move | What should read first |
|---|---|---|
| Luffy | Gum-Gum Pistol | Bare fist well clear of the body, connected by one narrow arm. Keep the early version free of steam. |
| Zoro | Oni Giri | Two crossed forearms below the horizontal mouth blade. Preserve gaps between all three swords. |
| Nami | Thunderbolt Tempo | A bolt joins the little storm cloud to the space ahead of her staff. |
| Usopp | Firebird Star | A bird with fully spread flame wings just beyond the fork of the slingshot. |
| Sanji | Bœuf Burst | Reuse the blue Ifrit leg. Hold the horizontal kick at full extension. |
| Chopper | Roseo | Reuse Arm Point. Show the paired hooves and the blossom-shaped impact together. |
| Robin | Clutch | Hands emerge at several heights around a simple removable torso. Keep Robin visible behind it. |
| Franky | Strong Right | A launched metal fist with a slack chain leading back to the wrist. |
| Brook | Yahazu Giri | A narrow gap between the hilt and the cane, with a delayed cut behind him. |
| Jinbe | Ocean Current Shoulder Throw | One continuous arc of water passes over his shoulder. |
| Law | ROOM / Shambles | Dome rim and suspended objects frame his open hand. Keep the face clear through the dome. |
| Kuma | Ursus Shock | Both palms frame a small paw bubble. Preserve the toe pads at gallery scale. |

## How to read the inventory

The [model catalog](../models/catalog.js) contains 475 distinct character names including named animals. Outfits and forms share their owner's rows. Standalone habitat sightings, ships and locations are outside the roster. The 613 entries are editorial picks, with descriptive labels where a formal attack name is uncertain. Only selected lore details were cross-checked. Confirm the panel, translation and first story stop before building. V marks the greatest uncertainties.

| Decision | Rows | Treatment |
|---|---:|---|
| A | 84 | Strongest new technique candidates |
| B | 216 | Additional techniques, props, states and scene-specific variants |
| R | 56 | Reuse an existing appearance or technique |
| P | 102 | Use a pose or brief reaction on the current rig |
| V | 11 | Hold for reference review |
| H | 144 | No separate move selected for this character |

A and B cover **207 distinct characters**. Their 300 entries include shared attacks and variants. Dorry and Brogy should share one Hakoku blast. Linlin and Kaido should share one Hakai wave. Roger and Shanks can share a slash profile while keeping their own weapons and stances.

**Reference key** identifies an existing appearance to inspect or build from. It can also show the state immediately before recovery. Every character and reference key was checked against the catalog. **Other available forms** lists alternate keys from [transformations](../src/data/transformations.js), omitting Luffy’s long list, which lives in [gear shapes](../src/data/gear-shapes.js). The audit checks selectable entries. An existing rig may already contain part of the proposed pose or effect.

## Aftereffects

Reserve the Aftereffects picker for a change to the user that stays recognizable after the attack ends. A blank cell means no separate aftermath was selected.

| Treatment | Cases | Modeling decision |
|---|---|---|
| Reuse | Luffy after Gear 3, 4 and 5 | Keep the existing small, spent and aged keys. Restrict shrinking to early Gear 3. |
| Reuse | Chopper after extended Monster Point | Link baby to the Wano version. Earlier limp recovery can use the normal rig. See [chapter 1017](https://onepiecewiki.org/chapters/one-piece-1017). |
| Add | Zoro’s first Enma test | Thin the sword arm while retaining the grip. Limit to the [Wano test cut](https://onepiecewiki.org/pt/chapters/one-piece-955). |
| Add | Franky running out of cola | Lower the pompadour and shoulders on the early body. Trigger on [fuel depletion](https://onepiecewiki.org/chapters/one-piece-404), independently of any one attack. |
| Add | Hody, Zeo, Daruma, Ikaros Much, Dosun and Hyouzou | Share an aging treatment across six rigs. Keep the hunched, frail [aftermath of steroid abuse](https://one-piecewiki.com/wiki/hody-jones/) separate from the muscular overdose forms. |
| Pose | Carrot, Law, Kid, Robin, Sanji, Bonney, Wyper | Use drooping ears, a lowered weapon, a supported arm or a collapse where shown. Respect [Sulong overuse](https://one-piecewiki.com/wiki/carrot/) and [awakening costs](https://onepiecewiki.org/chapters/one-piece-1030). Avoid attaching a collapse to every use. |
| Target | Hancock, Sugar, Perona, Doc Q, Aramaki | Stone, toy, despair, illness and desiccation belong on the affected figure. Reuse Kyros, Law, Shachi, Penguin and Shinobu where applicable. |
| Scene or prop | Kuzan, Crocodile, Shu, Dorry and Brogy | Keep ice, cracked earth, rust and broken weapons removable so a later appearance can reuse the same character. |

## Gallery implementation

The [move registry](../src/data/moves.js) covers all 300 A and B rows across 207 characters. The picker also offers a separate withered arm after Enma and a shortcut to the existing Baby Geezer model from Monster Point. The 302 entries include ten Aftereffects selections. Existing Luffy gear options remain available.

Open a character in Models or Reference, select the reference form in the CSV, then choose **Shape**. Try [Divine Departure](http://localhost:4187/models/#person-shanks-base~move-divine-departure), [Enma recovery](http://localhost:4187/models/#person-roronoazoro-base~move-enma-drain) or [Baby Geezer](http://localhost:4187/models/#person-tonytonychopper-look-raid-monster~move-baby-geezer).

Each move is a static 3D study built from a parent model and procedural geometry. Some use a shared posture or simplified effect. Scene partners and environmental damage are represented selectively. The gallery supports 448 compatible outfit combinations. Story stops keep their curated selections. Browsers without WebGL 2 fall back to the parent preview.

Run `npm run test:shapes` to check geometry and outfit compatibility. With the dev server running, `node tests/move-picker.mjs` checks links and paused previews.

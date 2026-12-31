# Base character likeness · 1:1 review

0 verified · 10 accepted by user · 53 needs correction · 412 pending · [Local comparison page](base-character-likeness.html) · [Spreadsheet](base-character-likeness.csv)

## Goal for this iteration

Rebuild or refine each base model to match the original character **1:1 in face, body proportions and special characteristics**. Match the colors, clothing, posture and equipment of the selected appearance. Review one character at a time in [scene priority order](base-character-priority.md), skipping the ten Straw Hats accepted by the user. Include named animals. Check the [outfit audit](character-outfits.csv) before each review. Compare all relevant story visits, including flashbacks, rank changes, disguises and prison scenes. Add missing outfits, pair compatible powers and test scene selection. Every modeled appearance must be accessible in the model gallery, including shapes, moves, story variants and transformations. Regenerate the audit with `node reference/tools/wardrobe-audit.mjs`. Its automated inventory does not establish visual accuracy.

Every entry starts pending. Earlier decisions carry no approval into this iteration. A recognizable silhouette, a changed render, a successful export or a passing test cannot establish likeness. A visible difference in any required category keeps the character open.

## Required visual checks

### 1. Face and hair · 1:1

- Compare neutral front, three-quarter and profile views at the same head height. Use the bare skull and chin as landmarks. Measure hair, horns and hats separately.
- Match skull width and depth, forehead, temples, cheeks, jaw angle, chin length, ear placement, neck thickness and the transition into the shoulders.
- Compare eye shape, spacing, tilt, eyelids, pupils, iris color, brows, nose projection, mouth width, lips, teeth and expression. Preserve asymmetry, age and facial structure. A generic smiling face fails when the reference shows a scowl.
- Match hairline, part, volume, locks, sideburns, facial hair and their silhouettes from all supported angles. Inspect facial marks close up for placement, depth, clipping and floating edges.

### 2. Body proportions · 1:1

- Use an unobstructed full-body reference in the correct era. Normalize standing height from the soles to the bare crown. Exclude headgear, hair and raised equipment. Compare body height in heads, shoulder span, chest and waist widths, hip width and torso length.
- Record reference and model measurements side by side for visible landmarks. Compare shoulder, elbow, wrist, pelvis, knee and ankle heights, upper and lower limb lengths, hands, feet and overall mass distribution. Check depth in profile and the back silhouette.
- Preserve exaggerated anatomy. Do not normalize a character to an average human build. For creatures, compare snout, skull, trunk length and depth, limb count and placement, ground clearance, tail, fins and wings as applicable.
- Separate camera angle, perspective and foreshortening from anatomy. A cropped portrait cannot verify leg length. A seated figure cannot establish standing height without additional evidence.

### 3. Special characteristics · 1:1

- Before editing, list the individual traits that define this character. Check each trait against the reference for count, shape, size, material, color, orientation and attachment. Record the character’s own left and right.
- Include scars, tattoos, stitches, wrinkles, missing or extra limbs, horns, teeth, unusual eyes, masks, bandages, jewelry, emblems, ropes, mechanical parts and signature weapons. Verify how these features connect to the body and how they read from the side and rear.
- **Oden** requires checks for his flat hair silhouette, angular face, brows, expression, chest, purple-and-white rope construction, knot placement and both sword grips. His waist-up study leaves the lower body unverified.
- **Ryuma** requires checks for the gaunt face, dark eye sockets, weathered skin, diagonal head wraps, bowed neck, thick scarf, torn sleeves, exposed wrappings, patterned sash and sword position. Compare the same incarnation throughout.

### 4. Colors, clothing, pose and contact

- Match skin, eyes, hair, fabric, lining, trim, patterns, armor and props in neutral light and in the atlas shader. Distinguish cast shadows from material color. Obtain a color reference when the available panel is monochrome.
- Compare head tilt, spine, shoulder and hip angles, weight distribution, stance width, bent knees, arm angles, wrist rotation and finger positions. Match the gesture and the gaps between limbs. Use the same pose for the visual comparison.
- Check every grip, sheath, strap, foot and supporting surface. Inspect close-up and normal-size renders for intersections, unsupported props, hovering feet and broken joints. Check idle motion after the static pose matches.

## Process for each character

1. **Establish the reference.** Confirm the name, base key, form, age, era and outfit. Treat the linked wiki image as a starting point. Obtain additional official artwork, panels or stills for missing angles and detail. Save source URLs and identify the views each source supports. Keep study images out of public assets.
2. **Capture the baseline.** Inspect the active builder in `src/scene/characters/index.js`. Save untouched full-body and face renders before editing. The local HTML shows the starting models for this iteration. It is not approval evidence.
3. **Record discrepancies.** Compare the source and render at matched scale. Write down the measurements, missing details, wrong colors and pose differences before sculpting. Document anything the reference cannot establish.
4. **Correct the model.** Edit the actual geometry, materials and pose where needed. Use a character-specific sculpt when the shared builder cannot reproduce the reference. Keep unrelated characters and alternate forms intact.
5. **Render and inspect again.** Save fresh front, three-quarter, profile and rear body views plus front and profile face close-ups. Compare them side by side with the references. Correct remaining discrepancies and repeat. Recheck affected neighbors after shared changes.
6. **Verify delivery.** Inspect the wiki and location viewers at normal size and zoom. Check framing, motion and ground contact. Refresh affected preview sheets, export and reopen the GLB, and record test results separately from visual findings.
7. **Update both trackers.** Record the outcome for each category, the source and render paths, measurements, corrections and remaining limitations. Keep Markdown and CSV in sync. Finish the current review before starting the next character.

## Status rules

| Status | Meaning |
|---|---|
| accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending | No review in this iteration. |
| in review | Comparison, sculpting or render inspection is underway. |
| needs reference | A required feature or angle cannot be checked. Record exactly what is missing. |
| needs correction | A known mismatch remains. Record it and the next correction. |
| verified | All required comparisons match, supporting evidence is recorded, and final viewer and export checks passed. |

Only **verified** counts toward completion. Never infer a pass from missing evidence. If a feature genuinely does not apply, explain why. Keep unresolved entries visible and out of the verified count.

## Character record

Use a separate record for each reviewed ID. Link it from the roster so measurements and evidence remain readable.

- **Identity and sources** — ID, base key, selected appearance, reference URLs, angles and limitations.
- **Face and hair** — landmark comparisons, expression, profile, corrections and evidence.
- **Body proportions** — reference and rendered ratios, stance and side-view measurements.
- **Special characteristics** — individual checklist with an outcome and evidence for each trait.
- **Colors and outfit** — palette, materials, patterns and layering.
- **Pose and props** — gesture, grounding, grip and motion checks.
- **Evidence and decision** — before and after renders, viewer checks, export, outstanding differences and status.

## Roster

| ID | Character | Base key | Reference | Status | Face and hair | Colors and outfit | Body proportions | Special characteristics | Pose and props | Reference limits | Render evidence |
|---:|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Monkey D. Luffy | `person-monkeydluffy` | [study](https://one-piecewiki.com/wiki/monkey-d-luffy/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 1 | Shanks | `person-shanks` | [study](https://one-piecewiki.com/wiki/shanks/) | needs correction | Eyes, hair part and stubble revised | Shirt hem and flowers need refinement | Stance widened | Scars redirected and chain removed | Right hilt and relaxed hand | Rear missing | [record](likeness-shanks.md) |
| pending |  |  |  |  |  |  |  |
| 2 | Makino | `person-makino` | [study](https://one-piecewiki.com/wiki/makino/) | needs correction | Eyes and hair revised | Cuffs unfinished | Head narrowed | Scarf and baby added | Check fingers | Lower body cropped | [record](likeness-makino.md) |
| pending |  |  |  |  |  |  |  |
| 3 | Woop Slap | `person-woopslap` | [study](https://one-piecewiki.com/wiki/woop-slap/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 4 | Higuma | `person-higuma` | [study](https://one-piecewiki.com/wiki/higuma/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 5 | Benn Beckman | `person-bennbeckman` | [study](https://one-piecewiki.com/wiki/benn-beckman/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 6 | Lucky Roux | `person-luckyroux` | [study](https://one-piecewiki.com/wiki/lucky-roux/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 7 | Yasopp | `person-yasopp` | [study](https://one-piecewiki.com/wiki/yasopp/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 8 | Lord of the Coast | `animal-lordofthecoast` | [study](https://one-piecewiki.com/wiki/lord-of-the-coast/) | needs correction | Slanted red eyes, dark brow and projecting muzzle | Brown hide, blue and ivory stripe | Head width 85/222 of render height | Paired lateral fangs and striped fan | Arched neck, raised tail, grounded coil | Grin, creases, water streaks and tip differ. Lower coil unseen | [record](likeness-lord-of-the-coast.md) |
| pending |  |  |  |  |  |  |  |
| 9 | Roronoa Zoro | `person-roronoazoro` | [study](https://one-piecewiki.com/wiki/roronoa-zoro/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 10 | Koby | `person-koby` | [study](https://one-piecewiki.com/wiki/koby/) | needs correction | Rounder eyes, level brows and short pink hair | Captain coat, cadet uniform and Shells Town clothes | Head 59/400 as captain and 119/400 at Shells Town | Glasses, goggles, scarf and medal | Lowered hands, both feet at zero | Hair fringe, scar, civilian shirt and prisoner appearance | [record](likeness-koby.md) |
| pending |  |  |  |  |  |  |  |
| 11 | Rika | `person-rika` | [study](https://one-piecewiki.com/wiki/rika/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 12 | Ririka | `person-ririka` | [study](https://one-piecewiki.com/wiki/ririka/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 13 | Helmeppo | `person-helmeppo` | [study](https://one-piecewiki.com/wiki/helmeppo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 14 | Morgan | `person-morgan` | [study](https://one-piecewiki.com/wiki/morgan/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 15 | Nami | `person-nami` | [study](https://one-piecewiki.com/wiki/nami/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 16 | Buggy | `person-buggy` | [study](https://one-piecewiki.com/wiki/buggy/) | needs correction | Grin and nose rebuilt | Red robe and pink cravat | Brim to face ratio revised | Striped skull hat and curls | Arms spread | Lower body provisional | [record](likeness-buggy.md) |
| pending |  |  |  |  |  |  |  |
| 17 | Boodle | `person-boodle` | [study](https://one-piecewiki.com/wiki/boodle/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 18 | Chouchou | `animal-chouchou` | [study](https://one-piecewiki.com/wiki/chouchou/) | needs correction | Long muzzle, round nose and dot eyes | Ivory coat, collar removed for portrait | Head and tongue 308/400 | Tongue, ear flaps and toes | Seated portrait and standing guard | Check the rear legs and tail and reconcile the standing face and collar with the portrait | [record](likeness-chouchou.md) |
| pending |  |  |  |  |  |  |  |
| 19 | Mohji | `person-mohji` | [study](https://one-piecewiki.com/wiki/mohji/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 20 | Richie | `animal-richie` | [study](https://one-piecewiki.com/wiki/richie/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 21 | Cabaji | `person-cabaji` | [study](https://one-piecewiki.com/wiki/cabaji/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 22 | Gaimon | `person-gaimon` | [study](https://one-piecewiki.com/wiki/gaimon/) | needs correction | Wider green afro, dark moustache, forehead dressing | Planked chest with dark iron edges | Hair wider than chest | Rivets and lock | Fingers over rim, bare toes | Check hand size, beard edge, missing tooth and back of hair against other angles | [record](likeness-gaimon.md) |
| pending |  |  |  |  |  |  |  |
| 23 | Sarfunkel | `person-sarfunkel` | [study](https://one-piecewiki.com/wiki/sarfunkel/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 24 | Usopp | `person-usopp` | [study](https://one-piecewiki.com/wiki/usopp/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 25 | Kaya | `person-kaya` | [study](https://one-piecewiki.com/wiki/kaya/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 26 | Merry | `person-merry` | [study](https://one-piecewiki.com/wiki/merry/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 27 | Kuro | `person-kuro` | [study](https://one-piecewiki.com/wiki/kuro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 28 | Jango | `person-jango` | [study](https://one-piecewiki.com/wiki/jango/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 29 | Sham | `person-sham` | [study](https://one-piecewiki.com/wiki/sham/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 30 | Buchi | `person-buchi` | [study](https://one-piecewiki.com/wiki/buchi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 31 | Ninjin | `person-ninjin` | [study](https://one-piecewiki.com/wiki/ninjin/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 32 | Piiman | `person-piiman` | [study](https://one-piecewiki.com/wiki/piiman/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 33 | Tamanegi | `person-tamanegi` | [study](https://one-piecewiki.com/wiki/tamanegi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 34 | Banchina | `person-banchina` | [study](https://one-piecewiki.com/wiki/banchina/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 35 | Sanji | `person-sanji` | [study](https://one-piecewiki.com/wiki/sanji/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 36 | Zeff | `person-zeff` | [study](https://one-piecewiki.com/wiki/zeff/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 37 | Gin | `person-gin` | [study](https://one-piecewiki.com/wiki/gin/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 38 | Don Krieg | `person-donkrieg` | [study](https://one-piecewiki.com/wiki/krieg/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 39 | Pearl | `person-pearl` | [study](https://one-piecewiki.com/wiki/pearl/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 40 | Patty | `person-patty` | [study](https://one-piecewiki.com/wiki/patty/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 41 | Carne | `person-carne` | [study](https://one-piecewiki.com/wiki/carne/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 42 | Dracule Mihawk | `person-draculemihawk` | [study](https://one-piecewiki.com/wiki/dracule-mihawk/) | needs correction | Ringed eyes, pointed beard and plumed hat | Patterned sleeves, long black coat and boots | Head with plume 106/400 | Back-mounted Yoru and cross pendant | Relaxed fists, soles at zero | Refine plume, sleeve embroidery and guard | [record](likeness-mihawk.md) |
| pending |  |  |  |  |  |  |  |
| 43 | Johnny | `person-johnny` | [study](https://one-piecewiki.com/wiki/johnny/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 44 | Yosaku | `person-yosaku` | [study](https://one-piecewiki.com/wiki/yosaku/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 45 | Fullbody | `person-fullbody` | [study](https://one-piecewiki.com/wiki/fullbody/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 46 | Arlong | `person-arlong` | [study](https://one-piecewiki.com/wiki/arlong/) | needs correction | Lavender skin, gills, retained saw nose | Short yellow sleeves, dark motifs, purple sash and green shorts | Head and fin 123/400 | Chest and arm markings, bracelet, finned cap | Open arms retained | Refine sun markings, black shirt pattern and hat hardware. Check footwear against a full-length view | [record](likeness-arlong.md) |
| pending |  |  |  |  |  |  |  |
| 47 | Nojiko | `person-nojiko` | [study](https://one-piecewiki.com/wiki/nojiko/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 48 | Genzo | `person-genzo` | [study](https://one-piecewiki.com/wiki/genzo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 49 | Bell-mère | `person-bellmere` | [study](https://one-piecewiki.com/wiki/bell-mere/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 50 | Nezumi | `person-nezumi` | [study](https://one-piecewiki.com/wiki/nezumi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 51 | Hatchan | `person-hatchan` | [study](https://one-piecewiki.com/wiki/hatchan/) | needs correction | Spiked hair, forehead mark and tubular mouth | Striped suit and separate Arlong Park swordsman | Head with spikes 116/400 in striped suit | Six arms with suckers, sandals and ankle rings | Raised right hand and five bent arms | Finger poses, suckers, vendor outfit and disguise | [record](likeness-hatchan.md) |
| pending |  |  |  |  |  |  |  |
| 52 | Kuroobi | `person-kuroobi` | [study](https://one-piecewiki.com/wiki/kuroobi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 53 | Chew | `person-chew` | [study](https://one-piecewiki.com/wiki/chew/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 54 | Nako | `person-nako` | [study](https://one-piecewiki.com/wiki/nako/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 55 | Momoo | `animal-momoo` | [study](https://one-piecewiki.com/wiki/momoo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 56 | Gol D. Roger | `person-goldroger` | [study](https://one-piecewiki.com/wiki/gol-d-roger/) | needs correction | Thicker moustache, younger unshaven silhouette checked | Pink shirt and cravat, younger captain and execution outfits | Wider hat and higher collar | Cuffed wrists, straw hat and curved guard | Standing with hand by sword | Check hand placement, hat proportions, execution clothing and the God Valley hairstyle | [record](likeness-gol-d-roger.md) |
| pending |  |  |  |  |  |  |  |
| 57 | Alvida | `person-alvida` | [study](https://one-piecewiki.com/wiki/alvida/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 58 | Smoker | `person-smoker` | [study](https://one-piecewiki.com/wiki/smoker/) | needs correction | Dark glasses and forehead scar on later model | Open jacket and separate Marine coat | Head 68/400 including weapon in total height | Back-mounted jitte, belt and fur collar | Standing with both soles at zero | Glove, cigar grip, collar and hand pose | [record](likeness-smoker.md) |
| pending |  |  |  |  |  |  |  |
| 59 | Tashigi | `person-tashigi` | [study](https://one-piecewiki.com/wiki/tashigi/) | needs correction | Red rectangular glasses, dark tied hair and side locks | Flowered blouse, pink coat, cropped jeans and boots | Head 62/400 including tie vs about 33/243 | White patterned scabbard and green hilt | Right hand at glasses, left at hip, crossed ankles | Hands, flowers, sword guard, collar and heel details differ | [record](likeness-tashigi.md) |
| pending |  |  |  |  |  |  |  |
| 60 | Ipponmatsu | `person-ipponmatsu` | [study](https://one-piecewiki.com/wiki/ipponmatsu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 61 | Monkey D. Dragon | `person-monkeyddragon` | [study](https://one-piecewiki.com/wiki/monkey-d-dragon/) | needs correction | Stern eyes, stubble and pointed hairline | Closed green cloak with rust lining | Ankles 106/335 vs 94/277 | Linked red diamonds over left eye | Hands concealed, both shoes grounded | Tattoo depth, head turn, repeating hair and drapery remain open | [record](likeness-monkey-d-dragon.md) |
| pending |  |  |  |  |  |  |  |
| 62 | Laboon | `animal-laboon` | [study](https://one-piecewiki.com/wiki/laboon/) | needs correction | Eyes and tooth row lowered | Navy hide revised | Head and fins revised | Crest and scars added | Underwater pose unknown | Water hides body | [record](likeness-laboon.md) |
| pending |  |  |  |  |  |  |  |
| 63 | Crocus | `person-crocus` | [study](https://one-piecewiki.com/wiki/crocus/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 64 | Nefertari Vivi | `person-nefertarivivi` | [study](https://one-piecewiki.com/wiki/nefertari-vivi/) | needs correction | Eyes and waves revised | Gown and V belt rebuilt | Head and hem reduced | Flowers and earrings | Check cupped fingers | Rear missing | [record](likeness-vivi.md) |
| pending |  |  |  |  |  |  |  |
| 65 | Mr. 9 | `person-mr9` | [study](https://one-piecewiki.com/wiki/mr-9/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 66 | Brook | `person-brook` | [study](https://one-piecewiki.com/wiki/brook/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 67 | Yorki | `person-yorki` | [study](https://one-piecewiki.com/wiki/yorki/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 68 | Karoo | `animal-karoo` | [study](https://one-piecewiki.com/wiki/karoo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 69 | Igaram | `person-igaram` | [study](https://one-piecewiki.com/wiki/igaram/) | needs correction | Narrow face and lips revised | Dark robe added | Hair span revised | Six spiral rolls | Arms lowered | Lower outfit provisional | [record](likeness-igaram.md) |
| pending |  |  |  |  |  |  |  |
| 70 | Miss Monday | `person-missmonday` | [study](https://one-piecewiki.com/wiki/miss-monday/) | needs correction | Angled lashes, pink lips, forehead bandage and parted curls | Yellow ribbing, bare arms, provisional olive skirt | Ankles 80/400 versus 62/308 in older drawing | Muscular arms and white boots | Separated feet, fists lowered, both soles at zero | Head size, neckline and curls differ. Lower costume unconfirmed | [record](likeness-miss-monday.md) |
| pending |  |  |  |  |  |  |  |
| 71 | Mr. 5 | `person-mr5` | [study](https://one-piecewiki.com/wiki/gem/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 72 | Miss Valentine | `person-missvalentine` | [study](https://one-piecewiki.com/wiki/mikita/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 73 | Nico Robin | `person-nicorobin` | [study](https://one-piecewiki.com/wiki/nico-robin/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 74 | Dorry | `person-dorry` | [study](https://one-piecewiki.com/wiki/dorry/) | needs correction | Teeth and long beard added | Cowl and boots need work | Head narrowed | Helmet and belt plates added | Blade clears ground. Shield rim open | Cropped legs | [record](likeness-dorry.md) |
| pending |  |  |  |  |  |  |  |
| 75 | Brogy | `person-brogy` | [study](https://one-piecewiki.com/wiki/brogy/) | needs correction | Grin and fan beard rebuilt | Tunic and cape revised | Broader body | Horned helmet and medals | Still standing | Crouching reference | [record](likeness-brogy.md) |
| pending |  |  |  |  |  |  |  |
| 76 | Mr. 3 | `person-mr3` | [study](https://one-piecewiki.com/wiki/galdino/) | needs correction | Forehead raised and frown added | Vest closed and bow revised | Head narrowed | Single frame and numeral | Teacup added. Still standing | Seated crop | [record](likeness-mr3.md) |
| pending |  |  |  |  |  |  |  |
| 77 | Miss Goldenweek | `person-missgoldenweek` | [study](https://one-piecewiki.com/wiki/marianne/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 78 | Mr. 13 | `animal-mr13` | [study](https://one-piecewiki.com/wiki/mr-13/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 79 | Miss Friday | `animal-missfriday` | [study](https://one-piecewiki.com/wiki/miss-friday/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 80 | Tony Tony Chopper | `person-tonytonychopper` | [study](https://one-piecewiki.com/wiki/tony-tony-chopper/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 81 | Kureha | `person-kureha` | [study](https://one-piecewiki.com/wiki/kureha/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 82 | Hiriluk | `person-hiriluk` | [study](https://one-piecewiki.com/wiki/hiriluk/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 83 | Dalton | `person-dalton` | [study](https://one-piecewiki.com/wiki/dalton/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 84 | Wapol | `person-wapol` | [study](https://one-piecewiki.com/wiki/wapol/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 85 | Chess | `person-chess` | [study](https://one-piecewiki.com/wiki/chess/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 86 | Kuromarimo | `person-kuromarimo` | [study](https://one-piecewiki.com/wiki/kuromarimo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 87 | Chessmarimo | `person-chessmarimo` | [study](https://one-piecewiki.com/wiki/chessmarimo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 88 | Nefertari Cobra | `person-nefertaricobra` | [study](https://one-piecewiki.com/wiki/nefertari-cobra/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 89 | Koza | `person-koza` | [study](https://one-piecewiki.com/wiki/koza/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 90 | Pell | `person-pell` | [study](https://one-piecewiki.com/wiki/pell/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 91 | Chaka | `person-chaka` | [study](https://one-piecewiki.com/wiki/chaka/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 92 | Toto | `person-toto` | [study](https://one-piecewiki.com/wiki/toto/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 93 | Kappa | `person-kappa` | [study](https://one-piecewiki.com/wiki/kappa/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 94 | Portgas D. Ace | `person-portgasdace` | [study](https://one-piecewiki.com/wiki/portgas-d-ace/) | needs correction | Bangs cleared | Boots and buckle rebuilt | Stance slightly wide | Watch and sheath added | Left fingers need opening | Feet cropped | [record](likeness-ace.md) |
| pending |  |  |  |  |  |  |  |
| 95 | Crocodile | `person-crocodile` | [study](https://one-piecewiki.com/wiki/crocodile/) | needs correction | Slick hair and stitched scar | Cream fur, green cravat and separate Alabasta and prison looks | Head 81/400 | Left hook, cigar and buckle | Raised right hand, soles at zero | Check grip, fur length, hook curve and lower body | [record](likeness-crocodile.md) |
| pending |  |  |  |  |  |  |  |
| 96 | Mr. 1 | `person-mr1` | [study](https://one-piecewiki.com/wiki/daz-bonez/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 97 | Miss Doublefinger | `person-missdoublefinger` | [study](https://one-piecewiki.com/wiki/zala/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 98 | Bon Clay | `person-bonclay` | [study](https://one-piecewiki.com/wiki/bentham/) | needs correction | Grin and makeup rebuilt | Striped shorts and coat added | Legs and stance revised | Swans and slippers rebuilt | Left hand needs work | Rear missing | [record](likeness-bon-clay.md) |
| pending |  |  |  |  |  |  |  |
| 99 | Mr. 4 | `person-mr4` | [study](https://one-piecewiki.com/wiki/babe/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 100 | Miss Merry Christmas | `person-missmerrychristmas` | [study](https://one-piecewiki.com/wiki/drophy/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 101 | Lassoo | `animal-lassoo` | [study](https://one-piecewiki.com/wiki/lassoo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 102 | Hina | `person-hina` | [study](https://one-piecewiki.com/wiki/hina/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 103 | Mont Blanc Cricket | `person-montblanccricket` | [study](https://one-piecewiki.com/wiki/mont-blanc-cricket/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 104 | Masira | `person-masira` | [study](https://one-piecewiki.com/wiki/masira/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 105 | Shoujou | `person-shoujou` | [study](https://one-piecewiki.com/wiki/shoujou/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 106 | Bellamy | `person-bellamy` | [study](https://one-piecewiki.com/wiki/bellamy/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 107 | Sarquiss | `person-sarquiss` | [study](https://one-piecewiki.com/wiki/sarquiss/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 108 | Marshall D. Teach | `person-marshalldteach` | [study](https://one-piecewiki.com/wiki/marshall-d-teach/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 109 | Jesus Burgess | `person-jesusburgess` | [study](https://one-piecewiki.com/wiki/jesus-burgess/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 110 | Van Augur | `person-vanaugur` | [study](https://one-piecewiki.com/wiki/van-augur/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 111 | Doc Q | `person-docq` | [study](https://one-piecewiki.com/wiki/doc-q/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 112 | Stronger | `animal-stronger` | [study](https://one-piecewiki.com/wiki/stronger/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 113 | Mont Blanc Noland | `person-montblancnoland` | [study](https://one-piecewiki.com/wiki/mont-blanc-noland/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 114 | Kalgara | `person-kalgara` | [study](https://one-piecewiki.com/wiki/kalgara/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 115 | Conis | `person-conis` | [study](https://one-piecewiki.com/wiki/conis/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 116 | Pagaya | `person-pagaya` | [study](https://one-piecewiki.com/wiki/pagaya/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 117 | Gan Fall | `person-ganfall` | [study](https://one-piecewiki.com/wiki/gan-fall/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 118 | Pierre | `animal-pierre` | [study](https://one-piecewiki.com/wiki/pierre/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 119 | Wyper | `person-wyper` | [study](https://one-piecewiki.com/wiki/wyper/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 120 | Aisa | `person-aisa` | [study](https://one-piecewiki.com/wiki/aisa/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 121 | Raki | `person-raki` | [study](https://one-piecewiki.com/wiki/raki/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 122 | Kamakiri | `person-kamakiri` | [study](https://one-piecewiki.com/wiki/kamakiri/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 123 | Enel | `person-enel` | [study](https://one-piecewiki.com/wiki/enel/) | needs correction | Earlobes extended to chest | Dark trousers with repeated orange panels | Wider drum ring | Curved drum symbols, stacked bracelets and anklets | Staff and standing stance retained | Check seated pose, drum spacing, staff grip and large radial trouser pattern | [record](likeness-enel.md) |
| pending |  |  |  |  |  |  |  |
| 124 | Satori | `person-satori` | [study](https://one-piecewiki.com/wiki/satori/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 125 | Shura | `person-shura` | [study](https://one-piecewiki.com/wiki/shura/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 126 | Gedatsu | `person-gedatsu` | [study](https://one-piecewiki.com/wiki/gedatsu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 127 | Ohm | `person-ohm` | [study](https://one-piecewiki.com/wiki/ohm/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 128 | Nola | `animal-nola` | [study](https://one-piecewiki.com/wiki/nola/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 129 | Tonjit | `person-tonjit` | [study](https://one-piecewiki.com/wiki/tonjit/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 130 | Shelly | `animal-shelly` | [study](https://one-piecewiki.com/wiki/shelly/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 131 | Foxy | `person-foxy` | [study](https://one-piecewiki.com/wiki/foxy/) | needs correction | Nose and grimace rebuilt | Lower fastenings need work | Trousers widened | Necklace and curled shoes | Hands raised | Rear missing | [record](likeness-foxy.md) |
| pending |  |  |  |  |  |  |  |
| 132 | Porche | `person-porche` | [study](https://one-piecewiki.com/wiki/porche/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 133 | Hamburg | `person-hamburg` | [study](https://one-piecewiki.com/wiki/hamburg/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 134 | Pickles | `person-pickles` | [study](https://one-piecewiki.com/wiki/pickles/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 135 | Big Pan | `person-bigpan` | [study](https://one-piecewiki.com/wiki/big-pan/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 136 | Itomimizu | `person-itomimizu` | [study](https://one-piecewiki.com/wiki/itomimizu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 137 | Kuzan | `person-kuzan` | [study](https://one-piecewiki.com/wiki/kuzan/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 138 | Franky | `person-franky` | [study](https://one-piecewiki.com/wiki/franky/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 139 | Iceburg | `person-iceburg` | [study](https://one-piecewiki.com/wiki/iceburg/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 140 | Paulie | `person-paulie` | [study](https://one-piecewiki.com/wiki/paulie/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 141 | Rob Lucci | `person-roblucci` | [study](https://one-piecewiki.com/wiki/rob-lucci/) | needs correction | Goatee added. Curls need work | White CP0 suit and cape | Reduced hat and head | Hattori and flower revised | Right sleeve visible | Feet cropped | [record](likeness-lucci.md) |
| pending |  |  |  |  |  |  |  |
| 142 | Hattori | `animal-hattori` | [study](https://one-piecewiki.com/wiki/hattori/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 143 | Kaku | `person-kaku` | [study](https://one-piecewiki.com/wiki/kaku/) | needs correction | Round eyes and square nose | Long white coat and tie | Hem height revised | Bucket hat slightly wide | Crossed sleeves | Rear missing | [record](likeness-kaku.md) |
| pending |  |  |  |  |  |  |  |
| 144 | Kalifa | `person-kalifa` | [study](https://one-piecewiki.com/wiki/kalifa/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 145 | Blueno | `person-blueno` | [study](https://one-piecewiki.com/wiki/blueno/) | needs correction | Longer face, curved horns and segmented beard | CP9, white CP0, bartender and two masks | Head and horns 119/400 | Gloves, pocket square, cloak and beads | Standing with bent arms | Verify apron and mask colors, CP0 lapels, lip shape and hand position | [record](likeness-blueno.md) |
| pending |  |  |  |  |  |  |  |
| 146 | Kokoro | `person-kokoro` | [study](https://one-piecewiki.com/wiki/kokoro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 147 | Chimney | `person-chimney` | [study](https://one-piecewiki.com/wiki/chimney/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 148 | Gonbe | `animal-gonbe` | [study](https://one-piecewiki.com/wiki/gonbe/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 149 | Yokozuna | `animal-yokozuna` | [study](https://one-piecewiki.com/wiki/yokozuna/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 150 | Zambai | `person-zambai` | [study](https://one-piecewiki.com/wiki/zambai/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 151 | Mozu | `person-mozu` | [study](https://one-piecewiki.com/wiki/mozu-and-kiwi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 152 | Kiwi | `person-kiwi` | [study](https://one-piecewiki.com/wiki/mozu-and-kiwi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 153 | Tilestone | `person-tilestone` | [study](https://one-piecewiki.com/wiki/tilestone/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 154 | Peepley Lulu | `person-peepleylulu` | [study](https://one-piecewiki.com/wiki/peepley-lulu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 155 | Tom | `person-tom` | [study](https://one-piecewiki.com/wiki/tom/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 156 | Spandam | `person-spandam` | [study](https://one-piecewiki.com/wiki/spandam/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 157 | Jabra | `person-jabra` | [study](https://one-piecewiki.com/wiki/jabra/) | needs correction | Scar, hair points, glasses moved to later outfit | Black Enies Lobby and white CP0 looks | Same adult height across outfits | Braids, small glasses and coat | Folded arms, standing | Compare the seated posture, beard length, hair at the back and the wolf transformation | [record](likeness-jabra.md) |
| pending |  |  |  |  |  |  |  |
| 158 | Kumadori | `person-kumadori` | [study](https://one-piecewiki.com/wiki/kumadori/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 159 | Fukurou | `person-fukurou` | [study](https://one-piecewiki.com/wiki/fukurou/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 160 | Oimo | `person-oimo` | [study](https://one-piecewiki.com/wiki/oimo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 161 | Kashii | `person-kashii` | [study](https://one-piecewiki.com/wiki/kashii/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 162 | Baskerville | `person-baskerville` | [study](https://one-piecewiki.com/wiki/baskerville/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 163 | Funkfreed | `animal-funkfreed` | [study](https://one-piecewiki.com/wiki/funkfreed/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 164 | Very Good | `person-verygood` | [study](https://one-piecewiki.com/wiki/very-good/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 165 | Shu | `person-shu` | [study](https://one-piecewiki.com/wiki/shu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 166 | Monkey D. Garp | `person-monkeydgarp` | [study](https://one-piecewiki.com/wiki/monkey-d-garp/) | needs correction | Clenched teeth, silver beard, crow’s feet and eye scar | Closed pale suit, navy shirt, turquoise tie and lined cape | Ankles 91/297 versus about 60/206 in secondary illustration | Gold fringes and striped coat cuffs | Crossed arms, both soles at zero | Hair, hands, creases, seams and rear coat still differ | [record](likeness-monkey-d-garp.md) |
| pending |  |  |  |  |  |  |  |
| 167 | Bogard | `person-bogard` | [study](https://one-piecewiki.com/wiki/bogard/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 168 | Gecko Moria | `person-geckomoria` | [study](https://one-piecewiki.com/wiki/gecko-moria/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 169 | Perona | `person-perona` | [study](https://one-piecewiki.com/wiki/perona/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 170 | Absalom | `person-absalom` | [study](https://one-piecewiki.com/wiki/absalom/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 171 | Hogback | `person-hogback` | [study](https://one-piecewiki.com/wiki/hogback/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 172 | Cindry | `person-cindry` | [study](https://one-piecewiki.com/wiki/victoria-cindry/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 173 | Ryuma | `person-ryuma` | [study](https://one-piecewiki.com/wiki/ryuma-zombie/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 174 | Oars | `person-oars` | [study](https://one-piecewiki.com/wiki/oars/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 175 | Lola | `person-lola` | [study](https://one-piecewiki.com/wiki/charlotte-lola/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 176 | Kumashi | `person-kumashi` | [study](https://one-piecewiki.com/wiki/kumashi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 177 | Tararan | `animal-tararan` | [study](https://one-piecewiki.com/wiki/tararan/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 178 | Hildon | `person-hildon` | [study](https://one-piecewiki.com/wiki/hildon/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 179 | Cerberus | `animal-cerberus` | [study](https://one-piecewiki.com/wiki/cerberus/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 180 | Bartholomew Kuma | `person-bartholomewkuma` | [study](https://one-piecewiki.com/wiki/bartholomew-kuma/) | needs correction | Curls and lenses need refinement | Spotted trousers and zip coat | Reduced head and stance | Cap and emblem rebuilt | Lowered hands | Rear missing | [record](likeness-kuma.md) |
| pending |  |  |  |  |  |  |  |
| 181 | Silvers Rayleigh | `person-silversrayleigh` | [study](https://one-piecewiki.com/wiki/silvers-rayleigh/) | needs correction | White beard and scar revised | Hooded cloak rebuilt | Head reduced | Rims need refinement | Crossed forearms | Feet cropped | [record](likeness-rayleigh.md) |
| pending |  |  |  |  |  |  |  |
| 182 | Shakuyaku | `person-shakuyaku` | [study](https://one-piecewiki.com/wiki/shakuyaku/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 183 | Camie | `person-camie` | [study](https://one-piecewiki.com/wiki/camie/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 184 | Pappag | `animal-pappag` | [study](https://one-piecewiki.com/wiki/pappag/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 185 | Duval | `person-duval` | [study](https://one-piecewiki.com/wiki/duval/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 186 | Charlos | `person-charlos` | [study](https://one-piecewiki.com/wiki/rosward-charlos/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 187 | Shalria | `person-shalria` | [study](https://one-piecewiki.com/wiki/rosward-shalria/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 188 | Rosward | `person-rosward` | [study](https://one-piecewiki.com/wiki/rosward-rosward/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 189 | Disco | `person-disco` | [study](https://one-piecewiki.com/wiki/disco/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 190 | Byron | `person-byron` | [study](https://one-piecewiki.com/wiki/byron/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 191 | Jean Bart | `person-jeanbart` | [study](https://one-piecewiki.com/wiki/jean-bart/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 192 | Trafalgar Law | `person-trafalgarlaw` | [study](https://one-piecewiki.com/wiki/trafalgar-d-water-law/) | needs correction | Visor, spotted crown, earrings and goatee | Blue sweater, early hoodie, two coats, Wano robe, basket, raid and childhood | Child has shorter legs and larger head | Kikoku sheath, emblems and spotted jeans | Left of frame holds sword | Verify tattoos, grip, childhood proportions, Winner Island look and flashback clothing separately | [record](likeness-trafalgar-law.md) |
| pending |  |  |  |  |  |  |  |
| 193 | Bepo | `person-bepo` | [study](https://one-piecewiki.com/wiki/bepo/) | needs correction | Round ears, small eyes and triangular teeth | Orange jumpsuit and Wano fish robe | Rounded head and torso | White paws and smaller emblem | Bent arms retained | Refine zipper, boots, fingers, emblem and topknot. Confirm childhood look | [record](likeness-bepo.md) |
| pending |  |  |  |  |  |  |  |
| 194 | Eustass Kid | `person-eustasskid` | [study](https://one-piecewiki.com/wiki/eustass-kid/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 195 | Killer | `person-killer` | [study](https://one-piecewiki.com/wiki/killer/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 196 | Jewelry Bonney | `person-jewelrybonney` | [study](https://one-piecewiki.com/wiki/jewelry-bonney/) | needs correction | Angry brows, cheek stud, pink strands and green cap | Brown jacket, full trousers and high-neck white shirt | Seated cap to chin 79/258 vs 105/470 | Cap stripes, gold rosettes, ruffled boot tops | Seated with hand behind head, feet at zero | Adapted clothing, wide knees, head size, raised hand and fur differ | [record](likeness-jewelry-bonney.md) |
| pending |  |  |  |  |  |  |  |
| 197 | Capone Bege | `person-caponebege` | [study](https://one-piecewiki.com/wiki/capone-bege/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 198 | X Drake | `person-xdrake` | [study](https://one-piecewiki.com/wiki/x-drake/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 199 | Basil Hawkins | `person-basilhawkins` | [study](https://one-piecewiki.com/wiki/basil-hawkins/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 200 | Scratchmen Apoo | `person-scratchmenapoo` | [study](https://one-piecewiki.com/wiki/scratchmen-apoo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 201 | Urouge | `person-urouge` | [study](https://one-piecewiki.com/wiki/urouge/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 202 | Borsalino | `person-borsalino` | [study](https://one-piecewiki.com/wiki/borsalino/) | needs correction | Stubble and curls revised | Suit front needs overlap | Legs and hem revised | Glasses and epaulettes | Hands at pockets | Rear missing | [record](likeness-borsalino.md) |
| pending |  |  |  |  |  |  |  |
| 203 | Sentomaru | `person-sentomaru` | [study](https://one-piecewiki.com/wiki/sentomaru/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 204 | Boa Hancock | `person-boahancock` | [study](https://one-piecewiki.com/wiki/boa-hancock/) | needs correction | Stern gaze, dark irises and center part | White cape, gold fringe, pink sash and patterned skirt | Ankles 83/400 vs 62/315, head 52/400 vs 33/315 | Snake earrings, gold clasp and scale cuffs | Right hand on hip, both soles at zero | Head size, cuff scales, shading, hair coverage and skirt design differ | [record](likeness-boa-hancock.md) |
| pending |  |  |  |  |  |  |  |
| 205 | Boa Sandersonia | `person-boasandersonia` | [study](https://one-piecewiki.com/wiki/boa-sandersonia/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 206 | Boa Marigold | `person-boamarigold` | [study](https://one-piecewiki.com/wiki/boa-marigold/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 207 | Marguerite | `person-marguerite` | [study](https://one-piecewiki.com/wiki/marguerite/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 208 | Sweet Pea | `person-sweetpea` | [study](https://one-piecewiki.com/wiki/sweet-pea/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 209 | Aphelandra | `person-aphelandra` | [study](https://one-piecewiki.com/wiki/aphelandra/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 210 | Gloriosa | `person-gloriosa` | [study](https://one-piecewiki.com/wiki/gloriosa/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 211 | Salome | `animal-salome` | [study](https://one-piecewiki.com/wiki/salome/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 212 | Bacura | `animal-bacura` | [study](https://one-piecewiki.com/wiki/bacura/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 213 | Jinbe | `person-jinbe` | [study](https://one-piecewiki.com/wiki/jinbe/) | accepted by user |  |  |  |  |  |  |  |
| pending |  |  |  |  |  |  |  |
| 214 | Emporio Ivankov | `person-emporioivankov` | [study](https://one-piecewiki.com/wiki/emporio-ivankov/) | needs correction | Star lashes, open mouth, violet lips and curls | Pink stage costume, fishnet cape, stockings and boots | Crown to chin 138/272 vs 230/459. Ankles 71/272 vs 111/459 | Pearls, crown, skull tattoo and microphone | Leaning singer, extended left hand and bent knees | Leg lean, teeth, heels, cheek shading, curls and rear neckline differ | [record](likeness-emporio-ivankov.md) |
| pending |  |  |  |  |  |  |  |
| 215 | Inazuma | `person-inazuma` | [study](https://one-piecewiki.com/wiki/inazuma/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 216 | Magellan | `person-magellan` | [study](https://one-piecewiki.com/wiki/magellan/) | needs correction | Scar, clenched teeth, hooked nose and jaw beard | Peaked cap, armbands and long dark coat | Ankles 48/325 vs 68/484, coat clearance 47/325 vs 78/484 | Banded horns and left wing brace | Crossed forearms, both soles at zero | Glove exposure, beard texture, wing joints and insignia differ | [record](likeness-magellan.md) |
| pending |  |  |  |  |  |  |  |
| 217 | Hannyabal | `person-hannyabal` | [study](https://one-piecewiki.com/wiki/hannyabal/) | needs correction | Fangs and headdress, cap for later rank | Two ranks plus armed fight appearance | Rounder torso in the later uniform | White bands, peaked cap and bat wings | Arms folded after promotion | Check the jaw, stomach width, hat badge and seated pose. The later study is monochrome | [record](likeness-hannyabal.md) |
| pending |  |  |  |  |  |  |  |
| 218 | Domino | `person-domino` | [study](https://one-piecewiki.com/wiki/domino/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 219 | Sadi | `person-sadi` | [study](https://one-piecewiki.com/wiki/sadi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 220 | Saldeath | `person-saldeath` | [study](https://one-piecewiki.com/wiki/saldeath/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 221 | Shiryu | `person-shiryu` | [study](https://one-piecewiki.com/wiki/shiryu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 222 | Laffitte | `person-laffitte` | [study](https://one-piecewiki.com/wiki/laffitte/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 223 | Edward Newgate | `person-edwardnewgate` | [study](https://one-piecewiki.com/wiki/edward-newgate/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 224 | Marco | `person-marco` | [study](https://one-piecewiki.com/wiki/polo-marco/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 225 | Jozu | `person-jozu` | [study](https://one-piecewiki.com/wiki/jozu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 226 | Vista | `person-vista` | [study](https://one-piecewiki.com/wiki/vista/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 227 | Squard | `person-squard` | [study](https://one-piecewiki.com/wiki/squard/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 228 | Little Oars Jr. | `person-littleoarsjr` | [study](https://one-piecewiki.com/wiki/little-oars-jr/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 229 | Sengoku | `person-sengoku` | [study](https://one-piecewiki.com/wiki/sengoku/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 230 | Sakazuki | `person-sakazuki` | [study](https://one-piecewiki.com/wiki/sakazuki/) | needs correction | Clenched teeth, burn and goatee | White suit and floral collar, red admiral and hooded vice admiral | Head and hat 77/400 | Rose, cigar and cap stripes | Raised hand without permanent flame | Check cigar contact, burn texture, shoulder tattoo, lower body and Ohara colors | [record](likeness-sakazuki.md) |
| pending |  |  |  |  |  |  |  |
| 231 | Donquixote Doflamingo | `person-donquixotedoflamingo` | [study](https://one-piecewiki.com/wiki/donquixote-doflamingo/) | needs correction | Angular frames, blond spikes, smirk and hoop earrings | Open white shirt, stitched belt, cropped patterned trousers | Coat 209/250 vs 176/199, cuffs 57/250 vs 47/199 | Layered pink feather coat and blue ties | Raised open right hand, bent knees, grounded shoes | Feather rhythm, shoes, supporting hand, creases and cuff motif differ | [record](likeness-donquixote-doflamingo.md) |
| pending |  |  |  |  |  |  |  |
| 232 | Demalo Black | `person-demaloblack` | [study](https://one-piecewiki.com/wiki/demalo-black/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 233 | Chocolat | `person-chocolat` | [study](https://one-piecewiki.com/wiki/chocolat/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 234 | Caribou | `person-caribou` | [study](https://one-piecewiki.com/wiki/caribou/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 235 | Coribou | `person-coribou` | [study](https://one-piecewiki.com/wiki/coribou/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 236 | Heracles | `person-heracles` | [study](https://one-piecewiki.com/wiki/heracles/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 237 | Haredas | `person-haredas` | [study](https://one-piecewiki.com/wiki/haredas/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 238 | Shirahoshi | `person-shirahoshi` | [study](https://one-piecewiki.com/wiki/shirahoshi/) | needs correction | Blue eyes, loop ornament and longer pink locks | Yellow ruffles and a red striped tail | Head and ornaments 167/400 | White fins and pearls at the hips | Hands lowered toward the waist | Check the seated tail curve, scale continuity, fin taper, earrings and Mary Geoise outfit | [record](likeness-shirahoshi.md) |
| pending |  |  |  |  |  |  |  |
| 239 | Neptune | `person-neptune` | [study](https://one-piecewiki.com/wiki/neptune/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 240 | Otohime | `person-otohime` | [study](https://one-piecewiki.com/wiki/otohime/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 241 | Fukaboshi | `person-fukaboshi` | [study](https://one-piecewiki.com/wiki/fukaboshi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 242 | Ryuboshi | `person-ryuboshi` | [study](https://one-piecewiki.com/wiki/ryuboshi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 243 | Manboshi | `person-manboshi` | [study](https://one-piecewiki.com/wiki/manboshi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 244 | Hody Jones | `person-hodyjones` | [study](https://one-piecewiki.com/wiki/hody-jones/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 245 | Vander Decken IX | `person-vanderdeckenix` | [study](https://one-piecewiki.com/wiki/vander-decken-ix/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 246 | Zeo | `person-zeo` | [study](https://one-piecewiki.com/wiki/zeo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 247 | Daruma | `person-daruma` | [study](https://one-piecewiki.com/wiki/daruma/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 248 | Ikaros Much | `person-ikarosmuch` | [study](https://one-piecewiki.com/wiki/ikaros-much/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 249 | Dosun | `person-dosun` | [study](https://one-piecewiki.com/wiki/dosun/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 250 | Hyouzou | `person-hyouzou` | [study](https://one-piecewiki.com/wiki/hyouzou/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 251 | Wadatsumi | `person-wadatsumi` | [study](https://one-piecewiki.com/wiki/wadatsumi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 252 | Shyarly | `person-shyarly` | [study](https://one-piecewiki.com/wiki/shyarly/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 253 | Fisher Tiger | `person-fishertiger` | [study](https://one-piecewiki.com/wiki/fisher-tiger/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 254 | Mjosgard | `person-mjosgard` | [study](https://one-piecewiki.com/wiki/donquixote-mjosgard/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 255 | Pekoms | `person-pekoms` | [study](https://one-piecewiki.com/wiki/pekoms/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 256 | Tamago | `person-tamago` | [study](https://one-piecewiki.com/wiki/tamago/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 257 | Megalo | `animal-megalo` | [study](https://one-piecewiki.com/wiki/megalo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 258 | Caesar Clown | `person-caesarclown` | [study](https://one-piecewiki.com/wiki/caesar-clown/) | needs correction | Pointed fringe, curled horns and yellow eyes | Open white coat, GAS lettering and striped shirt | Head including mane 162/400 | Gloves, grinning teeth and separate Gastino hair | Arms spread, feet grounded | Check smoke silhouette, lettering and suspenders | [record](likeness-caesar.md) |
| pending |  |  |  |  |  |  |  |
| 259 | Monet | `person-monet` | [study](https://one-piecewiki.com/wiki/monet/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 260 | Vergo | `person-vergo` | [study](https://one-piecewiki.com/wiki/vergo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 261 | Kin’emon | `person-kinemon` | [study](https://one-piecewiki.com/wiki/kinemon/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 262 | Kozuki Momonosuke | `person-kozukimomonosuke` | [study](https://one-piecewiki.com/wiki/kouzuki-momonosuke/) | needs correction | Shaved forehead and high knot, adult loose hair | Peach robe, purple obi, adult mantle and flame hem | Head 146/400 as child and 101/400 as adult | Red scarf and sandals | Lowered fists and separated feet | Adult crest and folds need matching | [record](likeness-momonosuke.md) |
| pending |  |  |  |  |  |  |  |
| 263 | Brownbeard | `person-brownbeard` | [study](https://one-piecewiki.com/wiki/chadros-higelyges/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 264 | Mocha | `person-mocha` | [study](https://one-piecewiki.com/wiki/mocha/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 265 | Sind | `person-sind` | [study](https://one-piecewiki.com/wiki/sind/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 266 | Smiley | `person-smiley` | [study](https://one-piecewiki.com/wiki/smiley/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 267 | Baby 5 | `person-baby5` | [study](https://one-piecewiki.com/wiki/baby-5/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 268 | Buffalo | `person-buffalo` | [study](https://one-piecewiki.com/wiki/buffalo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 269 | Kanjuro | `person-kanjuro` | [study](https://one-piecewiki.com/wiki/kurozumi-kanjuro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 270 | Sugar | `person-sugar` | [study](https://one-piecewiki.com/wiki/sugar/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 271 | Trebol | `person-trebol` | [study](https://one-piecewiki.com/wiki/trebol/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 272 | Diamante | `person-diamante` | [study](https://one-piecewiki.com/wiki/diamante/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 273 | Pica | `person-pica` | [study](https://one-piecewiki.com/wiki/pica/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 274 | Senor Pink | `person-senorpink` | [study](https://one-piecewiki.com/wiki/senor-pink/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 275 | Gladius | `person-gladius` | [study](https://one-piecewiki.com/wiki/gladius/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 276 | Lao G | `person-laog` | [study](https://one-piecewiki.com/wiki/lao-g/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 277 | Dellinger | `person-dellinger` | [study](https://one-piecewiki.com/wiki/dellinger/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 278 | Machvise | `person-machvise` | [study](https://one-piecewiki.com/wiki/machvise/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 279 | Giolla | `person-giolla` | [study](https://one-piecewiki.com/wiki/giolla/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 280 | Kyros | `person-kyros` | [study](https://one-piecewiki.com/wiki/kyros/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 281 | Rebecca | `person-rebecca` | [study](https://one-piecewiki.com/wiki/rebecca/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 282 | Scarlett | `person-scarlett` | [study](https://one-piecewiki.com/wiki/scarlett/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 283 | Viola | `person-viola` | [study](https://one-piecewiki.com/wiki/viola/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 284 | Riku Doldo III | `person-rikudoldoiii` | [study](https://one-piecewiki.com/wiki/riku-doldo-iii/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 285 | Leo | `person-leo` | [study](https://one-piecewiki.com/wiki/leo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 286 | Mansherry | `person-mansherry` | [study](https://one-piecewiki.com/wiki/mansherry/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 287 | Sabo | `person-sabo` | [study](https://one-piecewiki.com/wiki/sabo/) | needs correction | Wide eyes, left burn and blond side curls | Blue waistcoat, cravat, brown gloves and black coat | Boot height 75/400 vs 55/310. Ankles 100/400 vs 76/310 | Angular blue goggles, top hat and bent pipe | Low fists and bent knees, grounded boots | Repeated curls, stiff ruffles, high hem and inferred pipe angle | [record](likeness-sabo.md) |
| pending |  |  |  |  |  |  |  |
| 288 | Koala | `person-koala` | [study](https://one-piecewiki.com/wiki/koala/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 289 | Hack | `person-hack` | [study](https://one-piecewiki.com/wiki/hack/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 290 | Bartolomeo | `person-bartolomeo` | [study](https://one-piecewiki.com/wiki/bartolomeo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 291 | Cavendish | `person-cavendish` | [study](https://one-piecewiki.com/wiki/cavendish/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 292 | Sai | `person-sai` | [study](https://one-piecewiki.com/wiki/sai/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 293 | Boo | `person-boo` | [study](https://one-piecewiki.com/wiki/boo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 294 | Chinjao | `person-chinjao` | [study](https://one-piecewiki.com/wiki/chinjao/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 295 | Hajrudin | `person-hajrudin` | [study](https://one-piecewiki.com/wiki/hajrudin/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 296 | Ideo | `person-ideo` | [study](https://one-piecewiki.com/wiki/ideo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 297 | Orlumbus | `person-orlumbus` | [study](https://one-piecewiki.com/wiki/orlumbus/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 298 | Issho | `person-issho` | [study](https://one-piecewiki.com/wiki/issho/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 299 | Tsuru | `person-tsuru` | [study](https://one-piecewiki.com/wiki/tsuru/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 300 | Shachi | `person-shachi` | [study](https://one-piecewiki.com/wiki/shachi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 301 | Penguin | `person-penguin` | [study](https://one-piecewiki.com/wiki/penguin/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 302 | Raizo | `person-raizo` | [study](https://one-piecewiki.com/wiki/raizo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 303 | Inuarashi | `person-inuarashi` | [study](https://one-piecewiki.com/wiki/inuarashi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 304 | Nekomamushi | `person-nekomamushi` | [study](https://one-piecewiki.com/wiki/nekomamushi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 305 | Wanda | `person-wanda` | [study](https://one-piecewiki.com/wiki/wanda/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 306 | Carrot | `person-carrot` | [study](https://one-piecewiki.com/wiki/carrot/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 307 | Pedro | `person-pedro` | [study](https://one-piecewiki.com/wiki/pedro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 308 | Sicilian | `person-sicilian` | [study](https://one-piecewiki.com/wiki/shishilian/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 309 | Tristan | `person-tristan` | [study](https://one-piecewiki.com/wiki/tristan/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 310 | Miyagi | `person-miyagi` | [study](https://one-piecewiki.com/wiki/miyagi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 311 | Bariete | `person-bariete` | [study](https://one-piecewiki.com/wiki/bariete/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 312 | Zunesha | `animal-zunesha` | [study](https://one-piecewiki.com/wiki/zunesha/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 313 | Jack | `person-jack` | [study](https://one-piecewiki.com/wiki/jack/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 314 | Sheepshead | `person-sheepshead` | [study](https://one-piecewiki.com/wiki/sheepshead/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 315 | Vito | `person-vito` | [study](https://one-piecewiki.com/wiki/vito/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 316 | Kingbaum | `person-kingbaum` | [study](https://one-piecewiki.com/wiki/kingbaum/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 317 | Pound | `person-pound` | [study](https://one-piecewiki.com/wiki/pound/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 318 | Charlotte Linlin | `person-charlottelinlin` | [study](https://one-piecewiki.com/wiki/charlotte-linlin/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 319 | Charlotte Pudding | `person-charlottepudding` | [study](https://one-piecewiki.com/wiki/charlotte-pudding/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 320 | Charlotte Katakuri | `person-charlottekatakuri` | [study](https://one-piecewiki.com/wiki/charlotte-katakuri/) | needs correction | Dark sockets, red eyes, short wine spikes | Striped scarf, open vest, black gloves and studded boots | Belt 237/378 vs 172/272 of visible height | Vertical tattoo, skull buckle, asymmetric guards and thigh straps | Lowered trident in right fist, both soles at zero | Cuff overlap, tip height, skull motifs, hair and fur still differ | [record](likeness-charlotte-katakuri.md) |
| pending |  |  |  |  |  |  |  |
| 321 | Charlotte Brûlée | `person-charlottebrulee` | [study](https://one-piecewiki.com/wiki/charlotte-brulee/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 322 | Charlotte Cracker | `person-charlottecracker` | [study](https://one-piecewiki.com/wiki/charlotte-cracker/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 323 | Charlotte Perospero | `person-charlotteperospero` | [study](https://one-piecewiki.com/wiki/charlotte-perospero/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 324 | Charlotte Smoothie | `person-charlottesmoothie` | [study](https://one-piecewiki.com/wiki/charlotte-smoothie/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 325 | Charlotte Chiffon | `person-charlottechiffon` | [study](https://one-piecewiki.com/wiki/charlotte-chiffon/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 326 | Charlotte Oven | `person-charlotteoven` | [study](https://one-piecewiki.com/wiki/charlotte-oven/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 327 | Charlotte Daifuku | `person-charlottedaifuku` | [study](https://one-piecewiki.com/wiki/charlotte-daifuku/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 328 | Charlotte Mont-d’Or | `person-charlottemontdor` | [study](https://one-piecewiki.com/wiki/charlotte-mont-dor/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 329 | Zeus | `person-zeus` | [study](https://one-piecewiki.com/wiki/zeus/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 330 | Prometheus | `person-prometheus` | [study](https://one-piecewiki.com/wiki/prometheus/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 331 | Napoleon | `person-napoleon` | [study](https://one-piecewiki.com/wiki/napoleon/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 332 | Gotti | `person-gotti` | [study](https://one-piecewiki.com/wiki/gotti/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 333 | Capone Pez | `person-caponepez` | [study](https://one-piecewiki.com/wiki/capone-pez/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 334 | Du Feld | `person-dufeld` | [study](https://one-piecewiki.com/wiki/lu-feld/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 335 | Morgans | `person-morgans` | [study](https://one-piecewiki.com/wiki/morgans/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 336 | Stussy | `person-stussy` | [study](https://one-piecewiki.com/wiki/stussy/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 337 | Vinsmoke Judge | `person-vinsmokejudge` | [study](https://one-piecewiki.com/wiki/vinsmoke-judge/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 338 | Vinsmoke Reiju | `person-vinsmokereiju` | [study](https://one-piecewiki.com/wiki/vinsmoke-reiju/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 339 | Vinsmoke Ichiji | `person-vinsmokeichiji` | [study](https://one-piecewiki.com/wiki/vinsmoke-ichiji/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 340 | Vinsmoke Niji | `person-vinsmokeniji` | [study](https://one-piecewiki.com/wiki/vinsmoke-niji/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 341 | Vinsmoke Yonji | `person-vinsmokeyonji` | [study](https://one-piecewiki.com/wiki/vinsmoke-yonji/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 342 | Kozuki Hiyori | `person-kozukihiyori` | [study](https://one-piecewiki.com/wiki/kouzuki-hiyori/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 343 | Kozuki Oden | `person-kozukioden` | [study](https://one-piecewiki.com/wiki/kouzuki-oden/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 344 | Kozuki Toki | `person-kozukitoki` | [study](https://one-piecewiki.com/wiki/kouzuki-toki/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 345 | Kozuki Sukiyaki | `person-kozukisukiyaki` | [study](https://one-piecewiki.com/wiki/kouzuki-sukiyaki/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 346 | Denjiro | `person-denjiro` | [study](https://one-piecewiki.com/wiki/denjiro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 347 | Kiku | `person-kiku` | [study](https://one-piecewiki.com/wiki/kikunojo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 348 | Ashura Doji | `person-ashuradoji` | [study](https://one-piecewiki.com/wiki/ashura-doji/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 349 | Kawamatsu | `person-kawamatsu` | [study](https://one-piecewiki.com/wiki/kawamatsu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 350 | Shinobu | `person-shinobu` | [study](https://one-piecewiki.com/wiki/shinobu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 351 | Yamato | `person-yamato` | [study](https://one-piecewiki.com/wiki/yamato/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 352 | Tama | `person-tama` | [study](https://one-piecewiki.com/wiki/kurozumi-tama/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 353 | Toko | `person-toko` | [study](https://one-piecewiki.com/wiki/toko/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 354 | Shimotsuki Yasuie | `person-shimotsukiyasuie` | [study](https://one-piecewiki.com/wiki/shimotsuki-yasuie/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 355 | Hyogoro | `person-hyogoro` | [study](https://one-piecewiki.com/wiki/hyougoro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 356 | Izo | `person-izo` | [study](https://one-piecewiki.com/wiki/izou/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 357 | Kaido | `person-kaido` | [study](https://one-piecewiki.com/wiki/kaidou/) | needs correction | Long moustache, visible beard and frown | Feather mantle, white rope, shide and chains | Horn span 62/207, ankles 72/207 | Branching scar, scale and skull tattoo | Lowered club in right hand, soles at zero | Mane, brow, tattoo gaps, stance and cape hem still differ | [record](likeness-kaido.md) |
| pending |  |  |  |  |  |  |  |
| 358 | Kurozumi Orochi | `person-kurozumiorochi` | [study](https://one-piecewiki.com/wiki/kurozumi-orochi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 359 | King | `person-king` | [study](https://one-piecewiki.com/wiki/king/) | needs correction | Full mask with narrow slits and spikes | Armored shoulders, lapel patches and wrist studs | Wider wings | Hip sword and upper back flame | Folded arms under the mask | Check mask side coverage, rear feathers, leg bands, boots and the unmasked tattoo | [record](likeness-king.md) |
| pending |  |  |  |  |  |  |  |
| 360 | Queen | `person-queen` | [study](https://one-piecewiki.com/wiki/queen/) | needs correction | Bald scalp, round lenses, long braid and moustache | Vertical overalls with gold buckles | Taller rounded torso | Left mechanical arm, red glove, scar and right arm emblem | Arms down, cigar retained | Check belt position, chest seam, braid length, lettering and prosthetic fingers | [record](likeness-queen.md) |
| pending |  |  |  |  |  |  |  |
| 361 | Ulti | `person-ulti` | [study](https://one-piecewiki.com/wiki/ulti/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 362 | Page One | `person-pageone` | [study](https://one-piecewiki.com/wiki/page-one/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 363 | Black Maria | `person-blackmaria` | [study](https://one-piecewiki.com/wiki/black-maria/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 364 | Sasaki | `person-sasaki` | [study](https://one-piecewiki.com/wiki/sasaki/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 365 | Who’s-Who | `person-whoswho` | [study](https://one-piecewiki.com/wiki/whos-who/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 366 | Babanuki | `person-babanuki` | [study](https://one-piecewiki.com/wiki/babanuki/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 367 | Aramaki | `person-aramaki` | [study](https://one-piecewiki.com/wiki/aramaki/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 368 | Dr. Vegapunk | `person-drvegapunk` | [study](https://one-piecewiki.com/wiki/vegapunk/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 369 | Shaka | `person-shaka` | [study](https://one-piece.com/character/Shaka/index.html) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 370 | Lilith | `person-lilith` | [study](https://one-piece.com/character/Lilith/index.html) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 371 | Edison | `person-edison` | [study](https://one-piece.com/character/Edison/index.html) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 372 | Pythagoras | `person-pythagoras` | [study](https://one-piece.com/character/Pythagoras/index.html) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 373 | Atlas | `person-atlas` | [study](https://one-piece.com/character/Atlas/index.html) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 374 | York | `person-york` | [study](https://one-piece.com/character/York/index.html) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 375 | Emet | `person-emet` | [study](https://one-piecewiki.com/wiki/emet/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 376 | S-Hawk | `person-shawk` | [study](https://one-piecewiki.com/wiki/s-hawk/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 377 | S-Snake | `person-ssnake` | [study](https://one-piecewiki.com/wiki/s-snake/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 378 | S-Bear | `person-sbear` | [study](https://one-piecewiki.com/wiki/s-bear/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 379 | S-Shark | `person-sshark` | [study](https://one-piecewiki.com/wiki/s-shark/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 380 | Jaygarcia Saturn | `person-jaygarciasaturn` | [study](https://one-piecewiki.com/wiki/jaygarcia-saturn/) | needs correction | Scar projected above and below left eye, curled hair | Council suit separated from traveling cloak | Head with hat 116/400 | Cane retained | Standing in both outfits | Compare chair, quill and papers in the seated pose, side curls and beard texture | [record](likeness-jaygarcia-saturn.md) |
| pending |  |  |  |  |  |  |  |
| 381 | Marcus Mars | `person-marcusmars` | [study](https://one-piecewiki.com/wiki/marcus-mars/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 382 | Topman Warcury | `person-topmanwarcury` | [study](https://one-piecewiki.com/wiki/topman-warcury/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 383 | Ethanbaron V. Nusjuro | `person-ethanbaronvnusjuro` | [study](https://one-piecewiki.com/wiki/ethanbaron-v-nusjuro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 384 | Shepherd Ju Peter | `person-shepherdjupeter` | [study](https://one-piecewiki.com/wiki/shepherd-ju-peter/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 385 | Doll | `person-doll` | [study](https://one-piecewiki.com/wiki/doll/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 386 | Bluegrass | `person-bluegrass` | [study](https://one-piecewiki.com/wiki/bluegrass/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 387 | Vice Admiral Tosa | `person-viceadmiraltosa` | [study](https://one-piecewiki.com/wiki/tosa/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 388 | Catarina Devon | `person-catarinadevon` | [study](https://one-piecewiki.com/wiki/catarina-devon/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 389 | Gerd | `person-gerd` | [study](https://one-piecewiki.com/wiki/gerd/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 390 | Goldberg | `person-goldberg` | [study](https://one-piecewiki.com/wiki/goldberg/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 391 | Road | `person-road` | [study](https://one-piecewiki.com/wiki/road/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 392 | Stansen | `person-stansen` | [study](https://one-piecewiki.com/wiki/stansen/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 393 | Jaguar D. Saul | `person-jaguardsaul` | [study](https://one-piecewiki.com/wiki/jaguar-d-saul/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 394 | Biblo | `animal-biblo` | [study](https://one-piecewiki.com/wiki/biblo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 395 | Loki | `person-loki` | [study](https://one-piecewiki.com/wiki/loki/) | needs correction | Bandages, broad helmet, larger horns and two braids | Bare upper body, dark cape and gloves | Raised head above fur trim | Chest chains, nose plate and skull buckle | Standing, arms apart | Compare the seated chained pose, giant proportions, hair color and tattoo pattern | [record](likeness-loki.md) |
| pending |  |  |  |  |  |  |  |
| 396 | Harald | `person-harald` | [study](https://one-piecewiki.com/wiki/harald/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 397 | Ida | `person-ida` | [study](https://one-piecewiki.com/wiki/ida/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 398 | Estrid | `person-estrid` | [study](https://one-piecewiki.com/wiki/estrid/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 399 | Scopper Gaban | `person-scoppergaban` | [study](https://one-piecewiki.com/wiki/scopper-gaban/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 400 | Ripley | `person-ripley` | [study](https://one-piecewiki.com/wiki/ripley/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 401 | Colon | `person-colon` | [study](https://one-piecewiki.com/wiki/colon/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 402 | Figarland Shamrock | `person-figarlandshamrock` | [study](https://one-piecewiki.com/wiki/figarland-shamrock/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 403 | Gunko | `person-gunko` | [study](https://one-piecewiki.com/wiki/manmayer-gunko/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 404 | Sommers | `person-sommers` | [study](https://one-piecewiki.com/wiki/shepherd-sommers/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 405 | Killingham | `person-killingham` | [study](https://one-piecewiki.com/wiki/rimoshifu-killingham/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 406 | Rocks D. Xebec | `person-rocksdxebec` | [study](https://one-piecewiki.com/wiki/rocks-d-xebec/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 407 | Mother Carmel | `person-mothercarmel` | [study](https://one-piecewiki.com/wiki/carmel/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 408 | Nico Olvia | `person-nicoolvia` | [study](https://one-piecewiki.com/wiki/nico-olvia/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 409 | Clover | `person-clover` | [study](https://one-piecewiki.com/wiki/clou-d-clover/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 410 | Spandine | `person-spandine` | [study](https://one-piecewiki.com/wiki/spandine/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 411 | Roji | `person-roji` | [study](https://one-piecewiki.com/wiki/roji/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 412 | Oran | `person-oran` | [study](https://one-piecewiki.com/wiki/oran/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 413 | Vinsmoke Sora | `person-vinsmokesora` | [study](https://one-piecewiki.com/wiki/vinsmoke-sora/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 414 | Cosette | `person-cosette` | [study](https://one-piecewiki.com/wiki/cosette/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 415 | Lami | `person-lami` | [study](https://one-piecewiki.com/wiki/trafalgar-lami/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 416 | Aruyutayan V | `person-aruyutayanv` | [study](https://one-piecewiki.com/wiki/aruyutayan-v/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 417 | Donquixote Rosinante | `person-donquixoterosinante` | [study](https://one-piecewiki.com/wiki/donquixote-rosinante/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 418 | Diez Barrels | `person-diezbarrels` | [study](https://one-piecewiki.com/wiki/diez-barrels/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 419 | Thalassa Lucas | `person-thalassalucas` | [study](https://one-piecewiki.com/wiki/thalassa-lucas/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 420 | Cezar | `person-cezar` | [study](https://one-piecewiki.com/wiki/cezar/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 421 | Ramen | `person-ramen` | [study](https://one-piecewiki.com/wiki/ramen/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 422 | Uholisia | `person-uholisia` | [study](https://one-piecewiki.com/wiki/uholisia/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 423 | Ginny | `person-ginny` | [study](https://one-piecewiki.com/wiki/ginny/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 424 | Figarland Garling | `person-figarlandgarling` | [study](https://one-piecewiki.com/wiki/figarland-garling/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 425 | Eris | `person-eris` | [study](https://one-piecewiki.com/wiki/davy-d-eris/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 426 | Shiki | `person-shiki` | [study](https://one-piecewiki.com/wiki/shiki/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 427 | Portgas D. Rouge | `person-portgasdrouge` | [study](https://one-piecewiki.com/wiki/portgas-d-rouge/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 428 | Shanba | `person-shanba` | [study](https://one-piecewiki.com/wiki/shanba/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 429 | Clapp | `person-clapp` | [study](https://one-piecewiki.com/wiki/clapp/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 430 | Bekori | `person-bekori` | [study](https://one-piecewiki.com/wiki/bekori/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 431 | Bulldog | `person-bulldog` | [study](https://one-piecewiki.com/wiki/bulldog/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 432 | Conney | `person-conney` | [study](https://one-piecewiki.com/wiki/conney/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 433 | Alpha | `person-alpha` | [study](https://one-piecewiki.com/wiki/alpha/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 434 | Gyogyo | `person-gyogyo` | [study](https://one-piecewiki.com/wiki/gyogyo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 435 | Terry Gilteo | `person-terrygilteo` | [study](https://one-piecewiki.com/wiki/terry-gilteo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 436 | Jerry | `person-jerry` | [study](https://one-piecewiki.com/wiki/jerry/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 437 | Kuina | `person-kuina` | [study](https://one-piecewiki.com/wiki/shimotsuki-kuina/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 438 | Koushirou | `person-koushirou` | [study](https://one-piecewiki.com/wiki/shimotsuki-koushirou/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 439 | Shimotsuki Kozaburo | `person-shimotsukikozaburo` | [study](https://one-piecewiki.com/wiki/shimotsuki-kouzaburou/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 440 | Bunny Joe | `person-bunnyjoe` | [study](https://one-piecewiki.com/wiki/bunny-joe/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 441 | Curly Dadan | `person-curlydadan` | [study](https://one-piecewiki.com/wiki/curly-dadan/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 442 | Dogra | `person-dogra` | [study](https://one-piecewiki.com/wiki/dogra/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 443 | Magura | `person-magura` | [study](https://one-piecewiki.com/wiki/magra/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 444 | Bluejam | `person-bluejam` | [study](https://one-piecewiki.com/wiki/bluejam/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 445 | Porchemy | `person-porchemy` | [study](https://one-piecewiki.com/wiki/porchemy/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 446 | Stelly | `person-stelly` | [study](https://one-piecewiki.com/wiki/sterry/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 447 | Outlook III | `person-outlookiii` | [study](https://one-piecewiki.com/wiki/outlook-iii/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 448 | Saint Jalmack | `person-saintjalmack` | [study](https://one-piecewiki.com/wiki/jalmack/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 449 | Abdullah | `person-abdullah` | [study](https://one-piecewiki.com/wiki/abdullah/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 450 | Jeet | `person-jeet` | [study](https://one-piecewiki.com/wiki/jeet/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 451 | Kitton | `person-kitton` | [study](https://one-piecewiki.com/wiki/kitton/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 452 | Taroimo | `animal-taroimo` | [study](https://one-piecewiki.com/wiki/taroimo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 453 | Dr. Tsukimi | `person-drtsukimi` | [study](https://one-piecewiki.com/wiki/tsukimi/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 454 | Spacey | `person-spacey` | [study](https://one-piecewiki.com/wiki/spacey/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 455 | Cosmo | `person-cosmo` | [study](https://one-piecewiki.com/wiki/cosmo/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 456 | Galaxy | `person-galaxy` | [study](https://one-piecewiki.com/wiki/galaxy/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 457 | Macro | `person-macro` | [study](https://one-piecewiki.com/wiki/macro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 458 | Belo Betty | `person-belobetty` | [study](https://one-piecewiki.com/wiki/belo-betty/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 459 | Karasu | `person-karasu` | [study](https://one-piecewiki.com/wiki/karasu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 460 | Morley | `person-morley` | [study](https://one-piecewiki.com/wiki/morley/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 461 | Lindbergh | `person-lindbergh` | [study](https://one-piecewiki.com/wiki/lindbergh/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 462 | Pekkori | `person-pekkori` | [study](https://one-piecewiki.com/wiki/pekkori/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 463 | Sancrin | `person-sancrin` | [study](https://one-piecewiki.com/wiki/sancrin/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 464 | Imu | `person-imu` | [study](https://one-piecewiki.com/wiki/nerona-imu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 465 | Hibari | `person-hibari` | [study](https://one-piecewiki.com/wiki/hibari/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 466 | Kujaku | `person-kujaku` | [study](https://one-piecewiki.com/wiki/kujaku/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 467 | Prince Grus | `person-princegrus` | [study](https://one-piecewiki.com/wiki/prince-grus/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 468 | Avalo Pizarro | `person-avalopizarro` | [study](https://one-piecewiki.com/wiki/avalo-pizarro/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 469 | Vasco Shot | `person-vascoshot` | [study](https://one-piecewiki.com/wiki/vasco-shot/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 470 | Sanjuan Wolf | `person-sanjuanwolf` | [study](https://one-piecewiki.com/wiki/sanjuan-wolf/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 471 | Ochoku | `person-ochoku` | [study](https://one-piecewiki.com/wiki/ochoku/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 472 | Hakugan | `person-hakugan` | [study](https://one-piecewiki.com/wiki/hakugan/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 473 | McKinley | `person-mckinley` | [study](https://one-piecewiki.com/wiki/mckinley/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |
| 474 | Hototogisu | `person-hototogisu` | [study](https://one-piecewiki.com/wiki/hototogisu/) | accepted by user | Straw Hat crew excluded from this pass. No new verification claimed. |
| pending |  |  |  |  |  |  |  |

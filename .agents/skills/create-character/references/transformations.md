# Atlas character decisions and transformation workflow

## Continuing a batch

- The rebuilt Straw Hats set the quality target. Protect them when another crew is assigned. Prioritize Luffy's individual likeness and expressions when he is in scope. Use the existing face proportions guide and check profile, rear, and close views. A shared anatomy pass still leaves individual sculpting work.
- Check the current dispatch in `src/scene/characters/index.js` before scaffolding. Shanks, the captains, featured leads and the Straw Hats already have dedicated paths. The ten-member Straw Hat registry stays in canonical order. Check actual ownership even if a helper labels a character generic.
- For live review, keep Vite running on the active port (usually 4187). Open the character as work begins and open a **new tab** for the next character, preserving earlier previews. The temporary server started by the render helper stops after rendering. Use the reference entry ID for the link, including the animal prefix where applicable. For example, open `http://127.0.0.1:4187/reference/?form=snakeman#person-monkeydluffy`. The form query precedes the hash.
- Use `/reference/tools/cast-review.html` for the overall roster and `/reference/tools/transformations.html` to inspect ready, pending and unclassified entries. Read current counts from the project. Unclassified means review is outstanding. Check references before treating a combat move, possession or costume as a distinct transformation.

## Adding a form

Keep one canonical character and preserve `createCharacter(name)` as the base. Register a stable key in `src/data/transformations.js` only with a working renderer. Keep planned labels in pending studies and remove duplicates when a model ships. Verify `createCharacter(name,key)` dispatches correctly. Reuse an isolated fresh base for compatible changes. Build new anatomy when mass, limb layout or stance changes. Never mutate another instance or recolor every mesh sharing a material unintentionally.

Check the reference viewer and location modal. Switch from base to a variant, change the angle, return to base and navigate to a character without variants. Confirm the form picker clears and group navigation still works.

## Anatomy and effects

- Trace both the normal form and the outfit’s `look.power` through `createCharacter`. Decide which parts survive before building meshes. When a form replaces a body region, skip the original geometry at construction. Check for duplicate mouths, masks covering a second face, extra hands, human shoes under coils and old equipment inside the replacement.
- For animal hybrids, use `src/scene/characters/crew/lucci.js` as the quality reference. Compare `hybrids.js` for direct construction and `beasts.js` for full animals. Shape the rib cage, hips, stance, neck, jaw and limbs for the species. Follow the individual design when deciding whether wings replace arms or grow from the back. Fit fur patterns, scales and stripes to the actual surface. Preserve distinctive hair, clothes, markings and weapons where the form retains them.
- For a human torso on coils or a spider abdomen, retain the upper body and suppress legs, feet, hanging skirts and duplicate appendages. Check `animalBases` in `states.js` and the matching branch in `figure.js`. Measure from the intended ground plane once the original feet are gone. Check the waist join from behind.
- For hands, establish the wrist, palm, thumb and finger direction before adding detail. Check both sides in profile. Fit the grip to the handle and connect the wrist to the forearm. Check weight-bearing props against the ground, especially Bonney’s elder cane. Recheck enlarged hands on Gear 5 Giant.
- Use `emit` in `effects.js` for transient steam, flame and cloud trails. Keep physical anatomy and permanent costume shapes in the mesh. Anchor effects to the moving part, avoid a second baked copy, and inspect with effects disabled. Keep Conqueror’s Haki optional and gated by the character’s recorded ability. Verify switching to an ineligible character clears the effect.

## Character decisions

- **Zoro Asura** uses three complete upper bodies on one waist and stance. From above they form a triangle with one forward and two behind facing outward. Each has one head, two arms, two held swords and one mouth sword. Check the crossed front arms, all nine grips and blade clearance around the faces. Preserve this pose in the standard, Enies Lobby and Onigashima versions.
- **Robin Demonio** transforms the face, ears, eyes, torso, legs, hands, extra arms and outfit together. Carry the dark palette through the lower body and clothing details. Check the horns, wing membranes and hair in profile. Omit the sunglasses. Verify both standard and Onigashima variants and keep Gigante Fleur independent.
- **Chopper** needs one readable mouth per face. Inspect the muzzle and expression together across every Point. **Brook’s soul** and **General Franky** use independent silhouettes. Check them without the ordinary skeleton or human body underneath.
- **Bonney** needs distinct age, muscle mass and stance for each future. Compare the Nika version with Luffy’s Gear 5 hair, clouds and expression. For **Law’s Doc Q form**, change the body proportions and long hair together while preserving Law’s identifying features.

## Luffy

- Preserve the rounded crown, curved brim and fitted band in the shared `strawHat` builder. Check the worn hat and back-mounted versions in profile for floating cords or clipping.
- For Afro Luffy, integrate one continuous cap into the temple, forehead and nape hairline in `crew/portrait.js`. Suppress the ordinary spiky fringe, keep the eyebrows readable and inspect the glove against the hair. Review `look-afro` explicitly.

Look in `src/scene/characters/crew/` for `east-blue.js`, `gears.js`, `fourth.js`, `portrait.js` and `faces.js`. Giant also uses `../transform.js`. Preserve the under-eye scar, recognizable face, hat and convincing hand contacts. Check hat straps in profile and back views.

- Base holds the brim. Gear 2 crouches with flushed skin, grounded knuckles and rising steam. Gear 3 has one inflated armored fist with individually readable fingers.
- The user rejected a shared Gear 4 body with minor adjustments. Compare all three silhouettes together. Boundman (`g4`) has a broad exposed chest, curved Haki markings, a springy stance and massive punching arms. Stuffed Tankman (`tankman`) has a dominant spherical belly with dark flame-edged armor, small raised arms and tucked legs. Snakeman (`snakeman`) has a lean torso, red shorts, a long punch and a compact swept crown.
- **Snakeman hair was explicitly too long.** Keep the rear tips at the neck, clear of the shoulder blades and hat. Compare the [superseded long hair](snakeman-long.jpg) with the [shortened working baseline](snakeman-short.jpg). Preserve the distinct silhouette without restoring the tall fan. Scope hair edits to Snakeman unless asked otherwise.
- Gear 5 has a laughing face, white curls with depth, purple sash and raised knee. Giant uses a separate reaching pose and ship for scale. Nightmare uses blue skin, massive shoulders and a sword. Check that the scale reference is supported and the weapon meets the grip.

## Reproduce the review

From the repository root with Vite running, use fresh PASS values. Set ATLAS_URL if the port differs. FORMS=1 includes the base and ready power forms. It omits wardrobe combinations. Inspect those separately using their exact appearance keys in the viewers. FORMS=fourth is specific to Luffy.

```sh
FORMS=fourth PASS=fourth-body-01 node reference/tools/character-study.mjs Luffy
FORMS=fourth FACE=1 PASS=fourth-face-01 node reference/tools/character-study.mjs Luffy
npm run test:forms
npm run test:wardrobe
npm run test:characters
npm run test:sections
npm run test:lore
npm run build
npm run export:characters -- Luffy
npm run export:characters -- --forms Luffy
npm run export:characters -- --outfits Luffy Robin
```

For shared builders, enumerate affected names and keys before editing. Include awakened states, outfit combinations, miniature previews and one unaffected control. Compare front, three-quarter, profile and rear views. Add an overhead view for depth-dependent poses. Add regression checks in `tests/transformations.mjs` or `tests/wardrobe.mjs` for the expected anatomy, ground contact or attachment. A bounding box can pass while a second set of arms remains hidden.

Refresh affected gallery sheets using the key order in `models/previews/index.json`. Check the model gallery and reference viewer after switching back to base. Outfit GLBs go to `outfits/` under the cast folder.

Inspect the four views and face renders in `reference/.work/cast/<pass>/`. Preserve the prior comparison before refreshing local galleries. Base GLBs go to `models/` and variants to `forms/` under that cast folder. Update relevant local archives and verify their contents. Local HTML comparisons and ZIPs under `.work` are ignored and may be absent on another checkout. Report only checks and links actually verified.

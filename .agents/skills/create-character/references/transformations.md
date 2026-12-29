# Atlas character decisions and transformation workflow

## Continuing a batch

- The rebuilt Straw Hats set the quality target. Protect them when another crew is assigned. Prioritize Luffy's individual likeness and expressions when he is in scope. Use the existing face proportions guide and check profile, rear, and close views. A shared anatomy pass still leaves individual sculpting work.
- Check the current dispatch in `src/scene/characters/index.js` before scaffolding. Shanks, the captains, featured leads and the Straw Hats already have dedicated paths. The ten-member Straw Hat registry stays in canonical order. Check actual ownership even if a helper labels a character generic.
- For live review, keep Vite running on the active port (usually 4187). Open the character as work begins and open a **new tab** for the next character, preserving earlier previews. The temporary server started by the render helper stops after rendering. Use the reference entry ID for the link, including the animal prefix where applicable. For example, open `http://127.0.0.1:4187/reference/?form=snakeman#person-monkeydluffy`. The form query precedes the hash.
- Use `/reference/tools/cast-review.html` for the overall roster and `/reference/tools/transformations.html` to inspect ready, pending and unclassified entries. Read current counts from the project. Unclassified means review is outstanding. Check references before treating a combat move, possession or costume as a distinct transformation.

## Adding a form

Keep one canonical character and preserve `createCharacter(name)` as the base. Register a stable key in `src/data/transformations.js` only with a working renderer. Keep planned labels in pending studies and remove duplicates when a model ships. Verify `createCharacter(name,key)` dispatches correctly. Reuse an isolated fresh base for compatible changes. Build new anatomy when mass, limb layout or stance changes. Never mutate another instance or recolor every mesh sharing a material unintentionally.

Check the reference viewer and location modal. Switch from base to a variant, change the angle, return to base and navigate to a character without variants. Confirm the form picker clears and group navigation still works.

## Luffy

Look in `src/scene/characters/crew/` for `east-blue.js`, `gears.js`, `fourth.js`, `portrait.js` and `faces.js`. Giant also uses `../transform.js`. Preserve the under-eye scar, recognizable face, hat and convincing hand contacts. Check hat straps in profile and back views.

- Base holds the brim. Gear 2 crouches with flushed skin, grounded knuckles and rising steam. Gear 3 has one inflated armored fist with individually readable fingers.
- The user rejected a shared Gear 4 body with minor adjustments. Compare all three silhouettes together. Boundman (`g4`) has a broad exposed chest, curved Haki markings, a springy stance and massive punching arms. Stuffed Tankman (`tankman`) has a dominant spherical belly with dark flame-edged armor, small raised arms and tucked legs. Snakeman (`snakeman`) has a lean torso, red shorts, a long punch and a compact swept crown.
- **Snakeman hair was explicitly too long.** Keep the rear tips at the neck, clear of the shoulder blades and hat. Compare the [superseded long hair](snakeman-long.jpg) with the [shortened working baseline](snakeman-short.jpg). Preserve the distinct silhouette without restoring the tall fan. Scope hair edits to Snakeman unless asked otherwise.
- Gear 5 has a laughing face, white curls with depth, purple sash and raised knee. Giant uses a separate reaching pose and ship for scale. Nightmare uses blue skin, massive shoulders and a sword. Check that the scale reference is supported and the weapon meets the grip.

## Reproduce the review

From the repository root with Vite running, use fresh PASS values. Set ATLAS_URL if the port differs. FORMS=1 includes the base and all ready variants. FORMS=fourth is specific to Luffy.

```sh
FORMS=fourth PASS=fourth-body-01 node reference/tools/character-study.mjs Luffy
FORMS=fourth FACE=1 PASS=fourth-face-01 node reference/tools/character-study.mjs Luffy
node tests/transformations.mjs
npm run test:characters
npm run test:sections
npm run test:lore
npm run build
npm run export:characters -- Luffy
npm run export:characters -- --forms Luffy
```

Inspect the four views and face renders in `reference/.work/cast/<pass>/`. Preserve the prior comparison before refreshing local galleries. Base GLBs go to `models/` and variants to `forms/` under that cast folder. Update relevant local archives and verify their contents. Local HTML comparisons and ZIPs under `.work` are ignored and may be absent on another checkout. Report only checks and links actually verified.

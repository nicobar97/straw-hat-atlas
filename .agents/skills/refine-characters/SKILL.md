---
name: refine-characters
description: Refine static Three.js character models for Straw Hat Atlas. Use when improving the likeness, proportions, anime faces, poses, transformations, costumes or equipment of individual wiki characters or iterating through a crew in small batches. Compare multi-angle renders and verify the atlas viewers and GLB exports.
---

# Refine characters

## Atlas continuity

For new or revised models, read the [project decisions and live preview workflow](../create-character/references/transformations.md). For transformations, follow its form-specific rendering and export steps. Check existing builders before using a starter. Preserve the shortened Snakeman hair when revisiting Gear 4.

## Choose a batch

- Resolve aliases through `characterFor` in `src/data/lore-search.js`. For a crew or generation, read `src/data/character-groups.js`. Preserve canonical spellings and check for overlapping memberships. Take one to three characters at a time unless the user specifies another scope.
- Record the requested era, costume, expression, and features the user wants preserved. Use post-timeskip designs for the current Straw Hat figures by default. Keep other characters consistent with their appearances in the atlas.
- Check `reference/.work/cast/sources.json` and any crew reference folder. If missing, use supplied material or consult official character pages for full-body and face views. Index any local studies by name and source URL inside the ignored cast folder. Keep the public model independent of these images.

## Establish a baseline

Use the repository root and an active Vite server. Run `npm run dev` if needed. Set `ATLAS_URL` when using a different port. Give each pass a unique folder name to preserve comparisons.

```sh
PASS=duo-before node reference/tools/character-study.mjs Zoro Sanji
FACE=1 PASS=duo-faces-before node reference/tools/character-study.mjs Zoro Sanji
```

Open the four-angle JPEGs in `reference/.work/cast/<pass>/`. The face camera targets a group named `Portrait` or `Head`. For unusual head sizes or offsets adjust framing in the study tool. Compare front, three-quarter, profile and rear. Identify two or three visible discrepancies per figure.

## Sculpt and compare

For anatomy changes, apply the [body replacement and effects rules](../create-character/references/transformations.md#anatomy-and-effects) and check the recorded character decisions before changing a shared builder.

1. Follow `createCharacter` in `src/scene/characters/index.js`. Preserve the `designs.js` entry for roster and fallback data. Put bespoke crew builders in the appropriate module and register them by canonical name. Keep changes local unless the feedback concerns the whole cast.
2. Start with head-to-body ratio, shoulder width, hips, leg length, stance, and negative space around props. Work in Y-up with feet at zero and the face toward positive Z. The character’s left appears on the right in front view. Use `stance` for separate leg and torso proportions. Maintain uniform portrait scale and keep feet grounded.
3. Reuse `workshop` in `shapes.js` and the forms, sweeps, strips and limbs in `crew/sculpt.js`. Close or embed open tube ends. Align folds, layered clothing, hand contacts and scabbards in profile.
4. For human faces, measure downward from bare skull to chin. Start upper lids and ear tops near ½, the nose base and ear bottoms near ¾, and the mouth above the ⅞ guide. Use the character reference for exceptions. Open the [supplied drawings and approved Robin and Zoro comparison](../create-character/references/face-proportions.md) and open `/reference/tools/face-review.html` to check compatible heads in front and profile. Use `crew/faces.js` to project eyelids, pupils, brows, scars and lips onto the sculpted head. Match expression and hairline before small accessories. Keep pupils inside the whites and check for floating marks and clipping under the bangs. Preserve distinctive asymmetry.
5. Render a new pass after changes. Check the figure in the wiki and location modal at normal size and zoomed in. Inspect cel shading, silhouettes, side views, hidden gaps, and face readability. Iterate on visible problems. For shared changes compare characters outside the batch as well.

## Verify and deliver

```sh
npm run test:characters
npm run test:sections
npm run test:lore
npm run build
npm run export:characters -- Zoro Sanji
```

Use a full export and `node reference/tools/character-sheets.mjs` after shared geometry changes. Check for exporter warnings and reopen the saved previews. Keep local archives current if the batch was previously packaged. Include only generated models and renders. Link the finished views, state what changed, and describe remaining differences. These are static interpretations. The atlas shader runs in Three.js while GLBs use standard materials.

---
name: add-transformation
description: Add one or more selectable static Three.js transformations to a single Straw Hat Atlas character. Use for a named character’s new form, awakening, Gear, hybrid, or alternate combat state. For a full roster or crew sweep use add-all-transformations.
---

# Add a character transformation

Work from the atlas root. Read the [project decisions and transformation workflow](../create-character/references/transformations.md), including the Gear 4 silhouette and Snakeman hair guidance. Respect the requested era, spoilers and exclusions.

## Identify the form

Resolve aliases via `characterFor` in `src/data/lore-search.js`. Check the canonical name in `designs.js` and inspect `formsFor` and `pendingFor` in `src/data/transformations.js`. If already modeled, open it and refine in place when requested. Preserve stable keys and deep links. If only a character is specified, work through their confirmed missing forms. Distinguish the existing base appearance from other forms.

Check the local cast source index and relevant official references. Record the source, silhouette, expression, anatomy, markings and signature details for each variant. Keep uncertain forms pending for research. Avoid inventing a form to fill an empty list.

## Build and inspect

For hybrids, awakenings and full-body changes, follow the [anatomy and effects rules](../create-character/references/transformations.md#anatomy-and-effects). Check the same form through every compatible outfit path.

1. Keep Vite running. Open the base viewer in a fresh tab as work begins. Use `FORMS=1 PASS=marco-before-01 node reference/tools/character-study.mjs Marco` with the actual character and a unique pass name. Save full and face baselines.
2. Trace `createCharacter(name,form)` in `src/scene/characters/index.js`. Adapt a fresh base instance where anatomy allows. For full creature changes build on a clean group. Check special dispatch for Luffy, Sulong and dragon forms. Scope any reused key to its intended characters. Avoid recursive form loading and dispose of removed resources only when no remaining mesh uses them.
3. Build the pose and silhouette first. Use the rebuilt Straw Hats as a quality benchmark. Read the [face guide](../create-character/references/face-proportions.md) for human heads. Match the body, hair, outfit and equipment to the specific form. Keep each variant recognizable at thumbnail size and in profile. Check grip, ground contact and rear attachments.
4. Wire the renderer and register its stable key and readable label together in the catalog. Preserve other keys and pending entries. Check the matching pending label disappears and the base remains unchanged. A valid bounding box alone can hide a renderer that returned an unchanged base.
5. Open the new form in a separate tab using `/reference/?form=<key>#<entry-id>`. Get the actual ID from the reference entry or catalog. Inspect all four angles and the face, compare to the baseline, correct issues and rerender.

## Verify and deliver

Use the linked workflow's checks and export commands with the actual character. For full and close-up renders set `FORMS=1` and add `FACE=1` for the close-up pass. Run `node tests/transformations.mjs`, exercise both viewers, and verify switching forms, returning to base, changing angle and moving to another character. Add regression coverage for new dispatch behavior. Confirm each requested GLB was exported and reloaded. Report the forms, live links, artifacts, tests and remaining issues. In a roster run share the full regression suite across the batch.

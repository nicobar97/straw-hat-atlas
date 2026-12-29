---
name: create-character
description: Build a detailed static anime-style Three.js character for Straw Hat Atlas, especially a bespoke replacement for a generic wiki figure. Use for creating character transformations, characters from references, assigning a crew or generation one model at a time, or preparing a self-contained character task for another model. For small corrections to an existing bespoke figure, prefer refine-characters.
---

# Create one atlas character

Deliver a recognizable, orbitable figure through the existing atlas factory, with inspected renders and a verified GLB. The user’s requested character, era, pose, outfit and exclusions take priority. Work in the repository containing `src/scene/characters/`. The examples use Shanks. Substitute the actual assignment in every command.

**If asked only to prepare work for another model**, use [the delegation brief](references/delegation.md). Generate a ready-to-paste assignment with the read-only command below. Give its output to the worker. Leave the project source untouched.

```sh
node .agents/skills/create-character/scripts/character.mjs assign Shanks "Adult, one-armed design. Check the three scars across his left eye and the cloak in profile."
```

## Atlas continuity

For new or revised models, read the [project decisions and live preview workflow](references/transformations.md). For transformations, follow its form-specific rendering and export steps. Check existing builders before using a starter. Preserve the shortened Snakeman hair when revisiting Gear 4.

## 1. Identify the assignment

Run from the atlas root. Use a new shell variable assignment in each fresh terminal if necessary.

```sh
tool=.agents/skills/create-character/scripts/character.mjs
node "$tool" group "Red Hair Pirates"
node "$tool" brief "Shanks"
git status --short
```

- Skip `group` for one name. A crew, island or generation can overlap another. Deduplicate by canonical name. Keep a queue for the whole requested batch. Complete one character before moving to the next unless directed otherwise.
- **Generic** means a shared parametric model exists. Replace its geometry through a dedicated builder. Retain its design entry.
- **Already bespoke** means read the indicated builder and change it in place. Use the existing refinement workflow for a local fix. Skip `start`.
- **Unknown name, new wiki member or different registry layout** means read [integration](references/integration.md) before writing. Never guess a canonical key or silently add lore.
- Read a full-body reference and a face reference when available. Start with supplied images and the paths printed by `brief`. For missing evidence see [visual workflow](references/visual.md). Record the era, three identifying features, one asymmetry and the body proportions before sculpting. Mark uncertain choices.

## 2. Capture and start

```sh
tool=.agents/skills/create-character/scripts/character.mjs
node "$tool" render "Shanks" before-01
node "$tool" start "Shanks" human
```

Open the body and face JPEGs printed by `render`. Each render starts and stops its own local Vite server. Use a fresh pass name each time. Only run `start` for a generic figure that the user wants built. It writes one editable builder, registers it in `custom/index.js` and on first use adds the dispatch to `src/scene/characters/index.js`. It refuses an existing file or bespoke model. Review the diff. Start one worker per independent checkout if running concurrently.

Choose `human` for a biped or `creature` for a quadruped or unusual body. Omit the last argument to infer from the design. Both are neutral working studies. Edit the new **project file** printed by the tool. Leave the skill assets intact. Other crews stay outside the ten-member Straw Hat registry.

## 3. Build in visible passes

Read [sculpting recipes](references/sculpting.md) for the applicable body type and [visual checks](references/visual.md) for the target features. Use these milestones to avoid losing progress on a small context window.

1. **Silhouette.** Set ground contacts, body masses, body-to-head ratio, stance, limb lengths, head angle and major prop outline. Replace generic anatomy. Check the figure at thumbnail size.
2. **Identity.** For human heads, open [the face proportions guide](references/face-proportions.md), both supplied drawings and the approved Robin and Zoro comparison. Start upper lids near ½, the nose base near ¾ and the lip seam around 0.83 down from the bare crown. Match exceptions to the character. Build a distinctive jaw, eyes, brows, nose, mouth, ears and hairline or species-specific facial anatomy. Match the requested expression and side-specific marks. Check the profile and close-up.
3. **Costume and pose.** Fit garments, footwear and signature props in 3D. Align the grip and sleeve. Add seams, fasteners, emblems, and the rear details visible on rotation. Remove leftover starter parts.
4. **Review.** Compare views to the references. Correct the largest mismatch first, then render the changed figure again. Record a short checkpoint after each pass for a handoff or context reset.

After each meaningful pass run the following with a new pass name.

```sh
tool=.agents/skills/create-character/scripts/character.mjs
node "$tool" check "Shanks"
node "$tool" render "Shanks" pose-01
```

Check the actual images. A passing geometry test cannot tell whether a face resembles the subject. Without image access, provide the renders and explicitly mark visual review pending. Follow [verification and recovery](references/verification.md) for errors, quality criteria and final checks.

## 4. Deliver

After the visual review, remove the `ATLAS_STUDY` comment from the customized project builder. Run `node .agents/skills/create-character/scripts/character.mjs finish "Shanks"`. This checks the selected figure, runs the entire cast geometry suite and exports and reloads one GLB. Complete the browser and production checks in [verification](references/verification.md). For a batch, share those browser and build checks across the completed batch.

Report canonical name, chosen design, key changes, links to full and face renders and GLB, checks actually run, residual issues, and pending names if any. Describe the result as a static interpretation. The viewers apply cel shading and rim lines. Independent GLB viewers use standard materials.

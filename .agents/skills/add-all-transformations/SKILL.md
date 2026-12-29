---
name: add-all-transformations
description: Audit, add and verify transformations across all Straw Hat Atlas characters or a requested crew, faction or multi-character batch. Use for roster-wide coverage, finding missing forms and continuing a transformation backlog. For one character use add-transformation.
---

# Add transformations across the atlas

Work from the repository root. Read the [single-character workflow](../add-transformation/SKILL.md) and its linked project decisions. Apply it to each character without starting separate agents.

## Establish coverage

For shared anatomy fixes, inventory every renderer and key using the affected body parts. Include species-specific keys such as `anaconda`, `cobra`, `spider` and `gyuki` alongside `hybrid` and relevant awakenings. Apply the [anatomy and effects rules](../create-character/references/transformations.md#anatomy-and-effects) to each affected variant.

Run the read-only inventory. The default prints totals. Use JSON for the complete roster or a filtered queue.

```sh
tool=.agents/skills/add-all-transformations/scripts/inventory.mjs
node "$tool"
node "$tool" --pending
node "$tool" --unclassified
node "$tool" --json
```

Include the entire designs roster, including named animals. For a narrower request, resolve aliases, intersect with the requested groups in `src/data/character-groups.js`, and deduplicate by canonical name. Keep a character with pending forms in the queue even when some variants already exist.

## Work in resumable batches

- Check prior progress in `reference/.work/cast/transformation-review.json` if present. Maintain this local checkpoint by canonical name with sources, reviewed era, verified form keys, pending candidates, unresolved questions and render paths. Reconcile against current code each run. Record a sourced finding of no applicable forms separately from an unreviewed name. The inventory reads code only.
- Follow user priorities first. Otherwise start with confirmed pending forms, then review uncataloged entries and check cataloged characters for omissions. Verify sources for each candidate. Distinguish canon transformations, optional combat states and costumes. Document uncertain cases and proceed with the rest.
- Work in small batches of one to three related characters. Open the live transformation catalog and a fresh localhost preview tab when starting each new character. Preserve earlier tabs. Use the single-character workflow for modeling, comparison, corrections and export. Shared anatomy can accelerate a batch, but each form still needs its own likeness and visual review.
- After each batch run the transformation checks and inspect the new renders and GLBs. Test neighboring forms affected by shared code. Run the viewer, section, lore and build checks from the linked workflow. Update the checkpoint and rerun the inventory. Continue through the scope unless the user sets a batch limit or a concrete blocker remains.
- For a full release export all variants with `npm run export:characters -- --forms`. Verify expected filenames against the inventory and refresh relevant local archives. Report newly modeled forms separately from existing variants, pending work, unresolved candidates and reviewed characters without forms. Count coverage as complete only after every in-scope character has been reviewed and every confirmed requested form is implemented and verified.

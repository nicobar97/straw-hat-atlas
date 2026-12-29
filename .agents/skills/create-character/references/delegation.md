# Hand one character to a smaller model

Give the worker the same checkout including the repository skill, the relevant references or accessible source URLs, and the task below. Include the project’s tracked `reference/sources.json` and viewer assets for development browser checks. Private files under `reference/.work/` are ignored by Git. Check the recipient actually has them before relying on those paths. If the recipient cannot invoke skills automatically, instruct it to open `.agents/skills/create-character/SKILL.md` and follow its linked files as needed.

## Assignment template

Copy only this block and replace the bracketed fields. Include explicit constraints from the user. Leave unresolved visual choices to the worker with evidence or a stated approximation.

> Use $create-character in Straw Hat Atlas. Complete [canonical name] only, using [era, costume, pose, expression]. The current builder is [generic or path]. Study [reference files or URLs]. Preserve [approved features]. Prioritize [three observable recognition cues]. Check [specific side, profile or contact risk]. For a human-like head, open the proportion guide, both AnimeOutline studies and the approved Robin and Zoro comparison. Record any deliberate deviations from the grid. Keep unrelated characters, shared materials, wiki content and UI unchanged unless the assignment calls for a shared change. Save body and face studies before and after. Inspect the final front, three-quarter, profile and rear. Verify the GLB and run the skill’s tests. Return the changed paths, render and GLB paths, commands and results, assumptions and unresolved issues. If a check fails, diagnose and retry within scope. Say which checks remain unverified.

## Filled example

> Use $create-character to replace **Shanks** in the atlas. Model his adult, one-armed design in the black cloak, white open shirt, patterned cropped trousers and sandals. Use the local portrait printed by `brief Shanks` if present and verify the full outfit against a matching official reference. Give him a calm expression, parted red hair, light stubble and three scars across his anatomical left eye. In the front view the scars belong on screen right. Verify the missing left arm, sword position and cloak opening from the side. Preserve the existing Straw Hats, aliases and group data. Save before and after body and face studies, inspect them, run the skill checks and return the GLB and evidence. State any remaining mismatch.

## Coordinate a batch

1. Run `group` on each requested category or subgroup. Deal with overlapping names once. Keep distinct eras separate only when explicitly requested. There is one public figure per canonical key.
2. Assign one owner per character. Use sequential work in a shared checkout. For concurrent work use independent checkouts with current workspace files, dependencies and different Vite ports. Uncommitted builders or helpers need to travel with the checkout.
3. For integration, keep one dispatch branch and combine each named import and mapping in `custom/index.js`. Check the merge against every worker’s roster. Preserve other edits. Never swap in an entire worker registry over an updated one.
4. Keep a short record in the conversation or an ignored study folder. Record the canonical name, phase, builder, latest inspected JPEGs, biggest unresolved mismatch, next command and test status. Read that record before resuming.
5. After merging, repeat the all-cast, viewer and build checks. Re-export affected models from the final source. Flag skipped image review or a failed check individually.

## Reviewer decision

Accept when the main cues read without the label, profile and rear hold together, there is no generic fallback or starter residue, and the exported geometry was verified. For a revision, identify a view, visible defect, likely edit site, and comparison to repeat. For example, “In the right profile the iris floats ahead of the cheek. Project the iris through the face depth function in the character module and resend front and side close-ups.”

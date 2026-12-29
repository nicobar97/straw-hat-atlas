# Atlas integration and recovery

## Project boundary

- Work from the repository root with its locked dependencies. If dependencies are absent use the project’s normal package setup. Three.js, Vite and Playwright come from this checkout. `render` also needs Chromium. The viewer suites use Chromium and WebKit.
- `src/data/lore.js` supplies the cast through appearances and connections. `src/data/lore-search.js` maps aliases via `characterFor`. `src/scene/characters/designs.js` supplies a unique design string for each canonical key. Preserve the exact spelling including spaces, periods and Unicode punctuation.
- `src/data/character-groups.js` supplies overlapping categories and subgroups of people. Named animals use a species check in `reference/sections.js`. A creature body can still be a person in the wiki. Check the existing classification.
- `createCharacter(name)` returns a new Three.js Group per call. Preserve its name, generic fallback and disposal behavior. Both the wiki and location viewers and the Node exporter use this factory. Avoid DOM dependencies, network requests and randomness in builders. Use the provided workshop per figure for resource ownership.
- The exported keys and order of `crew/index.js` must exactly match `characterGroups.Pirates['Straw Hats']`. Keep that invariant. Use the separate custom registry created by the helper for other people or animals.

## Existing bespoke models

Read the registry first. For the Straw Hats, find the actual builder in `crew/east-blue.js`, `voyagers.js`, `doctor-musician.js` or `heavyweights.js`. Look at `crew/portrait.js` and `crew/faces.js` for face branching. A branch for one character may share the mouth, eye or hair implementation with others. Render affected neighbors when touching a shared helper. Avoid passing an unknown name to the existing crew portrait function. Its default branches assume specific characters.

## Name not found

First check aliases, spaces, punctuation and the actual wiki entries. Use a single quoted shell argument for names with spaces. If the user only requested an existing cast member, resolve the intended identity from the project or ask for the ambiguous name. Do not invent a lore entry.

Only for an explicitly requested new wiki member, establish a sourced appearance or connection, add the canonical name to the corresponding existing lore record and update its sources under the project’s established conventions. Use an alias only when it resolves uniquely. Add a unique design using a supported build or species and real palette keys. For people, add at least one valid subgroup with unique members. For animals, check the named animal classification. Review localized names and any localized content affected. Run the lore and section tests. Then run `brief`, inspect the fallback, and continue with `start`. If identity or placement cannot be established, leave the roster unchanged and report the missing evidence.

## When the helper refuses installation

Inspect changed files and the current factory before retrying. An existing builder needs an in-place edit. If another worker is registering a model, wait for that operation to finish and re-run `brief`. A leftover lock warrants checking for an active writer before clearing a confirmed stale lock. Do not automate a reset.

For a changed source layout, adapt to the existing project architecture. The following illustrates the current integration for one example. The helper normally performs it. Preserve all prior imports and mappings.

```js
// src/scene/characters/custom/index.js
import build_shanks from './shanks.js'
export const custom={
  "Shanks":build_shanks,
}
```

Copy the relevant asset from the skill into the matching module under `custom/` only if no such module exists. File names use the project's `normalize(canonicalName)`, which strips punctuation, spaces and Latin accents. Check collisions before writing. Retain the default export `function build(p,parts)`. In the factory import `{custom}` from `./custom/index.js`. Immediately after creating and naming the root, route the existing bespoke branch through the two registries.

```js
const buildCustom=crew[name]??custom[name]
if(buildCustom){
  const parts=workshop()
  buildCustom(parts(root),parts)
  return root
}
```

Leave generic dispatch below it. Re-run `brief`, `check`, the geometry test and browser tests. If the project has moved to different registries, use the direct project checks documented in verification and explain why the skill helper was bypassed.

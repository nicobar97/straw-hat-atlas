# Verification and recovery

## Local checks

`check` builds and disposes one model and prints its size, lowest point, head anchor height, mesh and triangle totals. It inspects transforms, attributes, normals and indices. For the custom registry it also compares a direct build with the factory output. Investigate strong changes in cost against similar figures. There is no universal triangle target. A visual judgment is still necessary.

`render` creates two four-view JPEGs under `reference/.work/cast/studies/<normalized-name>/<pass>/`. The two subfolders are `body` and `face`. The order is front, three-quarter, profile and rear. Read the actual images with an available image viewer. A missing head anchor can produce a second body study. Use a head group or inspect the live close-up. The helper uses this checkout's own temporary local Vite server and stops it after rendering. Pass names are unique per figure. Keep the baseline.

## Readiness checklist

- [ ] Assigned identity, era and costume match the evidence. Three character-specific cues are readable at normal size. Geometry changes extend beyond a palette swap.
- [ ] Body, head and hands are proportioned to the reference. Ground contact or deliberate suspension is credible. Silhouette and profile hold up together.
- [ ] Eyes, marks, mouth and hairline stay attached in oblique views. Side-specific details, limb count, equipment grips and garment backs make sense.
- [ ] The actual body and portrait renders were inspected. No loose study pieces or obvious holes remain. Any unresolved mismatch is documented.
- [ ] The correct model appears through `createCharacter`. Other roster entries, approved models, aliases and memberships remain intact.
- [ ] Only after those checks, remove the `ATLAS_STUDY` marker. A worker without image access should leave visual acceptance pending and can use the direct export command for a review copy.

## Commands to close the task

```sh
node .agents/skills/create-character/scripts/character.mjs finish "Shanks"
git diff --check
git status --short
```

`finish` requires a bespoke builder, runs `tests/characters.mjs`, then calls the project exporter for this name alone. It writes the named GLB in `reference/.work/cast/models/` and reloads it to compare bounds. Other generic figures may remain in the roster. A successful export checks geometry bounds, not likeness or identical rendering.

For the browser checks, reuse this repository's running Vite server or start `npm run dev` in another session. The default is `http://127.0.0.1:4187/`. When occupied by a different checkout, run `npm run dev -- --port 4191` on a free port and set `ATLAS_URL=http://127.0.0.1:4191/` in the test shell. Stop only servers started for this task.

```sh
npm run test:characters
npm run test:sections
npm run test:lore
npm run build
```

Also open the actual target in `/reference/#people` or the Animals section. Search the canonical name. Check front, side, rear and manual orbit. Open a relevant location's character viewer, search the same name, and check zoom and framing. The existing browser suites sample representative names. They do not prove a new model fits both stages. If visual or browser checks cannot run, report that gap.

Use `npm run export:characters -- "Shanks"` when exporting a review copy or using the direct project path. For a shared geometry change rebuild affected exports, compare unrelated figures and regenerate contact sheets with `node reference/tools/character-sheets.mjs`. Rebuild an existing requested package from the final verified outputs. Keep source research and temporary work out of deliverables.

## Recover by symptom

| Symptom | Action |
| --- | --- |
| Unknown name | Run `brief` with the canonical key and check aliases. See integration for an absent roster entry. |
| Existing file, registry error or syntax error | Inspect the live file and current diff. Continue the existing work. For a syntax error run `node --check path/to/module.js`. Do not reinitialize over edits. |
| No Chromium or WebKit | Use the project's installed Playwright CLI to install only the missing engines if permitted. Run geometry and export checks independently. |
| Empty or unchanged render | Verify the active checkout, pass path, WebGL support, browser errors and exact registered key. Make sure the factory selected the intended builder. |
| Nonfinite vertices or invalid normals | Check missing axes, zero-length rods, duplicate sweep points, mixed row sizes, out-of-range sampling and collapsed faces. Repair the geometry at its source. |
| Two identical assemblies | Compare the character with the neutral study and the other worker's module. Finish distinct silhouettes and landmarks. Avoid arbitrary offsets to evade the test. |
| Floating shirt motifs, scars or eyes | Derive their Z position from the same surface sampler. Retest the profile. |
| GLB differs from viewer | Inspect reload bounds and transformations. Custom shading only runs inside the atlas. Avoid camera-dependent geometry and unsupported material tricks. |
| Build or unrelated suite fails | Capture the exact failing command and first actionable error. Check whether it predates the work. Fix in-scope causes, retry and report remaining failures. Preserve other edits. |

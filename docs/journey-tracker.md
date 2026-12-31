# Journey Mode handoff

Saved 31 December 2026, Europe/Rome. The user confirmed the East Blue fix. The requested Fish-Man Island and Zou follow-up is complete. Resume the wider Journey Mode checklist only on a new request.

## Latest fixes and review links

- **East Blue** — `2245079` corrected globe proportions while preserving the original chart shoreline. The user confirmed the result.
- **Fish-Man Island** — [Dive from Sabaody](http://localhost:4187/?place=26&scene=dive) · [Enter the bubble](http://localhost:4187/?place=26&scene=sail) · [Arrive](http://localhost:4187/?place=27&scene=visit) · [Surface](http://localhost:4187/?place=27&scene=surface). The Sunny descends west of the cliffs, follows a submerged reef passage to the southern shore, crosses the chart seam under the Red Line and rises in open water on the New World side. The cutaway and berth are based on the atlas models. The source chart does not resolve an underwater channel at ship scale.
- **Zou** — [Sail from Dressrosa](http://localhost:4187/?place=29&scene=sail) · [Moor beside Zunesha](http://localhost:4187/?place=30&scene=visit) · [Leave for Totto Land](http://localhost:4187/?place=30&scene=sail). The Sunny ties up beside the western foreleg, facing the trunk. Its center is now 31.3 model units from Zunesha’s center, previously about 54.
- The passage, reef and shared moorings first landed in `3cac94f` alongside concurrent work. `9a2fbf0` aligned the two projections, ship motion and camera. `ebfb48b` cleared the inspection camera, lowered the Sunny to the waterline and enlarged the bubble to fit the full hull. Both vessels at each stop remain available for inspection.
- Verified with `npm run build` (includes typecheck), `test:travel`, `test:route-render`, `test:depth`, `test:seas`, `node tests/ships.mjs` and `node tests/harbor.mjs`. The build retains the Vite large-chunk warning. `tests/passages.mjs` samples both projections against the Red Line, the bubble, the trunk and all four legs. `tests/harbor.mjs` checks the moving hull and deck selection.
- Checked the live scenes on desktop Chromium and mobile WebKit, plus both inspection views and their Sunny deck links. Local captures are in `reference/.work/journey/` under `approach-before`, `approach2`, `approach3`, `arrivals-final` and `manual4`. No new full-voyage frame audit was run.

## Source and constraints

- Use [XADS181’s chapter 1150 chart](https://www.reddit.com/r/OnePiece/comments/1lr2aby/updated_one_piece_world_map_with_luffys_full_path/#lightbox) for geographic comparisons. The private 4096 × 2085 download is in `reference/.work/maps/xads181-ch1150.jpg`. Braces in the artwork indicate speculation.
- Use real Three.js geography and models in both views. Keep the voyage's 35 numbered stops, aliases, saved bookmarks and spoiler controls intact. The stylized projection, model footprints and level of detail differ from the illustration.
- Keep major changes in separate commits. Other sessions are editing models, previews, shaders and UI in this checkout. Inspect the worktree and staged diff before committing. Never stage everything together.
- Existing development site at [localhost:4187](http://localhost:4187/). The optional test server at 4287 disables hot reload. Start it with `node reference/.work/journey/test-server.mjs` if needed.

## Completed milestones

| Commits | Changes |
| --- | --- |
| `72344dd` | Reverse Mountain channel course, pitch and water flow, Water 7 railway and Rocketman |
| `3ed14b5`, `75ec39e` | Raised terrain and settlements in the Blues, Grand Line, Florian Triangle, Tarai Current and Totto Land |
| `2f800b7`, `a29efed`, `6659ecd` | Encounter forms, Red Roc, Corrida Colosseum, Wano districts and Ace’s sacrifice |
| `33abc5d` | Replay controls, scene links and spoiler-aware scene picker |
| `2b22099`, `aa5a0e3`, `dc91480`, `b0f2ce4`, `51cf240`, `b6e1d66`, `683ea62` | Story events and animated passages from the East Blue through Elbaf |
| `e2ea0cb`, `72c4cd8` | Landmark navigation and cameras, Alabasta, Water 7, Shift Station, Elbaf. 188 searchable landmarks including Blue Station and Yuba |
| `5c351a1` | Fight equipment, era-correct outfits, disarm, iron net, mirror, bubble, Tekkai and paw poses |

The original simulation covered 139 scenes and 43 fights. The new timeline has 200 scenes and 46 fights. There are 24 alternate defender appearances and 22 encounters using the normal body with encounter-specific costume, staging or reaction. A normal body is intentional where the fighter is human at impact.

## Verified before the pause

- Passed playback across 35 stops and 46 fights, including a clean staged snapshot. The travel and route-render suites passed after the fight changes. The move suite checked 302 moves and 451 outfit pairings.
- The motion suite passed in Chromium and WebKit, including reduced motion. Directory and landmark tests passed before Blue Station and Yuba were added. Recheck these after final changes.
- Reviewed 92 fight stills, targeted follow-up frames, model front, back, overhead and lightweight previews, and sample landmark cameras. The final comprehensive rerender remains outstanding.
- The miniature vertex stride fix in `src/scene/characters/crew/kuma.js` is saved in `3cac94f` with the concurrent character work. The two paw scenes use a separate warlord pose.

## Next run

- [ ] Finish localization. `reference/.work/journey/partial-labels.json` holds 132 missing English labels and draft rows 0–67 in Italian, French, Spanish, German and Japanese. Finish 68–131, verify consistency with the atlas names, add the landmark text and connect the rows to `src/i18n/messages.js`. No translations were applied yet.
- [ ] Link Blue Station to the rail scene, check the remaining district cameras including Kibi, and review small islands and Totto Land against the chart. Use built scenery and consistent scale. Avoid decorative green patches.
- [ ] Rerun the affected suites. The last batch was stopped during `test:journey`. Recheck `build`, `typecheck`, `npm test`, `test:depth`, `test:seas`, `test:motion`, `test:catalog`, `test:journey`, `test:directory`, `test:travel`, `test:route-render`, `test:models`, `test:language`, `test:lore`, `test:wildlife`, `test:forms`, `test:animations`, `test:wardrobe`, `test:characters` and `test:haki`. Browser tests accept `ATLAS_URL=http://127.0.0.1:4287/`.
- [ ] Orbit key locations in the live atlas, check the detail transition both ways, and record catalog notes for 8, 13, 17, 29, 32 and 34 once verified.
- [ ] Run `node reference/.work/journey/simulate.mjs 4287 implemented` with both arguments. Keep `original/` intact. Expect 1,200 frames at 18%, 50% and 82% in the globe and overhead views. Inspect the output and errors, then update the private HTML comparison report. Keep downloaded art out of public assets.
- [ ] The working materials live under `reference/.work/journey/` in this checkout. See `report.mjs`, `report.html`, `inspection.mjs`, `focus.mjs`, `shots.mjs`, `grid.mjs`, `original/results.json` and the previous `reference/.work/Journey-Audit.html`. This folder is ignored by Git.

## Quick review links

[Reverse Mountain](http://localhost:4187/?place=8&scene=current) · [Rocketman](http://localhost:4187/?place=17&scene=sail) · [Florian Triangle](http://localhost:4187/?landmark=florian-triangle) · [Marineford](http://localhost:4187/?place=24&scene=ace) · [Corrida](http://localhost:4187/?place=29&scene=corrida) · [Red Roc](http://localhost:4187/?place=32&scene=redroc)

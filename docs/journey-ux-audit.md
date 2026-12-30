# Straw Hat Atlas • Retracing the voyage

Browser audit · 29 December 2026 · Local development build · English

**Give the reader control of the pace.** The most prominent action starts a timed tour. The action that lets someone read from the beginning is hidden in the name of the village. Make “Start at Foosha Village” the first invitation, then let each arrival answer three questions. Where did we come from? What changed here? Where do we sail next?

Keep the illustrated globe, miniature islands, ship, current-stop counter and serif place names. The strongest moment in the test was seeing Shells Town in its geographic context and learning that Zoro joins. Make that connection easier to see before asking someone to manipulate another 3D view.

[Desktop opening](journey-audit/1.jpg) · [Phone opening](journey-audit/2.jpg) · [Desktop arrival](journey-audit/3.jpg) · [Autoplay](journey-audit/6.jpg)

## What I tested

I used Playwright to operate Chromium at 1366 × 800 and a touch-enabled 390 × 844 viewport. I opened the current stop, stepped forward, ran Play, inspected the map and opened the log. I also used the 2D fallback with WebGL disabled at 375 × 740 with reduced motion for the Water 7 route, story, search, reload and end-of-route checks. I checked dismissing autoplay and measured controls at 390 × 844. These are emulated viewports. No physical phone, screen reader, user study or production performance measurements were involved. I sampled the route, not every story.

## First release — fix the journey

| Priority | Observed behavior and reproduction | Change and acceptance check |
| --- | --- | --- |
| P0 | Open `/?place=17`, advance twice through Enies Lobby to [Back to Water 7](journey-audit/8.jpg). The player reads 20/35 but the URL still says 17. Reload opens the first visit, 18/35. | Keep the zero-based public IDs. Update the URL on selection, using replace for timed steps to avoid filling history. Reload and copy the link at stop 20. Both must open the return visit with the Sunny. Check Back after a deliberate jump. |
| P0 | At Foosha the story describes a tiny boat. [Orange Town during Play](journey-audit/6.jpg) already names Going Merry and shows the crew aboard. The atlas itself places the gift at Syrup Village, stop 05. | Define the vessel at departure from each stop. Use an early boat or a neutral crew emblem for 01–04. Introduce Merry at 05 and Sunny at 20. Check the dock, map, preview, sources and manifest together. Update the existing test that expects Merry at stop 01. Audit separated-crew legs before implying everyone sailed together. |
| P1 | Press Play, close the panel with × and wait. The panel hides, Play stays in the Pause state, then Shells Town reopens it. Escape already pauses. The timer advances every 7.2 seconds. | Make × and Escape pause consistently. Offer a separate “Watch route” option for continuous sailing with a compact caption. Pause when reading or interacting and resume only on request. After dismissal wait 15 seconds and verify the stop and closed panel stay put. |
| P1 | Choose Elbaf in the log. The button still says “Play journey”. Pressing it jumps to [Foosha at 01/35](journey-audit/11.jpg) and starts the timer. | Give 35/35 a final state with “Latest mapped stop”, “Review journey” and an explicit “Replay from Foosha”. Preserve the last stop until a choice is made. |
| P1 | Selecting any route result also changes the saved journey position. Search is useful for looking ahead, but the site treats a detour as progress. | Keep a reading bookmark separate from the island being inspected. From Shells Town, inspect Wano and return via “Resume at Shells Town”. Provide “Continue from here” for intentional jumps. Make this work across reloads and trips to References. |

## Second release — make the sequence legible

### Start and continue

- **First visit.** Keep the globe visible. Turn the current stop name into a clearly labeled action, “Start at Foosha Village”. Place “Watch route” and “Journey log” alongside it. The ship gets a visible “Crew” label. Skip a tutorial overlay.
- **Returning visit.** Show “Continue at Shells Town” with 02/35 and East Blue. The counter indicates position, never how many stops someone has read.
- **During reading.** Use a persistent next destination, such as “Next · Orange Town”, plus Previous. Keep arrow shortcuts. Preserve Story when stepping from Story and reset its scroll to the new heading. Today each selection recreates Overview.
- **At sea.** Give the previous leg a subdued solid trail, the active leg a gold line with a directional arrow, and upcoming legs thin muted dashes. The current gold dashes give distant legs similar weight. Retain the selected halo and add a numbered marker. With reduced motion, show the same endpoints immediately. Keep full-world exploration available.
- **At arrival.** Add a one-line change drawn from the existing story and crew data. Examples include “Zoro joins · 2 aboard” and “Franky joins · First voyage on the Sunny”. Link to the manifest for detail. Separate events at the island from who is aboard on departure.
- **For first-time readers.** [Story](journey-audit/9.jpg) warns about spoilers after [Overview](journey-audit/8.jpg) has already revealed Franky's arrival and the new ship. Show the chapter range before the reveal. Offer an optional “Hide events beyond my stop” setting covering summaries, crew milestones, map labels and search previews. Keep unrestricted browsing available.

### Journey log and search

[Current mobile log](journey-audit/5.jpg) · [Search for Water 7](journey-audit/10.jpg)

The first eight log rows repeat “East Blue” and the same pin eight times. Group consecutive stops under one sticky sea heading and connect the numbers with a fine vertical line. Keep the current row centered on open. Distinguish the saved bookmark from a temporary selection with a labeled icon. Preserve all 35 entries and give repeat visits their own numbers.

Search for “Water 7” returns Water 7, Back to Water 7 and Enies Lobby with the same “Paradise” subtitle. Use “18 · First visit”, “20 · Return” and “19 · Related stop”. Show direct matches first. Change “Search locations” to “Search islands, people or events” where space permits. The search field already supports this broader scope.

## Component and visual changes

![Foosha on a phone, with the story cut off below the preview](journey-audit/4.jpg)

| Component | What feels off | Proposed treatment |
| --- | --- | --- |
| Mobile stop sheet | At 390 × 844 the card starts around y=312 and ends at y=715. The title, tabs, miniature and gold Zoom button leave about one line of story visible. The map label is partly behind the sheet. | Dock the sheet directly above the player. Start with region, name, summary and next action. Offer a compact map view and an expanded reading view with a labeled expand button. Frame the selected marker and label inside the remaining map area. |
| Desktop stop card | The map, panel and dock all repeat Shells Town. “Zoom to location” is gold even when already centered there. | Keep the map label and panel heading. Let the dock give the next destination. Use gold for advancing, turquoise for selected tools and a quieter outlined action for “Center map”. Preserve the existing Newsreader and DM Sans pairing. |
| Model viewer | “Explore in 3D” enlarges a model while “Zoom to location” moves the map. Play adds a ship toggle, Travel summary and a third row of controls above the story. “Orange Town ↔ Going Merry · 3” leaves the count unexplained. | Move the preview below the story lead. Use “Island” and “Ship · 3 aboard” as a segmented selector. Put “Enlarge model” inside the preview and “Crew & ship” next to the count. Keep the same structure before and after Play. |
| Header and map labels | In the [Orange Town view](journey-audit/6.jpg), Germa Kingdom collides with Atlas. Labels at the edge of the panel are cut mid-word. | Reserve exclusion rectangles for the masthead, sheet, player and map tools. Fade lower-priority labels before they intersect. Use a subtle navy gradient behind navigation when terrain passes beneath. Prioritize current, previous and next labels. |
| Player | At 390 px, Previous and Next measured 32 × 42 CSS px, Play 38 × 38, and List 32 × 32. The ship looks ornamental. | Use the project's 44 px touch token for hit areas. Keep icons visually small. Use two rows on narrow screens with progress and crew above navigation. Allow long names to wrap. Test at 320 px and in Italian. |
| 2D fallback | With WebGL disabled the [map](journey-audit/8.jpg) shows tiny dots, gaps in the route and a disabled globe. The first message asks the reader to enable WebGL. | Draw labeled route nodes and direction markers without 3D. Put the story first. Explain unavailable 3D once near the disabled control. Every stop should remain identifiable and reachable. |

### Suggested phone layout at stop 02

```text
             [Map with 01 → 02 → 03]

 EAST BLUE                         02 / 35
 Shells Town                           ×
 Luffy frees Zoro from the Marine yard.
 Zoro joins · 2 aboard             Crew ›
 Story & characters            Island 3D

 [Previous]          [Next · Orange Town →]
 [Journey log]                [Watch route]
```

This is a hierarchy sketch. Use existing story translations for final copy. In spoiler-safe mode replace the event lines with the chapter range and a reveal action.

## Implementation and verification

1. Start with route selection, URL, bookmark and playback in `src/main.js` and dismissal in `src/features/atlas/panel.js`. Add regressions for both Water 7 visits, manual versus timed navigation, dismissal and replay.
2. Align `src/data/crew.js`, `src/data/places.js`, `src/scene/voyage.js` and `tests/travel.mjs` on vessel milestones. Reuse that data for the stop card and manifest.
3. Reorder `src/features/atlas/location.js`, the player in `index.html` and the results in `src/features/atlas/directory.js`. Use the shared tokens in `src/ui/base.css`. Check keyboard focus, touch, long translations and reduced motion.
4. Retest the full task with a new reader. Ask them to start at Foosha, identify who joins at Shells Town, find the second Water 7 visit, inspect another island and return to their place. Record wrong turns, unexpected advances and whether they can name the next destination without opening the log.

### Automated checks

Both `npm run test:navigation` and `npm run test:travel` passed on an isolated Vite server with file watching and hot reload disabled. Navigation and travel browser checks passed in Chromium and WebKit. The first runs against the active development server lost a page context and a travel control detached. Those failures did not reproduce in isolation. The existing suites cover cross-page navigation and crew interactions but still allow the journey issues above.

## Implementation follow-up

The screenshots above document the original experience. Compare the updated [start](journey-audit/updated-1.jpg), [desktop arrival](journey-audit/updated-2.jpg), [mobile stop](journey-audit/updated-3.jpg), [grouped log](journey-audit/updated-4.jpg) and [return to Water 7](journey-audit/updated-5.jpg) from the local production preview.

- Selecting a stop in the log, advancing or starting playback updates the bookmark. Map and search detours retain it until “Continue from here”. Reopening the URL selects the exact visit.
- The route highlights the next leg. The crew emblem represents the early small boat. Stops 23–26 flag the separated crew and retain the atlas vessel as a reference.
- “Hide future stops” in Layers limits labels, the log and search to revealed route stops, hides unrelated islands from the index and replaces autoplay with manual chapter reveals. It does not remove 3D terrain or censor the independent References and Models sections. See the [companion audit](references-models-audit.md).
- Run `npm run test:journey` with the local server running for the new regression checks.

## Playback audit

The old [desktop](journey-audit/autoplay-desktop.jpg) and [phone](journey-audit/autoplay-mobile.jpg) views zoomed into every island. Watch route tracks the ship at close range on both the globe and the chart. The departure and arrival islands use detailed terrain. The camera widens once for each group of consecutive story events and returns to sailing distance before departure. Pause keeps the current scene and elapsed time. Manual navigation leaves playback. With world animation disabled, each scene holds at its midpoint.

The [timeline](../src/data/playback.js) covers 35 visits and 34 crossings. A full run takes about 6 minutes 50 seconds. Arrival, fight, departure and crossing share a clock so a fight cannot be cut short by an independent navigation timer.

| Sequence | What to check |
| --- | --- |
| Syrup Village through Skypiea | Merry launches, the storm clears Loguetown, the route crosses Reverse Mountain, and the Knock Up Stream and balloon carry the ship up and down. |
| Water 7 through Thriller Bark | The [Usopp duel](https://www.grandlinearchives.com/foreshadowing/usopp-quits-the-crew-and-challenges-luffy-to-a-duel-for-the-going-merry) precedes Rocketman. Merry sails back from Enies Lobby and burns without the crew. Sunny launches on the second Water 7 visit and uses Coup de Burst. |
| Sabaody through Rusukaina | [Kuma separates the crew](https://onepiecewiki.org/chapters/one-piece-513) from Zoro to Luffy. The journey continues with Luffy, Marine vessels, the Polar Tang and the Perfume Yuda. The [Hannyabal](https://www.grandlinearchives.com/characters/hannyabal) and [Garp](https://onepiecewiki.org/chapters/one-piece-571) encounters are brief clashes. |
| Return to Sabaody through Elbaf | Reunite the crew, dive in the coated Sunny, surface, escape Whole Cake, descend Wano’s falls and escape Egghead. Burst effects only play on forward departures from Back to Water 7, Whole Cake and Egghead. |

The 43 fight scenes span 27 stops. Of these scenes, 24 use existing gallery techniques or forms. The remaining 19 use staged strikes with the available outfits. PX-5 uses Kuma’s model. Encounters can show a decisive hit without implying a knockout. The Island of Rare Animals, Loguetown, Reverse Mountain, Twin Cape, the return to Water 7, Rusukaina, Zou and Elbaf have no combat vignette.

### Environment scenes

Ships and Rocketman use 40% of their original playback scale. The camera keeps the same scale during crossings. The [environment renderer](../src/scene/route-environment.js) builds a temporary copy of each affected island. This keeps scene changes local to playback and allows replay from any stop.

| Stops | Changes during playback |
| --- | --- |
| Drum, Alabasta, Skypiea | Pink snow, the return of rain and the dispersal of the Raigo. |
| Water 7, Enies Lobby, Thriller Bark | Aqua Laguna, Buster Call shelling and the return of the shadows at dawn. |
| Marineford | Kuzan freezes the waves before the bridge clash. Whitebeard’s quake opens a gap through the island. |
| Punk Hazard | A flashback to [the admirals’ duel during the timeskip](https://thelibraryofohara.com/the-one-piece-timeline/) raises ice and volcanic terrain on opposite shores. The Straw Hats arrive after the duel. |
| Dressrosa, Zou, Whole Cake | The Birdcage contracts and falls across two scenes. Zunesha showers Zou. Big Mom rides a wave. |
| Wano | [The sky splits](https://oneplacethreads.com/list-of-chapters/chapter-1026/) above Luffy and Kaido. |
| Egghead | Five separate forms appear. Mars leaves first. The Sunny launches before [Emet releases the stored Haki](https://onepiecewiki.org/chapters/one-piece-1122). Warcury, Nusjuro and Ju Peter disappear, leaving Saturn in human form. |

Run `npm run test:route-render` against the Vite development server to compile the shaders and sample each environment at three times in WebKit. Set `ATLAS_CAPTURE` to an existing directory to save midpoint previews.

Run `node tests/playback.mjs` to sample every scene and verify the ship and crew are restored. With the local server running, `npm run test:journey` checks the camera and pause behavior and `npm run test:travel` includes the voyage and crew checks.

### Playback performance

Run `node tests/playback-performance.mjs` with Vite running, or set `ATLAS_URL` to a production preview. The check starts at Arlong Park with a 1408 × 838 viewport and 2× device scale. On macOS, Chromium uses Metal so the test avoids comparing software rasterization to hardware WebKit. It reports intervals between submitted WebGL frames. This does not measure when a physical iPad displays them.

During playback the story preview is deferred until pause. Map crew use miniature geometry and fighters group rigid costume pieces by material within each joint. The 3D map and foreground keep a fixed pixel ratio of up to 2× with a 6,291,456-pixel ceiling for larger displays. This covers the full Retina iPad Pro screen in both orientations. Busy frames can be skipped without reducing the drawing buffer.

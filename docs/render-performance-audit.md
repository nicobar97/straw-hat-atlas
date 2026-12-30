# Atlas rendering audit · 30 December 2026

## What changed during ordinary map use

The local globe was skipping drag frames while waiting for WebGL to confirm the previous draw. The deployed version only waited for that signal during ambient updates. A signal arriving just after the next refresh could therefore cost a full refresh on every other drag frame. This happened even with playback off.

I downloaded the production bundles from https://straw-hat-atlas.vercel.app/ and compared them with a clean production build of [commit 97e36a6](https://github.com/nicobar97/straw-hat-atlas/commit/97e36a6745388b41daa2168d3c72c595bf71a785), tagged `performance-baseline-97e36a6`. The files main-DYIrdnk1.js, render-Bcf-cuO9.js and tide-DW8q4jHv.js matched byte for byte. The navigation bundle referenced a different gallery filename. I used that commit as the source baseline for the globe.

| Code | Effect |
| --- | --- |
| src/main.ts and src/scene/world.js | Local drag and glide started checking the newest GPU completion signal. The fix allows two draws in flight for continuous interaction and playback. Ambient updates still wait for the newest draw. |
| src/scene/world.js | The local Retina buffer processes about 60% more pixels at the tested viewport. Reducing the buffer alone did not recover the lost frames. The fix retains 2× density. |
| src/scene/ocean.js, ridge.js and voyage.js | Lower mesh subdivisions and simplified onboard figures reduced ordinary globe geometry. The sampled workload fell from about 1.28 million to 609 thousand triangles with similar draw counts. |
| src/scene/route-stage.js and world.js | The stage only draws during playback. Its construction now waits until first use. In sailing mode the ship and tracked islands add work. Fight and environmental effects only draw for active events. |
| src/main.ts | Playback previously advanced between stops on a timer. Continuous tracking now updates the camera throughout travel. I lowered the playback cutoff from 15 to 11 ms to accept slightly early callbacks at 60 Hz. |

## Matched drag comparison

I served production builds from the same Mac over the LAN and ran desktop Playwright WebKit at 1408 × 838 CSS pixels, device scale 2, at Arlong Park. Each drag followed a sinusoidal path for 3.2 seconds. I counted WebGL submissions using the globe's fence after each draw. These are single-run observations, not physical iPad display FPS. Ambient draws can also count as submissions.

| Build | Buffer | Closed panel draws/s | 95th percentile draw gap | Open panel draws/s |
| --- | --- | ---: | ---: | ---: |
| Deployed code | 2226 × 1325 | 82.1 | 28 ms | 51.8 |
| Local before fix | 2816 × 1676 | 53.1 | 35 ms | 56.7 |
| Local with only the old pixel budget | 2226 × 1325 | 53.0 | 35 ms | 57.8 |
| Local after fix | 2816 × 1676 | 77.1 | 29 ms | 69.8 |

With the panel closed, the local build saw 73 pending completion checks before the fix and zero after. The browser supplied 76.3 and 77.1 callbacks per second respectively. The earlier unpaced drag comparison was misleading because the local run submitted only 7–8 frames while the deployed build submitted 74. Finishing the input sequence sooner did not establish smoother animation.

## Stress test and remaining limits

At roughly 60 callbacks/s over loopback, I artificially delayed WebGL completion reporting until at least 21 ms after submission. The deployed code submitted 60 draws/s, the previous local build 30.2 and the fix 59.5. This isolates the scheduling problem. At higher callback rates two frames can still be outstanding after 21 ms. A separate LAN run with that synthetic delay submitted 43.5 draws/s at 72.5 callbacks/s.

Playback checks covered 35 stops and 43 fights. At 2816 × 1676 the sampled fight intervals had a median of 17 ms and a 95th percentile of 24 ms on desktop WebKit. The worst gap was 214 ms on WebKit and 92 ms on Chromium. Fight transitions still warrant profiling. The sailing sample had only 11 intervals. Physical iPad frame presentation, thermal load and ProMotion behavior remain unmeasured.

## Repeating the checks

Set ATLAS_URL to the production build under test. Run each build under the same network and browser conditions. The pacing script prints the ordinary drag followed by the synthetic delay test. It checks that rendering occurs without page errors and reports timings without enforcing a hardware-specific threshold.

    export ATLAS_URL=http://127.0.0.1:4173/
    node tests/globe-rotation.mjs
    node tests/globe-pacing.mjs
    node tests/playback-performance.mjs
    node tests/playback.mjs

## Mac Safari follow-up · 30 December 2026

A temporary local page ran the built app in Safari 27.0.1 on macOS 27.0.1, with a 1440 × 916 viewport and a 2880 × 1832 drawing buffer. The comparison used headless Chromium with Metal at the same size. This is separate from the earlier Playwright WebKit test. I timed the GPU submissions in JavaScript. Neither method measures frames presented by the display.

| Test | Safari before | Safari after | Chromium after |
| --- | ---: | ---: | ---: |
| Globe with Egghead panel, draws/s | 28 | 59 | 60 |
| Egghead close-up, draws/s | 27 | 60 | 60 |
| Globe at rest, draws/s | 27 | 60 | 60 |
| Close-up draw interval, 95th percentile | 50 ms | 18 ms | 17.5 ms |
| Entry, longest interval on repeat run | 77 ms | 52 ms | 34 ms |
| Exit, longest interval on repeat run | 52 ms | 26 ms | 22 ms |

The ambient rows cover 2.4 seconds each. Entry covers a 2.4-second window including the settled view. In earlier runs the first entry stalled for 1,312 ms in Safari and 841 ms in Chromium. I did not purge system shader caches between runs, so these first-use numbers cannot be compared directly to warm results. Even with the changes, the Egghead playback sample had a 94 ms maximum interval in Safari and 96 ms in Chromium.

### Why these changes

- The old 30 Hz timer sometimes waited three refreshes. It also advanced the ocean and character clocks at half speed in frame count during a smooth camera drag. The updated clock advances each refresh and targets 60 ambient draws per second when capacity permits. A moving camera owns its own draw. More idle GPU work may increase energy use. Reduced motion and hidden tabs still suspend ambient animation.
- In Safari a 2.7-second scripted drag already submitted about 60 draws/s. The zero-timeout GPU checks took at most 1 ms in that sample. Bypassing the checks or hiding backdrop blur did not improve it. Native trackpad input and high-refresh presentation were not measured.
- Several shader log checks cost 6–7 ms each on one zoom frame. The globe now prepares the fog and shadow variants after its first paint where parallel compilation is supported. Safari reported support on the test Mac. Development keeps shader diagnostics. Production skips debug log queries, though required program lookups can still block. See [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html) and [MDN on parallel shader compilation](https://developer.mozilla.org/en-US/docs/Web/API/KHR_parallel_shader_compile).
- The atlas entry now [preloads its static modules](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/modulepreload). The first globe draw precedes ship construction and linked previews. The controls become interactive once the visit finishes initializing. On a saved Egghead visit the DOMContentLoaded-to-first-submission gap was 883 ms before and 573 ms after in separate local Safari samples. This is a startup milestone, not time to full interactivity. The earlier sample used a separately instrumented build with a different bundle layout.
- Rendering density, world geometry, antialiasing, shadows, water and cast remain enabled at the previous settings.

Run tests/atlas-startup.mjs, tests/globe-pacing.mjs, tests/island-zoom.mjs and tests/depth.cjs against a local production build with ATLAS_URL. Use one graphics benchmark at a time. For native Safari presentation and energy profiling, use the [Web Inspector Timelines tab](https://webkit.org/web-inspector/timelines-tab/).

# References and Models • UI and UX audit

29 December 2026 · Local production preview · Playwright WebKit · 1366 × 844 and 390 × 844 · English, reduced motion

**The first improvement should be keeping the selected story moment intact across sections.** I could open Water 7’s second visit in the atlas and return to the correct article. When I followed an Enies Lobby appearance through Models to Luffy’s profile, the form survived but “Open atlas” pointed to Foosha Village. Give each link a destination the reader can predict.

I searched Places, switched visits, followed the Atlas link and returned, tried a query with no results, compared default and compact grids, filtered transformed outfits, opened Gear 3, followed its reference and used browser Back. I also compared development and production. The screenshots below use production, where private study images are excluded. The tests sampled specific entries and emulated phone dimensions. Page height measures scroll distance, not speed or memory.

## Prioritized changes

| Priority | UX change | UI change | Retest |
|---|---|---|---|
| P1 | Carry the selected arc into the profile and map. | Name the destination on every contextual link. | Enies Lobby Gear 3 → profile → stop 19. Back restores Gear 3 and the nine matches. |
| P1 | Extend the atlas spoiler preference to both sections. | Put chapter and visit context before revealing the event, stats or later forms. | A reader at Shells Town can open a profile without seeing later powers or bounties. |
| P1 | Separate active search results from the last article. | Show a result panel with direct and related matches, a clear action and a true empty state. | Search Water 7 from Foosha, clear, enter nonsense, then recover with touch and keyboard. |
| P1 | Make grouped browsing the first view of Models. | One portrait per character, name and appearance count. Expand only the group requested. | Zoro is reachable in the first phone viewport. Direct appearance links and targeted search still show the exact match. |
| P2 | Reduce the work required to read a stop or compare forms on mobile. | Collapse inactive filters and give each set of arrows a visible scope. | At 390 px the first story sentence or chosen form is visible without scrolling past the full index. |

## References

**Keep the visit selector.** The [desktop return visit](catalog-audit/1366-return.jpg) pairs the article with a miniature, identifies chapters 431–441 and distinguishes stops 18 and 20. The “Open atlas” link correctly carried `?place=19`, the zero-based ID for stop 20. Retain the numbered visit labels and reuse them in search results.

### Finding a place

- [Phone search](catalog-audit/390-results.jpg) and [desktop search](catalog-audit/1366-results.jpg) show two results for Water 7. Enies Lobby has no explanation for its inclusion. The large Foosha title and Open atlas action remain active beneath the results. Label Enies Lobby “Related” and give Water 7 separate first and return links. While typing, show the query and result count together. Label the existing article “Currently reading” until a result is selected.
- [No matches](catalog-audit/390-none.jpg) leaves Water 7, its visit controls, the map link and “Full list” beneath “0 locations”. Add “No places found”, a reset action and a way to search People or Ships. Keep focus in search. Take the useful [Models reset action](catalog-audit/390-empty.jpg) as the starting point.
- The [phone index](catalog-audit/390-reference.jpg) uses “Places”, “Locations” and “All locations” for one concept. Choose “Places” throughout. Combine the current section, count and filter into one row. Make Full list a labeled index button. Preserve the desktop sidebar.

### Reading a stop

- In the [phone return visit](catalog-audit/390-return.jpg), the first 329 px are navigation and discovery controls. The chapter label begins near the bottom of the 844 px screen. The first sentence is below it. On selection, collapse the results to “Water 7 · 2 matches”, keep the visit switcher, then show the title and opening sentence before the miniature. Offer “Explore island” to expand it.
- In the [article](catalog-audit/390-story.jpg), the “Changes” filter is useful but separated from the arrival. Surface one change beside the stop heading, such as Franky joining, once spoilers have been revealed. Add previous and next story links by visit ID. The next destination from Water 7 changes between visits.
- Preserve the [desktop reading layout](catalog-audit/1366-reference.jpg). Reduce the height of the title banner and put the chapter range, visit and named map link on the same surface. Keep model controls secondary to reading.

### Character profiles and continuity

The [Luffy profile](catalog-audit/390-profile.jpg) opened from the [Enies Lobby viewer](catalog-audit/390-viewer.jpg) retains `form=look-lobby-g3`. Browser Back reopened the same filtered viewer. However, the profile’s map link was `/?place=0`. Use “Open Enies Lobby · Stop 19” when the outfit uniquely identifies that visit. For generic forms, show an appearance list or a named “First appearance · Foosha Village” link.

The profile repeats People in the search prompt, tab, filter, heading and eyebrow. Put the character name first after selection, show the chosen outfit and move in a subtitle, and tuck the category and group filters behind “Browse people”. In this view the model starts roughly 800 px down the screen.

## Models

### Browsing and hierarchy

The grid reported 578 groups and 1,155 appearances. The default opens with 225 Luffy entries before the next character. The desktop grid is clear for comparing individual silhouettes, but browsing for someone else is expensive.

| View | Default page height | Compact page height |
|---|---:|---:|
| Desktop | [58,988 px](catalog-audit/1366-models.jpg) | [29,975 px](catalog-audit/1366-compact.jpg) |
| Phone | [146,338 px](catalog-audit/390-models.jpg) | [74,231 px](catalog-audit/390-compact.jpg) |

1. Offer “By character” and “All appearances” as explicit views. Default to grouped browsing for an unfiltered visit and remember the choice. Give ships, places and animals their own section headings in All. Use a single “Luffy · 225 looks” row instead of repeating “Show all appearances” and “Standard” on each compact card.
2. On phones the Locations chip wraps alone, followed by a full-width outfit picker even in All. Keep the category row scrollable with an obvious overflow cue, or use a two-column category menu. Show outfit filters in Characters. Keep search within reach after scrolling.
3. Replace “Groups 578 · Appearances 1155” with language tied to the selected type. In [filtered search](catalog-audit/390-filtered.jpg), “1 character · 9 appearances” explains why the Characters badge shows 1. In the [desktop results](catalog-audit/1366-filtered.jpg), place “Enies Lobby · Black shorts” once above all nine cards, keeping full names in accessible labels. Reserve the turquoise outline for selection and focus.
4. The [desktop empty state](catalog-audit/1366-empty.jpg) repeats zero across all categories, both counts and the result message. Lead with the failed query and a clear filters button. Offer a second action to relax only the outfit filter.

### Inspecting an appearance

- In the [phone viewer](catalog-audit/390-viewer.jpg), arrows beside the thumbnails and arrows around “2 / 9” both look like next and previous. Label the strip “Forms” and the footer “Search results · 2 of 9”. Name the gold grid button “All looks”. Keep Escape and browser Back.
- The [desktop viewer](catalog-audit/1366-viewer.jpg) shows Luffy’s height of 172 cm and a 180 cm comparison control. Label it “Compare with 180 cm”. Keep the large model and quiet backdrop.
- “Last known bounty” and Haki share the header with an earlier outfit. The late bounty and abilities can reveal future events. Offer “At this stop” using the voyage data and “Latest” with a spoiler warning. Apply the same rule to previews and profiles. If a form has no reliable visit, state that explicitly.

## Delivery order

1. Fix contextual links and visit-aware stats in `reference/gallery.js`, `src/features/models/dialog.js` and the shared character stats renderer. Add a round-trip browser test.
2. Improve search and mobile article hierarchy in `src/features/references/locations.js` and the References layout. Verify no matches, keyboard selection and the second Sabaody visit.
3. Update grouping in `src/features/models/grid.js` and filter persistence in `src/features/models/route.js`. Keep existing public URLs. Recheck counters, expanded groups, direct links and viewer navigation after filtering.
4. Compare the same two viewport sizes again, then test on a physical phone with the keyboard open. Check that the selected character, visit and filter remain understandable after each transition.

### Compact view follow-up

After this audit, Compact view was updated to show each character’s Standard appearance and the top-level transformations in the viewer. Outfits and secondary shapes remain available through “Show all appearances”. The measurements above describe the original single-card compact mode. [Updated Compact view](catalog-audit/compact-main-forms.jpg)

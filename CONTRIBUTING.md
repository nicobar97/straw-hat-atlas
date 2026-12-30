# Contributing to Straw Hat Atlas

Small corrections are welcome. If you have a source or a clear example, you can [open an issue](https://github.com/nicobar97/straw-hat-atlas/issues/new) without setting up the project.

## Reporting a problem

Search [existing issues](https://github.com/nicobar97/straw-hat-atlas/issues) first. Keep spoilers out of titles and mark the relevant arc at the start of the description.

- **Story or geography** — Include the atlas URL, current wording, proposed correction and a chapter, SBS entry or official source. Distinguish confirmed details from interpretations.
- **Language or search** — Include the language, exact query or label, and suggested result. Mention regional variants if relevant.
- **Rendering or controls** — Include the browser, device, map projection and steps to reproduce. Describe what you expected and what happened. A screenshot of the atlas helps.

For example, a report about Water 7 should say whether it concerns the first visit or the return trip. A character mentioned in a report may belong under **Related** even if they never appear in that scene.

## Making a change

1. Fork the repository, follow the [local setup](README.md#run-locally) using your fork URL and create a topic branch.
2. Keep the change focused. For large changes to navigation, data formats or rendering, discuss the approach in an issue first.
3. Run `npm run build` and the checks relevant to your change. Keep Vite running for browser tests.
4. Open a pull request describing the change, its source or motivation and what you tested. Link the issue if there is one. Include before and after views for visual changes.

| Area | Start here | Checks |
| --- | --- | --- |
| Story and cast | [Lore](src/data/lore.js), [places](src/data/places.js), [aliases](src/data/lore-search.js) | `npm run test:lore` |
| Translation | [Messages](src/i18n/messages.js), [names](src/i18n/names.js) | `npm run test:language` |
| Navigation | [Section routing](src/navigation.tsx), [features](src/features/) | `npm run test:navigation`, `npm run test:sections` |
| Models | [Scene builders](src/scene/), [viewer](src/viewer/) | `npm run test:models` |
| Guide and sitemap | [Guide generator](scripts/guide.mjs) | `npm run build` and inspect the affected pages in `dist/guide/` |

For interface changes, check narrow screens, keyboard navigation and reduced motion where applicable. See the [developer guide](docs/development.md) for preview generation, character exports and additional test suites.

## Sources and licensing

Write summaries in your own words and link to sources. Keep private study files, scans and unlicensed assets out of pull requests. Include attribution and license details for any third-party material you have permission to contribute.

Submit only changes you have the right to share. Original code contributions are covered by the project's [Apache License 2.0](LICENSE). Please keep feedback specific to the work and respectful of other contributors.

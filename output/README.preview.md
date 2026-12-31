<div align="center">
  <img src="public/icons/flag.svg" width="72" alt="">
  <h1>Straw Hat Atlas</h1>
  <p>Sail from Foosha Village to Elbaf and see how the Straw Hats change along the way.</p>
  <p><strong><a href="https://straw-hat-atlas.vercel.app/">Explore the atlas</a></strong> · <a href="https://straw-hat-atlas.vercel.app/models/">3D models</a> · <a href="https://straw-hat-atlas.vercel.app/reference/">References</a> · <a href="https://straw-hat-atlas.vercel.app/guide/">Reading guide</a></p>
</div>

> [!NOTE]
> The atlas contains manga spoilers through Elbaf. Geography, sailing routes and scale are fan interpretations.

[![Water 7’s canals and sea train tracks in the 3D atlas](output/readme/water-7.jpg)](https://straw-hat-atlas.vercel.app/?place=17)

## One city, two visits

[Arrive at Water 7](https://straw-hat-atlas.vercel.app/reference/#17) with the Going Merry, then [return after Enies Lobby](https://straw-hat-atlas.vercel.app/reference/#19). Check the crew list and Luffy’s bounty. What changed while you were away?

| Stop | Luffy’s bounty | Look for |
| --- | ---: | --- |
| [Water 7](https://straw-hat-atlas.vercel.app/?place=17) | 100,000,000 | The sea train tracks |
| [Back to Water 7](https://straw-hat-atlas.vercel.app/?place=19) | 300,000,000 | The Thousand Sunny |
| [Dressrosa](https://straw-hat-atlas.vercel.app/?place=29) | 500,000,000 | Gear 4 |
| [Wano Country](https://straw-hat-atlas.vercel.app/?place=32) | 3,000,000,000 | Gear 5 |

## Follow the voyage

Trace the crew’s 35 stops on a 3D globe or switch to a flat nautical chart. Each of the 64 locations has a handmade, procedural miniature. The atlas remembers your last stop, projection and map layers in your browser.

- **Explore a character’s journey.** Follow [Luffy’s appearances](https://straw-hat-atlas.vercel.app/guide/characters/monkey-d-luffy/) or open [Gear 5 in the model viewer](https://straw-hat-atlas.vercel.app/models/#person-monkeydluffy-g5).
- **Look below the surface.** Choose **Map layers → Find sea life** to locate Sea Kings, Island Whales and other encounters.

## How I built the atlas

I coordinated specialist agents in chat to research the story, model islands and characters, and build the Three.js viewer. I set the direction and reviewed the results at checkpoints.

For one [island review](docs/island-landmark-tracker.md), the first checkpoint covered 27 models. The tracker links each island to its changes and verification results. By the end of the pass, all 44 flagged models had been checked.

[Browse the agent instructions](.agents/skills/) · [See the landmark audit](docs/island-landmark-audit.md)

## Help improve the atlas

You can contribute with a chapter number, a translation or a reproducible bug report. [Browse open issues](https://github.com/nicobar97/straw-hat-atlas/issues) or [start a new one](https://github.com/nicobar97/straw-hat-atlas/issues/new).

| Have an idea? | A useful first contribution |
| --- | --- |
| A character is missing from a visit | Link the visit and cite the chapter where they appear. |
| A search misses a familiar name | Share the spelling, language and expected result. |
| A model looks off | Identify the feature and the angle that best shows it. |
| A control is hard to use | Describe the device, input method and steps to reproduce it. |

Read [Contributing](CONTRIBUTING.md) for examples, source guidelines and pull request checks.

## Run locally

Use Node.js 24 and npm. The app uses Three.js, Canvas, TypeScript and JavaScript served by Vite.

```sh
git clone https://github.com/nicobar97/straw-hat-atlas.git
cd straw-hat-atlas
npm ci
npm run dev
```

Open [localhost:4187](http://localhost:4187). With the server running, use a second terminal for the browser checks.

```sh
npx playwright install chromium webkit
npm test
```

Run `npm run build` to generate the static site, reading guide and sitemap in `dist/`.

[Developer guide](docs/development.md) · [UI conventions](docs/ui.md) · [Model and reference tools](reference/README.md)

## Credits and support

Straw Hat Atlas is an unofficial tribute to Eiichiro Oda’s *One Piece*. Thanks to the readers who check the details, share sources and help make the atlas easier to explore.

[Buy Me a Coffee](https://buymeacoffee.com/nicobar)

## License

The project's original source code is licensed under the [Apache License 2.0](LICENSE). *One Piece* and its characters, names, imagery and trademarks belong to their respective rights holders. This independent fan project has no official affiliation or endorsement.

Third-party material retains its own terms. See the licenses for [DM Sans](public/fonts/dm-sans-license.txt) and [Newsreader](public/fonts/newsreader-license.txt).

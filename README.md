<div align="center">
  <img src="public/icons/flag.svg" width="72" alt="">
  <h1>Straw Hat Atlas</h1>
  <p>An interactive fan atlas of the <em>One Piece</em> world, from Foosha Village to Elbaf.</p>
  <p><strong><a href="https://straw-hat-atlas.vercel.app/">Explore the atlas</a></strong> · <a href="https://straw-hat-atlas.vercel.app/models/">3D models</a> · <a href="https://straw-hat-atlas.vercel.app/reference/">References</a> · <a href="https://straw-hat-atlas.vercel.app/guide/">Reading guide</a></p>
</div>

> [!NOTE]
> The atlas contains manga spoilers through Elbaf. Geography, sailing routes and scale are fan interpretations.

## Follow the voyage

Trace the crew’s 35 stops on a 3D globe or switch to a flat nautical chart. Each of the 64 locations has a handmade, procedural miniature. The atlas remembers your last stop, projection and map layers in your browser.

- **Revisit Water 7.** Compare the [first arrival](https://straw-hat-atlas.vercel.app/reference/#17) with the [return from Enies Lobby](https://straw-hat-atlas.vercel.app/reference/#19). The city stays the same, but the story and cast change.
- **Explore a character’s journey.** Follow [Luffy’s appearances](https://straw-hat-atlas.vercel.app/guide/characters/monkey-d-luffy/) or open [Gear 5 in the model viewer](https://straw-hat-atlas.vercel.app/models/#person-monkeydluffy-g5).
- **Look below the surface.** Choose **Map layers → Find sea life** to locate Sea Kings, Island Whales and other encounters.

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

Use Node.js 24 and npm. The app uses Three.js, Canvas and plain JavaScript modules served by Vite.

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

Created by [Nicolò Bartelucci](https://github.com/nicobar97) as an unofficial tribute to Eiichiro Oda’s *One Piece*. Thanks to the readers who check the details, share sources and help make the atlas easier to explore.

[Follow on X](https://x.com/_Nicobar_) · [Buy Me a Coffee](https://buymeacoffee.com/nicobar) · [Contributors](https://github.com/nicobar97/straw-hat-atlas/graphs/contributors)

## License

The project's original source code is licensed under the [Apache License 2.0](LICENSE). *One Piece* and its characters, names, imagery and trademarks belong to their respective rights holders. This independent fan project has no official affiliation or endorsement.

Third-party material retains its own terms. See the licenses for [DM Sans](public/fonts/dm-sans-license.txt) and [Newsreader](public/fonts/newsreader-license.txt).

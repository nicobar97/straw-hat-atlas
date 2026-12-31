# Ship inventory and design notes

29 December 2026. Story spoilers through Elbaf.

The [Ships gallery](http://localhost:4187/models/?type=ships) contains **27 ships**. Going Merry and Thousand Sunny retain their voyage crews. Of the 25 additions, 22 carry 77 named figures in total. St. Briss has three anonymous sailors. Noah and Pluton are empty. The rosters represent selected crew members across a vessel’s history, so a group need not appear together in every linked scene.

The first 18 entries below were the initial shortlist. The last seven include standalone versions of location models, historical ships and interpretations. The gallery labels St. Briss as a reconstruction, Saber of Xebec as an interpretation and Pluton as a concept. These are stylized models. A link to a related place can indicate construction, lore or an associated crew without establishing an on-panel appearance.

## Scope and evidence

For current sources, compare the [ship index](https://onepiece.fandom.com/wiki/Ship) and individual ship histories with the [catalog](../src/catalog/ships.js), [places](../src/data/places.js), [lore](../src/data/lore.js) and [island scenes](../src/scene/islands/). This is a shortlist of named vessels in the manga story. The index also includes vehicles and non-canon material, so its total would overstate the gap. This pass leaves out sea trains, generic fleet classes, films and filler.

Each linked name below opens a research reference. The stop numbers are atlas IDs. They identify selected encounters, including approaches by sea and flashbacks. Verify the panel and color reference for the chosen moment before building. The order reflects editorial priority.

## First six

| Ship | Stops | What to show |
|---|---|---|
| [Moby Dick](https://onepiece.fandom.com/wiki/Moby_Dick) | 24 Marineford | Whitebeard’s flagship as it surfaces. Keep the whale bow readable from the front. The [official ship figure](https://one-piece.com/figure/o695/index.html) provides a second reference. |
| [Polar Tang](https://onepiece.fandom.com/wiki/Polar_Tang) | 24 Marineford, 32 Wano Country, 65 Winner Island | Law’s yellow submarine. Show the intact rescue vessel with its tower above the hull. The wreck belongs to the final encounter only. |
| [Red Force](https://onepiece.fandom.com/wiki/Red_Force) | 24 Marineford | Use the Red Hair Pirates’ war-ending arrival for the bow and rigging. Shanks’ earlier Foosha vessel has a different identity. |
| [Coffin Boat](https://onepiece.fandom.com/wiki/Hitsugibune) | 5 Baratie | Mihawk’s one-man craft with a cross and paired candles. Index Hitsugibune as an alias. A useful check for framing very small boats. |
| [Maxim](https://onepiece.fandom.com/wiki/Maxim) | 15 Skypiea | Enel’s flying ark. Show the golden face and propellers in flight. Include Ark Maxim in search. |
| [Queen Mama Chanter](https://onepiece.fandom.com/wiki/Queen_Mama_Chanter) | 30 Zou, 31 Whole Cake Island, 32 Wano Country | Big Mom’s flagship. Prioritize the crowned face and confectionery masts so the ship reads at thumbnail size. |

## Next twelve

| Ship | Stops | Distinguishing feature or scene |
|---|---|---|
| [Big Top](https://onepiece.fandom.com/wiki/Big_Top) | 2 Orange Town | Buggy’s circus ship during the occupation. |
| [Bezan Black](https://onepiece.fandom.com/wiki/Bezan_Black) | 4 Syrup Village | Black Cat Pirates’ cat bow and claws before the bow breaks. |
| [Dreadnaught Sabre](https://onepiece.fandom.com/wiki/Dreadnaught_Sabre) | 5 Baratie | Krieg’s battered flagship on arrival, before Mihawk splits it. |
| [Mini-Merry II](https://onepiece.fandom.com/wiki/Mini_Merry_II) | 20 Thriller Bark | Franky’s separate Channel 2 shopping boat. Link it to both the Sunny and the original Merry. |
| [Perfume Yuda](https://onepiece.fandom.com/wiki/Perfume_Yuda) | 22 Amazon Lily, 26 Return to Sabaody | Include both towing serpents. Hancock intervenes during the crew’s return visit. |
| [Jewelry Margherita](https://onepiece.fandom.com/wiki/Jewelry_Margherita) | 24 Marineford | Bonney’s ship in the waters outside the battle. |
| [Flying Dutchman](https://onepiece.fandom.com/wiki/Flying_Dutchman) | 27 Fish-Man Island | Vander Decken IX’s ghost ship on the underwater approach. |
| [Noah](https://onepiece.fandom.com/wiki/Noah) | 27 Fish-Man Island | The chained ark from the Sea Kings’ rescue. Use Ship of Promise as an alias. |
| [Mammoth](https://onepiece.fandom.com/wiki/Mammoth) | 30 Zou | Jack’s tusked flagship before Zunesha strikes. |
| [Nostra Castello](https://onepiece.fandom.com/wiki/Nostra_Castello) | 31 Whole Cake Island | Bege’s fortress ship during the escape. Show the side treads and rook bow. |
| [Great Eirik](https://onepiece.fandom.com/wiki/Great_Eirik) | 33 Egghead | Giant Warrior Pirates’ rescue longboat. Also indexed as Great Erik. |
| [Victoria Punk](https://onepiece.fandom.com/wiki/Victoria_Punk) | 34 Elbaf | Kid’s ship before the attack. Keep the projecting dinosaur skull and ribs visible. |

## Additional seven

| Vessel | Decision |
|---|---|
| [Baratie](../src/scene/islands/eastBlue.js) and [Thriller Bark](../src/scene/islands/paradise.js) | Both have location models at 5 and 20. Both also have separate ship models with the restaurant crew and Moria’s crew respectively. |
| [St. Briss](https://onepiece.fandom.com/wiki/St._Briss) | The [Briss Kingdom scene](../src/scene/islands/otherSeas.js) at 52 interprets the intact explorer. The wreck near Jaya at 14 would be a second state of the same vessel. |
| [Oro Jackson](https://onepiece.fandom.com/wiki/Oro_Jackson) | Roger’s crew and the distinctive egg share the deck. Water 7 links to Tom’s shipbuilding history and Wano to Oden. |
| [Numancia Flamingo](https://onepiece.fandom.com/wiki/Numancia_Flamingo) | A single model represents the Donquixote crew at 39 Spider Miles and 40 Minion Island. |
| [Saber of Xebec](https://onepiece.fandom.com/wiki/Saber_of_Xebec) | Several Blackbeard ships share a log-sided hull. This version interprets that feature for Teach’s flagship. Hachinosu and Winner Island are crew associations. |
| Pluton | The [Water 7 lore](../src/data/lore.js) mentions blueprints. The armored hull, bronze bands and forward cannon are an original design study. |

## Rendering and verification

[Ship records](../src/catalog/ships.js) keep story links separate from the model selection. [The viewer](../src/viewer/model-scene.js) uses crewStop for the two voyage ships. All other vessels resolve by stable ship ID through the [fleet builder](../src/scene/ships/index.js), including in the preview worker. Each hull batches its fixed geometry into one mesh. Named deck figures use the voyage character cache.

Run `node tests/ships.mjs` to verify model selection, crew names, search, camera framing, motion and saved assets. The browser checks in [models](../tests/models.mjs) and [sections](../tests/sections.mjs) cover navigation from Sunny to other vessels, crew links and WebGL fallback. With the development server running, `npm run capture -- ships` renders all four angles, `node reference/tools/dock-previews.mjs` renders icons and `npm run capture:models` rebuilds all gallery sheets.

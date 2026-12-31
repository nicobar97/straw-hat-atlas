# Straw Hat appearance audit

Story spoilers through Elbaf. Covers the ten crew members and their earlier appearances, including before recruitment. This is a production shortlist of distinct silhouettes, costumes and equipment. Minor shirt changes, individual damage frames, color spreads, films, filler and games are outside this pass. Verify panels and colors before sculpting. The inventory counts selectable designs, not meshes or animation clips.

## Current implementation

[Browse the wardrobe](http://localhost:4187/models/?type=people&wardrobe=outfits) or [show transformed outfits only](http://localhost:4187/models/?type=people&wardrobe=pairs). Search within the filter by character, place, disguise or form. The atlas has **270 crew appearances**. The first 35 were already in the gallery. The remaining 235 are new procedural builds.

| Crew member | Original entries | New outfits and earlier bodies | New outfits with a transformation | Total |
|---|---:|---:|---:|---:|
| Luffy | 9 | 30 | 24 | 63 |
| Zoro | 2 | 19 | 2 | 23 |
| Nami | 1 | 31 | 0 | 32 |
| Usopp | 1 | 15 | 0 | 16 |
| Sanji | 4 | 22 | 8 | 34 |
| Chopper | 10 | 15 | 9 | 34 |
| Robin | 3 | 16 | 2 | 21 |
| Franky | 2 | 15 | 0 | 17 |
| Brook | 2 | 13 | 0 | 15 |
| Jinbe | 1 | 14 | 0 | 15 |
| **Total** | **35** | **190** | **45** | **270** |

### How the models work

- [Wardrobe](../src/data/wardrobe.js) lists the available looks for each person. Each row specifies a scene ID, voyage stop, display name, fabric colors, visual features and any compatible transformation keys. A character can have several costumes at one stop. A key such as `look-lobby-g3` identifies [Gear 3 at Enies Lobby](http://localhost:4187/models/#person-monkeydluffy-look-lobby-g3).
- [Transformations](../src/data/transformations.js) still owns the original form keys. Existing URLs remain valid. A suit, a spirit or a separate machine can have a complete design of its own. General Franky, Soul King’s projection and Sanji’s Raid Suit keep their original entries.
- [Voyage](../src/scene/voyage.js) uses the crew manifest and a default appearance for each stop. The profile lets readers change outfits within a stop. Previously unlocked powers remain available for inspection. When no pairing exists, the viewer uses a standalone form or an earlier compatible pre-timeskip version. An unlocked form does not establish that it appeared in the current scene.
- The story viewer also handles flashbacks and training sites outside the voyage. For example, Robin opens as a child at Ohara. The two Sabaody visits select different eras.
- [Outfit geometry](../src/scene/characters/crew/outfits.js) provides reusable headwear, coats, trims and footwear. [Flashbacks](../src/scene/characters/crew/flashbacks.js) uses shorter limbs and larger heads for children. The character builders handle anatomy, hair, hats, body proportions and special poses.

### Checks and exports

Run `npm run test:wardrobe` for duplicate geometry, invalid pairs and story defaults. Run `npm run test:models` with Vite running to exercise the gallery and preview keys. Run `npm run export:characters -- --outfits` to write the 235 new GLBs into `reference/.work/cast/outfits/`. Add a character name such as `Nami` to export just that person's wardrobe. The exporter reloads every file and checks the bounding box and appearance metadata.

### Scope and remaining review

The wardrobe is a curated interpretation through Elbaf. The earlier estimate of 400 included speculative combinations. An entry here records a modeled design. It does not certify every color, accessory or transformation against an individual manga panel. The current pass leaves out some minor changes, transient damage, location-specific weapon upgrades and body swaps. Many costume titles are still in English.

The original planning notes below are retained for further visual review. Some items already have models. Use the live wardrobe for the current inventory.

### Reference notes

The [atlas reading guides](../src/data/lore.js) give chapter ranges. Costume references include Fandom’s appearance sections for [Luffy](https://onepiece.fandom.com/wiki/Monkey_D._Luffy#Appearance), [Zoro](https://onepiece.fandom.com/wiki/Roronoa_Zoro#Appearance), [Nami](https://onepiece.fandom.com/wiki/Nami#Appearance), [Franky](https://onepiece.fandom.com/wiki/Franky#Appearance), [Brook](https://onepiece.fandom.com/wiki/Brook#Appearance) and [Jinbe](https://onepiece.fandom.com/wiki/Jinbe#Appearance). The Onigashima disguises follow [chapter 978](https://onepiece.fandom.com/wiki/Chapter_978) and [episode 983](https://www.youtube.com/watch?v=zWtwAiVatBo). See also [Egghead chapter 1092](https://onepiece.fandom.com/wiki/Chapter_1092) and [chapter 1108](https://onepiece.fandom.com/wiki/Chapter_1108).

## Original per-character plan

Read each row left to right. Preserve the current standard as a reusable starting point. The era column describes the contrast to support, not two mandatory rebuilds.

| Character and existing extras | Era work | Earlier story looks | Later story looks |
|---|---|---|---|
| Luffy · 8, Gears 2 and 3, three Gear 4 variants, Gear 5 and Giant, Nightmare | Slim red vest, no chest X before Marineford. Retain cheek scar. Add recovery bandages before the open shirt and sash | Childhood with brothers, Drum coat, Alabasta desert wrap, Skypiea shorts and wristband, Afro Luffy with gloves, Enies Lobby black shorts, Impel Down and Marineford yellow vest | Punk Hazard coat, Dressrosa sunflower shirt and beard, Lucy gladiator armor, Whole Cake red suit, Wano kimono, Udon cuffs, raid cape |
| Zoro · 1, Asura | Both eyes open, white shirt and green sash. Add torso scar after Mihawk. Later closed left eye and green robe | Dojo child, Shells Town captive, Alabasta desert gear, Skypiea goggles, Water 7 yellow shirt, Enies Lobby jacket, Kuraigana training | Punk Hazard coat, Dressrosa suit and disguise, Zorojuro ronin, Onigashima dark robe. Separate bandana position from clothes |
| Nami · 0 | Short bob and striped shirt. Covered arm, Arlong mark, then pinwheel and tangerine. Long hair after training | Bellemere flashback, Arlong Park, Drum winter clothes, Alabasta veil and dancer, Skypiea, Enies Lobby, Thriller Bark wedding dress, Weatheria | Punk Hazard winter gear, Dressrosa opening, Zou, Whole Cake dress, Wano kunoichi, raid |
| Usopp · 0 | Thin build, brown overalls and scarf. Later muscular build, longer hair, white hat and yellow trousers | Syrup Village child, desert gear, Skypiea, Water 7 bandages, Sogeking mask and cape, Boin Archipelago enlarged body | Punk Hazard coat, Dressrosa beard and hat, God Usopp battle damage, Usohachi merchant, raid |
| Sanji · 3, Diable Jambe, Raid Suit, Ifrit Jambe | Switch visible eye, hair part, facial hair and suit cut. Keep eyebrow direction independently configurable | Germa child with iron mask, stranded child, Baratie chef, Mr. Prince glasses, Skypiea, sea train, Momoiro training | Punk Hazard, Dressrosa suit, Whole Cake royal clothes, wedding whites and cuffs, bandaged face, Sangoro soba vendor, burgundy raid suit |
| Chopper · 9, Heavy, Jumping, Arm, Kung Fu, Monster, Walk, Guard, Horn and Baby | Pink hat alone and earlier proportions versus blue cover, striped shirt and changed antlers. Brain Point is standard | Drum outcast and Hiriluk flashback, Alabasta, Skypiea, Enies Lobby, Torino training | Punk Hazard, Zou doctor, Whole Cake, Chopperemon ninja, raid samurai armor, Ice Oni infection |
| Robin · 2, Gigante and Demonio Fleur | Earlier bangs and shorter hair versus swept-back hair and sunglasses. Restore bangs separately in Elbaf | Ohara child, Miss All Sunday hat and coat, Skypiea explorer, Water 7 hood, Enies Lobby black outfit and restraints, Tequila Wolf | Punk Hazard coat, Dressrosa disguise and black dress, Zou, O-Robi geisha, raid |
| Franky · 1, General Franky | Rebuild original forearms, shoulders and torso with pompadour. Later BF-37 body needs swappable hairstyles | Apprentice Cutty Flam, injured reconstruction, Franky Family boss, Enies Lobby, Thriller Bark, Karakuri Island and burned disguise | Punk Hazard, Dressrosa suit and beard, battle damage against Señor Pink, Franosuke carpenter, raid armor |
| Brook · 1, Soul King soul projection | Skeleton in worn formalwear and top hat versus concert clothing, crown and boa. Living Brook needs a separate face and body | Living Rumbar Pirate with Laboon, final performance, years adrift, Thriller Bark, Namakura Island | Soul King concert with guitar, Punk Hazard, Zou, Whole Cake infiltration, Wano ghost, raid |
| Jinbe · 0 | Reuse adult anatomy where possible. Distinguish periods by hair, insignia, robe patterns and condition | Younger Neptune soldier, Sun Pirate, captain, Impel Down restraints, Marineford and recovery | Fish-Man Island reunion, Whole Cake defection, Wano arrival and raid. Keep earlier appearances in the story viewer |

## Shared production passes

1. **Era accuracy.** Compare stops 21 and 26 side by side for the nine returning members. Test Luffy separately at 24–25. Start with Franky, Chopper, Brook and the hair changes. Preserve Zoro's Wado Ichimonji while replacing destroyed blades, then Yubashiri with Shusui and later Shusui with Enma. Progress Nami's staff and Usopp's slingshot separately.
2. **Signature disguises.** Start with Sogeking, Miss All Sunday, Lucy, wedding Sanji and Afro Luffy. Give each a searchable alias and its own thumbnail. Add shared desert wraps for the six traveling Straw Hats in Alabasta. Robin is still an opponent during much of that stop.
3. **Group outfits.** Build Punk Hazard cold-weather layers for the nine present, then Wano local identities, temporary Beast Pirates disguises where worn, and raid clothing as separate sets. Cover Egghead futuristic clothing and Elbaf warrior clothing for all ten, checking individual arrival scenes. Keep shipboard looks available for crew outside the lab or arriving later. Avoid assigning the whole crew the first group's costume by default.
4. **Form compatibility.** Split early Gear 3 from later black Haki coating and add its tiny aftermath. Check early Gear 2 against the chest scar. Add depleted Gear 5, Zoro's King of Hell sword effects and early versus later Asura. Review Chopper's Heavy, Walk, Horn, Guard and Monster across eras, including uncontrolled versus controlled Monster. Keep retired Jumping and Arm designs early. Treat Robin's wings and clones, Brook's ice sword and Jinbe's water techniques as optional effects.
5. **Scene exceptions.** Punk Hazard body swaps need a physical body and a separate occupant. Thriller Bark shadows and zombies need separate identities. Training islands and childhood flashbacks require explicit scene selection because place IDs above 34 are outside the chronological route.

## Acceptance checks

Use a default appearance per character and visit, with named scene choices within the visit. Keep outfit, body era, equipment and compatible forms separate. Preserve current model URLs. Check hat and weapon clearance in idle poses, both Sabaody visits, both Water 7 visits, pre-join gallery access, and no late scars, weapons or forms in earlier scenes.

Use the [atlas reading guides](../src/data/lore.js) for manga ranges. Reference anchors include chapters 598–602 for the reunion, 909 and surrounding chapters for Wano identities, 1063–1065 for Egghead and 1127–1131 for early Elbaf. See also [Wano identity coverage](https://comicbook.com/anime/news/one-piece-straw-hats-wano-makeover-new-names-manga/).

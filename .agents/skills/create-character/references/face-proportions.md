# Anime face construction in local coordinates

Use this for a human-like head when the reference leaves room for interpretation. The two AnimeOutline studies supplied for the atlas share a construction grid. Their eye shapes, jaw shapes and hair differ. Choose those features from the actual character, independently of gender. Preserve unusual One Piece anatomy such as Usopp’s elongated nose or Brook’s skull.

## Open these examples before sculpting

- [Front construction and fractions](face-front.png) shows the crown, upper lids, ear span, nose base and chin. Inspect the mouth opening relative to the final two guides.
- [Front and profile construction](face-profile.png) shows how the forehead, nose, jaw, ear and back of the skull fit together. Inspect the bare head before the hair and shading steps.
- [Approved Robin and Zoro comparison](robin-zoro-comparison.jpg) shows each previous version followed by its revision. Use the After views to judge landmark spacing. Preserve the subject’s own identity.

The first two images are the supplied AnimeOutline studies. Keep them as modeling references within the skill. Keep reference art out of public models and GLB packages.

## Measure the underlying head

Work straight on with the portrait upright. Use the top of the **bare skull** and the lowest point of the **chin**. Exclude hair, headwear, glasses, beard, neck and earrings. Fractions below increase downward. Three.js Y increases upward.

```js
const crown=.56, chin=-.501
const level=t=>crown-(crown-chin)*t
const lid=level(.5), noseBase=level(.75), lowerGuide=level(.875)
```

| Down from crown | Construction | How to use it |
| --- | --- | --- |
| 0 | Skull top | Round the skull beneath the hair volume. Use a center line to align nose and chin. |
| ½ | Upper lid vicinity and ear top | Start with the highest point of the upper eyelid near this line. Position brows above it and pupil centers below. Let expression override the line. |
| ½ to ¾ | Ear span | Start the ear center at ⅝ with Y radius ⅛ of head height. Rotate and recess the ear before attaching earrings. Check it from the side. |
| ¾ | Nose base and ear bottom | Set the projecting nose tip slightly above the base. Blend the bridge upward between the eyes. Shape its depth in profile. |
| ¾ to ⅞ | Mouth region | Begin the lip seam around 0.83 of head height. The drawings place it above the ⅞ line. Compare both lip corners to the nose and chin. |
| ⅞ to 1 | Lower lip and chin | Leave space for the chin. Adjust the taper in front and the forward projection in profile. |

To measure from an illustration, divide the vertical distance from skull top to the landmark by the distance from skull top to chin. For a tilted head first align both eyes or measure along its local center line. Do not copy screen Y from a tilted or foreshortened face. For a smile measure the lip seam separately from the bottom of the open mouth.

## Tested exceptions

In `src/scene/characters/crew/faces.js`, Robin and Zoro share a 1.061-unit skull. Their halfway line is Y 0.0295, their nose base is −0.23575 and the ⅞ guide is −0.368375. Placing the mouths exactly on that last line left too little chin in the trial. Their individual settings are examples.

| Portrait | Lip seam anchor | What to keep |
| --- | --- | --- |
| Nico Robin | 0.832 down, Y −0.323 | Long slender bridge, relaxed lid slope, tapered chin, asymmetric smile and swept-back hair. Keep sunglasses above the brow and side locks clear of the ear. |
| Roronoa Zoro | 0.824 down, Y −0.314 | Angular jaw, narrow open eye, lower brow toward the bridge, scar over his closed anatomical left eye, and three earrings on that side. |

## What changed in the approved pass

- The earlier noses and mouths sat high, leaving a large chin. The first strict pass put both mouths too low. The accepted pass kept the nose base near ¾ and moved the lip seam back up by roughly 0.05 head heights from the ⅞ guide. Check the entire negative space from nose to chin, including the lower-lip shadow.
- Robin’s crown-to-chin proportions stay independent of the tilt of her head. Her narrower jaw slopes into a small chin. Her irises sit between relaxed almond-shaped lids. Her ear is visible between the side lock and the rear hair mass. The sunglasses have a complete rim, bridge and arms that clear the forehead.
- Zoro’s cheek narrows in stages toward a wider chin. The open eye stays narrow. The closed lid meets the scar, the scar follows the temple, and the earrings follow the lobe. The hair tapers toward the nape in profile. Use the ear and eye guides on both sides even when only one eye is open.
- In the current portrait units the lip line sits about 0.003 in front of the cheek surface. The original, larger offset made the mouth float in profile. Scale offsets with the local face, sample the same surface as the skin, and use only enough lift to prevent flicker.

## Check a new head

1. Place an upright, unscaled skin mesh directly under `Portrait` in head-local space and name that mesh `Face surface`. The current human starter already does this. The comparison tool reads the actual skin geometry bounds. Keep hair and accessories separate.
2. With Vite running, open `/reference/tools/face-review.html?left=Robin&right=Zoro`. Substitute the assigned name or alias on either side. Use URL encoding for spaces and punctuation. This is a local study tool for compatible heads. Use the standard four-angle renders for other anatomies.
3. Toggle **Guides**. Compare each landmark to the grid. Drag to both profiles to check the bridge, nose underside, lip contact, jaw angle and earring attachments. Check the near and far eye at ¾ view. If the mouth appears detached, reduce its projection lift before changing its height.
4. Turn off the guides. Inspect the complete figure in its original pose. If the closer grid match loses a defining feature, favor the reference and document the exception. Avoid spreading a local improvement across an entire gender or the cast.

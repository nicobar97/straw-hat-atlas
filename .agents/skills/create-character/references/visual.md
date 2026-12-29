# Read the references and judge the model

## Establish one design

1. Inspect the actual supplied images. Check the portrait path from `brief`, the ignored `reference/.work/cast/sources.json` and any crew folder. A file name or list of colors alone does not establish a likeness.
2. When references are missing, look for an official full figure for silhouette and a close-up from the same era for the face. Verify name, costume, age, scars and handedness. A screenshot may be mirrored. Prefer a neutral camera for ratios. Keep the requested pose even if a study uses another pose.
3. Save additional studies only if useful. Use a dedicated ignored folder such as `reference/.work/cast/studies/shanks/refs/`. Keep file, source page and era together in a local index. Avoid overwriting existing research. Do not put source pictures in public assets or bake them into the figure.
4. If only a bust is visible, use the atlas design tokens and related references for missing clothing. Mark the assumptions. If the worker has no vision capability, record that limitation and retain the generated views for a reviewer.

## Record a small design sheet

Use five lines. Keep this with the worker's checkpoint.

- Name, era, costume, expression, pose and source views.
- Height in head lengths, shoulder width in head widths, hip and knee position as fractions of height.
- Silhouette cue, face cue and costume or equipment cue that identify this character.
- Left and right details, hidden or missing limbs and where hands, props and garments touch.
- Dominant colors, shadow color, small contrasting accent and one uncertain feature.

### Measure instead of stretching

For a straight-on standing image, measure from the crown under the hat to the sole. If the top pixel is 80 and the sole 680, the image height is 600. A belt at 380 is halfway above the ground. At a 5.8-unit model height this gives Y 2.9. Use `(solePixel - featurePixel) / (solePixel - crownPixel) * targetHeight`. Use the same conversion for horizontal widths, then halve them for radius arguments. A 120-pixel torso in that example has a radius of 0.58. Bent knees, leaning poses, oversized hair and perspective require a separate neutral study.

Check the reference ratio against the finished silhouette, including head width and upper arm thickness. If everyone looks tall and thin, check leg length from hip to ankle first. Adjust hip, knee and shoe anchors and move the torso as a unit. Preserve the face proportions, hand grip, collar contacts and hat diameter. If stretch occurs only in a viewer, compare canvas aspect, CSS size and camera fit before editing geometry.

## Critique each view

| View | Inspect | Typical correction |
| --- | --- | --- |
| Small front | Recognition without labels, stance, weight, head size, prop outline | Fix silhouette or empty space between limbs before adding details |
| Full front | Shoulder slope, waist, length of legs, feet, accessories | Adjust joint anchors together and keep both soles grounded |
| Three-quarter | Near and far eye, cheek depth, ear attachment, elbow contact | Project marks onto the cheek, move wrist and grip as one unit |
| Profile | Nose shape, lips, eyelids, jaw, back of head, cloak clearance | Reposition features in depth and close hair gaps |
| Rear | Crown, seams, backs of belts, sword straps, sole and cuff openings | Continue material and geometry around the body or close exposed gaps |
| Face crop | Expression, hair part, pupils, brow tip, scars, teeth and chin | Simplify floating marks, correct the eye line and taper strokes |
| Live orbit | Flicker, disappearing faces, intersections at side angles, clipping | Check coincident layers, normals, transform origins and camera bounds |

### Facial likeness

Draw an imaginary line through the pupils. Compare the width of one eye against the gap between eyes. Check the brow direction, nose length relative to mouth and chin, corners of the smile, and widest part of the jaw. For a stern expression, bring the inner ends of the brows down and tighten the lids. For a smile, coordinate the shape of the lower lids and cheeks with the mouth arc. Keep highlights consistent across the pair. Look for an asymmetric mark accidentally repeated on both sides.

### Revision loop

State the problem as a visible observation, change the relevant control, then compare the same view at the same scale. For example, if the eyes look like beads in profile, first flatten and project the whites and irises. If the gaze remains off, change pupil centers after checking the new lid boundaries. Preserve the approved details when changing another part. Report unresolved differences without claiming an exact match.

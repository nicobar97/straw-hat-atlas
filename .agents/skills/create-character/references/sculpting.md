# Sculpting recipes

Read only the relevant sections. The two runnable examples are [human](../assets/human.js) and [creature](../assets/creature.js). After `start`, work in the installed copy. Both examples are deliberately neutral. Build the actual character's geometry, identity and costume before delivery.

## Coordinate and material conventions

Use local X for left/right, positive Y up, positive Z toward the viewer. From the front, **positive X is the character's anatomical left**. Place the feet near Y zero. In profile, Z is depth. Use radians. Rotations apply around each object's origin. Make a group at a shoulder, wrist or guard before rotating the pieces that must stay attached.

`p` adds to the current parent. `const g=p.group('Hat',x,y,z)` returns a Three.js Group. `const hat=parts(g)` gives the same builders in its local space. Author hat pieces around local zero. Changing a parent's scale also moves and scales every child. Use uniform scale for the head and circular props. Return no extra root from a builder.

Read the palette near the top of `src/scene/characters/shapes.js`. Use supported keys or numeric hex colors. Use `shade(c,k)` for a related material. The workshop caches primitives and materials per figure. Editing the geometry or material of one shared primitive affects the others. Choose colors when adding each part. Keep surfaces opaque and use stepped atlas lighting. Closely spaced layers can flicker. Test them at different zoom levels.

## Helper contracts

| Call | Meaning and common mistake |
| --- | --- |
| `p.ball(c,x,y,z,rx,ry,rz)` | Ellipsoid radii. Omitted Y and Z radii default to X. |
| `p.box(c,x,y,z,w,h,d)` | Full dimensions. Use a fitted form when the surface should curve. |
| `p.drum(c,x,y,z,top,bottom,h,depth,n)` | Upright cylinder, actual top and bottom radii. Depth is a multiplier. |
| `p.rod(c,start,end,r,rEnd,n)` | Straight tapered cylinder along two distinct XYZ endpoints. |
| `p.line(c,r,...points)` | Curved tube. Spread the XYZ points into separate arguments. |
| `p.ring(c,x,y,z,r,t,flat)` | Torus facing the viewer. Set flat true for a horizontal hoop. |
| `form(p,c,rows,options)` | Each row is [Y, X radius, Z radius, X center, Z center, half opening angle]. Ordered bottom to top. Last three values default to zero. |
| `limb(p,c,a,b,rows)` | Rows are [fraction along a to b, radius, optional depth radius]. Ends need a join or cap. |
| `sweep(p,c,knots,n)` | Each knot is [X,Y,Z,radius,optional second radius]. Variable width along a smooth path. Keep adjacent centers distinct. |
| `surface(p,c,cols,rows,point,open)` | `point(u,t)` returns XYZ over 0 to 1. Wraps U unless open is true. |
| `strip(p,c,edgeA,edgeB)` | Joins two chains of XYZ points in the same order. Reverse one and the strip twists. |
| `sample(rows,t)` | Cubic interpolation. Use equal-length rows and t in [0,1]. It can overshoot at sharp changes. |
| `mix(a,b,t)` | Linear interpolation between two XYZ arrays. Good for locating a cuff or grip. |

The workshop methods are in `shapes.js`. Import the other helpers by name from `../crew/sculpt.js` in a custom module. Keep imported helpers and named groups specific to the design. Avoid a mesh per pixel or a dense line for every hair.

## Humanoid proportions and posing

The study uses ground zero, hip 2.84, shoulder 4.33, eye line 5.08 and crown around 5.7. These describe the study only. Use the reference ratios for each subject. Replace fixed rows and wrist or hand coordinates when changing those landmarks. For the existing crew, `stance` returns separate lower and upper builders. It shortens legs and moves the upper group to the new hip line. Its X/Z width factor also acts on the face. The crew portrait compensates on Y to keep it round.

- For a broad or heavy figure, change neck width, ribcage taper, upper arm and wrist thickness, pelvis and stance individually. Inspect front and profile together. Read `crew/heavyweights.js` for examples.
- For a slim figure, preserve forearm and calf taper. Indicate the knee with a change of curvature. Add the heel and toe before judging leg length. Use `crew/voyagers.js` for garments and `crew/east-blue.js` for fitted jackets.
- For a child, chibi figure or unusual skeleton, derive a new head ratio, shoulder height, limb spacing and hand size. See `crew/doctor-musician.js`.
- Pose the supporting foot below the weight of the torso. Offset the other foot, shoulder or wrist only as the reference supports. Keep gaps between arm and torso readable at small size.
- Sketch the joint chain with XYZ points. Sweep sleeve through shoulder and elbow and finish inside a cuff. Overlap the forearm slightly under the cuff. Use `fist(p,parts,at,c,size,angle)` or model a grip with a palm, folded fingers and opposing thumb. Check thumb side in each hand. Do not generate a missing limb inside a symmetric loop.

## Face, hair and expression

The human study uses a local portrait origin near eye height. Consult [face proportions](face-proportions.md) for the crown-to-chin scale and how to override the default eye, nose and lip positions. Its head rows have equal Y intervals and store [half width, depth radius, forward offset]. Its `front(x,y,lift)` uses the same cheek depth and nose term as the skin. Use it for every mark on the front. Keep Y within the study's head range and X within the row's half width. For nonuniform Y rows see the binary search in `crew/faces.js`.

1. Change jaw width, cheek width, chin, temple and skull profile. Set nose bridge, tip depth and nostril position together. Check the profile before painting the face.
2. Author upper and lower lid point lists in the same direction with shared end corners. Fill the space by interpolating between them. Place the iris inside both boundaries. For very narrow eyes clip it by limiting the vertical extent to the lid curves at each X. Keep the two pupils aimed in one direction.
3. Build the brows and lid lines with tapered strokes following `front`. Keep the same offsets in both eyes. The starter lifts the whites by .005, iris by .009, pupil by .015 and highlights by .018 in local units. Inspect the oblique angle before increasing offsets. Keep scars and jewelry on the correct side.
4. Match mouth width and corner heights first. For an open mouth layer a dark inner shape, teeth band and tongue between two projected curves. See the Nami branch of `crew/faces.js`. For a smirk move one corner and vary the lower lip curve. Use short varied strokes for stubble.
5. Build the back hair mass, hairline and part, then side locks, bangs and tips. Sweep locks from inside the cap toward a narrow end. Vary length and curvature. Ensure a hat has crown, brim underside and a believable band. Verify no bald holes at ear height or from behind.

## Cloth and equipment

Start with the body's rows. Increase garment radii just enough for clearance and adjust the center for the pose. Use waist, shoulder and hem anchor rows. A nonzero half opening cuts the front symmetrically. Use a separate strip for an asymmetric closure. `folds` is a count and `ripple` is relative radial amplitude. Start small and compare the side view.

Sample decorations from the same garment rows. The starter’s `cloth(t,a,lift)` handles a simple closed jacket. If adding folds, offset centers or a distortion function, reproduce those in the decoration sampler. Inspect both edges of lapels and wide motifs. For a cape or long coat, set the shoulder attachment, side opening, rear fullness, hem and lining. Check the legs in the side view.

For a weapon, set the grip in the palm first. Place a group at that coordinate, then build guard, handle and blade along a single local axis. Rotate the group to the pose. Verify contact, clearance, carrying straps and tip height from every angle. For Shanks, omit the anatomical left arm, keep the cloak draping over that shoulder, and build the sword independently of the absent hand. For a hat or eyepiece attach the accessory to the portrait so head tilt carries it.

## Creature or nonstandard anatomy

The creature asset is a neutral four-legged study. Replace the whole layout when inappropriate.

- Quadruped — match back slope, distance between shoulders and rump, hind leg bend, chest depth, paw or hoof shape and tail root. Check paws on the ground, then ear and muzzle shape. A different color alone leaves the starter species intact.
- Bird — place breast, shoulder, wing fold, tail and feet before individual feathers. Derive a joined upper and lower beak from the side silhouette. Preserve wing clearance in the rear view.
- Aquatic or serpentine — remove leg loops. Sweep a narrowing spine from head through tail. Use paired surface strips with thickness for fins, and vary their angle. Place face marks, jaw line, blowhole or teeth on the correct curved surface. Explain deliberate off-ground poses.
- Mechanical, skeletal or magical — map connection points and visible gaps before adding plates, studs, ribs or wisps. Use pivot groups to align hinges and overlapping plates. Compare to the matching branch of `creatures.js` for identity cues.

Keep the `Portrait` or `Head` origin near the face center for study framing. Large ears or very long snouts may exceed the portrait crop. Judge those in the full study and the live orbit as well.

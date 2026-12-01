# Kindling — technical audit and upgrade roadmap

Scope: everything under `src/game/` (≈6,100 lines) and the React HUD under
`src/components/game/` (≈1,800 lines), read in full before any change. Numbers
below were measured in headless Chromium (SwiftShader software GL) by
instrumenting `drawElements`/`drawArrays`, so absolute frame times are not
representative of a GPU, but draw-call and triangle counts are exact.

Baseline, empty daytime scene at the farm: **201 draw calls, 47.6k triangles
per frame** (colour + shadow pass).

---

## 1. Engine and rendering architecture

| Area | Finding | Severity |
| --- | --- | --- |
| Engine | Three.js r185 `WebGLRenderer`, fixed 60 Hz simulation with interpolation-free rendering, single 3,279-line `Game` class (`engine.ts`) owning simulation, rendering, camera, FX, HUD sync. | Tech debt |
| Frame | `renderer.render(scene, camera)` straight to the canvas (`engine.ts:501`). No render targets, no post-processing, tone mapping done in-material. | High |
| HDR | `ACESFilmicToneMapping` applied per material on an 8-bit backbuffer: no HDR buffer, so nothing can bloom, and emissive surfaces clip to flat colour. | High |
| Anti-aliasing | Canvas MSAA only. Pixel ratio capped at 1.35 (`engine.ts:479`). Alpha edges and thin geometry shimmer. | Medium |
| Quality | Two presets, "high"/"low", which toggle only shadows and pixel ratio (`engine.ts:476-486`). | High |

## 2. Graphics pipeline

- Background is a flat `THREE.Color` (`world.ts:490`), recoloured per time of
  day (`engine.ts:3028-3048`). No sky, sun disc, moon, stars or clouds.
- Linear distance fog (`world.ts:489`) — the horizon is a uniform wall of one
  colour, so there is no atmospheric perspective or height fog.
- No image-based lighting: `scene.environment` is never set, so every
  `MeshStandardMaterial` reflects black. Metal and wet surfaces cannot read as
  metal or wet. This is the main reason surfaces look like plastic.

## 3. Lighting and shadows

- One directional "sun" whose *position never changes with the time of day*
  (`engine.ts:3092`): it sits at a fixed offset from the player, so shadows do
  not move from dawn to dusk and the moon does not exist.
- Hemisphere (1.2) + ambient (0.85) + sun (2.1) lighting (`world.ts:472-476`)
  flattens everything; the ambient term alone washes out form.
- Shadow frustum ±28 m, 1024² map, follows the player without texel snapping
  (`world.ts:479-486`, `engine.ts:3092-3094`), so shadow edges crawl when you
  walk. `PCFSoftShadowMap` is deprecated in r185 and silently downgraded (console
  warning on every start).
- Point lights: three street lamps + hearth + muzzle (`world.ts:467`,
  `engine.ts:333-338`). No ambient occlusion of any kind, no contact shadows.

## 4. Materials and textures

- Every texture is a 64–256 px canvas filled with `Math.random()` noise
  (`mats.ts:3-137`): no normal, roughness, metalness or AO maps exist anywhere.
  At 1 m per repeat a 128 px wood texture is ~1 texel per centimetre and
  visibly blurry; grass tiles 48× across the map (`world.ts:124`) with obvious
  repetition.
- Textures are regenerated with a new random seed on every load, and `mats.std`
  clones the map but never applies `repeat` unless `opts.repeat` is passed (dead
  path, `mats.ts:160-165`).
- Console warns `parameter 'map' has value of undefined` ten times at startup
  because `std()` passes `map: undefined` explicitly.
- Anisotropic filtering fixed at 4 regardless of hardware.

## 5. Characters and animation

- Humans and zombies are built from capsules and spheres (`actors.ts:16-132`):
  no neck, hands are spheres, no face, no clothing layers, no knees or elbows on
  the leg (a single rigid thigh+shin group per leg).
- Each character allocates ~25 new geometries (`makePerson`), never shared, so
  40 zombies upload ~1,000 geometry buffers and cost ~1,000 draw calls before
  shadows.
- Animation is a single sine (`swingLimbs`, `actors.ts:189-220`) used for every
  actor: legs swing but feet slide on the ground, there is no idle, no
  strafe/backpedal distinction, no reload or melee motion, no hit reaction
  beyond a 0.18 s torso tilt, and death is a rigid 0.7 s rotation to the floor
  (`engine.ts:1893-1904`).
- `getObjectByName` is called up to nine times per actor per frame — a full
  subtree traversal each time.

## 6. Environment and level design

- Ground mesh is 56×56 quads over 460 m (8 m cells) displaced ±2.4 m
  (`world.ts:154-178`) while every actor walks on `y = 0` (`engine.ts:1371`):
  characters float above dips and sink into rises.
- Buildings are boxes with a slab roof and a dark-glass quad per face
  (`world.ts:218-243`); towns, the hospital and the checkpoint are the same box
  in different textures. No doors, frames, roof pitch, porches, signage or damage.
- Vegetation is 200 instanced cone pines and 70 dodecahedron rocks
  (`world.ts:314-357`). No grass, bushes, deciduous or dead trees, and no wind.
- Water is an opaque-ish flat plane with a canvas texture (`world.ts:145-195`):
  no waves, reflections, fresnel or shoreline.
- Beyond the 210 m map edge there is nothing; fog hides the void.
- No props tell the story of the collapse (barricades, sandbags, abandoned
  camps, signage, graffiti, power lines, fences).
- Weather exists only as a sky tint and fog distance; rain and storms have no
  particles, sound, lightning, wet surfaces or wind.

## 7. Particle and visual effects

- Effects are 48 blood spheres, 32 wood-chip boxes, 12 spit spheres and 16
  one-pixel `THREE.Line` tracers (`engine.ts:340-376`), all opaque meshes.
- Hearth fire is four additive cones (`actors.ts:354-369`). No smoke, embers,
  sparks, muzzle smoke, impact dust, decals or explosions.

## 8. Camera

- Third-person rig recomputed each frame with exponential lerp
  (`engine.ts:3066-3091`). No collision: the camera passes through walls and
  buildings (visible in the baseline screenshot next to the farmhouse).
- Shake is uniform random jitter on position (`engine.ts:3075-3079`) — no
  rotational component, no frequency control. No recoil kick, no sprint FOV,
  no death or event camera.

## 9. Gameplay mechanics

The previous pass fixed the systemic bugs (ammo pools, raids, structure
damage, survivor death, ending). Remaining feel issues: instant player
acceleration (`engine.ts:1350-1351`), no headshots or hit-zone damage, hit
feedback limited to a HUD marker and a beep.

## 10. Enemy AI and NPC behaviour

- Perception is a radius check (`engine.ts:1925`): zombies see through walls
  and hear the player's *current* position rather than the noise location.
- Navigation is straight-line steering with a random sidestep when blocked
  (`engine.ts:1997-2027`). Raiders hug the first wall in their path instead of
  looking for the gap the player left in the palisade.
- No states beyond "chase / wander", no search behaviour after losing the
  target, no group coordination.

## 11. Audio

- Fully synthesised beeps and noise bursts (`audio.ts`). Stereo pan only — no
  distance attenuation, no HRTF, no reverb, no occlusion.
- Ambience is one sine drone (62 Hz). No wind, birds, insects, rain or fire.
- No music system.

## 12. UI/UX

The HUD, menus and panels from the previous pass are solid and consistent
(tokens in `components/game/tokens.ts`). Gaps: graphics settings are a two-way
toggle, there is no loading feedback while the engine boots, no performance
overlay, no accessibility options beyond shake and invert-Y, no photo mode.

## 13. Physics and collision

AABB grid with circle resolution (`world.ts:19-55`, `527-558`) — correct and
cheap. Gaps: no terrain height, so jumping and falling are against a flat
plane; vehicles have no suspension or body roll.

## 14. Performance bottlenecks

1. Per-character unique geometry and ~25 meshes per actor (see §5).
2. Hot-path allocations: `new THREE.Vector3` per pellet and per tracer
   (`engine.ts:1602-1613`, `1650`), `this.fwd.clone()` every frame
   (`engine.ts:3071`), map data rebuilt with `filter/map` every 6 frames.
3. All 200 trees are one instanced mesh, so they are drawn and shadowed even
   when behind the camera (instanced meshes are culled as a whole).
4. No dynamic resolution; one pixel-ratio cap for every device.

## 15. Loading and asset management

No assets are loaded (everything is code-generated), which keeps the bundle
small; the cost moves to start-up, where shaders compile lazily and the first
raid hitches as zombie materials compile mid-game.

## 16. Code architecture and technical debt

`engine.ts` mixes rendering, simulation and presentation. New systems in this
upgrade go into focused modules (`src/game/gfx/*`, `src/game/anim/*`) with the
engine reduced to orchestration where it is touched.

---

## Engine limits and the practical alternative chosen

| Requested | Limit in a WebGL2 browser game | Implemented instead |
| --- | --- | --- |
| Real-time global illumination | No hardware ray tracing; probe GI needs baking tools. | Sky-driven image-based lighting regenerated with the time of day, plus SSAO. |
| Screen-space reflections | `SSRPass` re-renders the scene (doubles draw calls). | Environment-map reflections with fresnel; wet surfaces and water reflect the live sky. |
| Volumetric lighting | No 3D froxel volumes in WebGL2 at acceptable cost. | Analytic height fog with sun in-scattering + screen-space crepuscular rays. |
| High-res photographic textures | No asset pipeline; downloading texture packs would add tens of MB. | GPU-generated PBR texture sets (albedo, normal, roughness, AO) at up to 1024². |
| Motion-captured animation | No mocap data or skinned assets. | Procedural animation with gait cycles, two-bone IK foot planting, hit reactions and procedural deaths. |
| Texture streaming | All textures are generated locally. | Texture resolution scales with the quality preset. |

---

## Roadmap (priority order, all implemented in this pass unless noted)

1. **Rendering pipeline** — HDR render target, SSAO, bloom, god rays,
   motion blur, depth of field, colour grading/tone mapping, vignette, film
   grain, chromatic aberration, FXAA, sharpening; procedural sky with sun,
   moon, stars and clouds; sky-driven IBL; height fog with in-scattering;
   texel-snapped shadows with a sun that moves; Low → Cinematic presets;
   dynamic resolution.
2. **Materials** — GPU PBR texture generator; terrain splat shader (grass,
   dirt, rock, gravel); rain wetness and puddles on every outdoor material.
3. **Environment** — heightfield terrain with grounded actors, instanced
   grass/trees/bushes with wind and per-chunk culling, procedural building kit,
   storytelling props, water shader, distant mountains, rain and lightning.
4. **Characters and animation** — shared-geometry rigs with knees and elbows,
   procedural locomotion, leg IK, weapon hand IK, idles, hit reactions,
   procedural deaths, zombie gait variants.
5. **VFX** — pooled billboard particle system: fire, smoke, embers, muzzle
   flash, impacts, blood and decals, acid, dust, debris, rain splashes.
6. **Camera** — collision, spring smoothing, trauma-based shake, recoil kick,
   sprint FOV, death camera, dusk reveal.
7. **Audio** — HRTF spatialisation, distance attenuation, reverb, occlusion,
   layered weapon sounds, ambience (wind, birds, insects, rain, fire),
   dynamic music driven by threat.
8. **AI** — line-of-sight perception, noise investigation, search state,
   flow-field navigation for raids, headshots and hit zones.
9. **UI/UX** — graphics settings with presets and advanced toggles, boot
   progress, performance overlay, accessibility (reduced motion, captions),
   photo mode.
10. **Performance** — shared geometry, merged rig segments, chunked instancing,
    light pooling, shader warm-up, adaptive resolution.
11. **QA** — typecheck, lint, production build, scripted browser passes on
    desktop and phone viewports, draw-call budget per preset.

Progress against this list is recorded in the next section.

---

## Results

Everything below is in the code and was exercised in a browser in this pass.
"Verified" means the game was driven by scripts in headless Chromium and the
frames were inspected, unless a line says otherwise. Code grew from ≈7,900 to
≈17,500 lines across `src/game/` and the HUD.

### What shipped

1. **Rendering** (`gfx/post.ts`, `gfx/sky.ts`, `gfx/atmosphere.ts`). The pipeline:
   - HDR scene target.
   - Ambient occlusion from the depth buffer.
   - Bloom with a mip chain.
   - Crepuscular rays.
   - Eye adaptation.
   - Depth of field, camera motion blur.
   - AgX tone mapping with grading in display space.
   - Vignette, grain, chromatic aberration.
   - FXAA plus sharpening.
   - Dynamic resolution: drops when a frame takes over 21 ms, recovers under 15.5 ms, never below 55%.

   The sun and moon follow a real solar path. The sky is re-captured into the
   environment map as the time of day changes, so reflections and ambient
   light follow dawn, dusk and storms. Fog is height-based and picks up
   sunlight. The shadow camera is texel-snapped, so shadows don't shimmer as
   the player moves.
2. **Materials** (`gfx/texgen.ts`). Twenty-one PBR texture sets (albedo,
   normal, roughness, AO, height or metalness) are generated on the GPU at
   start-up, sized by preset.
   - The terrain blends four layers by height.
   - Rain darkens and glosses every outdoor surface and pools in puddles.
3. **Environment** (`gfx/terrain.ts`, `gfx/kit.ts`, `gfx/foliage.ts`, `gfx/water.ts`, `gfx/weather.ts`):
   - A 470 m heightfield valley with roads, building lots, a river and a lake, plus distant hills out to 1.4 km.
   - Buildings assembled from a kit (frames, siding, roofs, porches, windows) and storytelling props.
   - Chunked instanced trees with near and far LOD; GPU grass. Both sway in the wind.
   - Water with depth colour and shore foam.
   - GPU rain, lightning and thunder.
4. **Characters** (`anim/body.ts`, `anim/rig.ts`). Procedural skinned bodies with
   shared geometry:
   - Two-bone IK plants the feet on the terrain and puts the hands on the weapon.
   - Procedural gaits for each zombie type.
   - Hit reactions, attacks and procedural deaths; bodies linger as corpses.
5. **VFX** (`gfx/particles.ts`). Pooled billboard particles in two draw calls:
   - Fire, smoke, embers, chimney smoke, exhaust.
   - Muzzle blasts and tracers.
   - Blood, dust, impact sparks, splinters, acid.
   - Fireflies.
   - Ground decals.
6. **Camera.**
   - Collision against walls.
   - Trauma-based shake, recoil kick with recovery.
   - Head bob, dynamic FOV.
   - Death orbit; letterbox for story beats.
7. **Audio** (`audio.ts`). Every sound is synthesised:
   - Sounds are placed in 3D with HRTF.
   - Walls muffle what they block.
   - Reverb follows the surroundings.
   - Weapons are layered.
   - Zombies have formant voices.
   - Music is generative and follows threat and tension.
   - On-screen captions for important sounds.
8. **AI** (`engine.ts`, `ai/nav.ts`).
   - Zombies only notice what they can see or hear.
   - They investigate the last noise and search before giving up.
   - Raids path to the hearth on a flow field that treats player walls as
     costly rather than solid, so a closed ring is breached at its weakest point.
   - Bullets stop at walls; headshots deal ×2.2 (×1.25 against armoured zombies).
9. **UI/UX** (`components/game/*`):
   - Staged loading screen with progress.
   - Settings tabs for graphics (five presets plus per-feature options), controls, audio and accessibility (reduced motion, captions, larger text).
   - Optional performance readout.
   - Photo mode with a free orbit camera and image export.
10. **Performance:**
    - Shared character geometry.
    - Chunked instancing with per-chunk culling.
    - Pooled lights.
    - Half-rate animation for distant zombies.
    - Dynamic resolution.
    - Shaders are compiled during loading. Counting `linkProgram` calls shows
      78 programs built while loading, 5 on the title screen (10 on Ultra)
      and none afterwards, through starting a game, every zombie type,
      storms at night, gunfire and photo mode. Before this fix, starting a
      game compiled 54 programs and the first zombies compiled 4 more.
    - Three fixes made that true:
      - **Constant light count.** Pooled lamp and fire lights stay in the
        scene at zero intensity instead of being hidden. three.js recompiles
        every lit shader whenever the number of lights changes, which used to
        happen at dusk and while walking between lit buildings.
      - **Correct target.** The loading compile now runs against the HDR target
        the world actually draws into. Before, 34 of the programs it built were
        variants for screen output that the game never used.
      - **Warm-up.** Every post-processing pass, and one zombie of each type,
        are compiled during loading.
    - The terrain no longer casts shadows, since the valley floor only needs to receive them.
    - Characters lost about 30% of their triangles with no visible change at play distance.

### Measured cost per preset

Exact draw calls and triangles per frame, all passes included (shadow maps,
colour, post). Measured at noon at the homestead, then again with 30 zombies on
screen.

| Preset | Homestead draws | Homestead triangles | Raid draws | Raid triangles |
| --- | ---: | ---: | ---: | ---: |
| Low | 277 | 0.70 M | 449 | 0.89 M |
| Medium | 368 | 1.17 M | 712 | 1.55 M |
| High | 371 | 1.17 M | 715 | 1.55 M |
| Ultra | 737 | 3.06 M | 1,321 | 3.71 M |
| Cinematic | 740 | 3.06 M | 1,324 | 3.71 M |

Effect of the final optimisation:

| Scene | Before | After |
| --- | ---: | ---: |
| Ultra, homestead | 4.37 M | 3.06 M |
| Ultra, raid | 5.28 M | 3.71 M |
| High, raid | 1.90 M | 1.55 M |
| Low, raid | 0.97 M | 0.89 M |

Against the original baseline of 201 draw calls and 47.6k triangles, the scene
now carries far more geometry. Most of it is the terrain, the grass and
foliage, and the detailed buildings.

The client bundle is 1.35 MB of JavaScript (392 KB gzipped). Nothing else is
downloaded: textures, meshes and sounds are all generated on the device.

### Not verified, and known limits

- **Frame rate on real hardware.** All measurements ran on software rendering
  (SwiftShader), where Low reaches about 20 fps at 1024×576 and higher presets
  take seconds per frame. Draw-call and triangle counts are exact, but real
  GPU frame times were not measured, and the dynamic-resolution thresholds have
  not been tuned on real devices.
- **Phones.** Layout was checked at iPhone 13 size. Touch devices start on
  Low, or Medium with 6 GB of RAM and 8 cores. Performance on a real phone was
  not measured.
- **Gamepad.** The original game's controller support (`input.ts`) is kept but
  was not tested with a physical controller.
- **Audio** was checked for errors only. A headless browser can't listen, so
  the mix has not been balanced by ear.
- **Full campaign.** The eight objectives through the radio ending were not
  played start to finish in this pass. Raids, weather, day and night, combat,
  photo mode and menus were exercised with scripted scenarios.
- The engine-level substitutions in the table near the top of this file still
  apply. No real-time GI, screen-space reflections, volumetric froxels or
  motion capture are possible within this stack.

---

## Second pass: assets and look

This pass answered "the player, NPCs, buildings, vehicles and weapons look low
quality, and the graphics still look poor". Everything is still generated in
code; no downloaded models or textures.

### What changed

- **Sculpted characters** (`anim/sdf.ts`, `anim/body.ts`). Bodies are modelled as
  signed-distance sculptures and meshed with surface nets, then skinned to the
  existing 18-bone skeleton, so every animation still works.
  - Shapes: anatomical torso, shoulders and limbs; hands with jointed fingers
    (a relaxed grip for humans, claws for zombies); boots with soles; layered
    clothing (jackets with collars and pockets, tucked shirts, belts with
    buckles, trousers).
  - Faces: jaw, cheeks, brow ridge, nose, lips, ears, eyelids, eyeballs with
    irises, and eyebrows. Zombies get sunken sockets, hollow cheeks and open
    mouths.
  - Headwear and gear: hair, beanies, caps, hoods and helmets; backpacks with
    straps and a bedroll; armour plates.
  - Skin weights come from the shapes each vertex sits on, so joints bend
    smoothly.
  - Arms, legs and torso are meshed separately so they never fuse when limbs
    move, and clothing seams hide where they meet.
  - Each body has a near model and a far model; characters beyond 8–24 m
    (by preset) use the far one.
  - Bodies are built in a Web Worker while the world loads. Hands, boots and
    faces are shared between templates.
  - On Low, the far model is used everywhere.
- **Cars** (`gfx/vehicles.ts`). Sculpted sedan and van bodies:
  - Wheel arches, sloped hood and trunk, a cabin with tapered sides.
  - Glass with A/B/C pillars, headlights, taillights, grille, bumpers, mirrors,
    door handles and plates.
  - Wheels with rounded tyres and spoked rims.
  - Wrecks have rusted bodies, a flat tyre and broken windows.
  - Each car is a three-level LOD object instead of being merged into the
    world, so distant and off-screen cars cost almost nothing.
  - The paint texture now shows small chips instead of large primer and rust
    blotches.
- **Weapons** (`gfx/weapons.ts`). Sculpted pistol, rifle and shotgun, plus a
  knife:
  - Pistol: slide serrations, ejection port, sights and a stippled grip.
  - Rifle: top rail, vented handguard, flash hider and curved magazine.
  - Shotgun: vent rib and a grooved wooden pump.
  - Knife: bevelled blade.
  - Each weapon is one mesh per material.
- **Buildings** (`gfx/kit.ts`).
  - Real lap siding and board-and-batten geometry, cut around every window
    and door.
  - Curtains in most windows instead of black rectangles.
  - Stepped shingle courses on pitched roofs.
  - Less peeled paint on siding.
- **Look.**
  - Tone mapping: AgX now applies its contrast and saturation look, removing
    the grey, washed-out cast.
  - Fog: clear-day density is halved, so the foreground is clean while
    distance keeps its depth.
  - Lens effects: less film grain and vignette.
  - Asphalt: less speckled.
  - Skin: tones less orange.

### Measured cost

Draw calls and triangles per frame, all passes, same scenes as above.

| Preset | Homestead | Raid (30 zombies) |
| --- | ---: | ---: |
| Low | 268 / 0.73 M | 470 / 0.84 M |
| Medium | 361 / 1.25 M | 765 / 1.48 M |
| High | 368 / 1.26 M | 772 / 1.49 M |
| Ultra | 746 / 3.31 M | 1,432 / 3.69 M |

Against the first pass, triangles are within about 8% either way. Near
characters cost more, but most zombies in a raid now draw their far model, and
cars beyond 26 m drop to a few thousand triangles. Shader compilation is still
complete before play: 78 programs while loading, 5 on the title screen, none
afterwards.

### Limits

- The near character models are about 20–30k triangles. They are only used
  close to the camera.
- Fingers are posed in one relaxed grip rather than animated per weapon.
- Hand placement on weapons uses the existing grip points.
- As before, real-GPU frame rates were not measured here.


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

Progress against this list is recorded at the end of the file once each stage
is verified.

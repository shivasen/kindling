# Kindling — game mechanics audit

A read of every file under `src/game/` plus `src/components/game-app.tsx`, with the
tuning numbers re-derived arithmetically rather than eyeballed. Nothing in the
codebase has been changed. Findings are labelled `B*` (broken), `D*` (degenerate or
inert) and `R*` (recommendation) so they can be picked off by name.

Method note: every `file:line` citation below was re-opened and confirmed against the
source, and every "never read / never called / no code path does X" claim was confirmed
by grepping the whole tree rather than by reading in one place. The numbers come from a
standalone arithmetic model of the tuning constants. What could *not* be done is runtime
verification — the workspace has no `node_modules` and the package registry is
unreachable from here, so `tsc`, `eslint`, the dev server and the browser smoke test were
all unavailable. Treat the static and numeric findings as checked, and anything about
feel or frame cost as reasoned rather than measured.

---

## The short version

Kindling presents as a settlement-defence game. The title screen promises "raise
walls, plant food, send people into the ruins" and the standing objective is "fortify
Hearth Farm … last until the radio answers". Mechanically, none of those three things
exist yet:

**Walls cannot be attacked.** `Structure` carries an `hp` field, set to 80 at
construction (`engine.ts:505`) and never read or decremented again. Grep the whole game
for damage application and you find exactly six sites: four damage zombies
(`engine.ts:881`, `1000`, `1022`, `1078`) and two damage survivors (`engine.ts:1145`,
the `sick` event, and `sim.ts:116`, the starvation drain). No code path damages a
building. A palisade is a collision box, so its only function is to make zombies press
against geometry indefinitely. Turrets, gates, spike beds and watchtowers are therefore
optional decoration rather than a defensive investment.

**Nobody can be harmed except the player.** Survivors never die. `sim.ts:134` clamps
`s.hp` at zero and nothing ever removes a survivor from the array. A survivor at 0 hp
keeps farming forever. Zombies only ever path at the player (`engine.ts:954-956`) and
despawn once 120 m away (`engine.ts:957`), while spawns are seeded 28–68 m from the
*player* and explicitly skipped within 16 m of the world origin
(`engine.ts:926-934`) — the one exception being a partial reroll toward a danger-4
location when the player is already near one (`engine.ts:930-932`). The consequence is
structural: your homestead is unreachable by the threat model. Walking away from base
makes base perfectly safe.

**There is no ending.** The radio mast is a mesh (`actors.ts:340`) and a build cost.
No engine code references it. `objective` is a constant string set once in
`initialHud` (`store.ts:99`) and never updated. The only loss condition is the
player's own health reaching zero.

Underneath that, difficulty barely scales and the economy has a broken pipe in it.
Both are covered below.

---

## Part 1 — Things that are simply broken

### B1. Scavenged ammunition never reaches your gun

This is the most consequential bug in the game. There are two separate ammunition
pools:

- `this.res.ammo` — the settlement store, spent by sentries (`engine.ts:1023`) and by
  guard survivors (`engine.ts:1078`).
- `this.reserve` — the player's own carried rounds, the only thing `reload()` draws
  from (`engine.ts:904-906`).

Every ammunition source in the game writes to the first pool. Looting an ammo can calls
`addRes(this.res, gain)` (`engine.ts:786`), and the airdrop event does
`addRes(this.res, { ammo: 16, … })` (`engine.ts:1160`). Neither touches `reserve`. The
only income for `reserve` in the entire codebase is `this.reserve += 1` per zombie
killed (`engine.ts:915`).

Worse, the HUD prints the two pools added together — `ammoStock: this.res.ammo +
this.reserve` (`engine.ts:1290`) — so the player watches a healthy-looking ammo number
climb as they loot, while the number that actually feeds their weapon is quietly
draining. The reserve starts at 36.

Net reserve change per walker killed, at day 1:

| Weapon | Shots to kill a walker | Net reserve per kill |
| --- | --- | --- |
| Sidearm | 3 | −2 |
| Breacher | 1 | 0 |
| Carbine | 3 | −2 |

So the shotgun is the only sustainable firearm, by accident, and the carbine — the
strongest gun in the game — is a slow-acting trap with no feedback explaining why it
ran dry. Fixing this one line probably changes the feel of the game more than anything
else on this list.

### B2. Only 18 zombies can ever exist, and their models don't match their type

The pool is built once in the constructor with eighteen entries
(`engine.ts:215-219`), typed by index: `i % 7 === 0 ? "runner" : i % 11 === 0 ?
"brute" : "walker"`. That yields three runner-shaped meshes, one brute-shaped mesh and
fourteen walker-shaped meshes, permanently.

`spawnAround()` then reassigns `zmb.kind` on respawn (`engine.ts:939`) and rebuilds
`hp` from the new kind — but never rebuilds the mesh. `makeZombie` is what applies
kind-specific geometry: the 1.38× scale for brutes, the metal chest plate for armored,
the bile sac for spitters, the bent-over hips for crawlers (`actors.ts:63-71`,
`actors.ts:122-125`, `actors.ts:236`). None of that is reapplied.

From day 5, when brutes unlock, you are fighting 364 hp brutes that look exactly like
the 72 hp walkers beside them, and from day 7, armored zombies with no visible armour.
There is no health bar and no hit-flinch, so the player has no way at all to tell them
apart. This is the single biggest readability failure in the game.

Second consequence: `MAX_ZOMBIES` is 42 and `spawnAround` targets `min(38, 8 + day*2 +
night*10)` (`engine.ts:920`), but the pool caps the real population at 18. Day 1 night
already wants 20. **Every night from the first one onward is population-saturated**,
which means the count term of the difficulty curve is inert for the entire game. The
only thing that actually escalates is `hp * (1 + day * 0.06)` and the kind mix
unlocking on days 3, 5 and 7.

### B3. The save file is write-only

`writeSave` is called once per dawn (`engine.ts:1198-1206`) and persists `day`, `res`,
`health` and `seed`. `loadSave` is defined at `store.ts:148` and **called from
nowhere**. Even if it were wired up, the payload omits the player's position, the
buildings, the survivors and the time of day, so there is nothing meaningful to
restore. Right now the game writes to `localStorage` every four minutes and never reads
it back.

### B4. Restarting leaks invisible walls forever

`spawnBuild` pushes an AABB into the shared `world.colliders` array
(`engine.ts:509-516`). Nothing ever removes one — there is no demolish path, and
`reset()` removes the building meshes from the scene and clears `this.builds`
(`engine.ts:421-422`), but leaves every collider in place.

Choosing "New valley" from the pause menu therefore leaves the previous run's palisades
standing as invisible collision geometry, and they accumulate across every restart in
the session. The player walks into walls that aren't there. It also compounds the
`resolveCircle` cost noted in D8.

### B5. Buildings can be placed inside each other, and inside you

`updateBuild` snaps a ghost to the grid and places on click with no validity test of any
kind (`engine.ts:765-777`) — no overlap check against existing structures, no check
against world geometry, no check against the player's own position. Because the ghost
sits only 8 m ahead of the player while the build camera pulls back to 22 m and up to
18 m (`engine.ts:1218-1219`), it is easy to place a structure on top of yourself and
become permanently stuck inside a collider with no demolish command to escape. There is
also no rotation control: the ghost's yaw is snapped from the camera yaw
(`engine.ts:772`), so orienting a gate means physically turning around.

### B6. Touch players cannot open the build panel at all

The engine sets `input.coarse` using `maxTouchPoints > 1` (`engine.ts:154-155`), then
calls `input.attach()` (`engine.ts:243`), whose own initialiser overwrites it with
`maxTouchPoints > 0` (`input.ts:30-31`). The engine's line is dead, and the surviving
test is true for any touch-capable device — including a normal Windows laptop with a
touchscreen, which reports `pointer: fine` but a nonzero touch point count.

Such a user gets the touch build: thumb-drag movement and look zones over the lower
screen, no pointer lock, and the desktop navigation column hidden
(`game-app.tsx:186`). That column is the only button route to the **build panel** — the
touch overlay offers Jump, Use, Fire and Pause and nothing else (`game-app.tsx:550-573`),
and the pause menu offers People but not Build (`game-app.tsx:461-463`). So on a real
phone, where there is no keyboard to press B (`engine.ts:544`), **the build panel is
unreachable entirely** — half the game is inaccessible. This is arguably the worst bug
in the list after B1. A touchscreen laptop escapes the trap only because it still has a
B key.

### B7. On a gamepad, the fire button also jumps

`pollGamepad` maps `fire` to right trigger **or** button 0, and `jump` to button 0
(`input.ts:158-159`). Button 0 is A/cross. Every jump discharges a round; every shot
with A hops.

### B8. Driving is invulnerability, and the vehicle meshes desync

`hurt()` returns early whenever `this.driving` is true (`engine.ts:1088`), so a vehicle
is a total immunity field. It also cannot run zombies over — no vehicle-versus-zombie
check exists — so the truck is strictly a safe-travel button.

Separately, `updateDrive` addresses the mesh by kind rather than by index —
`vehicleMeshes[this.driveKind === "truck" ? 0 : 1]` (`engine.ts:753`) — while
`tryInteract` picks the vehicle by index (`engine.ts:803-817`). The world happens to
declare truck at index 0 and sedan at index 1 (`world.ts:343-344`), so it works today,
but adding a second truck silently teleports the wrong car. Exiting also drops you at
the vehicle's centre, inside its collider.

### B9. The engine sound spawns 60 oscillators a second

`updateDrive` calls `this.audio.engine()` unconditionally whenever speed exceeds 1
(`engine.ts:751`), and `updateDrive` runs inside the fixed step at 60 Hz. Each call
constructs a fresh `OscillatorNode` and `GainNode` (`audio.ts:36-49`). That is 60
oscillator allocations per second of driving, against a rate-limited design elsewhere
(footsteps correctly gate on a timer, `audio.ts:82-92`).

### B10. Three unused imports

`engine.ts:25` imports `initialHud` and `useGameStore`; `engine.ts:28` imports the
`LootSpot` type. None are referenced. `@typescript-eslint/no-unused-vars` is configured
as `warn` and `noUnusedLocals` is absent from `tsconfig.json`, so neither the build nor
the lint gate fails — but they will show as warnings.

---

## Part 2 — Systems that exist but do nothing

### D1. The colony sim runs 30× faster than the clock it shares

`engine.ts:638-643` accumulates `simAcc` and, once it exceeds one second, calls
`tickSettlement` with `dtDay = simAcc / 8`. That means roughly `0.127` "days" of colony
simulation per real second. Over a 240-second in-game day that totals **30 dtDay units
per single day/night cycle**.

Every rate in `sim.ts` is therefore multiplied by thirty relative to what the constant
names imply, and the player's own hunger and thirst run on a completely different,
real-time clock (`engine.ts:628-629`). Two time bases, one of them arbitrary. Concrete
consequences:

| Rate as written | Actual effect per in-game day |
| --- | --- |
| Well `+3.2/dtDay` water | +96 water — the 80-unit store cap is saturated by one well |
| Kitchen `+0.4/dtDay` food | +12 food, free, requires only `food > 0` |
| Generator `−0.8/dtDay` fuel | −24 fuel; a generator costs 6 fuel and runs dry in 8 hours of game time |
| Survivor hunger `−6.5/dtDay` | −195 hunger per head |
| Fatigue awake `+5/dtDay` | +150, so the 85 sleep threshold arrives in 0.57 days |
| Fatigue asleep `−28/dtDay` | −840, so 85→25 takes 17 seconds of sleep |

Fatigue thrashes on and off within seconds, which is why survivors visibly snap between
jobs. And the generator is the clearest casualty: it consumes four times its own build
cost per day to produce `power`, which is computed in two places (`sim.ts:85`,
`engine.ts:1294`), displayed in the inventory panel (`game-app.tsx:408`) and consumed
by nothing.

### D2. Starvation cannot realistically happen

`sim.ts:107-121` has two feeding branches. The emergency branch fires below 15 hunger
and buys 35 hunger for 1 food. The maintenance branch fires below 70 hunger and buys
`10 * dtDay` hunger for `0.15 * dtDay` food — that is 66.7 hunger per food, **1.9×
more efficient than the emergency meal**. Since the cheap branch runs constantly,
hunger converges to about 70 and parks there. The emergency branch, the morale penalty
and the hp drain attached to it effectively never fire unless the food store hits
exactly zero.

Net upkeep works out lower than the constants suggest. The maintenance branch only
fires while hunger sits under 70, and it restores `10 * dtDay` against a `6.5 * dtDay`
drain, so at equilibrium it runs roughly 65% of the time — about **2.9 food per
survivor per day**, not the 4.5 that `0.15 * dtDay` implies at full duty. One worked
plot yields 14.7 food/day, so a single plot feeds five people. A worked glasshouse
yields 40.3 food/day — seven times what the two starting survivors eat, and most of it
overflows the 80-unit food cap and is discarded (`sim.ts:138-141`).

### D3. Half the jobs are labelled but unimplemented

The people panel offers eight jobs (`game-app.tsx:285`). `updateSurvivors`
(`engine.ts:1031-1085`) branches on exactly four: `farm`, `guard`, `sleep` and
`scavenge` — and `scavenge` merely jitters the survivor a fraction of a metre in place
and produces nothing (`engine.ts:1058-1061`). `cook`, `build` and `idle` have no
behaviour anywhere. `heal` is handled in `sim.ts:124-130` but only in aggregate, not by
position.

`defaultJob` will actively assign `build` to anyone with `build >= 6` (`sim.ts:151`),
so a builder is auto-assigned to a job that does nothing. Kitchens produce food with no
cook assigned; farms produce at 60% with no farmer, which is the only job that has any
mechanical consequence at all — and even that is a single global flag, since
`survivors.some((s) => s.job === "farm" && s.hp > 20)` (`sim.ts:88`) means one farmer
works every plot on the map at once. Assigning a second one changes nothing.

### D4. Weapon design collapses to one dominant gun

`WEAPONS` declares a `spread` field for all four weapons (`config.ts:113-121`).
**Nothing reads it.** `pellets` is read, but only as a flat damage multiplier —
`const dmg = w.dmg * w.pellets` (`engine.ts:880`) — so the shotgun deals its full
seven-pellet payload to a single target at maximum range with no cone and no falloff.

| Weapon | Damage/shot | DPS | Range |
| --- | --- | --- | --- |
| Knife | 22 | 33.0 | 1.7 m |
| Sidearm | 28 | 84.0 | 42 m |
| Breacher | 84 | 95.2 | 18 m |
| Carbine | 20 | **173.3** | **70 m** |

The carbine wins on sustained damage, rate of fire, range and magazine size
simultaneously; the breacher's only remaining edge is per-shot damage, which matters
solely against the brute. There is no trade-off curve — the sidearm is strictly
dominated, and the only thing holding the carbine back is the invisible reserve bug in
B1. There is no recoil, no accuracy penalty for movement or sprinting, and no
aim-down-sights, despite right-click being captured into `input.adsHeld`
(`input.ts:16, 55`) and never read.

Targeting is a `dot(dir) > 0.92` cone (`engine.ts:872`), roughly 23° wide, and only the
nearest zombie in that cone is ever hit — so the shotgun physically cannot hit two
zombies. Melee is worse: `to.dot(dir) > 0.92 || (w.melee && dist < w.range)` means the
knife connects with anything inside 1.7 m **in any direction, including directly
behind you.**

### D5. Zombie types are stat blocks with no behaviour

`updateZombies` (`engine.ts:949-1005`) has exactly one kind-specific branch: the
screamer's summon (`engine.ts:976-983`), which is real and works. Everything else is a
straight-line chase at `def.spd`.

The spitter never spits — 11 damage delivered by walking into you. The brute never
smashes, never staggers you, never breaks anything. The armored zombie has no armour
mechanic; it is 160 hp with a chest plate that, per B2, usually isn't even rendered.
The crawler is a normal chaser at 0.85 scale. `ZDEFS[].salvage` is **never read**
(`config.ts:127-133`), and it is barely populated anyway — brute `metal: 2`, armored
`metal: 1`, walker `food: 0`, and four kinds with an empty object. `killZ` instead
grants a flat `rng() > 0.7 ? 1 : 0` food regardless of what died.

There is no separation force, so a pack converges to a single point and stacks into what
looks like one zombie. There is no pathfinding, so a wall makes them press against it
forever. And there is no noise model: gunfire, sprinting and building are all silent to
the AI, so stealth has no representation despite the day/night aggro radius
(28 m day, 48 m night, `engine.ts:962`) implying it. That line also carries a redundant
clause — `d < (night ? 48 : 28) || d < 18` — where the second test can never decide
anything.

### D6. Defence economics are inverted

Measured damage-per-unit-of-ammunition:

| Defence | Damage per ammo | Targets | Notes |
| --- | --- | --- | --- |
| Sentry | 60 | one at a time | 22 m, fires through walls, no line-of-sight test |
| Guard, combat 3 | 120 | **every** zombie within 10 m | |
| Guard, combat 8 | 320 | **every** zombie within 10 m | |
| Spike bed | ∞ | every zombie within 1.6 m | 18 dps, no running cost |

A competent guard is 5.3× more ammo-efficient than a sentry *and* hits every target at
once, because the ammo drain sits inside the per-zombie loop right beside the damage
(`engine.ts:1074-1082`). The sentry — costing 12 metal and 20 ammo — is the worst option
in the game. Spike beds are free to run, but their 1.6 m radius only matters at a
chokepoint zombies actually walk into, and since zombies path only at the player
(`engine.ts:954-966`), in practice a spike bed does damage only while you stand next to
it. None of this is legible to the player, and none of it survives contact with the
headline finding: no defence matters while nothing threatens the settlement.

### D7. Events fire on a timer, ignore game state, and often ignore your choice

`eventAcc` starts at 80 (`engine.ts:134`) and resets to `55 + rng() * 50`
(`engine.ts:644-648`), so an event arrives every 55–105 seconds regardless of what is
happening. Nothing about starvation, low morale, an empty store or a large horde can
trigger one, and no event checks state before offering a choice.

Several outcomes don't read the choice at all. `horde` spawns eight waves either way and
only the flavour text differs (`engine.ts:1106-1109`). `radio` prints a line and does
nothing — it does not mark the checkpoint it claims to mark. `drop` grants its crate
unconditionally (`engine.ts:1159-1161`). `merchant` silently degrades to "They drive on"
when you have under 8 food (`engine.ts:1110-1115`), giving no indication that the trade
failed on affordability rather than on your decision. `dispute` always adjusts
`survivors[0]` and `survivors[1]` (`engine.ts:1125-1136`), which are permanently Mara
and Cal no matter who is actually arguing.

### D8. Collision is an O(actors × colliders) linear scan

`resolveCircle` (`world.ts:433-464`) tests a circle against every AABB in the world,
and it is called once per player step plus once per live zombie per fixed step
(`engine.ts:718`, `engine.ts:988`). The world seeds about 155 colliders before any
player construction — 26 town and outpost boxes, 18 fence posts, roughly 106 trees
(every instance scaled above 1.15, which is about 53% of them) and five wrecks — and
player structures add up to 80 more, permanently, per B4.

At the 18-zombie cap that is roughly 2,900 AABB tests per fixed step against the bare
world, rising past 4,400 once the build cap is reached, and growing without bound across
restarts. It runs today, but it is the first thing that will bite if the zombie pool is
enlarged to fix B2.

### D9. Smaller inert pieces

Weather is chosen each dawn (`engine.ts:623`) and only tints the sky and pulls fog in
(`engine.ts:1177-1181`). It does not affect movement, visibility rules, farm yield or
zombie behaviour — the glasshouse's "grows in any weather" description describes a
mechanic that doesn't exist. `threat` in the HUD is `isNight() ? 3 + day * 0.2 : 1`
(`engine.ts:1293`), a decorative restatement of the clock; the `threat` that
`tickSettlement` computes is thrown away along with `power`, `beds` and `avgMorale`,
because the return value is never assigned (`engine.ts:641`). Stone has no source: the
loot table rolls food, water, wood, metal, meds, ammo and fuel, never stone
(`sim.ts:43-70`), so the lifetime supply is the 16 units in `START_RES` — two cisterns,
or one cistern and two watchtowers, and then the resource is dead. Sprinting requires
`mz > 0.2` (`engine.ts:697-700`), so you cannot sprint sideways or backwards, and
stamina governs nothing but sprint — jumping is free and spammable. Audio is entirely
non-positional beeps, so there is no directional cue for an approaching zombie, which
matters a great deal in a night-defence game. Eating and drinking are buried at the
bottom of `tryInteract`'s priority chain behind loot, vehicles and recruits
(`engine.ts:833-843`), gated on being below 70, with no dedicated control.

---

## Part 3 — Recommendations

Ordered by how much the game changes per unit of work. All four axes you picked are
represented; R1–R4 are the ones I'd do first.

### R1. Make structures destructible — the siege loop

This is the keystone. Give `Structure` a real `maxHp` per building type in `BUILDINGS`
(palisade ~120, gate ~200, tower ~180, others lower), then in `updateZombies`, when a
zombie's path is blocked by a structure collider, have it attack the structure instead
of pressing against it: `b.hp -= def.dmg * dt * rate`. On reaching zero, remove the
mesh, **splice the collider** (which also gives you the demolish path B4 and B5 need),
and open a breach.

Give the brute a real role here: 3× structure damage, so a brute in the herd is the
thing that opens your wall while walkers pour through. That single change makes walls,
gate placement, spike beds behind chokepoints and repair-versus-rebuild all meaningful
decisions at once.

Add a `repair` interaction on damaged structures costing wood or metal, and give the
`build` job (currently dead, D3) the behaviour of walking to the lowest-hp structure and
repairing it. That retires D3's worst offender as a side effect.

### R2. Make the homestead a target — night raids

Right now the threat is player-centric by construction. Add a settlement-directed wave
on a schedule you control rather than a proximity treadmill:

At nightfall, compute a raid budget from the day number, spawn that wave at the map edge
along one or two flagged approach vectors, and path it toward the homestead centroid
rather than the player — with the player only becoming a target of opportunity within
some radius. Suspend the `hypot(x, z) < 16` origin exclusion (`engine.ts:934`) for raid
spawns, and exempt raid zombies from the 120 m despawn (`engine.ts:957`) so leaving base
during a raid means coming home to consequences instead of an empty field.

Pair this with a visible "the herd is coming" warning at dusk, and the day becomes
preparation time with a real deadline. That is the loop the title screen already
promises.

### R3. Fix the ammunition pipe and give scarcity somewhere to bite

Collapse the two pools, or connect them: let `reload()` draw from `res.ammo` when
`reserve` is empty, and split the HUD into carried-versus-stored so the number the
player reads is the number that matters. Then remove or sharply reduce the
`reserve += 1` per kill (`engine.ts:915`) — with looting actually working, kill-refund
is no longer load-bearing and it is what makes ammo infinite for shotgun users.

Route `ZDEFS[].salvage` into `killZ` and fill the table in properly — brutes and armored
drop metal, walkers occasionally drop food — so the field starts doing its job. That
gives the player a reason to fight expensive zombies rather than avoid them.

Give stone a source (D9): quarryable rocks — the world already instances 70 of them
(`world.ts:302-312`) — or a `stone` roll on the quarry/ruins loot entries. Otherwise
cut stone from the palette and reprice the cistern and watchtower.

### R4. Make zombie types readable and let the count actually rise

Two parts. First, rebuild the mesh on kind change: either pool per kind (a small array
of each type, cheapest fix) or dispose and re-`makeZombie` on respawn. Without this,
every other combat change is invisible to the player. Second, raise the pool to at least
`MAX_ZOMBIES` so the count term of the difficulty curve stops being inert — which means
doing D8's spatial grid first, or accepting the frame cost.

Add a hit-flinch and a death animation (they currently just vanish, `engine.ts:911-916`)
and a damage-direction indicator on the HUD. These are feedback, not mechanics, but
they are what makes the mechanics perceivable.

### R5. Differentiate combat

Read `spread` — apply a per-pellet cone so the breacher becomes a close-range crowd
tool that can hit several zombies, and stop applying `pellets` as a flat multiplier
(`engine.ts:880`). Add range falloff so the carbine's 70 m reach costs it close-quarters
damage. Retune so each weapon owns a niche: sidearm as the reliable default, breacher for
breaches and packs, carbine for reach and armour at a high ammo price. Restrict melee to
a forward arc — the knife hitting things behind you is a bug in all but name.

Wire `adsHeld` (`input.ts:55`) to a real aim mode: tighter cone, narrower FOV, slower
movement. The input plumbing already exists. Add movement and sprint accuracy penalties
so stamina and positioning start to matter.

Then give the special types their promised behaviour: the spitter a ranged acid arc, the
brute a structure-smash and a knockback, the armored a frontal damage reduction that
rewards flanking or the carbine. The screamer already works and is a good model to
follow.

### R6. Rebuild the colony sim on one clock

Replace the `simAcc / 8` fudge (`engine.ts:640`) with a real fraction-of-a-day —
`dtDay = elapsed / DAY_LEN` — and retune every rate in `sim.ts` against that, so the
numbers in the file mean what they say and the player's needs and the colony's needs
share a time base. Merge the two feeding branches into one so the maintenance path
cannot undercut the emergency path (D2), and let a survivor at 0 hp actually die, with a
morale shock for the rest.

Then give the dead jobs real output: `cook` converts raw food into a higher-value meal
and gates the kitchen bonus; `scavenge` sends a survivor on a timed off-map run that
returns loot with a risk of injury, which finally connects the survivor roster to the
loot economy; `build` repairs, per R1. Make `power` consumed by something — sentry
uptime, glasshouse yield, clinic effectiveness — or drop it and the generator from the
palette.

### R7. Give the game an ending

The objective string already names one: "last until the radio answers". Build the arc
that string describes. Raising the mast starts a countdown that requires sustained power
and a survivor on the radio; the broadcast escalates raid intensity for its duration
(you are advertising your position); surviving to the end of the countdown wins. That
uses the mast, gives `power` a consumer, gives the generator a purpose, gives the radio
event somewhere to point, and turns the map's Checkpoint location into a destination.

Update `objective` as the run progresses (`store.ts:99` — currently a constant), and
add a milestone or two before the endgame so day 3 feels different from day 10.

### R8. Bug fixes worth doing regardless

Wire `loadSave` and widen the payload to include buildings, survivors, position and time
of day (B3). Splice colliders on demolish and clear them in `reset()` (B4). Validate
build placement and add a rotate key and a demolish-with-refund (B5). Add a Build button
to the touch overlay (or a Build entry to the pause menu), then delete the dead `coarse`
assignment in `engine.ts:154-155` and change `input.ts:31` to require `pointer: coarse`
rather than any touch capability so touchscreen laptops keep the desktop scheme (B6).
Split the gamepad's fire and jump bindings (B7). Let vehicles injure zombies and the
player take partial damage while driving, and index the vehicle mesh by the same index
`tryInteract` used (B8). Rate-limit the engine sound (B9). Drop the three unused imports
(B10). Add a spatial hash to `resolveCircle` before enlarging the zombie pool (D8).

---

## Suggested order

**Phase 1 — make the promise true.** R1 destructible structures, R2 night raids
directed at the homestead, plus the collider splice from R8 that R1 needs anyway. After
this phase the game the title screen describes exists.

**Phase 2 — make it legible and fair.** R4 zombie identity and pool size, R3 the
ammunition pipe and salvage, the damage-direction and flinch feedback. After this the
player can see and understand what Phase 1 built.

**Phase 3 — make it deep.** R5 combat differentiation, R6 the colony rebuild.

**Phase 4 — make it finishable.** R7 the radio endgame and objective progression.

The remaining B-items in R8 are small and independent; they can be swept up at any
point, though two are worth pulling forward: B6, because touch players currently cannot
build at all, and B3 (the save), because every later change makes a long run more
valuable to preserve.

---

## Appendix — measured tuning figures

Derived arithmetically from the constants in `config.ts` and the update loops, not
estimated.

Day length 240 s. Player hunger drains 0.35/s (full bar = 1.19 days), thirst 0.4/s
(1.04 days); the player needs about 3 food and 3 water per day. The colony sim advances
30 dtDay units per in-game day.

Zombie hp multiplier is `1 + day * 0.06`: ×1.06 on day 1, ×1.60 on day 10. Walker
58 hp → 88; brute 297 → 448; armored 170 → 256.

Spawn target is `min(38, 8 + day*2 + night*10)` — 10 by day and 20 by night on day 1,
saturating the true 18-mesh cap from the first night onward.

Farm output per in-game day: plot 14.7 food worked / 6.3 unworked; glasshouse 40.3
worked / 17.3 unworked — and a single survivor on `farm` duty counts as the worker for
*every* plot simultaneously (`sim.ts:88`). Store cap is 80 × (1 + 0.25 × stores), applied
to food and water only. Survivor upkeep is about 2.9 food per head per day at
equilibrium (4.5 at full feeding duty).

Starting `res.ammo` of 36 buys 90 seconds of continuous sentry fire.

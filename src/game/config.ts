export type Phase =
  | "title"
  | "playing"
  | "build"
  | "paused"
  | "dead"
  | "won"
  | "event"
  | "settle"
  | "map"
  | "inventory";

export type Job =
  | "idle"
  | "farm"
  | "guard"
  | "build"
  | "cook"
  | "scavenge"
  | "heal"
  | "sleep";

export type ZombieKind =
  | "walker"
  | "runner"
  | "crawler"
  | "screamer"
  | "spitter"
  | "brute"
  | "armored";

export type BuildId =
  | "hearth"
  | "wall"
  | "gate"
  | "tower"
  | "bed"
  | "farm"
  | "kitchen"
  | "well"
  | "workshop"
  | "storage"
  | "clinic"
  | "turret"
  | "spikes"
  | "generator"
  | "radio"
  | "greenhouse";

export type ResourceId =
  | "food"
  | "water"
  | "wood"
  | "metal"
  | "meds"
  | "ammo"
  | "fuel"
  | "stone";

export type WeaponId = "knife" | "pistol" | "shotgun" | "rifle";

export type Difficulty = "settler" | "survivor" | "ashen";

export type Aabb = {
  minx: number;
  miny: number;
  minz: number;
  maxx: number;
  maxy: number;
  maxz: number;
};

export const MAP = 210;
export const CELL = 2.2;
export const PLAYER_R = 0.42;
export const WALK = 5.4;
export const SPRINT = 8.6;
export const DAY_LEN = 300;
export const MAX_ZOMBIES = 40;
export const MAX_BUILDS = 90;
export const HOME_RADIUS = 46;
export const HEARTH_POS = { x: 0, z: 2.5 } as const;
export const SAVE_KEY = "kindling-save-v3";
export const SETTINGS_KEY = "kindling-settings-v1";
/** Fraction of a day the broadcast must stay powered before the radio answers. */
export const BROADCAST_LEN = 1.6;
export const DUSK = 0.74;
export const NIGHT_START = 0.78;
export const NIGHT_END = 0.22;

export function mulberry32(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const DIFFICULTY: Record<
  Difficulty,
  {
    name: string;
    blurb: string;
    zombieHp: number;
    zombieDmg: number;
    raid: number;
    needs: number;
    loot: number;
  }
> = {
  settler: {
    name: "Settler",
    blurb: "Softer nights, fuller crates. For learning the valley.",
    zombieHp: 0.8,
    zombieDmg: 0.7,
    raid: 0.7,
    needs: 0.75,
    loot: 1.3,
  },
  survivor: {
    name: "Survivor",
    blurb: "The intended balance. Every night tests the fence.",
    zombieHp: 1,
    zombieDmg: 1,
    raid: 1,
    needs: 1,
    loot: 1,
  },
  ashen: {
    name: "Ashen",
    blurb: "Bigger herds, emptier shelves. One mistake is enough.",
    zombieHp: 1.25,
    zombieDmg: 1.3,
    raid: 1.4,
    needs: 1.2,
    loot: 0.8,
  },
};

export const LOCATIONS: {
  id: string;
  name: string;
  x: number;
  z: number;
  kind: string;
  danger: number;
  blurb: string;
}[] = [
  { id: "home", name: "Hearth Farm", x: 0, z: 0, kind: "home", danger: 1, blurb: "Your last dry roof." },
  { id: "forest", name: "Pine Hollows", x: -95, z: -72, kind: "forest", danger: 2, blurb: "Timber, mushrooms, teeth." },
  { id: "town", name: "Milltown", x: 118, z: 8, kind: "town", danger: 4, blurb: "Main street never emptied." },
  { id: "highway", name: "Route 9", x: 8, z: 108, kind: "road", danger: 3, blurb: "Wrecks and siphoned tanks." },
  { id: "hospital", name: "St. Brigid", x: 52, z: -128, kind: "hospital", danger: 5, blurb: "Medicine behind the screaming." },
  { id: "depot", name: "Depot Four", x: 108, z: 98, kind: "industrial", danger: 3, blurb: "Steel, fuel, locked cages." },
  { id: "checkpoint", name: "Checkpoint", x: 158, z: -78, kind: "military", danger: 5, blurb: "The army left in a hurry." },
  { id: "fields", name: "West Acre", x: -78, z: 52, kind: "farm", danger: 2, blurb: "Wild grain and a dry well." },
  { id: "lake", name: "Mirror Lake", x: -152, z: 12, kind: "water", danger: 1, blurb: "Clean if you boil it." },
  { id: "ridge", name: "Ash Ridge", x: 6, z: -176, kind: "mountain", danger: 2, blurb: "Lookout over the valley. Loose stone." },
  { id: "traders", name: "Wayfarers", x: -42, z: 86, kind: "camp", danger: 1, blurb: "They'll trade. They'll leave." },
  { id: "raiders", name: "Iron Dogs", x: 168, z: 58, kind: "raiders", danger: 4, blurb: "Take more than they give." },
];

export type WeaponDef = {
  name: string;
  short: string;
  dmg: number;
  rpm: number;
  mag: number;
  /** Cone half-angle (radians) from the hip. */
  spread: number;
  /** Cone half-angle while aiming. */
  adsSpread: number;
  pellets: number;
  melee: boolean;
  range: number;
  /** Damage multiplier at max range (linear falloff from 35% of range). */
  falloff: number;
  /** Radius within which the shot is heard by the dead. */
  noise: number;
  reload: number;
  kick: number;
};

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  knife: { name: "Knife", short: "Knife", dmg: 34, rpm: 110, mag: 0, spread: 0.6, adsSpread: 0.6, pellets: 1, melee: true, range: 2.1, falloff: 1, noise: 3, reload: 0, kick: 0.08 },
  pistol: { name: "Sidearm", short: "Sidearm", dmg: 26, rpm: 220, mag: 12, spread: 0.035, adsSpread: 0.012, pellets: 1, melee: false, range: 46, falloff: 0.7, noise: 32, reload: 1.1, kick: 0.16 },
  shotgun: { name: "Breacher", short: "Breacher", dmg: 15, rpm: 70, mag: 6, spread: 0.13, adsSpread: 0.09, pellets: 8, melee: false, range: 17, falloff: 0.25, noise: 44, reload: 2.1, kick: 0.42 },
  rifle: { name: "Carbine", short: "Carbine", dmg: 18, rpm: 560, mag: 24, spread: 0.07, adsSpread: 0.012, pellets: 1, melee: false, range: 72, falloff: 0.8, noise: 46, reload: 1.7, kick: 0.12 },
};

export type ZombieDef = {
  name: string;
  hp: number;
  spd: number;
  dmg: number;
  r: number;
  h: number;
  color: number;
  /** Multiplier against structures. */
  siege: number;
  /** Damage taken from the front (1 = none blocked). */
  frontArmor: number;
  salvage: { res: ResourceId; min: number; max: number; chance: number }[];
};

export const ZDEFS: Record<ZombieKind, ZombieDef> = {
  walker: { name: "Walker", hp: 60, spd: 1.7, dmg: 9, r: 0.38, h: 1.7, color: 0x6a7a58, siege: 1, frontArmor: 1, salvage: [{ res: "food", min: 1, max: 1, chance: 0.15 }] },
  runner: { name: "Runner", hp: 38, spd: 4.4, dmg: 7, r: 0.32, h: 1.55, color: 0xa07062, siege: 0.6, frontArmor: 1, salvage: [{ res: "ammo", min: 1, max: 3, chance: 0.3 }] },
  crawler: { name: "Crawler", hp: 30, spd: 2.4, dmg: 6, r: 0.4, h: 0.6, color: 0x5a6a48, siege: 0.5, frontArmor: 1, salvage: [{ res: "meds", min: 1, max: 1, chance: 0.12 }] },
  screamer: { name: "Screamer", hp: 44, spd: 2.2, dmg: 4, r: 0.34, h: 1.62, color: 0xb08844, siege: 0.4, frontArmor: 1, salvage: [{ res: "fuel", min: 1, max: 2, chance: 0.3 }] },
  spitter: { name: "Spitter", hp: 48, spd: 1.9, dmg: 11, r: 0.36, h: 1.6, color: 0x5a8862, siege: 0.8, frontArmor: 1, salvage: [{ res: "meds", min: 1, max: 2, chance: 0.35 }] },
  brute: { name: "Brute", hp: 300, spd: 1.3, dmg: 22, r: 0.62, h: 2.1, color: 0x5a564c, siege: 3.5, frontArmor: 1, salvage: [{ res: "metal", min: 2, max: 4, chance: 1 }, { res: "ammo", min: 2, max: 5, chance: 0.6 }] },
  armored: { name: "Armored", hp: 170, spd: 1.45, dmg: 14, r: 0.48, h: 1.85, color: 0x4a5060, siege: 1.5, frontArmor: 0.35, salvage: [{ res: "metal", min: 1, max: 3, chance: 1 }] },
};

export type BuildDef = {
  name: string;
  w: number;
  d: number;
  h: number;
  hp: number;
  cost: Partial<Record<ResourceId, number>>;
  desc: string;
  detail: string;
  cat: "defense" | "life" | "work";
  /** Zombies path through it rather than attacking it. */
  passable?: boolean;
  buildable: boolean;
};

export const BUILDINGS: Record<BuildId, BuildDef> = {
  hearth: { name: "The Hearth", w: 1.8, d: 1.8, h: 1.1, hp: 500, cost: {}, desc: "The fire that names you.", detail: "If the dead put it out, the farm is lost.", cat: "life", buildable: false },
  wall: { name: "Palisade", w: 2.2, d: 0.45, h: 2.4, hp: 140, cost: { wood: 6 }, desc: "Keeps the night out.", detail: "The dead stop and claw at it. Brutes break it fast.", cat: "defense", buildable: true },
  gate: { name: "Gate", w: 3.2, d: 0.5, h: 2.6, hp: 260, cost: { wood: 8, metal: 2 }, desc: "A door that can hold.", detail: "Toughest wall. You and your people pass; the dead do not.", cat: "defense", passable: false, buildable: true },
  tower: { name: "Watchtower", w: 2.4, d: 2.4, h: 5.2, hp: 220, cost: { wood: 14, stone: 4 }, desc: "Eyes over the fields.", detail: "Guards posted here shoot 50% further and harder.", cat: "defense", buildable: true },
  spikes: { name: "Spike bed", w: 2.2, d: 2.2, h: 0.5, hp: 90, cost: { wood: 5, metal: 1 }, desc: "Slows anything crawling in.", detail: "Wounds and slows the dead that cross it. Needs no ammo.", cat: "defense", passable: true, buildable: true },
  turret: { name: "Sentry", w: 1.6, d: 1.6, h: 1.6, hp: 120, cost: { metal: 12, ammo: 10 }, desc: "Eats magazines for breakfast.", detail: "Auto-fires at the dead within 24 m. Uses stored ammo. Needs power.", cat: "defense", buildable: true },
  bed: { name: "Bunk", w: 2.2, d: 1.6, h: 1.1, hp: 60, cost: { wood: 5 }, desc: "One more tired body.", detail: "Each survivor needs a bunk or morale sinks.", cat: "life", buildable: true },
  farm: { name: "Plot", w: 3.2, d: 3.2, h: 0.4, hp: 50, cost: { wood: 4, water: 4 }, desc: "Food if you wait.", detail: "Yields 6 food per harvest. A farmer tends two plots.", cat: "life", passable: true, buildable: true },
  greenhouse: { name: "Glasshouse", w: 4.2, d: 3.2, h: 2.8, hp: 100, cost: { wood: 8, metal: 6 }, desc: "Grows in any weather.", detail: "Faster, bigger harvests, untouched by storms.", cat: "life", buildable: true },
  kitchen: { name: "Kitchen", w: 3.2, d: 3.2, h: 2.6, hp: 120, cost: { wood: 8, metal: 3 }, desc: "Turns crops into meals.", detail: "With a cook, everyone eats 40% less.", cat: "life", buildable: true },
  well: { name: "Cistern", w: 2.2, d: 2.2, h: 1.6, hp: 120, cost: { stone: 6, wood: 2 }, desc: "Rain into barrels.", detail: "+12 water a day, double in rain.", cat: "life", buildable: true },
  workshop: { name: "Workshop", w: 4.2, d: 3.6, h: 2.8, hp: 160, cost: { wood: 10, metal: 8 }, desc: "Craft, repair, research.", detail: "Unlocks crafting and settlement upgrades.", cat: "work", buildable: true },
  storage: { name: "Store", w: 3.2, d: 3.2, h: 2.5, hp: 140, cost: { wood: 7 }, desc: "Stops the rot.", detail: "+40 food and water capacity.", cat: "work", buildable: true },
  clinic: { name: "Clinic", w: 3.6, d: 3.2, h: 2.6, hp: 140, cost: { wood: 8, meds: 4 }, desc: "Needles and quiet.", detail: "Healers work twice as well. You heal standing nearby.", cat: "work", buildable: true },
  generator: { name: "Generator", w: 2.2, d: 2.2, h: 1.5, hp: 120, cost: { metal: 10, fuel: 4 }, desc: "Power for the later world.", detail: "Burns 3 fuel a day. Powers sentries and the mast.", cat: "work", buildable: true },
  radio: { name: "Mast", w: 1.6, d: 1.6, h: 7, hp: 200, cost: { metal: 14, wood: 6, stone: 4 }, desc: "Voices on the wind.", detail: "Powered, it can broadcast for rescue. The dead will hear it too.", cat: "work", buildable: true },
};

export const START_RES: Record<ResourceId, number> = {
  food: 24,
  water: 22,
  wood: 46,
  metal: 10,
  meds: 4,
  ammo: 60,
  fuel: 8,
  stone: 6,
};

export const RES_LABEL: Record<ResourceId, string> = {
  food: "Food",
  water: "Water",
  wood: "Wood",
  metal: "Metal",
  meds: "Meds",
  ammo: "Ammo",
  fuel: "Fuel",
  stone: "Stone",
};

export const JOB_INFO: Record<Job, { label: string; desc: string; needs?: BuildId }> = {
  farm: { label: "Farm", desc: "Tends two plots. Untended plots grow slowly." },
  guard: { label: "Guard", desc: "Shoots the dead near base. Uses stored ammo." },
  build: { label: "Build", desc: "Repairs damaged structures with wood." },
  cook: { label: "Cook", desc: "Everyone eats 40% less.", needs: "kitchen" },
  scavenge: { label: "Scavenge", desc: "Runs into the ruins for loot. Can get hurt." },
  heal: { label: "Heal", desc: "Treats the wounded with meds." },
  sleep: { label: "Rest", desc: "Recovers fatigue in a bunk." },
  idle: { label: "Idle", desc: "Does nothing. Morale recovers a little." },
};

export type Upgrade = "walls" | "sentries" | "packs" | "scavenge";
export const UPGRADES: Record<Upgrade, { name: string; desc: string; cost: Partial<Record<ResourceId, number>> }> = {
  walls: { name: "Reinforced timber", desc: "Walls, gates and towers gain +60% durability.", cost: { metal: 8, wood: 12 } },
  sentries: { name: "Tuned sentries", desc: "Sentries deal +60% damage and waste less ammo.", cost: { metal: 12, fuel: 4 } },
  packs: { name: "Scavenger packs", desc: "Your scavengers bring back 50% more.", cost: { wood: 10, metal: 4 } },
  scavenge: { name: "Field kits", desc: "Scavengers are half as likely to be hurt.", cost: { meds: 4, metal: 4 } },
};

export const RECIPES: { id: string; name: string; desc: string; cost: Partial<Record<ResourceId, number>>; gain: Partial<Record<ResourceId, number>> }[] = [
  { id: "ammo", name: "Press rounds", desc: "+12 ammo", cost: { metal: 3, fuel: 1 }, gain: { ammo: 12 } },
  { id: "meds", name: "Boil bandages", desc: "+2 meds", cost: { water: 6, wood: 2 }, gain: { meds: 2 } },
  { id: "fuel", name: "Render fuel", desc: "+3 fuel", cost: { food: 6, wood: 4 }, gain: { fuel: 3 } },
  { id: "stone", name: "Cut stone", desc: "+3 stone", cost: { wood: 6, metal: 1 }, gain: { stone: 3 } },
];

export const NAMES = [
  "Mara", "Cal", "Jun", "Rhea", "Otis", "Nell", "Ivo", "Sable", "Pax", "Wren",
  "Theo", "Lina", "Bo", "Kade", "Iris", "Ada", "Huck", "Ruth", "Emmet", "Yara",
];
export const TRAITS = ["Brave", "Careful", "Blunt", "Kind", "Restless", "Stubborn", "Quiet", "Hot-headed"];
export const ROLES = ["Farmer", "Guard", "Builder", "Medic", "Scavenger", "Cook", "Mechanic", "Hunter"];

export type EventId =
  | "horde"
  | "dispute"
  | "merchant"
  | "radio"
  | "sick"
  | "raiders"
  | "drop"
  | "lost";

export type EventChoice = { label: string; hint?: string; cost?: Partial<Record<ResourceId, number>> };

export const EVENTS: Record<EventId, { title: string; body: string; choices: EventChoice[] }> = {
  horde: {
    title: "The ground is moving",
    body: "A herd is following the river road. They will be at the palisade by night.",
    choices: [
      { label: "Dig in", hint: "Tonight's raid is bigger. Survivors gain morale for standing." },
      { label: "Lay a false trail", hint: "Smaller raid, costs food as bait.", cost: { food: 6 } },
    ],
  },
  dispute: {
    title: "Raised voices",
    body: "Two of yours are arguing over the last box of shells.",
    choices: [
      { label: "Side with the first voice", hint: "One gains morale, one loses it." },
      { label: "Split the box", hint: "Both settle down. Costs ammo.", cost: { ammo: 8 } },
    ],
  },
  merchant: {
    title: "Wayfarers at the gate",
    body: "A painted van. They want food. They have medicine and rounds.",
    choices: [
      { label: "Food for medicine", hint: "+5 meds", cost: { food: 8 } },
      { label: "Metal for rounds", hint: "+24 ammo", cost: { metal: 4 } },
      { label: "Wave them on" },
    ],
  },
  radio: {
    title: "A voice on the air",
    body: "Someone is broadcasting from the old checkpoint. They ask for help. Or bait.",
    choices: [
      { label: "Mark the checkpoint", hint: "A supply cache appears there on your map." },
      { label: "Stay silent" },
    ],
  },
  sick: {
    title: "Fever in the bunks",
    body: "One of yours woke grey. Isolate, treat, or hope.",
    choices: [
      { label: "Spend medicine", hint: "They recover.", cost: { meds: 2 } },
      { label: "Wait it out", hint: "They lose health and morale." },
    ],
  },
  raiders: {
    title: "Engines on the ridge",
    body: "Iron Dogs want a tithe. Pay, or they will lead the dead to your fence.",
    choices: [
      { label: "Pay the tithe", hint: "They leave.", cost: { food: 10 } },
      { label: "Refuse", hint: "A pack of the dead arrives now." },
    ],
  },
  drop: {
    title: "Parachute in the east",
    body: "A crate from a world that still has planes. The town will hear it too.",
    choices: [
      { label: "Note where it fell", hint: "A supply drop appears on your map. Go fetch it." },
      { label: "Let it rot" },
    ],
  },
  lost: {
    title: "Someone at the fence",
    body: "A stranger with a split lip and a story. Another mouth. Another pair of hands.",
    choices: [
      { label: "Give them a bunk", hint: "+1 survivor." },
      { label: "Send them down the road" },
    ],
  },
};

export type ObjectiveId =
  | "scavenge"
  | "walls"
  | "recruit"
  | "night"
  | "generator"
  | "mast"
  | "broadcast"
  | "rescue";

export const OBJECTIVES: {
  id: ObjectiveId;
  title: string;
  hint: string;
  target?: number;
  reward?: Partial<Record<ResourceId, number>>;
}[] = [
  { id: "scavenge", title: "Scavenge 3 caches", hint: "Walk up to a crate and press E. The toolbox by the shed is closest.", target: 3, reward: { ammo: 12 } },
  { id: "walls", title: "Raise 4 palisades", hint: "Press B to build. Ring the hearth before dark.", target: 4, reward: { wood: 12 } },
  { id: "recruit", title: "Recruit Nell", hint: "A medic waits on the road to Wayfarers, south of the farm. Bring 4 food.", reward: { meds: 3 } },
  { id: "night", title: "Hold through a night", hint: "At dusk the herd comes for the hearth. Keep the fire alive till dawn.", reward: { metal: 6 } },
  { id: "generator", title: "Build a generator", hint: "Scavenge metal and fuel in Depot Four and Milltown.", reward: { fuel: 6 } },
  { id: "mast", title: "Raise the radio mast", hint: "Metal, wood and stone. Ash Ridge has loose stone.", reward: { ammo: 20 } },
  { id: "broadcast", title: "Start the broadcast", hint: "Stand at the mast and press E. It needs a fuelled generator.", },
  { id: "rescue", title: "Hold until the radio answers", hint: "Keep the generator fuelled. The dead will come harder.", },
];

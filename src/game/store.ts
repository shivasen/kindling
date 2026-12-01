import { create } from "zustand";
import {
  SAVE_KEY,
  SETTINGS_KEY,
  START_RES,
  type BuildId,
  type Difficulty,
  type EventId,
  type Job,
  type Phase,
  type ResourceId,
  type Upgrade,
  type WeaponId,
} from "./config";
import { detectPreset, presetSettings, type GfxSettings, type QualityPreset } from "./gfx/quality";

export type SurvRow = {
  id: number;
  name: string;
  role: string;
  job: Job;
  hp: number;
  morale: number;
  hunger: number;
  fatigue: number;
  trait: string;
  combat: number;
  farm: number;
  build: number;
  medical: number;
  away: boolean;
  awayLeft: number;
};

export type Toast = { id: number; text: string; tone: "info" | "good" | "bad" | "loot" };

export type Stats = {
  kills: number;
  built: number;
  lost: number;
  recruited: number;
  shots: number;
  scavenged: number;
  nights: number;
};

export type Settings = {
  sens: number;
  invertY: boolean;
  volume: number;
  musicVolume: number;
  shake: number;
  fov: number;
  gfx: GfxSettings;
  /** Calmer camera: no head bob, softer shake and FOV kicks. */
  reduceMotion: boolean;
  /** On-screen captions for important off-screen sounds. */
  captions: boolean;
  /** Larger HUD text. */
  bigText: boolean;
};

function makeDefaults(): Settings {
  return {
    sens: 1,
    invertY: false,
    volume: 0.8,
    musicVolume: 0.6,
    shake: 1,
    fov: 62,
    gfx: presetSettings(detectPreset()),
    reduceMotion: false,
    captions: false,
    bigText: false,
  };
}

export const defaultSettings: Settings = makeDefaults();

export type HudState = {
  phase: Phase;
  day: number;
  clock: string;
  tod: number;
  isNight: boolean;
  weather: string;
  place: string;
  placeDanger: number;
  health: number;
  stamina: number;
  hunger: number;
  thirst: number;
  weaponId: WeaponId;
  ammo: number;
  mag: number;
  reloading: number;
  owned: WeaponId[];
  ads: boolean;
  driving: boolean;
  pop: number;
  morale: number;
  res: Record<ResourceId, number>;
  cap: number;
  power: number;
  beds: number;
  hearthHp: number;
  hearthMax: number;
  damaged: number;
  raidActive: boolean;
  raidLeft: number;
  raidWarn: string;
  toasts: Toast[];
  banner: string;
  bannerSub: string;
  interact: string;
  interactKey: string;
  eventId: EventId | "";
  survivors: SurvRow[];
  objIndex: number;
  objProgress: number;
  coarse: boolean;
  locked: boolean;
  buildId: BuildId | null;
  buildValid: boolean;
  buildReason: string;
  seed: number;
  difficulty: Difficulty;
  hasSave: boolean;
  saveDay: number;
  stats: Stats;
  target: { name: string; hp: number; max: number; armored: boolean } | null;
  hitT: number;
  killT: number;
  dmgDir: number;
  dmgT: number;
  broadcastActive: boolean;
  broadcastProgress: number;
  broadcastPowered: boolean;
  upgrades: Upgrade[];
  hasWorkshop: boolean;
  hasKitchen: boolean;
  settings: Settings;
  helpOpen: boolean;
  settingsOpen: boolean;
  newGameOpen: boolean;
  deathReason: string;
  /** Frame timing for the performance overlay. */
  perf: { fps: number; ms: number; scale: number; draws: number; tris: number; res: string };
  /** Short caption for an off-screen sound, when captions are on. */
  caption: string;
  /** Boot progress 0..1 while shaders and textures are prepared. */
  boot: number;
  bootLabel: string;
  /** Photo mode: HUD hidden, time frozen, free orbit camera. */
  photo: boolean;
};

export const emptyStats: Stats = {
  kills: 0,
  built: 0,
  lost: 0,
  recruited: 0,
  shots: 0,
  scavenged: 0,
  nights: 0,
};

export const initialHud: HudState = {
  phase: "title",
  day: 1,
  clock: "10:00",
  tod: 0.42,
  isNight: false,
  weather: "Clear",
  place: "Hearth Farm",
  placeDanger: 1,
  health: 100,
  stamina: 100,
  hunger: 80,
  thirst: 80,
  weaponId: "pistol",
  ammo: 12,
  mag: 12,
  reloading: 0,
  owned: ["knife", "pistol"],
  ads: false,
  driving: false,
  pop: 3,
  morale: 62,
  res: { ...START_RES },
  cap: 80,
  power: 0,
  beds: 2,
  hearthHp: 500,
  hearthMax: 500,
  damaged: 0,
  raidActive: false,
  raidLeft: 0,
  raidWarn: "",
  toasts: [],
  banner: "",
  bannerSub: "",
  interact: "",
  interactKey: "E",
  eventId: "",
  survivors: [],
  objIndex: 0,
  objProgress: 0,
  coarse: false,
  locked: false,
  buildId: null,
  buildValid: true,
  buildReason: "",
  seed: 0,
  difficulty: "survivor",
  hasSave: false,
  saveDay: 0,
  stats: { ...emptyStats },
  target: null,
  hitT: 0,
  killT: 0,
  dmgDir: 0,
  dmgT: 0,
  broadcastActive: false,
  broadcastProgress: 0,
  broadcastPowered: false,
  upgrades: [],
  hasWorkshop: false,
  hasKitchen: false,
  settings: loadSettings(),
  helpOpen: false,
  settingsOpen: false,
  newGameOpen: false,
  deathReason: "",
  perf: { fps: 0, ms: 0, scale: 1, draws: 0, tris: 0, res: "" },
  caption: "",
  boot: 0,
  bootLabel: "",
  photo: false,
};

export const useGameStore = create<HudState>(() => ({ ...initialHud }));

export function patchHud(p: Partial<HudState>): void {
  useGameStore.setState(p);
}

export type ConsumeKind = "food" | "water" | "meds" | "auto";

export type Cmd =
  | { type: "start"; difficulty: Difficulty }
  | { type: "continue" }
  | { type: "pause" }
  | { type: "resume" }
  | { type: "quit" }
  | { type: "save" }
  | { type: "open"; panel: Phase }
  | { type: "closePanel" }
  | { type: "buildPick"; id: BuildId }
  | { type: "buildRotate" }
  | { type: "buildDemolish" }
  | { type: "buildPlace" }
  | { type: "job"; id: number; job: Job }
  | { type: "event"; choice: number }
  | { type: "switch"; weapon: WeaponId }
  | { type: "consume"; what: ConsumeKind }
  | { type: "craft"; id: string }
  | { type: "upgrade"; id: Upgrade }
  | { type: "settings"; settings: Settings }
  | { type: "touchMove"; x: number; y: number }
  | { type: "touchLook"; dx: number; dy: number }
  | { type: "touchFire"; down: boolean }
  | { type: "touchAim"; down: boolean }
  | { type: "touchSprint"; on: boolean }
  | { type: "touchJump" }
  | { type: "touchReload" }
  | { type: "touchInteract" }
  | { type: "photo" }
  | { type: "photoSave" };

export const cmdQueue: Cmd[] = [];
export function send(cmd: Cmd): void {
  cmdQueue.push(cmd);
}

/** Canvases the engine paints maps into. Registered by the UI. */
export const mapCanvases: { mini: HTMLCanvasElement | null; big: HTMLCanvasElement | null } = {
  mini: null,
  big: null,
};

export function readSave(): Record<string, unknown> | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as { version?: number };
    if (!p || p.version !== 3) return null;
    return p as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function writeSave(blob: unknown): boolean {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(blob));
    return true;
  } catch {
    return false;
  }
}

export function clearSave(): void {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* private mode */
  }
}

export function loadSettings(): Settings {
  try {
    if (typeof localStorage === "undefined") return makeDefaults();
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return makeDefaults();
    const parsed = JSON.parse(raw) as Partial<Settings> & { quality?: "high" | "low" };
    const base = makeDefaults();
    // Settings from before the graphics presets carried a two-way "quality" flag.
    let gfx = base.gfx;
    if (parsed.gfx && typeof parsed.gfx === "object") gfx = { ...base.gfx, ...parsed.gfx };
    else if (parsed.quality) gfx = presetSettings(parsed.quality === "low" ? "low" : "high");
    const { quality: _q, ...rest } = parsed;
    void _q;
    return { ...base, ...rest, gfx };
  } catch {
    return makeDefaults();
  }
}

export function withPreset(s: Settings, p: QualityPreset): Settings {
  return { ...s, gfx: presetSettings(p, s.gfx.perfHud) };
}

export function saveSettings(s: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    /* private mode */
  }
}

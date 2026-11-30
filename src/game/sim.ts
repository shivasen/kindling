import type * as THREE from "three";
import {
  BUILDINGS,
  NAMES,
  ROLES,
  TRAITS,
  type BuildId,
  type EventId,
  type Job,
  type ResourceId,
  type Upgrade,
} from "./config";
import type { Structure, Survivor } from "./actors";

export type Res = Record<ResourceId, number>;
export type Cost = Partial<Record<ResourceId, number>>;

export function canAfford(res: Res, cost: Cost): boolean {
  for (const k of Object.keys(cost) as ResourceId[]) {
    if ((res[k] ?? 0) < (cost[k] ?? 0)) return false;
  }
  return true;
}

export function pay(res: Res, cost: Cost): void {
  for (const k of Object.keys(cost) as ResourceId[]) res[k] -= cost[k] ?? 0;
}

export function addRes(res: Res, gain: Cost): void {
  for (const k of Object.keys(gain) as ResourceId[]) {
    res[k] = Math.min(999, res[k] + (gain[k] ?? 0));
  }
}

export function costText(cost: Cost): string {
  return Object.entries(cost)
    .filter(([, v]) => (v ?? 0) > 0)
    .map(([k, v]) => `${v} ${k}`)
    .join(" · ");
}

export function gainText(gain: Cost): string {
  return Object.entries(gain)
    .filter(([, v]) => (v ?? 0) > 0)
    .map(([k, v]) => `+${v} ${k}`)
    .join("  ");
}

export function structMaxHp(kind: BuildId, upgrades: Set<Upgrade>): number {
  const base = BUILDINGS[kind].hp;
  if (upgrades.has("walls") && (kind === "wall" || kind === "gate" || kind === "tower")) {
    return Math.round(base * 1.6);
  }
  return base;
}

export function storeCap(builds: Structure[]): number {
  return 80 + builds.filter((b) => b.kind === "storage").length * 40;
}

export function lootTable(place: string, rng: () => number, mult = 1): Cost {
  const g: Cost = {};
  const roll = (k: ResourceId, a: number, b: number) => {
    const v = Math.round((a + rng() * (b - a)) * mult);
    if (v > 0) g[k] = (g[k] ?? 0) + v;
  };
  const p = place.toLowerCase();
  if (p.includes("supply drop")) {
    roll("ammo", 24, 36);
    roll("meds", 4, 7);
    roll("food", 8, 12);
    roll("fuel", 4, 7);
  } else if (p.includes("cache")) {
    roll("ammo", 30, 44);
    roll("metal", 6, 10);
    roll("meds", 2, 5);
  } else if (p.includes("med") || p.includes("pharmacy") || p.includes("hospital") || p.includes("fridge") || p.includes("ward")) {
    roll("meds", 3, 7);
    roll("food", 1, 4);
  } else if (p.includes("ammo") || p.includes("armory") || p.includes("checkpoint")) {
    roll("ammo", 16, 30);
    roll("metal", 2, 5);
  } else if (p.includes("fuel") || p.includes("glove") || p.includes("parts") || p.includes("garage")) {
    roll("fuel", 3, 8);
    roll("metal", 3, 7);
  } else if (p.includes("rubble") || p.includes("quarry") || p.includes("lookout")) {
    roll("stone", 5, 10);
    roll("metal", 0, 3);
  } else if (p.includes("timber") || p.includes("hunter") || p.includes("toolbox") || p.includes("barn")) {
    roll("wood", 8, 16);
    roll("food", 2, 6);
    if (rng() > 0.5) roll("stone", 2, 4);
  } else if (p.includes("lake") || p.includes("fishing") || p.includes("pump")) {
    roll("water", 10, 18);
    roll("food", 3, 8);
  } else if (p.includes("shop") || p.includes("store") || p.includes("diner")) {
    roll("food", 6, 12);
    roll("water", 4, 10);
    if (rng() > 0.4) roll("ammo", 6, 14);
  } else {
    roll("food", 2, 7);
    roll("wood", 2, 8);
    if (rng() > 0.5) roll("metal", 1, 5);
    if (rng() > 0.6) roll("ammo", 4, 12);
    if (rng() > 0.7) roll("water", 3, 8);
  }
  return g;
}

export type ColonyCtx = {
  survivors: Survivor[];
  builds: Structure[];
  res: Res;
  isNight: boolean;
  weather: number;
  upgrades: Set<Upgrade>;
  needs: number;
  rng: () => number;
};

export type ColonyResult = {
  power: number;
  log: string[];
  dead: Survivor[];
  scavReturns: { s: Survivor; gain: Cost }[];
};

function efficiency(s: Survivor): number {
  return 0.5 + Math.max(0, Math.min(100, s.morale)) / 200;
}

/** Advance the colony by `dtDay` (fraction of one in-game day). */
export function tickColony(dtDay: number, c: ColonyCtx): ColonyResult {
  const { survivors, builds, res, rng } = c;
  const out: ColonyResult = { power: 0, log: [], dead: [], scavReturns: [] };
  const home = survivors.filter((s) => !s.recruitable);
  const present = home.filter((s) => !s.away);
  const plots = builds.filter((b) => b.kind === "farm" || b.kind === "greenhouse");
  const wells = builds.filter((b) => b.kind === "well").length;
  const gens = builds.filter((b) => b.kind === "generator").length;
  const clinic = builds.some((b) => b.kind === "clinic");
  const kitchen = builds.some((b) => b.kind === "kitchen");
  const beds = builds.filter((b) => b.kind === "bed").length;
  const cooks = kitchen ? present.filter((s) => s.job === "cook").length : 0;

  // Power
  if (gens > 0 && res.fuel > 0) {
    res.fuel = Math.max(0, res.fuel - 3 * gens * dtDay);
    out.power = gens;
  }

  // Farming: each farmer tends two plots, best-skilled first.
  const farmers = present
    .filter((s) => s.job === "farm" && s.hp > 15)
    .sort((a, b) => b.farm - a.farm);
  let slot = 0;
  for (const f of plots) {
    const farmer = farmers[Math.floor(slot / 2)];
    slot++;
    const skill = farmer ? (0.65 + farmer.farm * 0.06) * efficiency(farmer) : 0;
    let rate = farmer ? 1.1 * skill : 0.3;
    if (f.kind === "greenhouse") rate *= 1.5;
    else if (c.weather === 1) rate *= 1.15;
    else if (c.weather === 2) rate *= 0.5;
    f.grow = Math.min(1, f.grow + dtDay * rate);
    if (f.grow >= 1) {
      res.food += f.kind === "greenhouse" ? 10 : 6;
      f.grow = 0;
    }
  }

  // Water
  res.water += wells * 12 * (c.weather === 1 ? 2 : 1) * dtDay;

  // People
  const bedShort = Math.max(0, home.length - beds);
  let bedless = bedShort;
  const eatCost = cooks > 0 ? 0.6 : 1;
  for (const s of present) {
    s.hunger = Math.max(0, s.hunger - 60 * c.needs * dtDay);
    res.water = Math.max(0, res.water - 1 * c.needs * dtDay);
    if (s.hunger < 50 && res.food >= eatCost) {
      res.food -= eatCost;
      s.hunger = Math.min(100, s.hunger + 30);
    }
    const hasBed = bedless-- <= 0;
    if (s.job === "sleep") {
      s.fatigue = Math.max(0, s.fatigue - (hasBed ? 320 : 160) * dtDay);
      if (s.fatigue < 15) s.job = s.prevJob ?? defaultJob(s);
    } else {
      s.fatigue = Math.min(100, s.fatigue + 70 * dtDay);
      if (s.fatigue > 90 && s.job !== "guard") {
        s.prevJob = s.job;
        s.job = "sleep";
      } else if (s.fatigue >= 100) {
        s.prevJob = s.job;
        s.job = "sleep";
      }
    }

    // Morale
    let dm = 0;
    if (s.hunger < 20) {
      dm -= 25;
      s.hp -= 18 * dtDay;
    } else if (s.hunger > 40) dm += 5;
    if (!hasBed) dm -= 10;
    if (s.job === "idle") dm += 4;
    if (c.isNight && s.job === "guard") dm += 2;
    if (res.water <= 0) {
      dm -= 20;
      s.hp -= 14 * dtDay;
    }
    s.morale = Math.max(0, Math.min(100, s.morale + dm * dtDay));

    // Jobs that work in aggregate
    if (s.job === "heal" && res.meds > 0) {
      const hurt = home
        .filter((o) => o.hp < 95 && !o.away)
        .sort((a, b) => a.hp - b.hp)[0];
      if (hurt) {
        hurt.hp = Math.min(100, hurt.hp + 32 * (clinic ? 2 : 1) * (s.medical / 6) * efficiency(s) * dtDay);
        res.meds = Math.max(0, res.meds - 0.6 * dtDay);
      }
    }
    if (s.job === "build" && res.wood > 0.1) {
      const target = builds
        .filter((b) => b.hp < b.maxHp)
        .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
      if (target) {
        const amt = 70 * (s.build / 5) * efficiency(s) * dtDay;
        target.hp = Math.min(target.maxHp, target.hp + amt);
        res.wood = Math.max(0, res.wood - amt / 15);
      }
    }
    if (s.job === "scavenge" && !s.away && s.restT <= 0 && s.hp > 30) {
      s.away = true;
      s.awayT = 0.28 + rng() * 0.12;
    }
    s.restT = Math.max(0, s.restT - dtDay);
  }

  // Scavengers out in the ruins
  for (const s of home) {
    if (!s.away) continue;
    s.awayT -= dtDay;
    s.hunger = Math.max(20, s.hunger - 30 * dtDay);
    if (s.awayT > 0) continue;
    s.away = false;
    s.restT = 0.06;
    const night = c.isNight ? 1.6 : 1;
    const kits = c.upgrades.has("scavenge") ? 0.5 : 1;
    if (rng() < 0.035 * night * kits) {
      s.hp = 0;
      out.log.push(`${s.name} did not come back from the ruins`);
      continue;
    }
    const mult = (0.7 + s.combat * 0.05) * (c.upgrades.has("packs") ? 1.5 : 1);
    const places = ["ruins", "shop shelves", "garage", "barn loft", "quarry rubble", "ward"];
    const gain = lootTable(places[Math.floor(rng() * places.length)]!, rng, mult);
    addRes(res, gain);
    out.scavReturns.push({ s, gain });
    if (rng() < 0.22 * night * kits) {
      s.hp -= 30;
      s.morale -= 8;
      out.log.push(`${s.name} came back bleeding  ·  ${gainText(gain)}`);
    } else {
      out.log.push(`${s.name} is back from the ruins  ·  ${gainText(gain)}`);
    }
  }

  // Caps and deaths
  const cap = storeCap(builds);
  if (res.food > cap) res.food = cap;
  if (res.water > cap) res.water = cap;
  for (const s of home) {
    s.hp = Math.min(100, s.hp);
    if (s.hp <= 0) out.dead.push(s);
  }
  return out;
}

export function defaultJob(s: Survivor): Job {
  const best = Math.max(s.farm, s.combat, s.build, s.medical);
  if (best === s.farm) return "farm";
  if (best === s.combat) return "guard";
  if (best === s.medical) return "heal";
  return "build";
}

export function makeSurvivor(
  id: number,
  rng: () => number,
  x: number,
  z: number,
  group: THREE.Group,
  recruitable = false,
  taken: Set<string> = new Set(),
): Survivor {
  const free = NAMES.filter((n) => !taken.has(n));
  const pool = free.length ? free : NAMES;
  const name = pool[Math.floor(rng() * pool.length)]!;
  const role = ROLES[Math.floor(rng() * ROLES.length)]!;
  const trait = TRAITS[Math.floor(rng() * TRAITS.length)]!;
  const s: Survivor = {
    id,
    name,
    role,
    trait,
    combat: 2 + Math.floor(rng() * 7),
    farm: 2 + Math.floor(rng() * 7),
    build: 2 + Math.floor(rng() * 7),
    medical: 1 + Math.floor(rng() * 7),
    hp: 100,
    hunger: 70 + rng() * 20,
    fatigue: rng() * 30,
    morale: 55 + rng() * 25,
    job: "idle",
    x,
    z,
    yaw: rng() * 6,
    anim: 0,
    group,
    recruitable,
    away: false,
    awayT: 0,
    restT: 0,
    atk: 0,
  };
  const roleBoost: Record<string, keyof Survivor> = {
    Farmer: "farm",
    Guard: "combat",
    Builder: "build",
    Medic: "medical",
    Hunter: "combat",
    Mechanic: "build",
  };
  const k = roleBoost[role];
  if (k) (s[k] as number) = Math.min(10, (s[k] as number) + 3);
  s.job = defaultJob(s);
  return s;
}

export type EventState = {
  day: number;
  survivors: number;
  freeBeds: number;
  radioMarked: boolean;
  dropActive: boolean;
  res: Res;
};

export function pickEvent(rng: () => number, st: EventState, last: string): EventId | null {
  const pool: [EventId, number][] = [];
  if (st.survivors >= 2) pool.push(["dispute", 1]);
  if (st.freeBeds > 0 || st.day <= 3) pool.push(["lost", st.freeBeds > 0 ? 1.4 : 0.6]);
  if (st.day >= 2) pool.push(["merchant", st.res.meds < 3 || st.res.ammo < 20 ? 1.8 : 1]);
  if (st.day >= 2 && st.survivors >= 1) pool.push(["sick", 0.8]);
  if (st.day >= 3) pool.push(["horde", 1]);
  if (st.day >= 3 && !st.radioMarked) pool.push(["radio", 1.6]);
  if (st.day >= 4) pool.push(["raiders", st.res.food > 20 ? 1.2 : 0.5]);
  if (st.day >= 2 && !st.dropActive) pool.push(["drop", 0.9]);
  const filtered = pool.filter(([id]) => id !== last);
  if (!filtered.length) return null;
  const total = filtered.reduce((a, [, w]) => a + w, 0);
  let r = rng() * total;
  for (const [id, w] of filtered) {
    r -= w;
    if (r <= 0) return id;
  }
  return filtered[0]![0];
}

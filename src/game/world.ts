import * as THREE from "three";
import { LOCATIONS, mulberry32, type Aabb } from "./config";
import { mats, type MatKey } from "./mats";
import { Foliage } from "./gfx/foliage";
import {
  Bucket,
  barrel,
  bodyBag,
  building,
  car,
  container,
  crateStack,
  dock,
  dumpster,
  fence,
  graffiti,
  hayBale,
  jersey,
  lampPost,
  log,
  pallet,
  powerPole,
  rock,
  sandbags,
  sign,
  tent,
  tireStack,
  tuftGeometry,
  watchtower,
  wire,
  woodpile,
  xf,
  type BuildingSpec,
} from "./gfx/kit";
import { ROADS, WATER_LEVEL, riverZ, roadDist, type Terrain } from "./gfx/terrain";
import type { TexGen } from "./gfx/texgen";
import { makeWater } from "./gfx/water";

export type LootSpot = {
  x: number;
  z: number;
  taken: boolean;
  label: string;
  mesh: THREE.Object3D;
  /** One-off crates (supply drops, caches) never restock. */
  special?: "drop" | "cache";
  beacon?: THREE.Object3D;
};

/** Uniform grid over static colliders so collision checks stay O(nearby). */
export class ColliderGrid {
  private cells = new Map<number, Aabb[]>();
  private stamp = new Map<Aabb, number>();
  private tick = 0;
  constructor(private size = 8) {}
  private key(cx: number, cz: number): number {
    return (cx + 512) * 1024 + (cz + 512);
  }
  insert(b: Aabb): void {
    const s = this.size;
    for (let cx = Math.floor(b.minx / s); cx <= Math.floor(b.maxx / s); cx++) {
      for (let cz = Math.floor(b.minz / s); cz <= Math.floor(b.maxz / s); cz++) {
        const k = this.key(cx, cz);
        let arr = this.cells.get(k);
        if (!arr) this.cells.set(k, (arr = []));
        arr.push(b);
      }
    }
  }
  query(x: number, z: number, r: number, out: Aabb[]): Aabb[] {
    out.length = 0;
    this.tick++;
    const s = this.size;
    for (let cx = Math.floor((x - r) / s); cx <= Math.floor((x + r) / s); cx++) {
      for (let cz = Math.floor((z - r) / s); cz <= Math.floor((z + r) / s); cz++) {
        const arr = this.cells.get(this.key(cx, cz));
        if (!arr) continue;
        for (const b of arr) {
          if (this.stamp.get(b) === this.tick) continue;
          this.stamp.set(b, this.tick);
          out.push(b);
        }
      }
    }
    return out;
  }
  /**
   * Nearest collider hit by a 3D ray within maxT, or null. Returns distance and the face normal.
   * Walks the grid cells along the ray so cost stays proportional to the distance travelled.
   */
  rayCast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxT: number): { t: number; nx: number; ny: number; nz: number } | null {
    const step = this.size * 0.5;
    const steps = Math.ceil(maxT / step);
    this.tick++;
    let best: { t: number; nx: number; ny: number; nz: number } | null = null;
    for (let i = 0; i <= steps; i++) {
      const t = i * step;
      if (best && t > best.t + this.size) break;
      const x = ox + dx * t;
      const z = oz + dz * t;
      for (let cx = -1; cx <= 1; cx++) {
        for (let cz = -1; cz <= 1; cz++) {
          const arr = this.cells.get(this.key(Math.floor(x / this.size) + cx, Math.floor(z / this.size) + cz));
          if (!arr) continue;
          for (const b of arr) {
            if (this.stamp.get(b) === this.tick) continue;
            this.stamp.set(b, this.tick);
            const h = rayAabb(ox, oy, oz, dx, dy, dz, b, maxT);
            if (h && (!best || h.t < best.t)) best = h;
          }
        }
      }
    }
    return best;
  }

  /** Does the segment cross any collider whose top is above height y? Used for line of sight. */
  segmentBlocked(ax: number, az: number, bxx: number, bz: number, y: number): boolean {
    const dx = bxx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    const steps = Math.ceil(len / (this.size * 0.5));
    this.tick++;
    for (let i = 0; i <= steps; i++) {
      const t = i / Math.max(1, steps);
      const x = ax + dx * t;
      const z = az + dz * t;
      const arr = this.cells.get(this.key(Math.floor(x / this.size), Math.floor(z / this.size)));
      if (!arr) continue;
      for (const b of arr) {
        if (this.stamp.get(b) === this.tick) continue;
        this.stamp.set(b, this.tick);
        if (b.maxy < y) continue;
        if (segAabb(ax, az, bxx, bz, b)) return true;
      }
    }
    return false;
  }
}

export function rayAabb(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  b: Aabb,
  maxT: number,
): { t: number; nx: number; ny: number; nz: number } | null {
  let t0 = 0;
  let t1 = maxT;
  let axis = -1;
  let sign = 0;
  const o = [ox, oy, oz];
  const d = [dx, dy, dz];
  const lo = [b.minx, b.miny, b.minz];
  const hi = [b.maxx, b.maxy, b.maxz];
  for (let k = 0; k < 3; k++) {
    if (Math.abs(d[k]!) < 1e-9) {
      if (o[k]! < lo[k]! || o[k]! > hi[k]!) return null;
      continue;
    }
    let ta = (lo[k]! - o[k]!) / d[k]!;
    let tb = (hi[k]! - o[k]!) / d[k]!;
    let s = -1;
    if (ta > tb) {
      [ta, tb] = [tb, ta];
      s = 1;
    }
    if (ta > t0) {
      t0 = ta;
      axis = k;
      sign = s;
    }
    t1 = Math.min(t1, tb);
    if (t0 > t1) return null;
  }
  if (axis < 0) return null; // started inside
  return { t: t0, nx: axis === 0 ? sign : 0, ny: axis === 1 ? sign : 0, nz: axis === 2 ? sign : 0 };
}

function segAabb(ax: number, az: number, bxx: number, bz: number, b: Aabb): boolean {
  let t0 = 0;
  let t1 = 1;
  const dx = bxx - ax;
  const dz = bz - az;
  const axes: [number, number, number, number][] = [
    [ax, dx, b.minx, b.maxx],
    [az, dz, b.minz, b.maxz],
  ];
  for (const [p, d, lo, hi] of axes) {
    if (Math.abs(d) < 1e-9) {
      if (p < lo || p > hi) return false;
    } else {
      let ta = (lo - p) / d;
      let tb = (hi - p) / d;
      if (ta > tb) [ta, tb] = [tb, ta];
      t0 = Math.max(t0, ta);
      t1 = Math.min(t1, tb);
      if (t0 > t1) return false;
    }
  }
  return true;
}

export type VehicleSpot = {
  x: number;
  z: number;
  yaw: number;
  kind: "truck" | "sedan";
};

export type LightSpot = { pos: THREE.Vector3; color: number; intensity: number; range: number; flicker: number };

export type World = {
  group: THREE.Group;
  colliders: Aabb[];
  grid: ColliderGrid;
  loots: LootSpot[];
  spawnCrate: (x: number, z: number, label: string, special?: "drop" | "cache") => LootSpot;
  removeCrate: (l: LootSpot) => void;
  vehicles: VehicleSpot[];
  /** Static light sources (lamps, fires) for the light pool. */
  lights: LightSpot[];
  /** Fire emitters (barrel fires, campfires) for particles. */
  fires: THREE.Vector3[];
  foliage: Foliage;
  dispose: () => void;
};

export function nearestPlace(x: number, z: number): (typeof LOCATIONS)[number] {
  let best = LOCATIONS[0]!;
  let bd = 1e9;
  for (const l of LOCATIONS) {
    const d = (l.x - x) ** 2 + (l.z - z) ** 2;
    if (d < bd) {
      bd = d;
      best = l;
    }
  }
  return best;
}

export type WorldCtx = { terrain: Terrain; gen: TexGen; foliage: 0 | 1 | 2 | 3 };

export function buildWorld(scene: THREE.Scene, seed: number, ctx: WorldCtx): World {
  const rng = mulberry32(seed);
  const terrain = ctx.terrain;
  const ground = (x: number, z: number) => terrain.heightAt(x, z);
  const group = new THREE.Group();
  group.name = "world";
  const colliders: Aabb[] = [];
  const loots: LootSpot[] = [];
  const vehicles: VehicleSpot[] = [];
  const lights: LightSpot[] = [];
  const fires: THREE.Vector3[] = [];
  const B = new Bucket();
  const col = (a: Aabb) => {
    colliders.push(a);
  };

  // ── Roads: asphalt ribbons with faded paint ──
  for (const r of ROADS) {
    const len = Math.hypot(r.bx - r.ax, r.bz - r.az);
    const ang = Math.atan2(r.bx - r.ax, r.bz - r.az);
    const cx = (r.ax + r.bx) / 2;
    const cz = (r.az + r.bz) / 2;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    B.add("asphalt", xf(new THREE.BoxGeometry(r.hw * 2, 0.08, len), cx, 0.0, cz, ang), { shadow: false });
    for (let t = -len / 2 + 2; t < len / 2 - 2; t += 7) {
      if (Math.sin(t * 0.37 + cx) > 0.85) continue;
      B.add("roadPaint", xf(new THREE.BoxGeometry(0.16, 0.012, 3), cx + dx * t, 0.046, cz + dz * t, ang), { shadow: false, color: 0xb89a3a });
    }
    for (const side of [-1, 1]) {
      const ox = Math.cos(ang) * (r.hw - 0.35) * side;
      const oz = -Math.sin(ang) * (r.hw - 0.35) * side;
      B.add("roadPaint", xf(new THREE.BoxGeometry(0.12, 0.012, len - 4), cx + ox, 0.045, cz + oz, ang), { shadow: false, color: 0x9a9890 });
    }
  }
  // Timber bridges where roads cross the river.
  for (const r of ROADS) {
    const steps = 400;
    let prev = 0;
    const ang = Math.atan2(r.bx - r.ax, r.bz - r.az);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = r.ax + (r.bx - r.ax) * t;
      const z = r.az + (r.bz - r.az) * t;
      const s = Math.sign(z - riverZ(x));
      if (i > 0 && s !== prev && Math.abs(x) < 220 && Math.abs(z) < 220 && Math.hypot(x, z - 2.5) > 60) {
        const len = 16;
        B.add("planks", xf(new THREE.BoxGeometry(r.hw * 2 + 0.4, 0.14, len), x, 0.02, z, ang));
        for (const side of [-1, 1]) {
          const ox = Math.cos(ang) * (r.hw + 0.2) * side;
          const oz = -Math.sin(ang) * (r.hw + 0.2) * side;
          B.add("planks", xf(new THREE.BoxGeometry(0.16, 0.16, len), x + ox, 1.0, z + oz, ang));
          for (let k = -len / 2; k <= len / 2; k += 2.25) {
            B.add("planks", xf(new THREE.BoxGeometry(0.16, 1.1, 0.16), x + ox + Math.sin(ang) * k, 0.55, z + oz + Math.cos(ang) * k, ang));
          }
        }
      }
      prev = s;
    }
  }

  // ── Hearth Farm ──
  col(building(B, { x: 0, z: -6, w: 9, d: 7, h: 4.2, wall: "siding", tint: 0xd8d0c0, roof: "gable", porch: true, chimney: true, floors: 1, broken: 0.1 }, ground));
  col(building(B, { x: 5.2, z: -7, w: 4, d: 4, h: 3.2, wall: "planks", roof: "shed", roofMat: "corrugated", door: false }, ground));
  col(building(B, { x: -7, z: 4, w: 3.2, d: 4.2, h: 2.6, ry: Math.PI / 2, wall: "planks", roof: "shed", roofMat: "corrugated", tint: 0xb8a890 }, ground));
  col(building(B, { x: 8, z: 5, w: 4, d: 3.2, h: 2.2, ry: -Math.PI / 2, wall: "planks", roof: "shed", roofMat: "corrugated", tint: 0x9a8a78 }, ground));
  // What's left of the old palisade.
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 1.4 - 0.4;
    const r = 18 + (i % 3) * 1.2;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r + 2;
    const y = ground(x, z);
    B.add("planks", xf(new THREE.CylinderGeometry(0.17, 0.22, 2.7, 7), x, y + 1.2, z, i, Math.sin(i * 3.1) * 0.08, Math.cos(i * 2.3) * 0.08));
    B.add("planks", xf(new THREE.ConeGeometry(0.17, 0.4, 7), x, y + 2.75, z));
    col({ minx: x - 0.25, maxx: x + 0.25, minz: z - 0.25, maxz: z + 0.25, miny: y, maxy: y + 2.6 });
  }
  col(woodpile(B, ground, -3.6, -10.6, 0.1));
  col(hayBale(B, ground, -12.5, 9, 0.3));
  col(hayBale(B, ground, -13.5, 6.6, 1.2));
  col(barrel(B, ground, 4.6, -1.8, "rust"));
  col(barrel(B, ground, 5.3, -2.3, "paintBlue"));
  barrel(B, ground, -9.4, -2.5, "rust", true);
  fence(B, ground, -13, 1, -3, 1);
  fence(B, ground, -13, 1, -13, 10);
  fence(B, ground, -13, 10, -4, 10.5);
  for (const [x, z] of [
    [-5.5, -1.2],
    [-1.5, 0.4],
  ] as [number, number][])
    B.add("darkMetal", xf(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 6), x, ground(x, z) + 1.1, z));
  wire(B, new THREE.Vector3(-5.5, ground(-5.5, -1.2) + 2.1, -1.2), new THREE.Vector3(-1.5, ground(-1.5, 0.4) + 2.1, 0.4), 0.2);
  const laundry = [0xc8c0b0, 0x8a6a5a, 0x5a6a7a];
  for (let i = 0; i < 3; i++) {
    const t = 0.25 + i * 0.25;
    const x = -5.5 + 4 * t;
    const z = -1.2 + 1.6 * t;
    B.add("canvasWhite", xf(new THREE.BoxGeometry(0.6, 0.7, 0.02), x, ground(x, z) + 1.65 - Math.sin(t * Math.PI) * 0.18, z, 0.38), { color: laundry[i] });
  }
  for (const [x, z, ry] of [
    [6, 6, 0.6],
    [-6, 8, -0.6],
    [10, -4, 1.4],
  ] as [number, number, number][]) {
    const p = lampPost(B, ground, x, z, ry, true);
    lights.push({ pos: p, color: 0xffc27a, intensity: 7, range: 20, flicker: 0.04 });
    col({ minx: x - 0.15, maxx: x + 0.15, minz: z - 0.15, maxz: z + 0.15, miny: 0, maxy: 5 });
  }
  graffiti(B, -2.2, ground(-2.2, -2.42) + 2.2, -2.42, 0, "STAY TOGETHER", "#d8d0b8", 2.6);

  // ── Milltown ──
  const town: [number, number, number, number, number, Partial<BuildingSpec>][] = [
    [0, 0, 12, 8, 7, { wall: "brick", roof: "flat", storefront: true, sign: { text: "HARDWARE", bg: "#3a2a1a" }, awning: 0x8a3a2a, floors: 2 }],
    [16, 4, 8, 10, 9, { wall: "brick", roof: "flat", floors: 3, boarded: 0.3, broken: 0.3, tint: 0xb8a8a0 }],
    [-14, 6, 10, 7, 5, { wall: "plaster", roof: "flat", storefront: true, sign: { text: "DINER", bg: "#5a1a14" }, awning: 0xb8a070, tint: 0xd8c8a8 }],
    [4, -16, 14, 8, 6, { wall: "plaster", roof: "flat", storefront: true, sign: { text: "PHARMACY", bg: "#1a4a3a" }, awning: 0x2a5a4a, tint: 0xc8d0c8, floors: 2 }],
    [-18, -10, 8, 8, 8, { wall: "brick", roof: "gable", floors: 2, chimney: true, broken: 0.4 }],
    [22, -12, 7, 9, 11, { wall: "concrete", roof: "flat", floors: 3, broken: 0.5 }],
    [-6, 18, 11, 6, 4, { wall: "siding", roof: "gable", tint: 0x9aa8b0, porch: true, boarded: 0.6, ry: Math.PI }],
  ];
  for (const [ox, oz, w, d, h, o] of town) {
    col(building(B, { x: 118 + ox, z: 8 + oz, w, d, h, wall: o.wall ?? "brick", roof: o.roof ?? "flat", ...o }, ground));
  }
  col(car(B, ground, 112, 1.5, 0.1, "paintRed", { wrecked: true }));
  col(car(B, ground, 126, -1.2, Math.PI + 0.2, "paintBlue", { wrecked: true }));
  col(car(B, ground, 137, 2.5, -1.2, "paintWhite", { wrecked: true }));
  col(dumpster(B, ground, 111, 18.5, 0.1));
  col(sandbags(B, ground, 101, 0, Math.PI / 2, 6));
  col(jersey(B, ground, 132, 4, 0.3));
  col(jersey(B, ground, 135.5, 3.4, 0.25));
  for (let i = 0; i < 4; i++) {
    const x = 102 + i * 12;
    lampPost(B, ground, x, 5.6, Math.PI, false);
    col({ minx: x - 0.15, maxx: x + 0.15, minz: 5.45, maxz: 5.75, miny: 0, maxy: 5 });
  }
  graffiti(B, 118, ground(118, 4.03) + 3.6, 4.03, Math.PI, "EVAC SOUTH", "#c43a2a", 3.4);
  graffiti(B, 143.55, ground(143.55, -4) + 3, -4, Math.PI / 2, "THEY HEAR YOU", "#d8d0b8", 3.4);
  sign(B, ground, 96, -6, Math.PI / 2, "MILLTOWN  POP 3,140", "#1e4a2e");

  // ── St. Brigid ──
  col(building(B, { x: 52, z: -128, w: 22, d: 14, h: 8, wall: "concrete", roof: "flat", floors: 2, broken: 0.35, storefront: true, sign: { text: "ST. BRIGID", bg: "#e8e4dc", fg: "#8a1a14" } }, ground));
  col(building(B, { x: 64, z: -122, w: 10, d: 10, h: 12, wall: "concrete", roof: "flat", floors: 4, broken: 0.4, door: false }, ground));
  col(building(B, { x: 40, z: -136, w: 8, d: 8, h: 5, wall: "plaster", roof: "flat", tint: 0xd8d8d0, boarded: 0.5 }, ground));
  col(car(B, ground, 44, -112, 1.6, "paintWhite", { van: true, wrecked: true }));
  col(tent(B, ground, 33, -118, 0.1, "canvasWhite"));
  col(tent(B, ground, 33, -109, 0.1, "canvasWhite"));
  for (let i = 0; i < 4; i++) bodyBag(B, ground, 38 + i * 0.85, -104 + Math.sin(i) * 0.4, 0.05 * i);
  for (let i = 0; i < 6; i++) col(jersey(B, ground, 46 + i * 3.1, -100, Math.PI / 2));
  graffiti(B, 64, ground(64, -116.95) + 4, -116.95, 0, "INFECTED INSIDE", "#d8b83a", 3.6);

  // ── Depot Four ──
  col(building(B, { x: 108, z: 98, w: 18, d: 12, h: 7, wall: "corrugated", roof: "gable", roofMat: "corrugated", floors: 1, storefront: true }, ground));
  col(building(B, { x: 118, z: 104, w: 8, d: 6, h: 4, wall: "corrugated", roof: "shed", roofMat: "corrugated", tint: 0xc8a888 }, ground));
  col(building(B, { x: 98, z: 108, w: 10, d: 8, h: 5, wall: "concrete", roof: "flat", broken: 0.3 }, ground));
  col(container(B, ground, 124, 86, 0.05, "containerRed"));
  col(container(B, ground, 127.5, 88.5, 0.08, "containerBlue"));
  container(B, ground, 124, 86, 0.1, "containerGreen", 1);
  col(container(B, ground, 94, 86, Math.PI / 2 + 0.05, "containerGreen"));
  for (let i = 0; i < 5; i++) pallet(B, ground, 99 + i * 1.4, 89.5, 0.1 * i);
  col(crateStack(B, ground, 116, 89.5, 5));
  col(barrel(B, ground, 113, 90, "paintYellow"));
  col(barrel(B, ground, 113.7, 90.6, "paintYellow"));
  col(barrel(B, ground, 113.2, 91.3, "rust"));
  B.add("metal", xf(new THREE.CylinderGeometry(1.4, 1.4, 6, 18), 90, ground(90, 100) + 1.6, 100, 0, 0, Math.PI / 2));
  col({ minx: 87, maxx: 93, minz: 98.6, maxz: 101.4, miny: 0, maxy: 3 });

  // ── Checkpoint ──
  col(building(B, { x: 158, z: -78, w: 16, d: 10, h: 4, wall: "concrete", roof: "flat", broken: 0.2 }, ground));
  col(building(B, { x: 166, z: -72, w: 6, d: 8, h: 3, wall: "corrugated", roof: "flat", roofMat: "corrugated", tint: 0x8a9a70 }, ground));
  col(building(B, { x: 150, z: -88, w: 8, d: 6, h: 5, wall: "concrete", roof: "flat" }, ground));
  col(watchtower(B, ground, 174, -90));
  col(tent(B, ground, 144, -68, Math.PI / 2, "canvasOlive", 1.1));
  col(tent(B, ground, 150, -62, Math.PI / 2, "canvasOlive", 1.1));
  col(sandbags(B, ground, 152, -96, 0, 8, 4));
  col(sandbags(B, ground, 178, -76, Math.PI / 2, 7, 4));
  for (let i = 0; i < 5; i++) col(jersey(B, ground, 138, -86 + i * 3.2, 0));
  col(crateStack(B, ground, 158, -64, 4));
  col(car(B, ground, 143, -76, 0.2, "paintOlive", { van: true }));
  sign(B, ground, 136, -95, 0, "MILITARY CHECKPOINT", "#3a4a2a");

  // ── West Acre ──
  col(building(B, { x: -78, z: 52, w: 8, d: 6, h: 3.2, wall: "planks", roof: "gable", roofMat: "corrugated", tint: 0x9a3a2a }, ground));
  col(building(B, { x: -70, z: 58, w: 5, d: 5, h: 2.6, wall: "planks", roof: "shed", roofMat: "corrugated" }, ground));
  for (let i = 0; i < 5; i++) col(hayBale(B, ground, -90 + i * 1.6, 44 + (i % 2) * 1.5, i * 0.7));
  fence(B, ground, -94, 40, -60, 40);
  fence(B, ground, -94, 40, -94, 66);
  col(car(B, ground, -86, 59, 2.1, "rust", { wrecked: true }));

  // ── Wayfarers ──
  col(building(B, { x: -42, z: 86, w: 6, d: 5, h: 2.8, wall: "planks", roof: "shed", roofMat: "corrugated", tint: 0xa89070 }, ground));
  col(building(B, { x: -36, z: 90, w: 4, d: 4, h: 2.2, wall: "corrugated", roof: "shed", roofMat: "corrugated" }, ground));
  col(tent(B, ground, -48, 93, 0.6, "canvasOlive", 0.8));
  col(car(B, ground, -32, 79, 0.9, "paintYellow", { van: true }));
  col(log(B, ground, -40, 95, 0.2, 2.2));
  {
    const fy = ground(-41, 92);
    fires.push(new THREE.Vector3(-41, fy + 0.15, 92));
    lights.push({ pos: new THREE.Vector3(-41, fy + 0.8, 92), color: 0xff8a3a, intensity: 6, range: 14, flicker: 0.4 });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      B.add("rock", xf(new THREE.DodecahedronGeometry(0.18, 0), -41 + Math.cos(a) * 0.55, fy + 0.08, 92 + Math.sin(a) * 0.55));
    }
  }

  // ── Iron Dogs ──
  col(building(B, { x: 168, z: 58, w: 9, d: 7, h: 3.4, wall: "corrugated", roof: "shed", roofMat: "corrugated", tint: 0xb89878, boarded: 0.6 }, ground));
  col(building(B, { x: 174, z: 64, w: 5, d: 5, h: 2.4, wall: "corrugated", roof: "flat", roofMat: "corrugated" }, ground));
  for (let i = 0; i < 6; i++) col(tireStack(B, ground, 160 + i * 1.1, 49 - (i % 2) * 0.4, 3 + (i % 2)));
  col(car(B, ground, 161, 67, 0.4, "rust", { wrecked: true }));
  for (const [x, z] of [
    [163, 55],
    [171, 50],
  ] as [number, number][]) {
    col(barrel(B, ground, x, z, "rust"));
    fires.push(new THREE.Vector3(x, ground(x, z) + 0.95, z));
    lights.push({ pos: new THREE.Vector3(x, ground(x, z) + 1.6, z), color: 0xff7a2a, intensity: 5, range: 12, flicker: 0.5 });
  }
  graffiti(B, 168, ground(168, 61.55) + 2.1, 61.55, 0, "IRON DOGS", "#c43a2a", 3.6);

  // ── Route 9 and the roads ──
  const pileup: [number, number, number, MatKey][] = [
    [6, 24, 0.2, "paintRed"],
    [14, 110, 1.4, "paintBlue"],
    [110, 16, -0.4, "paintWhite"],
    [-12, 96, 0.1, "rust"],
    [160, -70, 0.5, "paintOlive"],
    [2, 120, 2.6, "paintYellow"],
    [-3, 128, 0.9, "rust"],
    [5, 138, -0.3, "paintWhite"],
  ];
  for (const [x, z, ry, m] of pileup) col(car(B, ground, x, z, ry, m, { wrecked: true }));
  sign(B, ground, 6.5, 92, 0, "ROUTE 9  NORTH", "#1e4a2e");
  sign(B, ground, -6.5, -40, Math.PI, "EVAC ZONE  →", "#7a5a10");
  sign(B, ground, 40, 6.5, -Math.PI / 2, "ST. BRIGID  ↓", "#1e3a5a");
  let prevTips: THREE.Vector3[] | null = null;
  for (let x = -190; x <= 200; x += 34) {
    const z = 7.5;
    if (Math.abs(x) < 24 || Math.abs(x - 118) < 26) {
      prevTips = null;
      continue;
    }
    const tips = powerPole(B, ground, x, z, Math.PI / 2);
    col({ minx: x - 0.2, maxx: x + 0.2, minz: z - 0.2, maxz: z + 0.2, miny: 0, maxy: 8 });
    if (prevTips) for (let k = 0; k < 3; k++) if (Math.sin(x * 0.7 + k) > -0.7) wire(B, prevTips[k]!, tips[k]!, 0.9 + k * 0.1);
    prevTips = tips;
  }

  // ── Ash Ridge lookout and quarry ──
  col(watchtower(B, ground, 0, -170, 6.5));
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2;
    const r = 8 + rng() * 14;
    const x = 8 + Math.cos(a) * r;
    const z = -178 + Math.sin(a) * r;
    if (Math.hypot(x - 4, z + 172) < 3 || Math.hypot(x - 12, z + 168) < 3 || Math.hypot(x + 4, z + 180) < 3 || Math.hypot(x, z + 170) < 3) continue;
    col(rock(B, ground, x, z, 0.8 + rng() * 1.6, i * 3.7));
  }

  // ── Pine Hollows hunter camp ──
  col(tent(B, ground, -95, -75, 0.8, "canvasOlive", 0.9));
  col(log(B, ground, -100, -62, 0.4, 4, 0.3));
  col(log(B, ground, -103, -66, 0.35, 4.2, 0.28));
  {
    const fy = ground(-91, -77);
    fires.push(new THREE.Vector3(-91, fy + 0.1, -77));
    lights.push({ pos: new THREE.Vector3(-91, fy + 0.8, -77), color: 0xff8a3a, intensity: 5, range: 12, flicker: 0.4 });
  }

  // ── Mirror Lake ──
  col(building(B, { x: -108, z: 11, w: 4, d: 3.4, h: 2.4, ry: -Math.PI / 2, wall: "planks", roof: "shed", roofMat: "corrugated", tint: 0x8a9aa0 }, ground));
  dock(B, -112, 17, -Math.PI / 2 - 0.08, 14, 0.12);

  // ── Scattered boulders ──
  for (let i = 0; i < 90; i++) {
    const x = (rng() - 0.5) * 400;
    const z = (rng() - 0.5) * 400;
    if (roadDist(x, z) < 6 || Math.hypot(x, z - 2.5) < 46) continue;
    if (ground(x, z) < WATER_LEVEL + 0.3) continue;
    if (colliders.some((c) => x > c.minx - 3 && x < c.maxx + 3 && z > c.minz - 3 && z < c.maxz + 3)) continue;
    const s = 0.4 + rng() * rng() * 1.8;
    const c = rock(B, ground, x, z, s, i * 1.37);
    if (s > 0.7) col(c);
  }

  // ── Farm plot crops ──
  const crops = new THREE.InstancedMesh(tuftGeometry(0.85), mats.crop, 130);
  const dummy = new THREE.Object3D();
  let ci = 0;
  for (let gx = -4; gx <= 4; gx++) {
    for (let gz = 2; gz <= 8; gz++) {
      for (let k = 0; k < 2 && ci < 130; k++) {
        const x = gx * 1.1 - 8 + (k ? 0.5 : 0);
        const z = gz * 1.1 + (k ? 0.4 : 0);
        dummy.position.set(x, ground(x, z), z);
        dummy.scale.set(1, 0.7 + rng() * 0.9, 1);
        dummy.rotation.set((rng() - 0.5) * 0.2, rng() * 6, (rng() - 0.5) * 0.2);
        dummy.updateMatrix();
        crops.setMatrixAt(ci++, dummy.matrix);
      }
    }
  }
  crops.count = ci;
  crops.castShadow = true;
  crops.receiveShadow = true;
  group.add(crops);

  // ── Vehicles you can drive ──
  vehicles.push({ x: 9, z: 13, yaw: 0.9, kind: "truck" });
  vehicles.push({ x: 124, z: 22, yaw: -0.8, kind: "sedan" });

  // ── Loot crates ──
  const crateGeo = new THREE.BoxGeometry(0.85, 0.7, 0.85);
  const latchGeo = new THREE.BoxGeometry(0.2, 0.04, 0.9);
  const beaconGeo = new THREE.CylinderGeometry(0.12, 0.12, 40, 6, 1, true);
  beaconGeo.translate(0, 20, 0);
  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0xffb060,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
  });
  const makeCrate = (x: number, z: number, label: string, special?: "drop" | "cache") => {
    const mesh = new THREE.Group();
    const body = new THREE.Mesh(crateGeo, special ? mats.dropCrate : mats.crate);
    body.position.y = 0.36;
    body.castShadow = true;
    body.receiveShadow = true;
    mesh.add(body);
    const latch = new THREE.Mesh(latchGeo, mats.metal);
    latch.position.y = 0.72;
    mesh.add(latch);
    mesh.position.set(x, ground(x, z), z);
    mesh.rotation.y = Math.abs(Math.sin(x * 12.9898 + z * 78.233)) * 6;
    group.add(mesh);
    const spot: LootSpot = { x, z, taken: false, label, mesh, special };
    if (special) {
      body.scale.setScalar(1.4);
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(x, ground(x, z), z);
      group.add(beacon);
      spot.beacon = beacon;
    }
    return spot;
  };
  const addLoot = (x: number, z: number, label: string) => {
    loots.push(makeCrate(x, z, label));
  };
  addLoot(3.2, -1.6, "kitchen scraps");
  addLoot(-8, 6.6, "toolbox");
  addLoot(110, 3.4, "shop shelves");
  addLoot(122, -3, "pharmacy drawer");
  addLoot(48, -120, "med cart");
  addLoot(58, -120, "locked fridge");
  addLoot(104, 91.5, "parts crate");
  addLoot(154, -84.5, "ammo can");
  addLoot(162, -67, "fuel drum");
  addLoot(-112, 15, "fishing hut");
  addLoot(-74, 48, "barn loft");
  addLoot(-40, 83, "trader stash");
  addLoot(8, 112, "glove box");
  addLoot(-90, -70, "hunter camp");
  addLoot(4, -172, "lookout pack");
  addLoot(12, -168, "quarry rubble");
  addLoot(-4, -180, "quarry rubble");
  addLoot(128, 14, "diner shelves");
  addLoot(104, 18, "collapsed wall rubble");
  addLoot(112, 106, "garage bench");
  addLoot(60, -116, "ward lockers");
  addLoot(164, -86, "armory shelf");
  addLoot(-100, -68, "timber pile");
  addLoot(-82, 58, "farm pump");
  addLoot(172, 54, "raider stash");
  addLoot(-6, 104, "trunk of a wreck");

  B.build(group);
  scene.add(group);

  // ── Vegetation ──
  const blocked = (x: number, z: number) => {
    if (Math.hypot(x, z - 2.5) < 30) return true;
    if (roadDist(x, z) < 5) return true;
    for (const c of colliders) if (x > c.minx - 3 && x < c.maxx + 3 && z > c.minz - 3 && z < c.maxz + 3) return true;
    for (const l of loots) if (Math.hypot(l.x - x, l.z - z) < 4) return true;
    return false;
  };
  const foliage = new Foliage(terrain, ctx.gen, seed, ctx.foliage, blocked);
  scene.add(foliage.group);
  colliders.push(...foliage.colliders);

  for (const w of makeWater(terrain)) group.add(w);

  const grid = new ColliderGrid(8);
  for (const c of colliders) grid.insert(c);

  return {
    group,
    colliders,
    grid,
    loots,
    spawnCrate: (x, z, label, special) => {
      const l = makeCrate(x, z, label, special);
      loots.push(l);
      return l;
    },
    removeCrate: (l) => {
      group.remove(l.mesh);
      if (l.beacon) group.remove(l.beacon);
      const i = loots.indexOf(l);
      if (i >= 0) loots.splice(i, 1);
    },
    vehicles,
    lights,
    fires,
    foliage,
    dispose: () => {
      scene.remove(group);
      foliage.dispose();
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && !m.geometry.userData.shared) m.geometry.dispose();
      });
    },
  };
}

export function resolveCircle(
  x: number,
  z: number,
  r: number,
  boxes: Aabb[],
): { x: number; z: number } {
  for (const b of boxes) {
    if (b.maxy - b.miny < 0.4) continue;
    const nx = Math.max(b.minx, Math.min(x, b.maxx));
    const nz = Math.max(b.minz, Math.min(z, b.maxz));
    const dx = x - nx;
    const dz = z - nz;
    const d2 = dx * dx + dz * dz;
    if (d2 < r * r && d2 > 1e-8) {
      const d = Math.sqrt(d2);
      const k = (r - d) / d;
      x += dx * k;
      z += dz * k;
    } else if (d2 < 1e-8 && x > b.minx && x < b.maxx && z > b.minz && z < b.maxz) {
      const left = x - b.minx;
      const right = b.maxx - x;
      const up = z - b.minz;
      const down = b.maxz - z;
      const m = Math.min(left, right, up, down);
      if (m === left) x = b.minx - r;
      else if (m === right) x = b.maxx + r;
      else if (m === up) z = b.minz - r;
      else z = b.maxz + r;
    }
  }
  return { x, z };
}

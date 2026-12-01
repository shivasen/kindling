import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { Sculpt, cone, cullInside, ellipsoid, plane, rbox, type Shape } from "../anim/sdf";
import { matVC, type MatKey } from "../mats";
import { boxUV } from "./texgen";

/**
 * Sculpted cars: smooth bodies with wheel arches, glass with pillars, lights, bumpers and
 * proper wheels. Each model is built once per detail level and shared by every car that
 * uses it; cars are THREE.LOD objects, so distant ones cost a few hundred triangles.
 * Local frame: front toward +z, width along x, ground at y = 0.
 */

export type CarKind = "sedan" | "van";
type Level = 0 | 1 | 2;
const VOX = [0.065, 0.14, 0.3];
const LOD_DIST = [0, 26, 70];

type Spec = { wheelR: number; wheelX: number; wheelZ: [number, number]; width: number };
const SPEC: Record<CarKind, Spec> = {
  sedan: { wheelR: 0.34, wheelX: 0.8, wheelZ: [1.4, -1.35], width: 0.22 },
  van: { wheelR: 0.38, wheelX: 0.86, wheelZ: [1.85, -1.75], width: 0.24 },
};

function sedan(): { body: Sculpt; glass: Sculpt; cabin: Shape } {
  const B = new Sculpt();
  B.add(rbox([0, 0.6, 0], [0.9, 0.28, 2.2], 0.14));
  B.and(plane([0, 1, 0.09], [0, 0.9, 0.85]), 0.06);
  B.and(plane([0, 1, -0.07], [0, 0.92, -1.5]), 0.06);
  const C = new Sculpt();
  C.add(rbox([0, 1.15, -0.28], [0.8, 0.3, 1.2], 0.12));
  C.and(plane([0, 0.55, 0.835], [0, 0.9, 0.98]), 0.05);
  C.and(plane([0, 0.62, -0.785], [0, 0.9, -1.55]), 0.05);
  for (const s of [-1, 1]) C.and(plane([s * 0.96, 0.28, 0], [s * 0.84, 0.9, 0]), 0.04);
  const cabin = C.asShape();
  B.add(cabin, -1, 0.08);
  for (const s of [-1, 1]) B.add(rbox([s * 0.94, 1.0, 0.72], [0.07, 0.055, 0.1], 0.03), -1, 0.02);
  const G = new Sculpt();
  G.add(cabin);
  G.offset = 0.016;
  G.and(plane([0, -1, 0], [0, 0.95, 0]), 0.01);
  G.and(plane([0, 1, 0], [0, 1.37, 0]), 0.01);
  for (const s of [-1, 1]) {
    G.sub(cone([s * 0.82, 0.92, 0.97], 0.055, [s * 0.72, 1.4, 0.67], 0.05), 0.01);
    G.sub(rbox([s * 0.86, 1.15, -0.22], [0.2, 0.32, 0.045], 0.01), 0.01);
    G.sub(cone([s * 0.82, 0.92, -1.54], 0.06, [s * 0.72, 1.4, -1.19], 0.055), 0.01);
  }
  return { body: B, glass: G, cabin };
}

function van(): { body: Sculpt; glass: Sculpt; cabin: Shape } {
  const B = new Sculpt();
  B.add(rbox([0, 1.2, -0.35], [1.0, 0.88, 2.25], 0.16));
  B.add(rbox([0, 0.72, 1.95], [0.98, 0.4, 0.65], 0.16), -1, 0.1);
  B.and(plane([0, 0.45, 0.89], [0, 1.12, 2.15]), 0.06);
  for (const s of [-1, 1]) B.add(rbox([s * 1.04, 1.45, 1.45], [0.06, 0.08, 0.1], 0.03), -1, 0.02);
  const G = new Sculpt();
  G.add(B.asShape());
  G.offset = 0.016;
  G.and(plane([0, -1, 0], [0, 1.18, 0]), 0.01);
  G.and(plane([0, 1, 0], [0, 1.86, 0]), 0.01);
  G.and(plane([0, 0, -1], [0, 0, 1.15]), 0.01);
  for (const s of [-1, 1]) G.sub(cone([s * 0.98, 1.15, 2.2], 0.06, [s * 0.98, 1.95, 1.65], 0.06), 0.01);
  return { body: B, glass: G, cabin: B.asShape() };
}

/** Tyre: rounded sidewalls revolved around the axle (local Y, turned to X later). */
function tyre(r: number, w: number, seg: number): THREE.BufferGeometry {
  const hw = w / 2;
  const ri = r * 0.6;
  const pts = [
    [ri, -hw * 0.95],
    [r * 0.8, -hw],
    [r * 0.93, -hw * 0.95],
    [r * 0.985, -hw * 0.75],
    [r, -hw * 0.35],
    [r, hw * 0.35],
    [r * 0.985, hw * 0.75],
    [r * 0.93, hw * 0.95],
    [r * 0.8, hw],
    [ri, hw * 0.95],
  ].map(([a, b]) => new THREE.Vector2(a!, b!));
  return new THREE.LatheGeometry(pts, seg);
}

/** Rim: dished wheel with spokes and a hub cap, outer face toward +Y. */
function rim(r: number, w: number, seg: number, spokes: number): THREE.BufferGeometry {
  const ri = r * 0.6;
  const hw = w / 2;
  const parts: THREE.BufferGeometry[] = [];
  const dish = new THREE.LatheGeometry(
    [
      [0.001, hw * 0.55],
      [ri * 0.3, hw * 0.6],
      [ri * 0.85, hw * 0.45],
      [ri, hw * 0.75],
      [ri, -hw * 0.8],
    ].map(([a, b]) => new THREE.Vector2(a!, b!)),
    seg,
  );
  parts.push(dish.index ? dish.toNonIndexed() : dish);
  for (let i = 0; i < spokes; i++) {
    const s = new THREE.BoxGeometry(ri * 0.22, 0.03, ri * 0.75);
    s.translate(0, hw * 0.7, ri * 0.48);
    s.rotateY((i / spokes) * Math.PI * 2);
    parts.push(s.toNonIndexed());
  }
  const cap = new THREE.CylinderGeometry(ri * 0.22, ri * 0.25, 0.04, Math.max(6, seg / 2));
  cap.translate(0, hw * 0.75, 0);
  parts.push(cap.toNonIndexed());
  return mergeGeometries(parts.map((g) => (g.deleteAttribute("uv"), g)), false)!;
}

type Built = { geo: THREE.BufferGeometry; keys: (MatKey | "PAINT")[] };
const cache = new Map<string, Built>();
const TILE: Partial<Record<MatKey | "PAINT", number>> = { PAINT: 1.6, darkGlass: 2, tire: 0.6, metal: 0.4, darkMetal: 1, glass: 1, paintRed: 1, trim: 1 };

function carModel(kind: CarKind, lv: Level, wreck: boolean): Built {
  const key = `${kind}|${lv}|${wreck ? 1 : 0}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const sp = SPEC[kind];
  const h = VOX[lv]!;
  const parts = new Map<MatKey | "PAINT", THREE.BufferGeometry[]>();
  const put = (k: MatKey | "PAINT", g: THREE.BufferGeometry) => {
    const ng = g.index ? g.toNonIndexed() : g;
    if (!ng.attributes.normal) ng.computeVertexNormals();
    for (const n of Object.keys(ng.attributes)) if (n !== "position" && n !== "normal") ng.deleteAttribute(n);
    boxUV(ng, TILE[k] ?? 1);
    let list = parts.get(k);
    if (!list) parts.set(k, (list = []));
    list.push(ng);
  };

  const m = kind === "sedan" ? sedan() : van();
  // Wheel arches.
  for (const z of sp.wheelZ) for (const s of [-1, 1]) m.body.sub(cone([s * 0.55, sp.wheelR, z], sp.wheelR + 0.07, [s * 1.3, sp.wheelR, z], sp.wheelR + 0.07), 0.04);
  const bodyF = m.body.field();
  put("PAINT", m.body.mesh(h));
  if (lv < 2) {
    const glass = m.glass.mesh(h);
    // Wrecks lose a side window or two.
    if (wreck) cullInside(glass, [(x, y, z) => -Math.min(0.4 - Math.abs(z + 0.6), x + 0.2)], 0);
    put("darkGlass", glass);
  }
  if (lv === 0) {
    const L = new Sculpt();
    const T = new Sculpt();
    const D = new Sculpt();
    if (kind === "sedan") {
      for (const s of [-1, 1]) {
        L.add(ellipsoid([s * 0.6, 0.73, 2.16], [0.17, 0.065, 0.07]));
        T.add(ellipsoid([s * 0.64, 0.8, -2.17], [0.15, 0.06, 0.06]));
      }
      D.add(rbox([0, 0.42, 2.18], [0.93, 0.1, 0.1], 0.07));
      D.add(rbox([0, 0.44, -2.18], [0.93, 0.1, 0.1], 0.07));
      D.add(rbox([0, 0.6, 2.2], [0.4, 0.085, 0.04], 0.02));
    } else {
      for (const s of [-1, 1]) {
        L.add(ellipsoid([s * 0.7, 0.86, 2.58], [0.17, 0.08, 0.06]));
        T.add(ellipsoid([s * 0.93, 1.05, -2.58], [0.06, 0.18, 0.05]));
      }
      D.add(rbox([0, 0.43, 2.6], [0.99, 0.11, 0.1], 0.07));
      D.add(rbox([0, 0.43, -2.62], [0.99, 0.11, 0.1], 0.07));
      D.add(rbox([0, 0.68, 2.62], [0.5, 0.12, 0.04], 0.02));
    }
    for (const [k, s] of [
      ["glass", L],
      ["paintRed", T],
      ["darkMetal", D],
    ] as const) {
      const g = s.mesh(0.02);
      cullInside(g, [bodyF]);
      put(k, g);
    }
    // Door handles and number plates.
    const hz = kind === "sedan" ? [0.25, -0.65] : [1.5];
    for (const z of hz)
      for (const s of [-1, 1]) {
        const b = new THREE.BoxGeometry(0.02, 0.03, 0.12);
        b.translate(s * (kind === "sedan" ? 0.905 : 1.005), kind === "sedan" ? 0.86 : 1.2, z);
        put("darkMetal", b);
      }
    const len = kind === "sedan" ? 2.2 : 2.6;
    for (const z of [len + 0.11, -len - 0.11]) {
      const b = new THREE.BoxGeometry(0.5, 0.12, 0.015);
      b.translate(0, 0.46, z);
      put("trim", b);
    }
  }
  // Wheels.
  const seg = [28, 14, 8][lv]!;
  for (const [i, z] of sp.wheelZ.entries())
    for (const s of [-1, 1]) {
      const flat = wreck && i === 0 && s < 0;
      const t = tyre(sp.wheelR, sp.width, seg);
      const rr = lv === 2 ? null : rim(sp.wheelR, sp.width, seg, 5);
      for (const g of rr ? [t, rr] : [t]) {
        g.rotateZ(s > 0 ? -Math.PI / 2 : Math.PI / 2);
        if (flat) g.scale(1, 0.8, 1);
        g.translate(s * sp.wheelX, flat ? sp.wheelR * 0.8 : sp.wheelR, z);
      }
      put("tire", t);
      if (rr) put("metal", rr);
    }

  const keys: (MatKey | "PAINT")[] = [];
  const geos: THREE.BufferGeometry[] = [];
  const groups: [number, number][] = [];
  let cursor = 0;
  for (const [k, list] of parts) {
    const merged = mergeGeometries(list, false)!;
    for (const g of list) g.dispose();
    const n = merged.attributes.position!.count;
    const col = new Float32Array(n * 3).fill(1);
    merged.setAttribute("color", new THREE.BufferAttribute(col, 3));
    geos.push(merged);
    groups.push([cursor, n]);
    keys.push(k);
    cursor += n;
  }
  const geo = mergeGeometries(geos, false)!;
  for (const g of geos) g.dispose();
  groups.forEach(([start, count], i) => geo.addGroup(start, count, i));
  geo.computeBoundingSphere();
  geo.userData.shared = true;
  const built = { geo, keys };
  cache.set(key, built);
  return built;
}

/** A car with three detail levels, shared geometry and its own paint. */
export function carObject(kind: CarKind, paint: MatKey, wreck: boolean): THREE.LOD {
  const lod = new THREE.LOD();
  for (const lv of [0, 1, 2] as const) {
    const { geo, keys } = carModel(kind, lv, wreck);
    const mesh = new THREE.Mesh(
      geo,
      keys.map((k) => matVC(k === "PAINT" ? paint : k)),
    );
    mesh.castShadow = lv < 2;
    mesh.receiveShadow = true;
    lod.addLevel(mesh, LOD_DIST[lv]!);
  }
  return lod;
}

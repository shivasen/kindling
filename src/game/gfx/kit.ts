import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { Aabb } from "../config";
import { labelTexture, matVC, type MatKey } from "../mats";
import { carObject } from "./vehicles";
import { boxUV } from "./texgen";

/**
 * Procedural architecture and prop kit.
 *
 * Everything static is collected into per-material buckets and merged into one mesh per
 * material, so the whole valley's buildings and props cost a couple of dozen draw calls.
 * Geometry is built in world space and box-projected in metres, so a brick is the same size
 * on a chimney as on a hospital wall. Per-object tints ride in vertex colours.
 */

export type Ground = (x: number, z: number) => number;

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _c = new THREE.Color();

export function xf(
  geo: THREE.BufferGeometry,
  x: number,
  y: number,
  z: number,
  ry = 0,
  rx = 0,
  rz = 0,
  sx = 1,
  sy = 1,
  sz = 1,
): THREE.BufferGeometry {
  _e.set(rx, ry, rz, "YXZ");
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _s.set(sx, sy, sz);
  _m.compose(_p, _q, _s);
  geo.applyMatrix4(_m);
  return geo;
}

/** Box with its base at y (not centred). */
export function bx(w: number, h: number, d: number, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0): THREE.BufferGeometry {
  return xf(new THREE.BoxGeometry(w, h, d), x, y + h / 2, z, ry, rx, rz);
}

/** Default metres per texture tile for each material. */
const TILE: Partial<Record<MatKey, number>> = {
  siding: 2.4,
  brick: 1.25,
  concrete: 3,
  plaster: 2.6,
  planks: 2.4,
  wood: 2.4,
  corrugated: 2.1,
  shingles: 2.2,
  trim: 1.2,
  asphalt: 7,
  roadPaint: 7,
  paintRed: 2,
  paintBlue: 2,
  paintOlive: 2,
  paintWhite: 2,
  paintYellow: 2,
  rust: 2,
  darkMetal: 1.5,
  metal: 1.5,
  crate: 0.9,
  dropCrate: 1.4,
  rock: 3,
  bark: 1.6,
  canvasOlive: 1.8,
  canvasWhite: 1.8,
  sandbag: 0.7,
  hay: 1.4,
  containerRed: 2.1,
  containerBlue: 2.1,
  containerGreen: 2.1,
  tire: 1,
  dirt: 2.6,
};

type Part = { geos: THREE.BufferGeometry[]; key: MatKey; shadow: boolean };

export class Bucket {
  private parts = new Map<string, Part>();
  /** Meshes that need their own texture (signs, graffiti). */
  readonly extras: THREE.Object3D[] = [];

  add(
    key: MatKey,
    geo: THREE.BufferGeometry,
    opts: { tile?: number; shadow?: boolean; color?: THREE.ColorRepresentation; keepUv?: boolean } = {},
  ): void {
    let g = geo;
    if (g.index) {
      g = geo.toNonIndexed();
      geo.dispose();
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!opts.keepUv || !g.attributes.uv) boxUV(g, opts.tile ?? TILE[key] ?? 2);
    for (const name of Object.keys(g.attributes)) {
      if (name !== "position" && name !== "normal" && name !== "uv") g.deleteAttribute(name);
    }
    const n = g.attributes.position!.count;
    const col = new Float32Array(n * 3);
    _c.set(opts.color ?? 0xffffff);
    for (let i = 0; i < n; i++) {
      col[i * 3] = _c.r;
      col[i * 3 + 1] = _c.g;
      col[i * 3 + 2] = _c.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const shadow = opts.shadow ?? true;
    const id = `${key}${shadow ? "" : ":ns"}`;
    let p = this.parts.get(id);
    if (!p) this.parts.set(id, (p = { geos: [], key, shadow }));
    p.geos.push(g);
  }

  build(group: THREE.Group): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    for (const p of this.parts.values()) {
      if (!p.geos.length) continue;
      const merged = mergeGeometries(p.geos, false);
      for (const g of p.geos) g.dispose();
      if (!merged) continue;
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, matVC(p.key));
      mesh.castShadow = p.shadow;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      group.add(mesh);
      out.push(mesh);
    }
    for (const e of this.extras) group.add(e);
    this.parts.clear();
    return out;
  }
}

/** Collects geometry in a building's local frame, then places it in the world. */
class Local {
  items: { key: MatKey; geo: THREE.BufferGeometry; color?: THREE.ColorRepresentation; shadow?: boolean }[] = [];
  add(key: MatKey, geo: THREE.BufferGeometry, color?: THREE.ColorRepresentation, shadow?: boolean): void {
    this.items.push({ key, geo, color, shadow });
  }
  flush(b: Bucket, x: number, y: number, z: number, ry: number): void {
    for (const it of this.items) {
      xf(it.geo, x, y, z, ry);
      b.add(it.key, it.geo, { color: it.color, shadow: it.shadow });
    }
    this.items = [];
  }
}

function tri(a: number[], b: number[], c: number[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c], 3));
  g.computeVertexNormals();
  return g;
}

export type WallKind = "siding" | "brick" | "plaster" | "concrete" | "planks" | "corrugated";

export type BuildingSpec = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  /** Multiple of π/2: the front (door) faces +z rotated by this. */
  ry?: number;
  wall: WallKind;
  tint?: THREE.ColorRepresentation;
  roof: "gable" | "flat" | "shed";
  roofMat?: "shingles" | "corrugated" | "concrete";
  floors?: number;
  door?: boolean;
  porch?: boolean;
  chimney?: boolean;
  sign?: { text: string; bg: string; fg?: string };
  awning?: THREE.ColorRepresentation;
  /** 0..1 fraction of windows boarded up. */
  boarded?: number;
  /** 0..1 fraction of windows smashed. */
  broken?: number;
  seed?: number;
  storefront?: boolean;
};

/** Build a house, shop, barn or block. Returns its collider. */
export function building(b: Bucket, s: BuildingSpec, ground: Ground): Aabb {
  const L = new Local();
  const ry = s.ry ?? 0;
  const { w, d, h } = s;
  const floors = s.floors ?? Math.max(1, Math.round(h / 3.1));
  let seed = s.seed ?? Math.abs(Math.sin(s.x * 12.9898 + s.z * 78.233) * 43758.5453);
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const tint = s.tint ?? 0xffffff;
  const base = 0.14;

  // Foundation sinks into the ground so slopes never show a gap.
  L.add("concrete", bx(w + 0.4, 1.4, d + 0.4, 0, -1.25, 0));
  L.add(s.wall, bx(w, h, d, 0, base, 0), tint);

  // Corner boards and a drip line on timber walls.
  if (s.wall === "siding" || s.wall === "planks" || s.wall === "plaster") {
    for (const [cx, cz] of [
      [w / 2, d / 2],
      [-w / 2, d / 2],
      [w / 2, -d / 2],
      [-w / 2, -d / 2],
    ] as [number, number][]) {
      L.add("trim", bx(0.16, h, 0.16, cx, base, cz));
    }
    L.add("trim", bx(w + 0.08, 0.16, d + 0.08, 0, base, 0));
  }
  if (s.wall === "concrete" || s.wall === "brick") {
    // Floor bands.
    for (let f = 1; f < floors; f++) L.add("concrete", bx(w + 0.12, 0.18, d + 0.12, 0, base + (h / floors) * f - 0.09, 0));
  }

  // ── Openings ──
  const doorW = s.storefront ? 2.2 : 1.05;
  const faces: { len: number; nx: number; nz: number; front: boolean }[] = [
    { len: w, nx: 0, nz: 1, front: true },
    { len: w, nx: 0, nz: -1, front: false },
    { len: d, nx: 1, nz: 0, front: false },
    { len: d, nx: -1, nz: 0, front: false },
  ];
  const floorH = h / floors;
  for (const f of faces) {
    const along = (t: number, out: number) => {
      // Point on the face: t along the face (centred), out from the wall.
      if (f.nz !== 0) return [t * f.nz, (d / 2 + out) * f.nz] as const;
      return [(w / 2 + out) * f.nx, -t * f.nx] as const;
    };
    const rot = f.nz === 1 ? 0 : f.nz === -1 ? Math.PI : f.nx === 1 ? Math.PI / 2 : -Math.PI / 2;
    // Openings on this face: [t0, t1, y0, y1], so wall boards can be cut around them.
    const holes: [number, number, number, number][] = [];
    for (let fl = 0; fl < floors; fl++) {
      const y0 = base + fl * floorH;
      const shop = s.storefront && f.front && fl === 0;
      const winW = shop ? 1.9 : 0.95;
      const winH = shop ? 1.9 : 1.25;
      const sill = shop ? 0.55 : Math.min(0.95, floorH * 0.3);
      const pitch = shop ? 2.6 : 2.5;
      const n = Math.max(0, Math.floor((f.len - 1.0) / pitch));
      for (let i = 0; i < n; i++) {
        const t = (i - (n - 1) / 2) * pitch;
        if (f.front && fl === 0 && s.door !== false && Math.abs(t) < doorW / 2 + winW / 2 + 0.25) continue;
        const [px, pz] = along(t, 0);
        const wy = y0 + sill;
        const r = rnd();
        const boarded = r < (s.boarded ?? 0);
        const broken = !boarded && rnd() < (s.broken ?? 0);
        // Recessed reveal: dark interior plane, glass, then frame and sill proud of the wall.
        const inner = bx(winW, winH, 0.02, 0, 0, 0.012);
        xf(inner, px, wy, pz, rot);
        L.add(broken || boarded ? "interior" : "darkGlass", inner, undefined, false);
        const fr = 0.08;
        const frameParts = [
          bx(winW + fr * 2, fr, 0.09, 0, winH, 0.03),
          bx(winW + fr * 2, fr, 0.09, 0, -fr, 0.03),
          bx(fr, winH, 0.09, -winW / 2 - fr / 2, 0, 0.03),
          bx(fr, winH, 0.09, winW / 2 + fr / 2, 0, 0.03),
          bx(fr * 0.6, winH, 0.05, 0, 0, 0.03),
          bx(winW + 0.3, 0.06, 0.18, 0, -fr - 0.06, 0.07),
        ];
        for (const g of frameParts) L.add("trim", xf(g, px, wy, pz, rot));
        holes.push([t - winW / 2 - fr - 0.03, t + winW / 2 + fr + 0.03, wy - fr - 0.14, wy + winH + fr + 0.02]);
        if (!boarded && !broken && !shop && rnd() < 0.7) {
          // Curtains half drawn behind the frame, in a muted colour per window.
          const cc = [0xb8a888, 0x8a9a8a, 0xa88a7a, 0x8a8aa0, 0xc8c0b0][Math.floor(rnd() * 5)]!;
          const cw = winW * (0.2 + rnd() * 0.15);
          for (const sd of [-1, 1]) L.add("canvasWhite", xf(bx(cw, winH * 0.96, 0.012, sd * (winW / 2 - cw / 2), 0.01, 0.024), px, wy, pz, rot), cc, false);
          if (rnd() < 0.4) L.add("canvasWhite", xf(bx(winW, winH * (0.18 + rnd() * 0.25), 0.012, 0, winH * 0.62, 0.026), px, wy + winH * 0.2, pz, rot), cc, false);
        }
        if (boarded) {
          for (let k = 0; k < 3; k++) {
            const g = bx(winW + 0.35, 0.2, 0.04, 0, 0, 0.1, 0, 0, (rnd() - 0.5) * 0.5);
            L.add("planks", xf(g, px, wy + winH * (0.2 + k * 0.3), pz, rot));
          }
        }
        if (shop && s.awning !== undefined) {
          const aw = bx(winW + 0.6, 0.05, 1.2, 0, 0, 0.6, 0, -0.35);
          L.add("canvasWhite", xf(aw, px, y0 + floorH - 0.25, pz, rot), s.awning);
        }
      }
    }
    if (f.front && s.door !== false) {
      const [px, pz] = along(0, 0);
      const dh = Math.min(2.2, floorH - 0.3);
      L.add(s.storefront ? "darkGlass" : "planks", xf(bx(doorW, dh, 0.06, 0, 0, 0.0), px, base, pz, rot), s.storefront ? undefined : 0x6a4a3a);
      holes.push([-doorW / 2 - 0.14, doorW / 2 + 0.14, base - 0.3, base + dh + 0.14]);
      for (const g of [
        bx(doorW + 0.2, 0.1, 0.12, 0, dh, 0.04),
        bx(0.1, dh, 0.12, -doorW / 2 - 0.05, 0, 0.04),
        bx(0.1, dh, 0.12, doorW / 2 + 0.05, 0, 0.04),
      ])
        L.add("trim", xf(g, px, base, pz, rot));
      // Step.
      L.add("concrete", xf(bx(doorW + 0.6, 0.18, 0.6, 0, -0.04, 0.3), px, base, pz, rot));
      if (s.sign) {
        const tex = labelTexture(s.sign.text, { bg: s.sign.bg, fg: s.sign.fg });
        const sw = Math.min(w * 0.8, s.sign.text.length * 0.42 + 1.2);
        const sy = base + floorH - 0.35 + (s.storefront ? 0.1 : 0.4);
        const mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(sw, sw / 4),
          new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, metalness: 0 }),
        );
        const [sx, sz] = along(0, 0.11);
        mesh.position.set(sx, 0, sz);
        mesh.rotation.y = rot;
        mesh.castShadow = false;
        const holder = new THREE.Group();
        holder.add(mesh);
        holder.position.set(s.x, ground(s.x, s.z) + sy, s.z);
        holder.rotation.y = ry;
        b.extras.push(holder);
        const [bx2, bz2] = along(0, 0.05);
        L.add("trim", xf(bx(sw + 0.2, sw / 4 + 0.2, 0.08), bx2, sy - sw / 8 - 0.1, bz2, rot));
      }
    }
    // Lap siding (horizontal) or board-and-batten (vertical) as real geometry, cut around openings.
    if (s.wall === "siding" || s.wall === "planks") {
      const [cx, cz] = along(0, 0);
      const half = f.len / 2 - 0.09;
      if (s.wall === "siding") {
        for (let y = base + 0.04; y < base + h - 0.12; y += 0.2) {
          let segs: [number, number][] = [[-half, half]];
          for (const [a, b2, hy0, hy1] of holes) {
            if (hy1 < y || hy0 > y + 0.2) continue;
            segs = segs.flatMap(([p, q]): [number, number][] => (b2 <= p || a >= q ? [[p, q]] : [...(a > p ? [[p, a] as [number, number]] : []), ...(b2 < q ? [[b2, q] as [number, number]] : [])]));
          }
          for (const [p, q] of segs) if (q - p > 0.06) L.add(s.wall, xf(bx(q - p, 0.215, 0.03, (p + q) / 2, y, 0.02, 0, -0.16), cx, 0, cz, rot), tint);
        }
      } else {
        for (let t = -half + 0.12; t < half; t += 0.32) {
          let segs: [number, number][] = [[base + 0.02, base + h - 0.02]];
          for (const [a, b2, hy0, hy1] of holes) {
            if (t < a || t > b2) continue;
            segs = segs.flatMap(([p, q]): [number, number][] => (hy1 <= p || hy0 >= q ? [[p, q]] : [...(hy0 > p ? [[p, hy0] as [number, number]] : []), ...(hy1 < q ? [[hy1, q] as [number, number]] : [])]));
          }
          for (const [p, q] of segs) if (q - p > 0.1) L.add(s.wall, xf(bx(0.075, q - p, 0.04, t, p, 0.02), cx, 0, cz, rot), tint);
        }
      }
    }
  }

  // ── Roof ──
  const top = base + h;
  const roofMat: MatKey = s.roofMat ?? (s.roof === "flat" ? "concrete" : "shingles");
  if (s.roof === "gable") {
    const alongX = w >= d;
    const span = alongX ? d : w;
    const len = alongX ? w : d;
    const ov = 0.45;
    const rise = span * 0.36;
    const a = Math.atan2(rise, span / 2);
    const half = span / 2 + ov;
    const slope = half / Math.cos(a);
    const yEave = top - ov * Math.tan(a);
    for (const side of [1, -1]) {
      const g = new THREE.BoxGeometry(len + ov * 2, 0.16, slope);
      xf(g, 0, (top + rise + yEave) / 2 + 0.08, (side * half) / 2, 0, side * a);
      if (!alongX) xf(g, 0, 0, 0, Math.PI / 2);
      L.add(roofMat, g);
      if (roofMat === "shingles") {
        // Shingle courses stepping up the slope, lower edges lifted so each row casts a line.
        const yc = (top + rise + yEave) / 2 + 0.08;
        for (let k = 0; k * 0.25 + 0.27 < slope; k++) {
          const zl = side * (slope / 2 - k * 0.25 - 0.135);
          const c = bx(len + ov * 2, 0.03, 0.27, 0, 0.08 - 0.005, zl, 0, -side * 0.07);
          xf(c, 0, yc, (side * half) / 2, 0, side * a);
          if (!alongX) xf(c, 0, 0, 0, Math.PI / 2);
          L.add(roofMat, c);
        }
      }
      // Fascia board.
      const fz = side * (half - 0.04);
      const fg = bx(len + ov * 2, 0.22, 0.05, 0, yEave - 0.12, fz);
      if (!alongX) xf(fg, 0, 0, 0, Math.PI / 2);
      L.add("trim", fg);
      // Gutter.
      const gg = bx(len + ov * 2, 0.1, 0.12, 0, yEave - 0.16, side * (half + 0.03));
      if (!alongX) xf(gg, 0, 0, 0, Math.PI / 2);
      L.add("darkMetal", gg);
    }
    // Ridge cap.
    const rc = bx(len + ov * 2, 0.12, 0.3, 0, top + rise + 0.02, 0);
    if (!alongX) xf(rc, 0, 0, 0, Math.PI / 2);
    L.add("darkMetal", rc);
    // Gable ends.
    for (const side of [1, -1]) {
      const e = len / 2;
      const g = alongX
        ? tri([side * e, top, side * span / 2], [side * e, top, -side * span / 2], [side * e, top + rise, 0])
        : tri([-side * span / 2, top, side * e], [side * span / 2, top, side * e], [0, top + rise, side * e]);
      L.add(s.wall, g, tint);
    }
    if (s.chimney) {
      const cx = alongX ? len * 0.28 : span * 0.15;
      const cz = alongX ? span * 0.15 : len * 0.28;
      L.add("brick", bx(0.7, rise + 1.2, 0.7, cx, top + 0.2, cz));
      L.add("concrete", bx(0.85, 0.12, 0.85, cx, top + rise + 1.4, cz));
    }
  } else if (s.roof === "flat") {
    L.add(roofMat, bx(w + 0.1, 0.22, d + 0.1, 0, top - 0.02, 0));
    const pw = 0.25;
    L.add(s.wall, bx(w + 0.1, 0.7, pw, 0, top, d / 2 - pw / 2 + 0.05), tint);
    L.add(s.wall, bx(w + 0.1, 0.7, pw, 0, top, -d / 2 + pw / 2 - 0.05), tint);
    L.add(s.wall, bx(pw, 0.7, d, w / 2 - pw / 2 + 0.05, top, 0), tint);
    L.add(s.wall, bx(pw, 0.7, d, -w / 2 + pw / 2 - 0.05, top, 0), tint);
    L.add("concrete", bx(w + 0.2, 0.08, 0.36, 0, top + 0.7, d / 2 - 0.1));
    L.add("concrete", bx(w + 0.2, 0.08, 0.36, 0, top + 0.7, -d / 2 + 0.1));
    // Rooftop plant.
    const units = Math.max(1, Math.floor((w * d) / 40));
    for (let i = 0; i < units; i++) {
      const ux = (rnd() - 0.5) * (w - 2.5);
      const uz = (rnd() - 0.5) * (d - 2.5);
      L.add("metal", bx(1.4, 0.9, 1.0, ux, top + 0.2, uz));
      L.add("darkMetal", bx(0.9, 0.08, 0.9, ux, top + 1.1, uz));
    }
    L.add("darkMetal", xf(new THREE.CylinderGeometry(0.12, 0.12, 1.2, 8), (rnd() - 0.5) * w * 0.6, top + 0.8, (rnd() - 0.5) * d * 0.6));
  } else {
    // Mono-pitch: high at the back.
    const ov = 0.35;
    const rise = Math.min(1.2, d * 0.2);
    const a = Math.atan2(rise, d);
    const slope = (d + ov * 2) / Math.cos(a);
    const g = new THREE.BoxGeometry(w + ov * 2, 0.14, slope);
    xf(g, 0, top + rise / 2 + 0.07, 0, 0, a);
    L.add(roofMat, g);
    L.add(s.wall, tri([w / 2, top, d / 2], [w / 2, top, -d / 2], [w / 2, top + rise, -d / 2]), tint);
    L.add(s.wall, tri([-w / 2, top, -d / 2], [-w / 2, top, d / 2], [-w / 2, top + rise, -d / 2]), tint);
    L.add(s.wall, bx(w, rise, 0.02, 0, top, -d / 2), tint);
  }

  if (s.porch) {
    const pd = 1.9;
    L.add("planks", bx(w * 0.7, 0.16, pd, 0, 0.02, d / 2 + pd / 2));
    for (const px of [-w * 0.33, w * 0.33]) L.add("trim", bx(0.14, 2.5, 0.14, px, 0.18, d / 2 + pd - 0.12));
    L.add("trim", bx(w * 0.7 + 0.2, 0.14, 0.14, 0, 2.62, d / 2 + pd - 0.12));
    const pr = new THREE.BoxGeometry(w * 0.7 + 0.4, 0.1, pd + 0.3);
    xf(pr, 0, 2.86, d / 2 + pd / 2, 0, 0.16);
    L.add(roofMat === "concrete" ? "corrugated" : roofMat, pr);
  }

  // Downpipes.
  for (const [cx, cz] of [
    [w / 2 + 0.1, d / 2 + 0.1],
    [-w / 2 - 0.1, -d / 2 - 0.1],
  ] as [number, number][])
    L.add("darkMetal", bx(0.09, h - 0.2, 0.09, cx, base, cz));

  const gy = ground(s.x, s.z);
  L.flush(b, s.x, gy, s.z, ry);
  const quarter = Math.round(ry / (Math.PI / 2)) % 2 !== 0;
  const cw = quarter ? d : w;
  const cd = quarter ? w : d;
  return { minx: s.x - cw / 2, maxx: s.x + cw / 2, minz: s.z - cd / 2, maxz: s.z + cd / 2, miny: gy, maxy: gy + h + 1 };
}

// ───────────────────────────── Props ─────────────────────────────

export function fence(b: Bucket, ground: Ground, ax: number, az: number, bxx: number, bz: number, broken = 0.12): Aabb[] {
  const len = Math.hypot(bxx - ax, bz - az);
  const n = Math.max(1, Math.round(len / 2.4));
  const ang = Math.atan2(bxx - ax, bz - az);
  const out: Aabb[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = ax + (bxx - ax) * t;
    const z = az + (bz - az) * t;
    const y = ground(x, z);
    b.add("planks", xf(new THREE.CylinderGeometry(0.07, 0.09, 1.5, 6), x, y + 0.55, z, 0, (Math.sin(i * 7.1) * 0.06), Math.cos(i * 3.3) * 0.05));
    if (i < n) {
      const nx = ax + (bxx - ax) * ((i + 1) / n);
      const nz = az + (bz - az) * ((i + 1) / n);
      const ny = ground(nx, nz);
      const seg = Math.hypot(nx - x, nz - z);
      for (const ry of [0.45, 0.95]) {
        if (Math.abs(Math.sin(i * 12.7 + ry * 5)) < broken) continue;
        const g = new THREE.BoxGeometry(0.06, 0.12, seg + 0.1);
        xf(g, (x + nx) / 2, (y + ny) / 2 + ry, (z + nz) / 2, ang, Math.atan2(y - ny, seg));
        b.add("planks", g);
      }
    }
  }
  return out;
}

export function car(
  b: Bucket,
  ground: Ground,
  x: number,
  z: number,
  ry: number,
  paint: MatKey,
  opts: { wrecked?: boolean; van?: boolean; tilt?: number } = {},
): Aabb {
  const L2 = opts.van ? 5.2 : 4.4;
  const W = opts.van ? 2.05 : 1.85;
  const bodyMat: MatKey = opts.wrecked && Math.sin(x * 3.1 + z) > 0.2 ? "rust" : paint;
  // Cars are separate LOD objects (not merged into the world) so distant ones stay cheap.
  const obj = carObject(opts.van ? "van" : "sedan", bodyMat, !!opts.wrecked);
  const y = ground(x, z) + (opts.wrecked ? -0.05 : 0);
  obj.position.set(x, y, z);
  obj.rotation.set(0, ry, opts.tilt ?? 0);
  b.extras.push(obj);
  const c = Math.abs(Math.cos(ry));
  const sn = Math.abs(Math.sin(ry));
  const ew = (W * c + L2 * sn) / 2;
  const ed = (W * sn + L2 * c) / 2;
  return { minx: x - ew, maxx: x + ew, minz: z - ed, maxz: z + ed, miny: y, maxy: y + 1.5 };
}

export function sandbags(b: Bucket, ground: Ground, x: number, z: number, ry: number, len: number, rows = 3): Aabb {
  const n = Math.max(1, Math.round(len / 0.62));
  const proto = new RoundedBoxGeometry(0.62, 0.22, 0.36, 2, 0.08);
  const ca = Math.cos(ry);
  const sa = Math.sin(ry);
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < n; i++) {
      const t = (i - (n - 1) / 2) * 0.6 + (r % 2) * 0.3;
      if (Math.abs(t) > len / 2) continue;
      const px = x + ca * t;
      const pz = z - sa * t;
      const g = proto.clone();
      xf(g, px, ground(px, pz) + 0.11 + r * 0.2, pz, ry + (Math.sin(i * 5.3 + r) * 0.08), 0, Math.sin(i * 2.1) * 0.04);
      b.add("sandbag", g, { tile: 0.6 });
    }
  }
  proto.dispose();
  const ew = (Math.abs(ca) * len + Math.abs(sa) * 0.4) / 2;
  const ed = (Math.abs(sa) * len + Math.abs(ca) * 0.4) / 2;
  const y = ground(x, z);
  return { minx: x - ew, maxx: x + ew, minz: z - ed, maxz: z + ed, miny: y, maxy: y + rows * 0.2 };
}

let jerseyGeo: THREE.BufferGeometry | null = null;
export function jersey(b: Bucket, ground: Ground, x: number, z: number, ry: number): Aabb {
  if (!jerseyGeo) {
    const s = new THREE.Shape();
    s.moveTo(-0.3, 0);
    s.lineTo(0.3, 0);
    s.lineTo(0.3, 0.08);
    s.lineTo(0.2, 0.28);
    s.lineTo(0.08, 0.82);
    s.lineTo(-0.08, 0.82);
    s.lineTo(-0.2, 0.28);
    s.lineTo(-0.3, 0.08);
    s.closePath();
    jerseyGeo = new THREE.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false });
    jerseyGeo.translate(0, 0, -1.5);
  }
  const g = jerseyGeo.clone();
  const y = ground(x, z);
  xf(g, x, y, z, ry);
  b.add("concrete", g, { tile: 2 });
  const ca = Math.abs(Math.cos(ry));
  const sa = Math.abs(Math.sin(ry));
  return { minx: x - (sa * 3 + ca * 0.6) / 2, maxx: x + (sa * 3 + ca * 0.6) / 2, minz: z - (ca * 3 + sa * 0.6) / 2, maxz: z + (ca * 3 + sa * 0.6) / 2, miny: y, maxy: y + 0.82 };
}

export function container(b: Bucket, ground: Ground, x: number, z: number, ry: number, mat: MatKey, stack = 0): Aabb {
  const y = ground(x, z) + stack * 2.6;
  const L = new Local();
  L.add(mat, bx(2.44, 2.59, 6.06, 0, 0, 0));
  for (const zz of [3.04, -3.04]) {
    L.add("darkMetal", bx(2.5, 0.16, 0.12, 0, 0, zz));
    L.add("darkMetal", bx(2.5, 0.16, 0.12, 0, 2.45, zz));
    L.add("darkMetal", bx(0.14, 2.59, 0.12, 1.2, 0, zz));
    L.add("darkMetal", bx(0.14, 2.59, 0.12, -1.2, 0, zz));
  }
  for (const xx of [0.45, -0.45]) L.add("darkMetal", bx(0.05, 2.3, 0.05, xx, 0.15, 3.1));
  L.flush(b, x, y, z, ry);
  const ca = Math.abs(Math.cos(ry));
  const sa = Math.abs(Math.sin(ry));
  return { minx: x - (ca * 2.44 + sa * 6.06) / 2, maxx: x + (ca * 2.44 + sa * 6.06) / 2, minz: z - (sa * 2.44 + ca * 6.06) / 2, maxz: z + (sa * 2.44 + ca * 6.06) / 2, miny: y, maxy: y + 2.6 };
}

export function barrel(b: Bucket, ground: Ground, x: number, z: number, mat: MatKey = "rust", tipped = false): Aabb {
  const y = ground(x, z);
  const g = new THREE.CylinderGeometry(0.29, 0.29, 0.88, 14, 1, false);
  if (tipped) xf(g, x, y + 0.29, z, Math.sin(x * 4.1) * 3, 0, Math.PI / 2);
  else xf(g, x, y + 0.44, z, 0, 0, 0);
  b.add(mat, g, { tile: 1.2 });
  if (!tipped) {
    for (const ry of [0.2, 0.6]) b.add("darkMetal", xf(new THREE.TorusGeometry(0.295, 0.02, 4, 16), x, y + 0.88 * ry + 0.1, z, 0, Math.PI / 2));
  }
  return { minx: x - 0.3, maxx: x + 0.3, minz: z - 0.3, maxz: z + 0.3, miny: y, maxy: y + 0.9 };
}

export function tent(b: Bucket, ground: Ground, x: number, z: number, ry: number, mat: MatKey, size = 1): Aabb {
  const w = 3.2 * size;
  const d = 4.4 * size;
  const h = 2.3 * size;
  const L = new Local();
  const half = w / 2;
  const sl = Math.hypot(half, h);
  const a = Math.atan2(h, half);
  for (const side of [1, -1]) {
    const g = new THREE.BoxGeometry(sl, 0.04, d);
    xf(g, (side * half) / 2, h / 2, 0, 0, 0, -side * a);
    L.add(mat, g);
  }
  L.add(mat, tri([-half, 0, -d / 2], [half, 0, -d / 2], [0, h, -d / 2]));
  L.add("darkMetal", bx(0.06, h, 0.06, 0, 0, d / 2));
  L.add("darkMetal", bx(0.06, h, 0.06, 0, 0, -d / 2));
  L.flush(b, x, ground(x, z), z, ry);
  const ca = Math.abs(Math.cos(ry));
  const sa = Math.abs(Math.sin(ry));
  const y = ground(x, z);
  return { minx: x - (ca * w + sa * d) / 2, maxx: x + (ca * w + sa * d) / 2, minz: z - (sa * w + ca * d) / 2, maxz: z + (sa * w + ca * d) / 2, miny: y, maxy: y + h };
}

export function crateStack(b: Bucket, ground: Ground, x: number, z: number, n: number, ry = 0): Aabb {
  const y = ground(x, z);
  for (let i = 0; i < n; i++) {
    const s = 0.8 + (i % 2) * 0.1;
    const g = bx(s, s, s, (i % 2) * 0.45 - 0.2, Math.floor(i / 2) * 0.82, (i % 3) * 0.3 - 0.3, ry + i * 0.3);
    xf(g, x, y, z);
    b.add("crate", g, { tile: s });
  }
  return { minx: x - 0.8, maxx: x + 0.8, minz: z - 0.8, maxz: z + 0.8, miny: y, maxy: y + Math.ceil(n / 2) * 0.82 };
}

export function pallet(b: Bucket, ground: Ground, x: number, z: number, ry: number): void {
  const y = ground(x, z);
  const L = new Local();
  for (let i = 0; i < 5; i++) L.add("planks", bx(1.2, 0.03, 0.14, 0, 0.11, -0.4 + i * 0.2));
  for (const zz of [-0.45, 0, 0.45]) L.add("planks", bx(1.2, 0.1, 0.1, 0, 0, zz));
  L.flush(b, x, y, z, ry);
}

export function tireStack(b: Bucket, ground: Ground, x: number, z: number, n: number): Aabb {
  const y = ground(x, z);
  for (let i = 0; i < n; i++) {
    b.add("tire", xf(new THREE.TorusGeometry(0.34, 0.13, 8, 16), x + Math.sin(i * 2.3) * 0.06, y + 0.13 + i * 0.25, z + Math.cos(i * 1.7) * 0.06, 0, Math.PI / 2));
  }
  return { minx: x - 0.48, maxx: x + 0.48, minz: z - 0.48, maxz: z + 0.48, miny: y, maxy: y + n * 0.25 };
}

export function dumpster(b: Bucket, ground: Ground, x: number, z: number, ry: number): Aabb {
  const y = ground(x, z);
  const L = new Local();
  L.add("paintBlue", bx(1.9, 1.1, 1.1, 0, 0.12, 0));
  L.add("darkMetal", bx(1.95, 0.08, 1.15, 0, 1.22, -0.05, 0, -0.25));
  for (const xx of [-0.8, 0.8]) for (const zz of [-0.4, 0.4]) L.add("tire", xf(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 8), xx, 0.07, zz, 0, 0, Math.PI / 2));
  L.flush(b, x, y, z, ry);
  return { minx: x - 1, maxx: x + 1, minz: z - 1, maxz: z + 1, miny: y, maxy: y + 1.3 };
}

export function lampPost(b: Bucket, ground: Ground, x: number, z: number, ry: number, lit: boolean): THREE.Vector3 {
  const y = ground(x, z);
  b.add("darkMetal", xf(new THREE.CylinderGeometry(0.07, 0.11, 5.2, 8), x, y + 2.6, z));
  const ca = Math.cos(ry);
  const sa = Math.sin(ry);
  const ax = x + sa * 0.7;
  const az = z + ca * 0.7;
  b.add("darkMetal", xf(new THREE.BoxGeometry(0.08, 0.08, 1.5), x + sa * 0.35, y + 5.1, z + ca * 0.35, ry));
  b.add("darkMetal", xf(new THREE.CylinderGeometry(0.18, 0.32, 0.22, 10), ax, y + 4.98, az));
  b.add(lit ? "lampGlow" : "glass", xf(new THREE.CylinderGeometry(0.25, 0.25, 0.04, 10), ax, y + 4.86, az), { shadow: false });
  return new THREE.Vector3(ax, y + 4.7, az);
}

export function powerPole(b: Bucket, ground: Ground, x: number, z: number, ry: number): THREE.Vector3[] {
  const y = ground(x, z);
  b.add("bark", xf(new THREE.CylinderGeometry(0.12, 0.17, 8.5, 7), x, y + 4.25, z, 0, Math.sin(x) * 0.02, Math.cos(z) * 0.02), { tile: 2 });
  b.add("planks", xf(new THREE.BoxGeometry(2.0, 0.12, 0.12), x, y + 7.8, z, ry));
  const tips: THREE.Vector3[] = [];
  for (const o of [-0.85, 0, 0.85]) {
    const tx = x + Math.cos(ry) * o;
    const tz = z - Math.sin(ry) * o;
    b.add("glass", xf(new THREE.CylinderGeometry(0.04, 0.05, 0.16, 6), tx, y + 7.95, tz), { shadow: false });
    tips.push(new THREE.Vector3(tx, y + 8.0, tz));
  }
  return tips;
}

/** Sagging cable between two points. */
export function wire(b: Bucket, a: THREE.Vector3, c: THREE.Vector3, sag = 0.9): void {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const p = new THREE.Vector3().lerpVectors(a, c, t);
    p.y -= Math.sin(t * Math.PI) * sag;
    pts.push(p);
  }
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.018, 3, false);
  b.add("wire", g, { shadow: false, tile: 1 });
}

export function sign(b: Bucket, ground: Ground, x: number, z: number, ry: number, text: string, bg = "#2a5a3a"): void {
  const y = ground(x, z);
  for (const o of [-0.7, 0.7]) b.add("metal", xf(new THREE.CylinderGeometry(0.04, 0.04, 2.6, 6), x + Math.cos(ry) * o, y + 1.3, z - Math.sin(ry) * o));
  const tex = labelTexture(text, { bg, fg: "#e8e6dc" });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.5), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.2, side: THREE.DoubleSide }));
  m.position.set(x, y + 2.35, z);
  m.rotation.y = ry;
  b.extras.push(m);
}

export function graffiti(b: Bucket, x: number, y: number, z: number, ry: number, text: string, color = "#c43a2a", size = 3): void {
  const tex = labelTexture(text, { fg: color, spray: true, font: `bold 64px "Impact", "Arial Black", sans-serif` });
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size / 4),
    new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.85, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
  );
  m.position.set(x, y, z);
  m.rotation.y = ry;
  m.renderOrder = 2;
  b.extras.push(m);
}

export function log(b: Bucket, ground: Ground, x: number, z: number, ry: number, len: number, r = 0.25): Aabb {
  const y = ground(x, z);
  b.add("bark", xf(new THREE.CylinderGeometry(r, r * 1.1, len, 9), x, y + r * 0.9, z, ry, 0, Math.PI / 2), { tile: 1.4 });
  const ca = Math.abs(Math.cos(ry));
  const sa = Math.abs(Math.sin(ry));
  return { minx: x - (ca * len + sa * r * 2) / 2, maxx: x + (ca * len + sa * r * 2) / 2, minz: z - (sa * len + ca * r * 2) / 2, maxz: z + (sa * len + ca * r * 2) / 2, miny: y, maxy: y + r * 2 };
}

export function hayBale(b: Bucket, ground: Ground, x: number, z: number, ry: number): Aabb {
  const y = ground(x, z);
  const g = new THREE.CylinderGeometry(0.72, 0.72, 1.2, 16);
  xf(g, x, y + 0.7, z, ry, 0, Math.PI / 2);
  b.add("hay", g, { tile: 1.2 });
  return { minx: x - 0.75, maxx: x + 0.75, minz: z - 0.75, maxz: z + 0.75, miny: y, maxy: y + 1.4 };
}

export function watchtower(b: Bucket, ground: Ground, x: number, z: number, h = 5.5): Aabb {
  const y = ground(x, z);
  const L = new Local();
  for (const [lx, lz] of [
    [1.1, 1.1],
    [-1.1, 1.1],
    [1.1, -1.1],
    [-1.1, -1.1],
  ] as [number, number][])
    L.add("planks", bx(0.18, h, 0.18, lx, 0, lz));
  L.add("planks", bx(2.8, 0.14, 2.8, 0, h, 0));
  L.add("sandbag", bx(2.8, 0.9, 0.25, 0, h + 0.14, 1.3));
  L.add("sandbag", bx(2.8, 0.9, 0.25, 0, h + 0.14, -1.3));
  L.add("sandbag", bx(0.25, 0.9, 2.8, 1.3, h + 0.14, 0));
  L.add("planks", bx(0.25, 0.9, 1.2, -1.3, h + 0.14, -0.8));
  for (const [lx, lz] of [
    [1.25, 1.25],
    [-1.25, 1.25],
    [1.25, -1.25],
    [-1.25, -1.25],
  ] as [number, number][])
    L.add("planks", bx(0.1, 1.9, 0.1, lx, h, lz));
  const roof = new THREE.BoxGeometry(3.3, 0.1, 3.3);
  xf(roof, 0, h + 2.05, 0, 0, 0.1);
  L.add("corrugated", roof);
  // Ladder.
  for (const lx of [-0.3, 0.3]) L.add("planks", xf(bx(0.07, h + 0.4, 0.07, lx, 0, 0), 0, 0, 1.6, 0, -0.18));
  L.flush(b, x, y, z, 0);
  return { minx: x - 1.3, maxx: x + 1.3, minz: z - 1.3, maxz: z + 1.3, miny: y, maxy: y + h };
}

export function dock(b: Bucket, x: number, z: number, ry: number, len: number, deckY: number): void {
  const L = new Local();
  L.add("planks", bx(2.0, 0.12, len, 0, deckY, len / 2));
  for (let i = 0; i <= len; i += 2.2) {
    for (const lx of [-0.9, 0.9]) L.add("bark", xf(new THREE.CylinderGeometry(0.1, 0.1, 3.2, 6), lx, deckY - 1.5, i));
  }
  L.flush(b, x, 0, z, ry);
}

export function rock(b: Bucket, ground: Ground, x: number, z: number, s: number, seed: number): Aabb {
  const g = new THREE.IcosahedronGeometry(1, 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const vx = p.getX(i);
    const vy = p.getY(i);
    const vz = p.getZ(i);
    const n =
      1 +
      Math.sin(vx * 3.1 + seed) * 0.12 +
      Math.sin(vy * 5.3 + seed * 2) * 0.08 +
      Math.sin(vz * 4.7 + seed * 3) * 0.1 +
      Math.sin((vx + vz) * 9 + seed) * 0.04;
    p.setXYZ(i, vx * n, vy * n * 0.68, vz * n);
  }
  g.computeVertexNormals();
  const y = ground(x, z);
  xf(g, x, y + s * 0.25, z, seed, Math.sin(seed) * 0.2, 0, s, s, s);
  b.add("rock", g, { tile: 2.5 });
  return { minx: x - s * 0.85, maxx: x + s * 0.85, minz: z - s * 0.85, maxz: z + s * 0.85, miny: y, maxy: y + s * 0.9 };
}

export function bodyBag(b: Bucket, ground: Ground, x: number, z: number, ry: number): void {
  const g = new RoundedBoxGeometry(0.6, 0.28, 1.85, 3, 0.12);
  xf(g, x, ground(x, z) + 0.13, z, ry);
  b.add("tire", g, { tile: 1 });
}

export function woodpile(b: Bucket, ground: Ground, x: number, z: number, ry: number): Aabb {
  const y = ground(x, z);
  const L = new Local();
  for (let r = 0; r < 4; r++) {
    for (let i = 0; i < 6 - r; i++) {
      const g = new THREE.CylinderGeometry(0.11, 0.12, 1.1, 7);
      xf(g, (i - (5 - r) / 2) * 0.24, 0.12 + r * 0.21, 0, 0, Math.PI / 2, 0);
      L.add("bark", g);
    }
  }
  L.flush(b, x, y, z, ry);
  return { minx: x - 0.8, maxx: x + 0.8, minz: z - 0.8, maxz: z + 0.8, miny: y, maxy: y + 0.9 };
}

/** A wheat-like tuft: thin bent blades with seed heads, for crops and wild grain. */
export function tuftGeometry(h: number): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const blades = 7;
  for (let b = 0; b < blades; b++) {
    const a = (b / blades) * Math.PI * 2 + b * 0.9;
    const lean = 0.06 + (b % 3) * 0.05;
    const bh = h * (0.75 + (b % 4) * 0.09);
    const pts: number[] = [];
    const seg = 4;
    for (let i = 0; i <= seg; i++) {
      const t = i / seg;
      const w = 0.018 * (1 - t * 0.7);
      const cx = Math.cos(a) * (0.05 + lean * t * t);
      const cz = Math.sin(a) * (0.05 + lean * t * t);
      const fa = a + Math.PI / 2;
      pts.push(cx - Math.cos(fa) * w, bh * t, cz - Math.sin(fa) * w, cx + Math.cos(fa) * w, bh * t, cz + Math.sin(fa) * w);
    }
    const idx: number[] = [];
    for (let i = 0; i < seg; i++) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    parts.push(g.toNonIndexed());
    // Seed head.
    const head = new THREE.CapsuleGeometry(0.018, 0.09, 2, 5);
    head.translate(Math.cos(a) * (0.05 + lean), bh + 0.04, Math.sin(a) * (0.05 + lean));
    parts.push(head.toNonIndexed());
  }
  for (const p of parts) {
    for (const n of Object.keys(p.attributes)) if (n !== "position" && n !== "normal") p.deleteAttribute(n);
  }
  const merged = mergeGeometries(parts, false)!;
  boxUV(merged, 0.5);
  return merged;
}

import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { boxUV } from "../gfx/texgen";

/**
 * Skinned humanoid bodies built procedurally in bind pose.
 *
 * Every body part is assigned to a bone; parts that cross a joint (shoulder, elbow, hip,
 * knee, neck, waist) get blended weights so the mesh bends smoothly instead of showing gaps
 * between rigid segments. One geometry per body template is shared by every character
 * that uses it; each character gets its own skeleton.
 */

export const B = {
  root: 0,
  hips: 1,
  spine: 2,
  chest: 3,
  neck: 4,
  head: 5,
  armL: 6,
  foreL: 7,
  handL: 8,
  armR: 9,
  foreR: 10,
  handR: 11,
  thighL: 12,
  shinL: 13,
  footL: 14,
  thighR: 15,
  shinR: 16,
  footR: 17,
} as const;
export type BoneId = (typeof B)[keyof typeof B];

/** Bind-pose world positions (character faces −Z, its right hand is +X). */
export const BIND: [number, number, number][] = [
  [0, 0, 0],
  [0, 0.95, 0],
  [0, 1.07, 0],
  [0, 1.28, 0],
  [0, 1.49, 0],
  [0, 1.6, 0],
  [-0.205, 1.44, 0],
  [-0.215, 1.17, 0.01],
  [-0.22, 0.925, 0.0],
  [0.205, 1.44, 0],
  [0.215, 1.17, 0.01],
  [0.22, 0.925, 0.0],
  [-0.095, 0.93, 0],
  [-0.1, 0.5, -0.005],
  [-0.1, 0.085, 0],
  [0.095, 0.93, 0],
  [0.1, 0.5, -0.005],
  [0.1, 0.085, 0],
];
export const PARENT = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 3, 9, 10, 1, 12, 13, 1, 15, 16];

/** Material slots, in group order. */
export const SLOT = { skin: 0, top: 1, bottom: 2, dark: 3, hair: 4, eyes: 5, metal: 6, gear: 7 } as const;
type Slot = (typeof SLOT)[keyof typeof SLOT];

export type BodySpec = {
  zombie?: boolean;
  /** Girth multiplier (brutes are bulky, runners lean). */
  bulk?: number;
  hair?: "short" | "long" | "bald" | "cap" | "beanie" | "hood";
  backpack?: boolean;
  armor?: boolean;
  belly?: boolean;
  /** Rolled sleeves / torn sleeves: forearms are bare. */
  bareArms?: boolean;
  /** Fraction of the shirt torn away (zombies). */
  torn?: number;
  jacket?: boolean;
  seed?: number;
};

type Part = { geo: THREE.BufferGeometry; slot: Slot; bone: number; blend?: { parent: number; joint: THREE.Vector3; axis: THREE.Vector3; len: number } };

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Tapered capsule from a (top) to b (bottom) with radii ra, rb. */
function limb(a: THREE.Vector3, b: THREE.Vector3, ra: number, rb: number, seg = 10, rings = 6): THREE.BufferGeometry {
  const len = a.distanceTo(b);
  const pts: THREE.Vector2[] = [];
  // Bottom cap (south pole up to the equator), then the top cap: y increases monotonically.
  for (let i = 0; i <= rings; i++) {
    const t = -Math.PI / 2 + (i / rings) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(1e-4, Math.cos(t) * rb), -len + Math.sin(t) * rb * 0.9));
  }
  for (let i = 0; i <= rings; i++) {
    const t = (i / rings) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(1e-4, Math.cos(t) * ra), Math.sin(t) * ra * 0.9));
  }
  const g = new THREE.LatheGeometry(pts, seg);
  const dir = b.clone().sub(a).normalize();
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, -1, 0), dir));
  g.translate(a.x, a.y, a.z);
  return g;
}

function lathe(profile: [number, number][], seg: number, sx = 1, sz = 1): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r, y)),
    seg,
  );
  g.scale(sx, 1, sz);
  return g;
}

function sphere(r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, ws = 14, hs = 10): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(r, ws, hs);
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}

function rbox(w: number, h: number, d: number, r: number, x: number, y: number, z: number): THREE.BufferGeometry {
  const g = new RoundedBoxGeometry(w, h, d, 2, r);
  g.translate(x, y, z);
  return g;
}

function prep(g: THREE.BufferGeometry, tile: number): THREE.BufferGeometry {
  // Smooth normals come from the indexed mesh; un-indexing afterwards keeps them.
  if (g.index) g.computeVertexNormals();
  const ng = g.index ? g.toNonIndexed() : g;
  if (ng !== g) g.dispose();
  if (!ng.attributes.normal) ng.computeVertexNormals();
  boxUV(ng, tile);
  for (const n of Object.keys(ng.attributes)) if (n !== "position" && n !== "normal" && n !== "uv") ng.deleteAttribute(n);
  return ng;
}

function hash3(x: number, y: number, z: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function noise3(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const u = (t: number) => t * t * (3 - 2 * t);
  let s = 0;
  for (let dz = 0; dz < 2; dz++)
    for (let dy = 0; dy < 2; dy++)
      for (let dx = 0; dx < 2; dx++) {
        const w = (dx ? u(fx) : 1 - u(fx)) * (dy ? u(fy) : 1 - u(fy)) * (dz ? u(fz) : 1 - u(fz));
        s += w * hash3(ix + dx, iy + dy, iz + dz);
      }
  return s;
}

/** Build a body template: geometry with skin attributes and material groups. */
export function buildBody(spec: BodySpec): THREE.BufferGeometry {
  const k = spec.bulk ?? 1;
  const parts: Part[] = [];
  const add = (geo: THREE.BufferGeometry, slot: Slot, bone: number, blend?: Part["blend"], tile = 0.5) => {
    parts.push({ geo: prep(geo, tile), slot, bone, blend });
  };
  const blendAt = (parent: number, child: number, len: number): Part["blend"] => {
    const j = V(...BIND[child]!);
    const next = BIND.findIndex((_, i) => PARENT[i] === child);
    const axis = next >= 0 ? V(...BIND[next]!).sub(j).normalize() : V(0, -1, 0);
    return { parent, joint: j, axis, len };
  };

  // ── Torso ──
  const topSlot: Slot = SLOT.top;
  const pelvis = lathe(
    [
      [0.0, 0.8],
      [0.12 * k, 0.81],
      [0.152 * k, 0.88],
      [0.158 * k, 0.95],
      [0.145 * k, 1.03],
      [0.0, 1.04],
    ],
    16,
    1.12,
    0.8,
  );
  add(pelvis, SLOT.bottom, B.hips, undefined, 0.5);
  const torso = lathe(
    [
      [0.0, 0.98],
      [0.14 * k, 0.99],
      [0.138 * k, 1.08],
      [0.15 * k, 1.2],
      [0.168 * k, 1.31],
      [0.162 * k, 1.4],
      [0.13 * k, 1.47],
      [0.07, 1.51],
      [0.0, 1.52],
    ],
    18,
    1.18,
    0.74,
  );
  add(torso, topSlot, B.chest, { parent: B.spine, joint: V(0, 1.16, 0), axis: V(0, 1, 0), len: 0.2 }, 0.5);
  if (spec.jacket) {
    // Collar and hem make the top read as a jacket.
    const collar = new THREE.TorusGeometry(0.075, 0.028, 6, 14);
    collar.rotateX(Math.PI / 2);
    collar.translate(0, 1.495, 0.005);
    add(collar, topSlot, B.chest);
    const hem = lathe(
      [
        [0.15 * k, 0.97],
        [0.155 * k, 1.01],
        [0.0, 1.011],
      ],
      16,
      1.2,
      0.78,
    );
    add(hem, topSlot, B.spine);
  }
  if (spec.belly) add(sphere(0.17 * k, 0, 1.12, -0.09, 1.1, 1.0, 1.05), SLOT.skin, B.spine, undefined, 0.3);
  // Belt.
  const belt = new THREE.TorusGeometry(0.152 * k, 0.018, 5, 18);
  belt.rotateX(Math.PI / 2);
  belt.scale(1.12, 1, 0.8);
  belt.translate(0, 0.985, 0);
  add(belt, SLOT.dark, B.hips);
  if (spec.armor) {
    add(rbox(0.36 * k, 0.32, 0.1, 0.03, 0, 1.28, -0.105 * k), SLOT.metal, B.chest, undefined, 0.4);
    add(rbox(0.34 * k, 0.28, 0.08, 0.03, 0, 1.3, 0.1 * k), SLOT.metal, B.chest, undefined, 0.4);
    add(sphere(0.07, -0.21, 1.47, 0, 1.2, 0.8, 1.1), SLOT.metal, B.armL);
    add(sphere(0.07, 0.21, 1.47, 0, 1.2, 0.8, 1.1), SLOT.metal, B.armR);
  }
  if (spec.backpack) {
    add(rbox(0.3, 0.36, 0.15, 0.04, 0, 1.24, 0.17 * k), SLOT.gear, B.chest, undefined, 0.5);
    add(rbox(0.26, 0.12, 0.1, 0.03, 0, 1.08, 0.2 * k), SLOT.gear, B.chest, undefined, 0.5);
    add(rbox(0.12, 0.06, 0.2, 0.02, 0, 1.44, 0.17 * k), SLOT.dark, B.chest);
    for (const sx of [-0.1, 0.1]) add(rbox(0.04, 0.34, 0.03, 0.01, sx, 1.3, -0.105 * k), SLOT.dark, B.chest);
  }

  // ── Neck and head ──
  add(limb(V(0, 1.6, 0.0), V(0, 1.47, 0.0), 0.048, 0.055, 10, 3), SLOT.skin, B.neck, { parent: B.chest, joint: V(0, 1.49, 0), axis: V(0, 1, 0), len: 0.06 }, 0.3);
  add(sphere(0.105, 0, 1.69, 0.005, 0.9, 1.07, 1.0, 18, 14), SLOT.skin, B.head, undefined, 0.3);
  add(sphere(0.074, 0, 1.628, -0.03, 1.0, 0.78, 1.05, 14, 10), SLOT.skin, B.head, undefined, 0.3);
  const nose = new THREE.ConeGeometry(0.016, 0.04, 6);
  nose.rotateX(-Math.PI / 2 - 0.35);
  nose.translate(0, 1.672, -0.112);
  add(nose, SLOT.skin, B.head);
  for (const sx of [-1, 1]) add(sphere(0.026, sx * 0.095, 1.678, 0.0, 0.45, 1.0, 0.75, 8, 6), SLOT.skin, B.head);
  add(rbox(0.13, 0.022, 0.03, 0.01, 0, 1.718, -0.088), SLOT.skin, B.head);
  for (const sx of [-1, 1]) add(sphere(0.013, sx * 0.036, 1.695, -0.093, 1, 0.8, 0.6, 8, 6), SLOT.eyes, B.head);
  const hair = spec.hair ?? "short";
  if (hair === "short" || hair === "long") {
    const cap = new THREE.SphereGeometry(0.113, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
    cap.scale(0.93, 1.05, 1.03);
    cap.rotateX(-0.25);
    cap.translate(0, 1.7, 0.012);
    add(cap, SLOT.hair, B.head, undefined, 0.2);
    if (hair === "long") add(rbox(0.17, 0.16, 0.06, 0.03, 0, 1.62, 0.075), SLOT.hair, B.head, undefined, 0.2);
  } else if (hair === "cap") {
    const dome = new THREE.SphereGeometry(0.115, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    dome.scale(0.95, 0.85, 1.05);
    dome.translate(0, 1.715, 0.01);
    add(dome, SLOT.gear, B.head);
    const brim = new THREE.CylinderGeometry(0.075, 0.08, 0.012, 14, 1, false, -Math.PI * 0.5, Math.PI);
    brim.scale(1, 1, 1.4);
    brim.translate(0, 1.72, -0.09);
    add(brim, SLOT.gear, B.head);
  } else if (hair === "beanie") {
    const dome = new THREE.SphereGeometry(0.117, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
    dome.scale(0.95, 1.1, 1.04);
    dome.translate(0, 1.695, 0.01);
    add(dome, SLOT.gear, B.head, undefined, 0.15);
  } else if (hair === "hood") {
    const hood = new THREE.SphereGeometry(0.135, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62);
    hood.scale(0.95, 1.08, 1.08);
    hood.translate(0, 1.68, 0.025);
    add(hood, topSlot, B.head);
  }
  if (spec.armor) {
    const helm = new THREE.SphereGeometry(0.125, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    helm.translate(0, 1.705, 0.01);
    add(helm, SLOT.metal, B.head);
  }

  // ── Arms ──
  for (const side of [-1, 1]) {
    const arm = side < 0 ? B.armL : B.armR;
    const fore = side < 0 ? B.foreL : B.foreR;
    const hand = side < 0 ? B.handL : B.handR;
    const sh = V(...BIND[arm]!);
    const el = V(...BIND[fore]!);
    const wr = V(...BIND[hand]!);
    add(sphere(0.068 * k, sh.x * 0.98, sh.y - 0.005, sh.z, 1, 0.95, 1), topSlot, arm, blendAt(B.chest, arm, 0.08));
    add(limb(sh, el, 0.058 * k, 0.047 * k), topSlot, arm, blendAt(B.chest, arm, 0.1));
    const sleeveEnd = spec.bareArms ? el.clone().lerp(wr, 0.12) : el.clone().lerp(wr, 0.8);
    add(limb(el, sleeveEnd, 0.047 * k, 0.042 * k, 10, 4), topSlot, fore, blendAt(arm, fore, 0.08));
    add(limb(el.clone().lerp(wr, 0.05), wr, 0.043 * k, 0.034 * k, 10, 4), SLOT.skin, fore, blendAt(arm, fore, 0.08), 0.3);
    // Hand: palm, fingers as a mitt, thumb.
    add(rbox(0.07, 0.085, 0.032, 0.014, wr.x + side * 0.004, wr.y - 0.05, wr.z - 0.004), SLOT.skin, hand, undefined, 0.2);
    add(rbox(0.066, 0.06, 0.026, 0.012, wr.x + side * 0.004, wr.y - 0.115, wr.z - 0.01), SLOT.skin, hand, undefined, 0.2);
    add(limb(V(wr.x - side * 0.03, wr.y - 0.03, wr.z - 0.02), V(wr.x - side * 0.045, wr.y - 0.085, wr.z - 0.035), 0.014, 0.012, 6, 2), SLOT.skin, hand);
  }

  // ── Legs ──
  for (const side of [-1, 1]) {
    const th = side < 0 ? B.thighL : B.thighR;
    const sn = side < 0 ? B.shinL : B.shinR;
    const ft = side < 0 ? B.footL : B.footR;
    const hp = V(...BIND[th]!);
    const kn = V(...BIND[sn]!);
    const an = V(...BIND[ft]!);
    add(limb(hp.clone().add(V(0, 0.03, 0)), kn, 0.093 * k, 0.064 * k, 12, 6), SLOT.bottom, th, blendAt(B.hips, th, 0.1));
    add(sphere(0.06 * k, kn.x, kn.y, kn.z - 0.012, 1, 1.1, 1), SLOT.bottom, sn, blendAt(th, sn, 0.07));
    add(limb(kn, an.clone().add(V(0, 0.12, 0)), 0.062 * k, 0.047 * k, 12, 6), SLOT.bottom, sn, blendAt(th, sn, 0.08));
    // Boot.
    add(limb(an.clone().add(V(0, 0.2, 0.0)), an.clone().add(V(0, 0.02, 0)), 0.052, 0.055, 10, 3), SLOT.dark, sn);
    add(rbox(0.105, 0.085, 0.255, 0.03, an.x, an.y - 0.04, an.z - 0.055), SLOT.dark, ft, undefined, 0.3);
    add(rbox(0.115, 0.025, 0.27, 0.01, an.x, an.y - 0.075, an.z - 0.055), SLOT.dark, ft, undefined, 0.3);
  }

  // Torn shirts: flip patches of top-slot triangles to skin.
  const torn = spec.torn ?? 0;
  const seed = spec.seed ?? 1;

  // ── Assemble with skin weights, grouped by slot ──
  parts.sort((a, b) => a.slot - b.slot);
  const geos: THREE.BufferGeometry[] = [];
  const groups: { start: number; count: number; slot: number }[] = [];
  let cursor = 0;
  const pending: { geo: THREE.BufferGeometry; slot: number }[] = [];
  for (const p of parts) {
    const pos = p.geo.attributes.position as THREE.BufferAttribute;
    const n = pos.count;
    const si = new Uint16Array(n * 4);
    const sw = new Float32Array(n * 4);
    const v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(pos, i);
      let wChild = 1;
      if (p.blend) {
        const t = v.clone().sub(p.blend.joint).dot(p.blend.axis);
        wChild = THREE.MathUtils.smoothstep(t, -p.blend.len * 0.5, p.blend.len * 0.5);
      }
      si[i * 4] = p.bone;
      sw[i * 4] = wChild;
      si[i * 4 + 1] = p.blend ? p.blend.parent : 0;
      sw[i * 4 + 1] = 1 - wChild;
    }
    p.geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4));
    p.geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
    if (p.slot === SLOT.top && torn > 0) {
      // Split triangles: torn ones join the skin slot.
      const keep: number[] = [];
      const rip: number[] = [];
      for (let t = 0; t < n; t += 3) {
        v.fromBufferAttribute(pos, t);
        // Big rips, mostly across the belly and lower back where shirts give way first.
        const region = v.y < 1.3 ? 1 : 0.35;
        const nz = noise3(v.x * 5.5 + seed, v.y * 4.5, v.z * 5.5 - seed);
        (nz * region > 1 - torn * 0.9 ? rip : keep).push(t);
      }
      const pick = (tris: number[]) => {
        const g = new THREE.BufferGeometry();
        for (const name of Object.keys(p.geo.attributes)) {
          const src = p.geo.attributes[name] as THREE.BufferAttribute;
          const arr = new (src.array.constructor as new (n: number) => Float32Array | Uint16Array)(tris.length * 3 * src.itemSize);
          tris.forEach((t, j) => {
            for (let c = 0; c < 3 * src.itemSize; c++) arr[j * 3 * src.itemSize + c] = src.array[t * src.itemSize + c]!;
          });
          g.setAttribute(name, new THREE.BufferAttribute(arr, src.itemSize));
        }
        return g;
      };
      if (keep.length) pending.push({ geo: pick(keep), slot: SLOT.top });
      if (rip.length) pending.push({ geo: pick(rip), slot: SLOT.skin });
      continue;
    }
    pending.push({ geo: p.geo, slot: p.slot });
  }
  pending.sort((a, b) => a.slot - b.slot);
  for (const p of pending) {
    const count = p.geo.attributes.position!.count;
    const last = groups[groups.length - 1];
    if (last && last.slot === p.slot) last.count += count;
    else groups.push({ start: cursor, count, slot: p.slot });
    cursor += count;
    geos.push(p.geo);
  }
  const merged = mergeGeometries(geos, false)!;
  for (const g of geos) g.dispose();
  merged.clearGroups();
  for (const g of groups) merged.addGroup(g.start, g.count, g.slot);
  merged.computeBoundingSphere();
  merged.userData.shared = true;
  return merged;
}

/** Build a fresh skeleton in bind pose. */
export function buildSkeleton(): { bones: THREE.Bone[]; skeleton: THREE.Skeleton } {
  const bones: THREE.Bone[] = BIND.map(() => new THREE.Bone());
  BIND.forEach((p, i) => {
    const par = PARENT[i]!;
    const b = bones[i]!;
    if (par >= 0) {
      const pp = BIND[par]!;
      b.position.set(p[0] - pp[0], p[1] - pp[1], p[2] - pp[2]);
      bones[par]!.add(b);
    } else b.position.set(p[0], p[1], p[2]);
  });
  return { bones, skeleton: new THREE.Skeleton(bones) };
}

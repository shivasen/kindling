import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { boxUV } from "../gfx/texgen";
import { Sculpt, cone, cullInside, ecyl, ellipsoid, noise3, plane, rbox, sphere, torus, type Sdf, type Vec3 } from "./sdf";

/**
 * Sculpted, skinned humanoid bodies built in bind pose.
 *
 * Each body part (torso, sleeves, hands, legs, boots, head, hair, gear) is modelled as a
 * signed-distance sculpture and meshed with surface nets. Arms, legs and torso are separate
 * sculptures so they never fuse when limbs move; clothing seams (cuffs, collars, hems, boot
 * tops) hide where they meet. Skin weights come from the shapes, so joints bend smoothly.
 * One geometry per body template is shared by every character that uses it.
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
export const SLOT = { skin: 0, top: 1, bottom: 2, dark: 3, hair: 4, eyes: 5, metal: 6, gear: 7, white: 8 } as const;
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

const P = (i: number): Vec3 => BIND[i]! as Vec3;
const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const add3 = (a: Vec3, x: number, y: number, z: number): Vec3 => [a[0] + x, a[1] + y, a[2] + z];

function rng(seed: number): () => number {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Every body template the game uses, keyed for sharing. Scales are applied by the rig. */
export function bodyTemplates(): { key: string; spec: BodySpec }[] {
  return [
    { key: "player", spec: { backpack: true, jacket: true, hair: "beanie", seed: 2 } },
    ...(["short", "cap", "long", "beanie"] as const).map((hair, v) => ({ key: `survivor-${v}`, spec: { hair, jacket: v % 2 === 0, bareArms: v === 1, seed: v + 3 } })),
    { key: "z-walker", spec: { zombie: true, hair: "short", torn: 0.35, bareArms: true, seed: 3 } },
    { key: "z-runner", spec: { zombie: true, hair: "bald", torn: 0.25, bulk: 0.88, seed: 5 } },
    { key: "z-crawler", spec: { zombie: true, hair: "long", torn: 0.5, bareArms: true, bulk: 0.9, seed: 9 } },
    { key: "z-screamer", spec: { zombie: true, hair: "long", torn: 0.3, bulk: 0.85, seed: 11 } },
    { key: "z-spitter", spec: { zombie: true, hair: "bald", torn: 0.4, belly: true, bareArms: true, seed: 13 } },
    { key: "z-brute", spec: { zombie: true, hair: "bald", torn: 0.55, bulk: 1.45, bareArms: true, seed: 17 } },
    { key: "z-armored", spec: { zombie: true, hair: "short", armor: true, torn: 0.1, bulk: 1.1, seed: 19 } },
  ];
}

type Piece = { geo: THREE.BufferGeometry; slot: Slot; tear?: boolean; shared?: boolean };
type EmitOpts = { tear?: boolean; key?: string; hide?: Sdf[] };

/** Parts identical across templates (hands, boots, faces, hair) are meshed once per LOD. */
const partCache = new Map<string, THREE.BufferGeometry>();

/** Build a body template: geometry with skin attributes and material groups. lod 1 is the far model. */
export function buildBody(spec: BodySpec, lod: 0 | 1 = 0, nearScale = 1): THREE.BufferGeometry {
  const k = spec.bulk ?? 1;
  const kx = Math.min(k, 1.18);
  const Z = !!spec.zombie;
  const far = lod === 1;
  // Voxel scale: the far model is coarse; the near model's detail follows the quality preset.
  const q = far ? 2.4 : nearScale;
  // A few face variants are shared between templates.
  const faceId = Z ? 10 + ((spec.seed ?? 1) % 2) : (spec.seed ?? 1) % 3;
  const r = rng(faceId + 1);
  const pieces: Piece[] = [];
  const emit = (s: Sculpt, slot: Slot, h: number, sigma: number, fallback: number, tile = 0.5, o: EmitOpts = {}) => {
    const ck = o.key ? `${o.key}|${q}` : "";
    const hit = ck ? partCache.get(ck) : undefined;
    if (hit) {
      pieces.push({ geo: hit, slot, tear: o.tear, shared: true });
      return;
    }
    const g = s.mesh(h * q);
    if (o.hide) cullInside(g, o.hide);
    if (!g.attributes.position || g.attributes.position.count === 0 || !g.index || g.index.count === 0) return;
    s.skin(g, sigma, fallback);
    boxUV(g, tile);
    if (ck) partCache.set(ck, g);
    pieces.push({ geo: g, slot, tear: o.tear, shared: !!ck });
  };
  const fabric = (amp: number, freq: number) => (x: number, y: number, z: number) => (noise3(x * freq, y * freq, z * freq) - 0.5) * amp;

  // ── Torso: shirt or jacket ──
  const jacket = !!spec.jacket;
  const T = new Sculpt();
  T.add(ellipsoid([0, 1.3, 0.008], [0.152 * kx, 0.165, 0.104 * k]), B.chest, 0.06);
  T.add(ellipsoid([0, 1.13, 0.0], [0.134 * kx, 0.13, 0.09 * k]), B.spine, 0.07);
  T.add(ellipsoid([0, 0.99, 0.006], jacket ? [0.147 * kx, 0.09, 0.1 * k] : [0.136 * kx, 0.09, 0.09 * k]), B.hips, 0.06);
  T.add(cone([-0.162 * kx, 1.424, 0.012], 0.05 * k, [0.162 * kx, 1.424, 0.012], 0.05 * k), B.chest, 0.05);
  for (const s of [-1, 1]) {
    T.add(cone([0, 1.478, 0.014], 0.052, [s * 0.15 * kx, 1.43, 0.012], 0.05 * k), B.chest, 0.04);
    T.add(ellipsoid([s * 0.066 * kx, 1.338, -0.072 * k], [0.068 * kx, 0.055, 0.04 * k]), B.chest, 0.05);
    T.add(ellipsoid([s * 0.07 * kx, 1.3, 0.07 * k], [0.07 * kx, 0.11, 0.04 * k]), B.chest, 0.06);
  }
  if (spec.belly) T.add(ellipsoid([0, 1.11, -0.055 * k], [0.15 * kx, 0.15, 0.12 * k]), B.spine, 0.08);
  // Neck opening, then the hem.
  T.sub(cone([0, 1.62, 0.012], 0.05, [0, 1.42, 0.012], 0.057), 0.012);
  T.and(plane([0, -1, 0], [0, jacket ? 0.9 : 0.95, 0]), 0.008);
  T.offset = jacket ? 0.012 : 0.003;
  T.detail = fabric(far ? 0 : 0.004, 38);
  emit(T, SLOT.top, 0.028, 0.035, B.chest, 0.5, { tear: true });
  const torsoF = T.field();
  if (!far) {
    // Collar band, and patch pockets placed on the surface.
    const C = new Sculpt();
    C.add(torus([0, 1.485, 0.012], 0.068, jacket ? 0.017 : 0.008, [-0.3, 0, 0], 0.068, 0.062), B.chest, 0.01);
    C.w(sphere([0, 1.5, 0.01], 0.08), B.neck, 0.35);
    emit(C, SLOT.top, jacket ? 0.012 : 0.007, 0.02, B.chest, 0.3, { hide: [torsoF] });
    if (jacket) {
      const Pk = new Sculpt();
      for (const s of [-1, 1]) {
        const hit = T.hit([s * 0.085 * kx, 1.02, -0.4], [0, 0, 1], 0.6);
        if (hit) Pk.add(rbox([hit[0], hit[1], hit[2] + 0.004], [0.05, 0.045, 0.01], 0.006), B.spine, 0.004);
      }
      const chest = T.hit([-0.075 * kx, 1.33, -0.4], [0, 0, 1], 0.6);
      if (chest) Pk.add(rbox([chest[0], chest[1], chest[2] + 0.004], [0.042, 0.04, 0.009], 0.005), B.chest, 0.004);
      if (Pk.prims.length) emit(Pk, SLOT.top, 0.014, 0.03, B.spine, 0.3, { hide: [torsoF] });
    }
  }

  // ── Arms: sleeves, bare forearms and hands ──
  for (const s of [-1, 1]) {
    const arm = s < 0 ? B.armL : B.armR;
    const fore = s < 0 ? B.foreL : B.foreR;
    const hand = s < 0 ? B.handL : B.handR;
    const sh = P(arm);
    const el = P(fore);
    const wr = P(hand);
    const ak = k;
    const dir = [wr[0] - el[0], wr[1] - el[1], wr[2] - el[2]] as Vec3;
    const sleeveEnd = spec.bareArms ? lerp3(el, wr, 0.14) : lerp3(el, wr, 0.84);
    const S = new Sculpt();
    S.add(ellipsoid([s * 0.188, 1.424, 0.008], [0.062 * ak, 0.072, 0.067 * ak]), arm, 0.04);
    S.add(cone([sh[0], 1.42, 0], 0.054 * ak, el, 0.044 * ak), arm, 0.03);
    S.add(ellipsoid([s * 0.21, 1.29, -0.016], [0.042 * ak, 0.08, 0.038 * ak]), arm, 0.03);
    S.add(ellipsoid([s * 0.212, 1.3, 0.02], [0.043 * ak, 0.09, 0.04 * ak]), arm, 0.03);
    S.add(cone(el, 0.046 * ak, sleeveEnd, (spec.bareArms ? 0.045 : 0.041) * ak), fore, 0.025);
    S.and(plane(dir, sleeveEnd), 0.004);
    S.w(ellipsoid([s * 0.15, 1.45, 0.01], [0.07, 0.04, 0.07]), B.chest, 0.7);
    S.offset = jacket ? 0.008 : 0.002;
    S.detail = fabric(far ? 0 : 0.004, 45);
    emit(S, SLOT.top, 0.022, 0.022, arm, 0.5, { tear: true });

    // Skin forearm (bare) or wrist stub inside the cuff.
    const F = new Sculpt();
    if (spec.bareArms) {
      F.add(cone(lerp3(el, wr, 0.05), 0.043 * ak, wr, 0.031 * Math.sqrt(ak)), fore, 0.02);
      F.add(ellipsoid(add3(lerp3(el, wr, 0.3), s * 0.006, 0, -0.008), [0.04 * ak, 0.07, 0.036 * ak]), fore, 0.03);
      F.w(sphere(el, 0.06), arm, 0.5);
    } else F.add(cone(lerp3(el, wr, 0.7), 0.035, wr, 0.03), fore, 0.01);
    emit(F, SLOT.skin, 0.014, 0.02, fore, 0.3, spec.bareArms ? {} : { hide: [S.field()] });

    // Hand: palm plane XY, fingers down, thumb on the inner side and forward.
    const Hd = new Sculpt();
    const hx = wr[0] + s * 0.004;
    const hy = wr[1];
    const hz = wr[2];
    Hd.add(cone([hx, hy + 0.025, hz], 0.027, [hx, hy - 0.012, hz - 0.002], 0.029), fore, 0.012, 0.6);
    Hd.add(rbox([hx, hy - 0.05, hz - 0.004], [0.034, 0.045, 0.0135], 0.012), hand, 0.014);
    if (far) {
      Hd.add(rbox([hx, hy - 0.113, hz + 0.002], [0.032, 0.03, 0.012], 0.011, [0.25, 0, 0]), hand, 0.012);
    } else {
      const lens = [0.074, 0.08, 0.076, 0.061];
      for (let f = 0; f < 4; f++) {
        const fx = hx + s * (-0.024 + f * 0.016);
        let p: Vec3 = [fx, hy - 0.088, hz - 0.004];
        // Humans hold a relaxed grip (fingers wrap weapons); zombies keep open claws.
        let ang = Z ? 0.12 : 0.25;
        const segs = [0.43, 0.32, 0.25];
        let rad = 0.0088 - f * 0.0005;
        for (const sg of segs) {
          ang += Z ? 0.22 : 0.5;
          const len = lens[f]! * sg;
          const nxt: Vec3 = [p[0], p[1] - Math.cos(ang) * len, p[2] + Math.sin(ang) * len];
          Hd.add(cone(p, rad, nxt, rad * 0.88), hand, 0.006);
          p = nxt;
          rad *= 0.88;
        }
      }
    }
    const t0: Vec3 = [hx - s * 0.028, hy - 0.022, hz - 0.006];
    const t1: Vec3 = Z ? [hx - s * 0.042, hy - 0.058, hz - 0.024] : [hx - s * 0.036, hy - 0.056, hz + 0.004];
    const t2: Vec3 = Z ? [hx - s * 0.045, hy - 0.086, hz - 0.034] : [hx - s * 0.026, hy - 0.08, hz + 0.018];
    Hd.add(cone(t0, 0.0125, t1, 0.0105), hand, 0.01);
    Hd.add(cone(t1, 0.0102, t2, 0.0085), hand, 0.006);
    emit(Hd, SLOT.skin, 0.0085, 0.012, hand, 0.25, { key: `hand${s}${Z ? "z" : ""}` });
  }

  // ── Legs: trousers, belt and boots ──
  const L = new Sculpt();
  L.add(ellipsoid([0, 0.955, 0.005], [0.155 * kx, 0.1, 0.112 * k]), B.hips, 0.05);
  for (const s of [-1, 1]) {
    const th = s < 0 ? B.thighL : B.thighR;
    const sn = s < 0 ? B.shinL : B.shinR;
    const tr = 0.086 * k;
    const cx = s * Math.max(0.1, tr + 0.015);
    L.add(ellipsoid([s * 0.064 * kx, 0.885, 0.052 * k], [0.074 * kx, 0.085, 0.065 * k]), B.hips, 0.05);
    L.add(cone([cx, 0.93, 0.002], tr, [s * 0.1, 0.5, -0.008], 0.058 * k), th, 0.03);
    L.add(ellipsoid([cx * 0.98, 0.72, -0.02], [0.064 * k, 0.13, 0.064 * k]), th, 0.03);
    L.add(sphere([s * 0.1, 0.5, -0.014], 0.056 * k), sn, 0.025, 0.8);
    L.add(cone([s * 0.1, 0.5, -0.006], 0.057 * k, [s * 0.1, 0.17, 0.0], 0.05 * k), sn, 0.03);
    L.add(ellipsoid([s * 0.1, 0.37, 0.022], [0.047 * k, 0.1, 0.05 * k]), sn, 0.03);
    L.w(sphere([s * 0.1, 0.52, -0.005], 0.06), th, 0.7);
  }
  L.and(plane([0, -1, 0], [0, 0.2, 0]), 0.006);
  L.and(plane([0, 1, 0], [0, jacket ? 0.97 : 1.035, 0]), 0.006);
  L.offset = 0.004;
  L.detail = fabric(far ? 0 : 0.005, 32);
  emit(L, SLOT.bottom, 0.028, 0.028, B.hips, 0.5, { hide: [torsoF] });
  const legsF = L.field();

  if (!jacket && (!far || k > 1.2)) {
    const Bt = new Sculpt();
    Bt.add(ecyl([0, 0, 0.006], 0.158 * kx, 0.117 * k, 0.966, 0.998, 0.006), B.hips, 0.004);
    emit(Bt, SLOT.dark, 0.011, 0.02, B.hips, 0.3, { hide: [legsF] });
    if (!far) {
      const Bk = new Sculpt();
      const front = L.hit([0, 0.984, -0.4], [0, 0, 1], 0.6);
      Bk.add(rbox([0, 0.984, (front ? front[2] : -0.11) - 0.008], [0.024, 0.018, 0.005], 0.004), B.hips, 0.002);
      emit(Bk, SLOT.metal, 0.006, 0.02, B.hips, 0.2, { hide: [legsF] });
    }
  }

  for (const s of [-1, 1]) {
    const sn = s < 0 ? B.shinL : B.shinR;
    const ft = s < 0 ? B.footL : B.footR;
    const x = s * 0.1;
    const Bo = new Sculpt();
    Bo.add(cone([x, 0.27, 0.004], 0.051, [x, 0.1, 0.0], 0.053), sn, 0.03);
    Bo.add(rbox([x, 0.058, -0.04], [0.047, 0.044, 0.116], 0.034), ft, 0.04);
    Bo.add(ellipsoid([x, 0.046, -0.146], [0.05, 0.037, 0.046]), ft, 0.03);
    Bo.add(rbox([x, 0.012, -0.042], [0.054, 0.012, 0.134], 0.008), ft, 0.006);
    Bo.w(sphere([x, 0.1, 0], 0.06), ft, 0.6);
    if (!far) Bo.detail = (px, py, pz) => (pz < -0.05 && py > 0.06 && py < 0.2 ? Math.sin(py * 260) * 0.0015 : 0) + (noise3(px * 60, py * 60, pz * 60) - 0.5) * 0.002;
    emit(Bo, SLOT.dark, 0.019, 0.016, ft, 0.3, { key: `boot${s}` });
  }

  // ── Head and neck ──
  const w = 1 + (r() - 0.5) * 0.08;
  const jaw = Z ? 0.94 : 1 + (r() - 0.5) * 0.1;
  const nose = 1 + (r() - 0.5) * 0.25;
  const H = new Sculpt();
  const hb = B.head;
  H.add(ellipsoid([0, 1.712, 0.014], [0.077 * w, 0.09, 0.097]), hb, 0.04);
  H.add(ellipsoid([0, 1.656, -0.03], [0.064 * w * jaw, 0.066, 0.068]), hb, 0.045);
  for (const s of [-1, 1]) {
    H.add(ellipsoid([s * 0.053 * w * jaw, 1.63, -0.006], [0.022, 0.026, 0.032]), hb, 0.025);
    H.add(ellipsoid([s * 0.043 * w, 1.648, -0.058], [0.027, 0.028, 0.024]), hb, 0.03);
    H.add(ellipsoid([s * 0.046 * w, 1.672, -0.056], [0.025, 0.017, 0.022]), hb, 0.022);
  }
  H.add(ellipsoid([0, 1.593, -0.066], [0.025, 0.02, 0.022]), hb, 0.022);
  H.add(cone([-0.042, 1.716, -0.074], 0.012, [0.042, 1.716, -0.074], 0.012), hb, 0.022);
  for (const s of [-1, 1]) H.sub(ellipsoid([s * 0.033, 1.694, -0.08], Z ? [0.023, 0.017, 0.022] : [0.02, 0.014, 0.017]), Z ? 0.016 : 0.012);
  for (const s of [-1, 1]) {
    // Lids: the eye shows as an almond between them rather than a full white ball.
    H.add(ellipsoid([s * 0.033, 1.7005, -0.0705], [0.0145, 0.0072, 0.0105], [0.35, 0, 0]), hb, 0.004);
    H.add(ellipsoid([s * 0.033, 1.6868, -0.0712], [0.0135, 0.005, 0.0095], [-0.3, 0, 0]), hb, 0.004);
  }
  H.add(cone([0, 1.703, -0.088], 0.0085, [0, 1.661, -0.113], 0.0102 * nose), hb, 0.012);
  H.add(sphere([0, 1.658, -0.113], 0.012 * nose), hb, 0.01);
  for (const s of [-1, 1]) H.add(sphere([s * 0.0122, 1.654, -0.104], 0.009), hb, 0.008);
  H.add(ellipsoid([0, 1.6315, -0.093], [0.021, 0.006, 0.0072]), hb, 0.008);
  H.add(ellipsoid([0, 1.622, -0.0905], [0.018, 0.0068, 0.0072]), hb, 0.008);
  if (Z) {
    H.sub(ellipsoid([0, 1.621, -0.1], [0.019, 0.012, 0.026]), 0.006);
    for (const s of [-1, 1]) H.sub(ellipsoid([s * 0.052, 1.643, -0.08], [0.02, 0.022, 0.02]), 0.02);
  } else H.sub(ellipsoid([0, 1.6265, -0.103], [0.02, 0.0021, 0.012]), 0.003);
  for (const s of [-1, 1]) {
    H.add(ellipsoid([s * 0.077, 1.688, 0.012], [0.011, 0.029, 0.019], [0, s * 0.25, s * 0.12]), hb, 0.008);
    if (!far) H.sub(ellipsoid([s * 0.085, 1.686, 0.01], [0.007, 0.018, 0.011], [0, s * 0.25, 0]), 0.005);
  }
  H.add(cone([0, 1.625, 0.022], 0.05, [0, 1.45, 0.014], 0.056), B.neck, 0.016);
  H.w(ellipsoid([0, 1.44, 0.01], [0.09, 0.03, 0.08]), B.chest, 1);
  H.and(plane([0, -1, 0], [0, 1.43, 0]));
  if (!far) H.detail = (x, y, z) => (noise3(x * 120, y * 120, z * 120) - 0.5) * (Z ? 0.0024 : 0.0008);
  emit(H, SLOT.skin, 0.0105, 0.012, hb, 0.25, { key: `head${faceId}` });
  const headF = H.field();

  // Eyes: sclera and iris.
  const eye = (g: THREE.BufferGeometry, slot: Slot) => {
    const n = g.attributes.position!.count;
    const si = new Uint16Array(n * 4);
    const sw = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      si[i * 4] = hb;
      sw[i * 4] = 1;
    }
    g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
    pieces.push({ geo: g, slot });
  };
  for (const s of [-1, 1]) {
    const sc = new THREE.SphereGeometry(0.0118, far ? 6 : 12, far ? 4 : 9);
    sc.translate(s * 0.033, 1.694, -0.0665);
    eye(sc, SLOT.white);
    const ir = new THREE.SphereGeometry(0.0062, far ? 5 : 10, far ? 4 : 7);
    ir.scale(1, 1, 0.55);
    ir.translate(s * 0.033, 1.694, -0.0765);
    eye(ir, SLOT.eyes);
  }
  if (Z && !far) {
    const M = new Sculpt();
    M.add(sphere([0, 1.623, -0.08], 0.015), hb, 0.01);
    emit(M, SLOT.dark, 0.007, 0.02, hb, 0.2, { key: `mouth${faceId}` });
  }
  if (!Z && !far) {
    const Br = new Sculpt();
    for (const s of [-1, 1]) Br.add(cone([s * 0.015, 1.7195, -0.0868], 0.0042, [s * 0.05, 1.7185, -0.0795], 0.0034), hb, 0.004);
    emit(Br, SLOT.hair, 0.004, 0.02, hb, 0.1, { key: `brows${faceId}` });
  }

  // ── Hair and headwear ──
  const hair = spec.hair ?? "short";
  const strands = (x: number, y: number, z: number) => (noise3(x * 70, y * 25, z * 70) - 0.5) * 0.006;
  if (hair === "short" || hair === "long") {
    const Hh = new Sculpt();
    Hh.add(ellipsoid([0, 1.716, 0.016], [0.083 * w, 0.096, 0.104]), hb, 0.03);
    Hh.and(plane([0, -1, -0.55], [0, 1.7, 0]), 0.012);
    for (const s of [-1, 1]) Hh.sub(ellipsoid([s * 0.08, 1.688, 0.012], [0.02, 0.034, 0.026]), 0.01);
    if (!far) Hh.detail = strands;
    emit(Hh, SLOT.hair, 0.011, 0.03, hb, 0.15, { key: `hair${faceId}`, hide: [headF] });
    if (hair === "long") {
      const Lh = new Sculpt();
      Lh.add(ellipsoid([0, 1.6, 0.062], [0.088, 0.13, 0.055]), hb, 0.03);
      Lh.add(ellipsoid([0, 1.69, 0.04], [0.086, 0.07, 0.07]), hb, 0.03);
      Lh.and(plane([0, 0, -1], [0, 0, 0.0]), 0.02);
      if (!far) Lh.detail = strands;
      emit(Lh, SLOT.hair, 0.011, 0.03, hb, 0.15, { key: `long${faceId}`, hide: [headF] });
    }
  } else if (hair === "beanie") {
    const Bn = new Sculpt();
    Bn.add(ellipsoid([0, 1.722, 0.016], [0.087, 0.104, 0.107]), hb, 0.03);
    Bn.and(plane([0, -1, -0.25], [0, 1.712, 0]), 0.006);
    Bn.add(torus([0, 1.714, 0.016], 0.088, 0.012, [0.245, 0, 0], 0.088, 0.108), hb, 0.006);
    if (!far) Bn.detail = (x, y, z) => Math.sin(Math.atan2(x, z - 0.016) * 36) * 0.0012;
    emit(Bn, SLOT.gear, 0.011, 0.03, hb, 0.15, { key: `beanie${faceId}`, hide: [headF] });
  } else if (hair === "cap") {
    const Cp = new Sculpt();
    Cp.add(ellipsoid([0, 1.728, 0.016], [0.085, 0.092, 0.104]), hb, 0.03);
    Cp.and(plane([0, -1, -0.2], [0, 1.724, 0]), 0.004);
    Cp.add(rbox([0, 1.731, -0.112], [0.068, 0.0045, 0.045], 0.004, [-0.12, 0, 0]), hb, 0.006);
    emit(Cp, SLOT.gear, 0.009, 0.03, hb, 0.15, { key: `cap${faceId}`, hide: [headF] });
  } else if (hair === "hood") {
    const Ho = new Sculpt();
    Ho.add(ellipsoid([0, 1.69, 0.03], [0.108, 0.125, 0.125]), hb, 0.03);
    Ho.add(ellipsoid([0, 1.52, 0.03], [0.13, 0.06, 0.11]), B.chest, 0.05);
    Ho.sub(ellipsoid([0, 1.662, -0.11], [0.072, 0.098, 0.07]), 0.02);
    Ho.and(plane([0, -1, 0], [0, 1.47, 0]), 0.01);
    Ho.detail = fabric(far ? 0 : 0.004, 40);
    emit(Ho, SLOT.top, 0.012, 0.03, hb, 0.4, { hide: [headF, torsoF] });
  }
  if (spec.armor) {
    const He = new Sculpt();
    He.add(ellipsoid([0, 1.726, 0.016], [0.091, 0.1, 0.112]), hb, 0.03);
    He.and(plane([0, -1, -0.3], [0, 1.695, 0]), 0.004);
    He.add(torus([0, 1.7, 0.02], 0.093, 0.008, [0.3, 0, 0], 0.093, 0.113), hb, 0.004);
    emit(He, SLOT.metal, 0.01, 0.03, hb, 0.3, { key: `helmet${faceId}`, hide: [headF] });
  }

  // ── Gear ──
  if (spec.backpack) {
    const Bp = new Sculpt();
    Bp.add(rbox([0, 1.24, 0.17 * k], [0.15, 0.19, 0.072], 0.045), B.chest, 0.02);
    Bp.add(rbox([0, 1.14, 0.245 * k], [0.11, 0.08, 0.03], 0.025), B.chest, 0.012);
    for (const s of [-1, 1]) Bp.add(rbox([s * 0.155, 1.18, 0.17 * k], [0.022, 0.07, 0.05], 0.018), B.chest, 0.01);
    Bp.add(rbox([0, 1.415, 0.18 * k], [0.13, 0.025, 0.07], 0.02), B.chest, 0.012);
    Bp.detail = fabric(far ? 0 : 0.003, 50);
    emit(Bp, SLOT.gear, 0.022, 0.03, B.chest, 0.4, { hide: [torsoF] });
    const Roll = new Sculpt();
    Roll.add(cone([-0.14, 1.47, 0.165 * k], 0.042, [0.14, 1.47, 0.165 * k], 0.042), B.chest, 0.01);
    emit(Roll, SLOT.dark, 0.02, 0.03, B.chest, 0.3);
    if (!far) {
      const St = new Sculpt();
      for (const s of [-1, 1]) {
        const pts: Vec3[] = [];
        for (const [y, zs] of [
          [1.4, 1],
          [1.47, 0],
          [1.36, -1],
          [1.2, -1],
        ] as const) {
          const from: Vec3 = [s * 0.1 * kx, y, zs > 0 ? 0.3 : zs < 0 ? -0.3 : 0.012];
          const dir: Vec3 = zs > 0 ? [0, 0, -1] : zs < 0 ? [0, 0, 1] : [0, -1, 0];
          const hit = zs === 0 ? T.hit([s * 0.1 * kx, 1.6, 0.012], [0, -1, 0], 0.3) : T.hit(from, dir, 0.5);
          if (hit) pts.push([hit[0], hit[1] + (zs === 0 ? 0.008 : 0), hit[2] + (zs > 0 ? 0.008 : zs < 0 ? -0.008 : 0)]);
        }
        for (let i = 0; i + 1 < pts.length; i++) St.add(cone(pts[i]!, 0.011, pts[i + 1]!, 0.011), B.chest, 0.01);
      }
      if (St.prims.length) emit(St, SLOT.dark, 0.012, 0.03, B.chest, 0.3, { hide: [torsoF] });
    }
  }
  if (spec.armor) {
    const A = new Sculpt();
    const fr = T.hit([0, 1.28, -0.4], [0, 0, 1], 0.6);
    const bk = T.hit([0, 1.28, 0.4], [0, 0, -1], 0.6);
    A.add(rbox([0, 1.27, (fr ? fr[2] : -0.11) - 0.012], [0.15 * kx, 0.16, 0.022], 0.02), B.chest, 0.01);
    A.add(rbox([0, 1.28, (bk ? bk[2] : 0.11) + 0.012], [0.145 * kx, 0.16, 0.02], 0.02), B.chest, 0.01);
    for (const s of [-1, 1]) A.add(ellipsoid([s * 0.2, 1.455, 0.005], [0.075, 0.03, 0.078], [0, 0, s * 0.35]), s < 0 ? B.armL : B.armR, 0.01);
    emit(A, SLOT.metal, 0.014, 0.02, B.chest, 0.4, { hide: [torsoF] });
  }

  // ── Assemble: torn shirts, groups by slot ──
  const torn = spec.torn ?? 0;
  const seed = spec.seed ?? 1;
  const final: Piece[] = [];
  for (const p of pieces) {
    if (!(p.tear && torn > 0)) {
      final.push(p);
      continue;
    }
    const idx = p.geo.index!;
    const pos = p.geo.attributes.position as THREE.BufferAttribute;
    const keep: number[] = [];
    const rip: number[] = [];
    for (let t = 0; t < idx.count; t += 3) {
      const a = idx.getX(t);
      const b = idx.getX(t + 1);
      const c = idx.getX(t + 2);
      const x = (pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3;
      const y = (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3;
      const z = (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3;
      // Big rips, mostly across the belly, lower back and sleeve ends.
      const region = y < 1.3 ? 1 : 0.4;
      const nz = noise3(x * 6 + seed, y * 5, z * 6 - seed) * 0.75 + noise3(x * 19, y * 19 + seed, z * 19) * 0.25;
      (nz * region > 1 - torn * 0.9 ? rip : keep).push(a, b, c);
    }
    const sub = (tris: number[], slot: Slot) => {
      if (!tris.length) return;
      const g = p.geo.clone();
      g.setIndex(tris);
      final.push({ geo: g, slot });
    };
    sub(keep, p.slot);
    sub(rip, SLOT.skin);
    if (!p.shared) p.geo.dispose();
  }
  final.sort((a, b) => a.slot - b.slot);
  const groups: { start: number; count: number; slot: number }[] = [];
  let cursor = 0;
  for (const p of final) {
    if (!p.shared) for (const n of Object.keys(p.geo.attributes)) if (!["position", "normal", "uv", "skinIndex", "skinWeight"].includes(n)) p.geo.deleteAttribute(n);
    const count = p.geo.index!.count;
    const last = groups[groups.length - 1];
    if (last && last.slot === p.slot) last.count += count;
    else groups.push({ start: cursor, count, slot: p.slot });
    cursor += count;
  }
  const merged = mergeGeometries(
    final.map((p) => p.geo),
    false,
  )!;
  for (const p of final) if (!p.shared) p.geo.dispose();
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

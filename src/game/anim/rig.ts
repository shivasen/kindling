import * as THREE from "three";
import type { WeaponId, ZombieKind } from "../config";
import { clothMat, mats, skinMat, zombieSkinMat } from "../mats";
import { B, BIND, PARENT, SLOT, bodyTemplates, buildBody, buildSkeleton } from "./body";
import { weaponParts } from "../gfx/weapons";

/**
 * Procedural character animation.
 *
 * Bones are posed every frame in the character's root space (feet at origin, facing −Z):
 * a gait cycle drives hip bob/sway/twist, two-bone IK plants each foot on the terrain, the
 * upper body follows the aim, hands are solved onto the weapon's grips, and additive layers
 * add breathing, hit reactions, attacks and procedural deaths. Nothing is keyframed.
 */

export type CharKind = "player" | "survivor" | ZombieKind;

export type Look = {
  skin: number;
  top: number;
  bottom: number;
  hair: number;
  seed: number;
};

export type AnimIn = {
  dt: number;
  yaw: number;
  vx: number;
  vz: number;
  aimPitch?: number;
  aiming?: boolean;
  sprint?: boolean;
  weapon?: WeaponId | null;
  /** 0..1 while reloading, otherwise <0. */
  reload?: number;
  /** Recoil impulse 0..1 (decays in the caller). */
  recoil?: number;
  /** Knife swing progress 0..1, otherwise <0. */
  melee?: number;
  ground?: (x: number, z: number) => number;
  work?: boolean;
  scream?: boolean;
  crouch?: number;
};

// ── Small root-space FK helper ──
const Q_ID = new THREE.Quaternion();
const BIND_LOCAL = BIND.map((p, i) => {
  const par = PARENT[i]!;
  if (par < 0) return new THREE.Vector3(...p);
  const pp = BIND[par]!;
  return new THREE.Vector3(p[0] - pp[0], p[1] - pp[1], p[2] - pp[2]);
});
/** Bind direction from each bone to its child (for IK alignment). */
const AXIS: THREE.Vector3[] = BIND.map((_, i) => {
  const child = PARENT.indexOf(i);
  if (child < 0) return new THREE.Vector3(0, -1, 0);
  return BIND_LOCAL[child]!.clone().normalize();
});
const LEN: number[] = BIND.map((_, i) => {
  const child = PARENT.indexOf(i);
  return child < 0 ? 0.1 : BIND_LOCAL[child]!.length();
});

const tmpQ = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion();
const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpE = new THREE.Euler();
const UP = new THREE.Vector3(0, 1, 0);

function eulerQ(x: number, y: number, z: number, out: THREE.Quaternion, order: THREE.EulerOrder = "XYZ"): THREE.Quaternion {
  tmpE.set(x, y, z, order);
  return out.setFromEuler(tmpE);
}

function smooth01(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

// ── Templates and materials ──
const SPECS = new Map(bodyTemplates().map((t) => [t.key, t.spec]));
const templates = new Map<string, [THREE.BufferGeometry, THREE.BufferGeometry]>();
let nearScale: number | null = 1.15;
/** Near-model detail as a voxel scale (1 = finest), or null to use the far model up close too. */
export function setBodyDetail(q: number | null): void {
  nearScale = q;
}
/** Near and far body models for a template, built once and shared. */
function template(key: string): [THREE.BufferGeometry, THREE.BufferGeometry] {
  let g = templates.get(key);
  if (!g) {
    const spec = SPECS.get(key)!;
    const far = buildBody(spec, 1);
    templates.set(key, (g = [nearScale === null ? far : buildBody(spec, 0, nearScale), far]));
  }
  return g;
}

type Packed = { attrs: Record<string, { array: ArrayLike<number>; itemSize: number }>; index: ArrayLike<number>; groups: { start: number; count: number; materialIndex: number }[] };
function unpack(p: Packed): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  for (const [name, a] of Object.entries(p.attrs)) g.setAttribute(name, new THREE.BufferAttribute(a.array as Float32Array, a.itemSize));
  g.setIndex(new THREE.BufferAttribute(p.index as Uint32Array, 1));
  for (const gr of p.groups) g.addGroup(gr.start, gr.count, gr.materialIndex);
  g.computeBoundingSphere();
  g.userData.shared = true;
  return g;
}

/**
 * Build every body template in a worker while the rest of the game loads. Resolves when
 * all have arrived; on any failure it resolves early and the rest are built on demand.
 */
export function prefetchBodies(): Promise<void> {
  return new Promise((resolve) => {
    const jobs = bodyTemplates()
      .filter((t) => !templates.has(t.key))
      .map((t) => ({ key: t.key, spec: t.spec, near: nearScale }));
    if (!jobs.length || typeof Worker === "undefined") return resolve();
    let worker: Worker;
    try {
      worker = new Worker(new URL("./bodyWorker.ts", import.meta.url), { type: "module" });
    } catch {
      return resolve();
    }
    worker.onmessage = (e: MessageEvent<{ done?: boolean; key: string; far: Packed; near: Packed | null }>) => {
      const m = e.data;
      if (m.done) {
        worker.terminate();
        return resolve();
      }
      if (!templates.has(m.key)) {
        const far = unpack(m.far);
        templates.set(m.key, [m.near ? unpack(m.near) : far, far]);
      }
    };
    worker.onerror = () => {
      worker.terminate();
      resolve();
    };
    worker.postMessage({ jobs });
  });
}

/** Characters farther than this from the camera switch to their far model (set per preset). */
let LOD_DIST = 12;
export function setLodDistance(d: number): void {
  LOD_DIST = d;
}
const lodCenter = new THREE.Vector3(0, -1e4, 0);
/** Called once per frame with the camera position. */
export function setLodCenter(v: THREE.Vector3): void {
  lodCenter.copy(v);
}

/** Overall size per zombie type (their body templates live in body.ts). */
const ZSCALE: Record<ZombieKind, number> = { walker: 1, runner: 0.97, crawler: 0.95, screamer: 1, spitter: 1, brute: 1.3, armored: 1.05 };

const eyeHuman = new THREE.MeshStandardMaterial({ color: 0x1c1208, roughness: 0.12, metalness: 0 });
const whiteHuman = new THREE.MeshStandardMaterial({ color: 0xd8d2c8, roughness: 0.2, metalness: 0 });
const whiteZombie = new THREE.MeshStandardMaterial({ color: 0x9a8a5a, roughness: 0.35, metalness: 0 });
const eyeZombie = new THREE.MeshStandardMaterial({ color: 0x401008, emissive: 0xff5520, emissiveIntensity: 2.6, roughness: 0.4 });
const hairCache = new Map<number, THREE.MeshStandardMaterial>();
function hairMat(c: number): THREE.MeshStandardMaterial {
  let m = hairCache.get(c);
  if (!m) hairCache.set(c, (m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0 })));
  return m;
}

// ── Weapons ──
function marker(g: THREE.Group, name: string, x: number, y: number, z: number): void {
  const o = new THREE.Object3D();
  o.name = name;
  o.position.set(x, y, z);
  g.add(o);
}

const flashMat = new THREE.MeshBasicMaterial({ color: 0xffd59a, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
function muzzleFlash(g: THREE.Group, z: number, size: number): void {
  const f = new THREE.Group();
  f.name = "muzzle";
  f.position.set(0, 0.02, z);
  const star = new THREE.PlaneGeometry(size, size);
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(star, flashMat);
    m.rotation.set(0, (i * Math.PI) / 3, Math.PI / 4);
    f.add(m);
  }
  const cone = new THREE.ConeGeometry(size * 0.25, size * 1.4, 6, 1, true);
  cone.rotateX(-Math.PI / 2);
  cone.translate(0, 0, -size * 0.6);
  f.add(new THREE.Mesh(cone, flashMat));
  f.visible = false;
  g.add(f);
}

export function makeWeapon(id: WeaponId): THREE.Group {
  const g = new THREE.Group();
  g.name = id;
  const lib = { gunMetal: mats.gunMetal, polymer: mats.polymer, stock: mats.stock, boot: mats.boot, blade: mats.blade };
  for (const p of weaponParts(id)) {
    const m = new THREE.Mesh(p.geo, lib[p.mat]);
    m.castShadow = true;
    g.add(m);
  }
  if (id === "pistol") {
    marker(g, "grip", 0, -0.04, 0.015);
    marker(g, "fore", 0.012, -0.05, 0.0);
    muzzleFlash(g, -0.17, 0.16);
  } else if (id === "shotgun") {
    marker(g, "grip", 0, -0.045, 0.1);
    marker(g, "fore", 0, -0.015, -0.34);
    muzzleFlash(g, -0.7, 0.32);
  } else if (id === "rifle") {
    marker(g, "grip", 0, -0.04, 0.055);
    marker(g, "fore", 0, -0.005, -0.27);
    muzzleFlash(g, -0.56, 0.24);
  } else marker(g, "grip", 0, -0.04, 0);
  g.scale.setScalar(id === "knife" ? 1.2 : 1.12);
  return g;
}

export class Character {
  readonly root = new THREE.Group();
  readonly mesh: THREE.SkinnedMesh;
  private meshFar: THREE.SkinnedMesh;
  readonly bones: THREE.Bone[];
  readonly kind: CharKind;
  readonly scale: number;
  private fall = new THREE.Group();
  private weaponPivot = new THREE.Object3D();
  private weapons = new Map<WeaponId, THREE.Group>();
  private weaponId: WeaponId | null = null;
  private knifeHolder = new THREE.Object3D();
  // Root-space transforms per bone.
  private rq: THREE.Quaternion[] = BIND.map(() => new THREE.Quaternion());
  private rp: THREE.Vector3[] = BIND.map(() => new THREE.Vector3());
  private lq: THREE.Quaternion[] = BIND.map(() => new THREE.Quaternion());
  private lp: THREE.Vector3[] = BIND_LOCAL.map((v) => v.clone());
  // Animation state.
  private phase = Math.random();
  private speedS = 0;
  private mdx = 0;
  private mdz = -1;
  private t = Math.random() * 100;
  private hitAmt = 0;
  private hitX = 0;
  private hitZ = 0;
  private atkT = -1;
  private atkSide = 1;
  private deathT = -1;
  private deathX = 0;
  private deathZ = 1;
  private lookYaw = 0;
  private lookT = 0;
  private reach: number;
  private limp: number;
  private tilt: number;
  private aimP = 0;
  private aimW = 0;
  private sprintW = 0;
  private workW = 0;
  private screamW = 0;
  private corpse = 0;

  constructor(kind: CharKind, look: Look) {
    this.kind = kind;
    const zombie = kind !== "player" && kind !== "survivor";
    let geo: [THREE.BufferGeometry, THREE.BufferGeometry];
    let scale = 1;
    if (kind === "player") geo = template("player");
    else if (kind === "survivor") geo = template(`survivor-${look.seed % 4}`);
    else {
      geo = template(`z-${kind}`);
      scale = ZSCALE[kind];
    }
    this.scale = scale;
    const { bones, skeleton } = buildSkeleton();
    this.bones = bones;
    const skin = zombie ? zombieSkinMat(look.skin) : skinMat(look.skin);
    const mList: THREE.Material[] = [];
    mList[SLOT.skin] = skin;
    mList[SLOT.top] = clothMat(look.top);
    mList[SLOT.bottom] = clothMat(look.bottom);
    mList[SLOT.dark] = mats.boot;
    mList[SLOT.hair] = hairMat(look.hair);
    mList[SLOT.eyes] = zombie ? eyeZombie : eyeHuman;
    mList[SLOT.metal] = mats.metal;
    mList[SLOT.gear] = kind === "player" ? clothMat(0x4a4a34) : clothMat(0x3a3a3a);
    mList[SLOT.white] = zombie ? whiteZombie : whiteHuman;
    this.mesh = new THREE.SkinnedMesh(geo[0], mList);
    this.mesh.add(bones[0]!);
    bones[0]!.updateMatrixWorld(true);
    this.mesh.bind(skeleton);
    // The far model shares the skeleton; only one of the two is drawn.
    this.meshFar = new THREE.SkinnedMesh(geo[1], mList);
    this.meshFar.bind(skeleton, this.mesh.bindMatrix);
    this.meshFar.visible = false;
    for (const m of [this.mesh, this.meshFar]) {
      m.castShadow = true;
      m.receiveShadow = true;
      m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.6);
      m.frustumCulled = true;
      this.fall.add(m);
    }
    this.fall.scale.setScalar(scale);
    this.root.add(this.fall);

    // Variation.
    const r = (n: number) => {
      const x = Math.sin(look.seed * 12.9898 + n * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    this.reach = zombie ? (r(1) < 0.55 ? 1 : r(1) < 0.8 ? 0.5 : 0) : 0;
    this.limp = zombie ? r(2) * 0.8 : 0;
    this.tilt = zombie ? (r(3) - 0.5) * 0.6 : 0;
    this.atkSide = r(4) < 0.5 ? 1 : -1;

    if (kind === "player" || kind === "survivor") {
      bones[B.chest]!.add(this.weaponPivot);
      bones[B.handR]!.add(this.knifeHolder);
      this.knifeHolder.position.set(0.004, -0.08, -0.01);
      this.knifeHolder.rotation.set(-1.4, 0, 0);
    }
  }

  // ── Weapons ──
  setWeapon(id: WeaponId | null): void {
    this.weaponId = id;
    if (id && !this.weapons.has(id)) {
      const w = makeWeapon(id);
      this.weapons.set(id, w);
      if (id === "knife") this.knifeHolder.add(w);
      else this.weaponPivot.add(w);
    }
    for (const [k, w] of this.weapons) w.visible = k === id;
  }

  flash(on: boolean): void {
    if (!this.weaponId) return;
    const w = this.weapons.get(this.weaponId);
    const f = w?.getObjectByName("muzzle");
    if (f) {
      f.visible = on;
      if (on) f.rotation.z = Math.random() * Math.PI;
    }
  }

  /** World position of the active weapon's muzzle (for tracers and effects). */
  muzzleWorld(out: THREE.Vector3): THREE.Vector3 | null {
    if (!this.weaponId || this.weaponId === "knife") return null;
    const f = this.weapons.get(this.weaponId)?.getObjectByName("muzzle");
    if (!f) return null;
    return f.getWorldPosition(out);
  }

  // ── Events ──
  hit(fromX: number, fromZ: number, power: number): void {
    // Direction the blow travels, in root space.
    const yaw = this.root.rotation.y;
    const dx = this.root.position.x - fromX;
    const dz = this.root.position.z - fromZ;
    const l = Math.max(1e-3, Math.hypot(dx, dz));
    const wx = dx / l;
    const wz = dz / l;
    this.hitX = wx * Math.cos(yaw) - wz * Math.sin(yaw);
    this.hitZ = wx * Math.sin(yaw) + wz * Math.cos(yaw);
    this.hitAmt = Math.min(1.2, this.hitAmt + power);
  }

  attack(): void {
    this.atkT = 0;
    this.atkSide = -this.atkSide;
  }

  die(fromX: number, fromZ: number): void {
    const yaw = this.root.rotation.y;
    const dx = this.root.position.x - fromX;
    const dz = this.root.position.z - fromZ;
    const l = Math.hypot(dx, dz);
    let wx = l > 1e-3 ? dx / l : Math.sin(yaw);
    let wz = l > 1e-3 ? dz / l : Math.cos(yaw);
    // Some variety: not every body drops straight back.
    const a = (Math.random() - 0.5) * 0.9;
    const c = Math.cos(a);
    const s = Math.sin(a);
    [wx, wz] = [wx * c - wz * s, wx * s + wz * c];
    this.deathX = wx * Math.cos(yaw) - wz * Math.sin(yaw);
    this.deathZ = wx * Math.sin(yaw) + wz * Math.cos(yaw);
    this.deathT = 0;
    this.corpse = 0;
  }

  /** Reset to a living pose (pool reuse). */
  revive(): void {
    this.deathT = -1;
    this.hitAmt = 0;
    this.atkT = -1;
    this.corpse = 0;
    this.fall.rotation.set(0, 0, 0);
    this.fall.position.set(0, 0, 0);
  }

  get dead(): boolean {
    return this.deathT >= 0;
  }

  /** Seconds since the body came to rest. */
  get corpseTime(): number {
    return this.corpse;
  }

  // ── Per-frame pose ──
  update(a: AnimIn): void {
    const dt = Math.min(0.1, a.dt);
    this.t += dt;
    const far = this.root.position.distanceToSquared(lodCenter) > LOD_DIST * LOD_DIST;
    if (this.meshFar.visible !== far) {
      this.meshFar.visible = far;
      this.mesh.visible = !far;
    }
    const zombie = this.kind !== "player" && this.kind !== "survivor";
    const k = this.kind;

    // Locomotion state in root space.
    const yaw = a.yaw;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const lx = a.vx * cy - a.vz * sy;
    const lz = a.vx * sy + a.vz * cy;
    const spd = this.deathT >= 0 ? 0 : Math.hypot(lx, lz) / this.scale;
    this.speedS += (spd - this.speedS) * Math.min(1, dt * 10);
    if (spd > 0.15) {
      this.mdx += (lx / (spd * this.scale) - this.mdx) * Math.min(1, dt * 8);
      this.mdz += (lz / (spd * this.scale) - this.mdz) * Math.min(1, dt * 8);
    }
    const ml = Math.max(1e-3, Math.hypot(this.mdx, this.mdz));
    const mdx = this.mdx / ml;
    const mdz = this.mdz / ml;
    const s = this.speedS;
    const gait = smooth01((s - 0.05) / 0.9);
    const run = smooth01((s - 3.2) / 2.5);
    const stepLen = (k === "brute" ? 0.62 : k === "runner" ? 0.9 : zombie ? 0.42 : 0.62) * (1 + run * 0.55);
    this.phase = (this.phase + (s * dt) / (2 * stepLen)) % 1;
    const P = this.phase * Math.PI * 2;

    this.aimW += ((a.aiming ? 1 : 0) - this.aimW) * Math.min(1, dt * 14);
    this.sprintW += ((a.sprint ? 1 : 0) - this.sprintW) * Math.min(1, dt * 8);
    this.workW += ((a.work ? 1 : 0) - this.workW) * Math.min(1, dt * 3);
    this.screamW += ((a.scream ? 1 : 0) - this.screamW) * Math.min(1, dt * 6);
    this.aimP += ((a.aimPitch ?? 0) - this.aimP) * Math.min(1, dt * 18);
    this.hitAmt *= Math.exp(-dt * 7);
    if (this.atkT >= 0) {
      this.atkT += dt / (k === "brute" ? 0.75 : 0.42);
      if (this.atkT >= 1) this.atkT = -1;
    }
    // Idle glances.
    this.lookT -= dt;
    if (this.lookT <= 0) {
      this.lookT = 2 + Math.random() * 4;
      this.lookYaw = (Math.random() - 0.5) * (zombie ? 0.8 : 1.1) * (1 - gait);
    }

    // ── Reset local pose ──
    for (let i = 0; i < this.lq.length; i++) {
      this.lq[i]!.identity();
      this.lp[i]!.copy(BIND_LOCAL[i]!);
    }

    // ── Hips and spine ──
    const bob = (k === "brute" ? 0.06 : run > 0.5 ? 0.05 : 0.03) * gait;
    const crouch = (a.crouch ?? 0) * 0.25 + this.workW * 0.38 + this.aimW * 0.03;
    const hips = this.lp[B.hips]!;
    hips.y = BIND[B.hips]![1] - crouch - bob * (0.5 + 0.5 * Math.cos(P * 2)) + Math.sin(this.t * 1.6) * 0.004 * (1 - gait);
    hips.x = Math.sin(P) * (k === "brute" ? 0.05 : 0.025) * gait + Math.sin(this.t * 0.4) * 0.01 * (1 - gait);
    const hipYaw = Math.sin(P) * 0.12 * gait;
    let lean = (0.08 + run * 0.3) * gait;
    let spinePitch = 0;
    const chestYaw = -hipYaw * 0.9;
    let chestRoll = 0;
    let neckRoll = 0;
    if (zombie) {
      lean += k === "runner" ? 0.2 : 0.28;
      neckRoll = this.tilt + Math.sin(this.t * 7.3) * 0.04 * (this.limp > 0.4 ? 1 : 0);
      if (this.limp > 0.3) chestRoll = Math.sin(P) * 0.08 * this.limp * gait;
      if (k === "brute") lean = 0.2 + gait * 0.1;
    }
    if (this.workW > 0.01) lean += this.workW * 0.55;
    if (this.screamW > 0.01) {
      lean -= this.screamW * 0.5;
    }
    // Lean into strafes and back-pedals.
    const strafeRoll = -mdx * 0.08 * gait;
    lean *= 1 - Math.max(0, mdz) * 0.6;
    // Aim: the torso pitches with the camera.
    const aimPitch = this.aimP * (0.35 + this.aimW * 0.3);
    spinePitch += -aimPitch * 0.45;
    eulerQ(-lean * 0.35, hipYaw, strafeRoll, this.lq[B.hips]!);
    eulerQ(-lean * 0.45 + spinePitch * 0.5, chestYaw * 0.5, chestRoll * 0.5, this.lq[B.spine]!);
    eulerQ(-lean * 0.3 + spinePitch * 0.5 + Math.sin(this.t * 1.7) * 0.012, chestYaw * 0.5, chestRoll * 0.5, this.lq[B.chest]!);
    const headPitch = -aimPitch * 0.4 + lean * 0.55 + (zombie ? -0.1 : 0) - this.screamW * 0.6;
    eulerQ(headPitch * 0.5, this.lookYaw * 0.4, neckRoll * 0.6, this.lq[B.neck]!);
    eulerQ(headPitch * 0.5, this.lookYaw * 0.6, neckRoll * 0.4, this.lq[B.head]!);

    // Hit reaction: the torso snaps away from the blow and springs back.
    if (this.hitAmt > 0.01) {
      const h = this.hitAmt;
      tmpQ.copy(eulerQ(this.hitZ * h * 0.35, 0, -this.hitX * h * 0.3, tmpQ2));
      this.lq[B.spine]!.premultiply(tmpQ);
      this.lq[B.head]!.premultiply(eulerQ(this.hitZ * h * 0.45, 0, -this.hitX * h * 0.4, tmpQ2));
      hips.x += this.hitX * h * 0.04;
      hips.z += this.hitZ * h * 0.05;
    }
    // Spitters heave before they spit; brutes wind up.
    if (this.atkT >= 0 && k === "brute") {
      const t = this.atkT;
      const up = t < 0.55 ? smooth01(t / 0.55) : 1 - smooth01((t - 0.55) / 0.2);
      this.lq[B.spine]!.premultiply(eulerQ(up * 0.35 - (t > 0.55 ? 0.4 * (1 - smooth01((t - 0.75) / 0.25)) : 0), 0, 0, tmpQ2));
    }

    this.fk();

    // ── Legs: gait targets + terrain + two-bone IK ──
    const ground = a.ground;
    const rootY = this.root.position.y;
    const footLift = (k === "brute" ? 0.16 : run > 0.5 ? 0.2 : zombie ? 0.07 : 0.12) * gait;
    const stride = stepLen * 1.0;
    let hipDrop = 0;
    const targets: THREE.Vector3[] = [];
    for (const side of [-1, 1]) {
      const thigh = side < 0 ? B.thighL : B.thighR;
      const ph = (this.phase + (side < 0 ? 0 : 0.5 + this.limp * 0.08)) % 1;
      let off: number;
      let lift: number;
      if (ph < 0.5) {
        off = 0.5 - ph * 2;
        lift = 0;
      } else {
        const t = (ph - 0.5) * 2;
        off = -0.5 + smooth01(t);
        lift = Math.sin(t * Math.PI);
      }
      // Dragged leg barely leaves the ground.
      const liftK = zombie && side > 0 ? 1 - this.limp * 0.75 : 1;
      const base = BIND[thigh]!;
      const tgt = new THREE.Vector3(
        base[0] * 1.15 + mdx * off * stride * gait,
        BIND[B.footL]![1] + lift * footLift * liftK,
        mdz * off * stride * gait - 0.01,
      );
      if (this.workW > 0.01) {
        // Kneel: one knee down, one foot planted forward.
        tgt.z += (side < 0 ? -0.18 : 0.22) * this.workW;
        tgt.y += 0;
      }
      if (ground) {
        const wx = this.root.position.x + (tgt.x * cy + tgt.z * sy) * this.scale;
        const wz = this.root.position.z + (-tgt.x * sy + tgt.z * cy) * this.scale;
        const gy = (ground(wx, wz) - rootY) / this.scale;
        const g = Math.max(-0.35, Math.min(0.35, gy));
        tgt.y += g;
        hipDrop = Math.min(hipDrop, g);
      }
      targets.push(tgt);
    }
    if (hipDrop < 0) {
      this.lp[B.hips]!.y += hipDrop * 0.85;
      this.fk();
    }
    this.solveLimb(B.thighL, B.shinL, B.footL, targets[0]!, tmpV3.set(0, 0, -1));
    this.solveLimb(B.thighR, B.shinR, B.footR, targets[1]!, tmpV3.set(0, 0, -1));
    // Feet stay flat to the ground with a little toe-off.
    for (const [foot, side] of [
      [B.footL, -1],
      [B.footR, 1],
    ] as [number, number][]) {
      const ph = (this.phase + (side < 0 ? 0 : 0.5)) % 1;
      const toe = ph > 0.42 && ph < 0.62 ? Math.sin(((ph - 0.42) / 0.2) * Math.PI) * 0.4 * gait : 0;
      const par = this.rq[PARENT[foot]!]!;
      this.lq[foot]!.copy(par).invert().multiply(eulerQ(toe, 0, 0, tmpQ2));
    }

    // ── Arms ──
    const weapon = this.weaponId;
    const armed = !!weapon && weapon !== "knife" && !zombie && this.deathT < 0;
    if (armed) this.poseArmed(a, gait, P);
    else this.poseArms(a, zombie, gait, P, run);

    this.applyDeath(dt);
    this.writeBones();
  }

  private poseArms(a: AnimIn, zombie: boolean, gait: number, P: number, run: number): void {
    const k = this.kind;
    const swing = Math.sin(P) * (0.35 + run * 0.5) * gait;
    for (const side of [-1, 1]) {
      const arm = side < 0 ? B.armL : B.armR;
      const fore = side < 0 ? B.foreL : B.foreR;
      const hand = side < 0 ? B.handL : B.handR;
      let ax = -swing * side * 0.9;
      let ay = 0;
      let az = side * (0.08 + gait * 0.04);
      let fx = 0.25 + gait * 0.25 + run * 0.6;
      if (zombie) {
        const reachThis = this.reach >= 1 || (this.reach > 0 && side > 0);
        if (reachThis && k !== "brute" && k !== "crawler") {
          ax = 1.25 + Math.sin(this.t * 2.1 + side) * 0.1 + swing * 0.2;
          az = side * 0.12;
          fx = 0.2;
        } else if (k === "brute") {
          ax = -swing * side * 0.5;
          az = side * 0.25;
          fx = 0.35;
        } else {
          ax = swing * 0.4 * side;
          fx = 0.15 + Math.sin(this.t * 3 + side) * 0.05;
        }
        if (k === "runner") {
          ax = -Math.sin(P) * side * 1.1 * gait + 0.3;
          fx = 1.1;
          az = side * 0.3;
        }
        // Swipe.
        if (this.atkT >= 0) {
          const t = this.atkT;
          if (k === "brute") {
            const up = t < 0.55 ? smooth01(t / 0.55) * 2.8 : 2.8 - smooth01((t - 0.55) / 0.15) * 3.2;
            ax = up;
            fx = 0.4;
            az = side * 0.2;
          } else if (side === this.atkSide) {
            const w = t < 0.35 ? -smooth01(t / 0.35) * 0.9 : -0.9 + smooth01((t - 0.35) / 0.25) * 2.6;
            ax = w;
            ay = side * 0.4;
            fx = 0.3;
          }
        }
        if (this.screamW > 0.01) {
          ax = ax * (1 - this.screamW) + 0.6 * this.screamW;
          az = az * (1 - this.screamW) + side * 1.2 * this.screamW;
        }
      }
      // Knife: the right arm carries and swings it.
      if (!zombie && this.weaponId === "knife" && side > 0) {
        ax = 0.35 + this.aimW * 0.6;
        fx = 1.2;
        if (a.melee !== undefined && a.melee >= 0) {
          const t = a.melee;
          ax = t < 0.3 ? 0.4 + smooth01(t / 0.3) * 1.3 : 1.7 - smooth01((t - 0.3) / 0.4) * 1.9;
          ay = t < 0.3 ? -0.6 : -0.6 + smooth01((t - 0.3) / 0.4) * 1.4;
          fx = t < 0.3 ? 1.6 : 0.4;
        }
      }
      if (this.workW > 0.01) {
        ax = ax * (1 - this.workW) + (1.0 + Math.sin(this.t * 3 + side * 1.7) * 0.25) * this.workW;
        fx = fx * (1 - this.workW) + 0.8 * this.workW;
      }
      eulerQ(ax, ay, az, this.lq[arm]!);
      eulerQ(fx, 0, 0, this.lq[fore]!);
      eulerQ(-0.15, 0, side * 0.1, this.lq[hand]!);
    }
    this.fk();
  }

  /** Two hands on the gun: pivot the weapon off the chest, then IK both arms to its grips. */
  private poseArmed(a: AnimIn, gait: number, P: number): void {
    const id = this.weaponId!;
    const pistol = id === "pistol";
    const aim = this.aimW;
    const sprint = this.sprintW * (1 - aim);
    const reload = a.reload !== undefined && a.reload >= 0 ? a.reload : -1;
    const rec = a.recoil ?? 0;
    const pivot = this.weaponPivot;
    // Chest-space weapon placement: ready → aim → sprint.
    const ready = pistol ? new THREE.Vector3(0.07, 0.02, -0.34) : new THREE.Vector3(0.1, 0.04, -0.26);
    const aimP = pistol ? new THREE.Vector3(0.11, 0.21, -0.42) : new THREE.Vector3(0.11, 0.2, -0.22);
    const sprintP = pistol ? new THREE.Vector3(0.14, -0.08, -0.12) : new THREE.Vector3(0.05, 0.02, -0.18);
    pivot.position.copy(ready).lerp(aimP, aim).lerp(sprintP, sprint);
    pivot.position.y += Math.sin(P * 2) * 0.008 * gait;
    pivot.position.z += rec * 0.06;
    const pitch = -0.32 * (1 - aim) + this.aimP * 0.2 * aim - sprint * 0.55 + rec * 0.25;
    const yawOff = sprint * (pistol ? 0.2 : 0.75) + (1 - aim) * (pistol ? 0.08 : 0.25);
    const roll = sprint * (pistol ? 0 : 0.5);
    let rx = pitch;
    let rz = roll;
    if (reload >= 0) {
      const r = Math.sin(reload * Math.PI);
      rx += r * 0.35;
      rz += r * 0.55;
      pivot.position.y -= r * 0.05;
    }
    pivot.rotation.set(rx, yawOff, rz, "YXZ");
    // Root-space pivot transform.
    const cq = this.rq[B.chest]!;
    const cp = this.rp[B.chest]!;
    const pq = tmpQ.setFromEuler(pivot.rotation);
    const wpq = cq.clone().multiply(pq);
    const wpp = pivot.position.clone().applyQuaternion(cq).add(cp);
    const gun = this.weapons.get(id)!;
    const s = gun.scale.x;
    const gripM = gun.getObjectByName("grip")!;
    const foreM = gun.getObjectByName("fore")!;
    const grip = gripM.position.clone().multiplyScalar(s).applyQuaternion(wpq).add(wpp);
    const fore = foreM.position.clone().multiplyScalar(s).applyQuaternion(wpq).add(wpp);
    if (reload >= 0) {
      // Support hand goes to the magazine and back.
      const r = Math.sin(reload * Math.PI);
      fore.lerp(grip.clone().add(new THREE.Vector3(-0.04, -0.12, 0.02)), r);
    }
    this.solveLimb(B.armR, B.foreR, B.handR, grip, tmpV3.set(0.6, -0.5, 0.6));
    this.solveLimb(B.armL, B.foreL, B.handL, fore, tmpV3.set(-0.7, -0.6, 0.4));
    // Hands follow the weapon's orientation.
    for (const h of [B.handR, B.handL]) {
      const par = this.rq[PARENT[h]!]!;
      this.lq[h]!.copy(par).invert().multiply(wpq).multiply(eulerQ(Math.PI / 2 - 0.2, 0, h === B.handL ? -0.6 : 0.3, tmpQ2));
    }
  }

  private applyDeath(dt: number): void {
    if (this.deathT < 0) {
      if (this.kind === "crawler") {
        this.fall.rotation.set(-1.25, 0, 0);
        this.fall.position.set(0, 0.32 * this.scale, 0.55 * this.scale);
      }
      return;
    }
    this.deathT = Math.min(1, this.deathT + dt / 0.85);
    if (this.deathT >= 1) this.corpse += dt;
    const t = this.deathT;
    const fallK = t * t * (3 - 2 * t);
    const ang = fallK * (Math.PI / 2 - 0.05);
    const base = this.kind === "crawler" ? -1.25 : 0;
    this.fall.rotation.set(base * (1 - fallK) + this.deathZ * ang, 0, -this.deathX * ang, "XYZ");
    // Bounce once on landing.
    const land = t > 0.85 ? Math.sin(((t - 0.85) / 0.15) * Math.PI) * 0.04 : 0;
    this.fall.position.set(0, (0.12 * fallK + land) * this.scale - Math.max(0, this.corpse - 6) * 0.15, 0);
    // Limbs go slack: knees buckle early, arms fly out.
    const buck = Math.min(1, t * 2.2);
    for (const sn of [B.shinL, B.shinR]) this.lq[sn]!.premultiply(eulerQ(-buck * 0.9 * (1 - fallK * 0.6), 0, 0, tmpQ2));
    for (const [arm, side] of [
      [B.armL, -1],
      [B.armR, 1],
    ] as [number, number][]) {
      this.lq[arm]!.premultiply(eulerQ(this.deathZ * fallK * 1.4, 0, side * fallK * 1.2, tmpQ2));
    }
    this.lq[B.head]!.premultiply(eulerQ(this.deathZ * fallK * 0.5, 0, 0.4 * fallK, tmpQ2));
    this.fk();
  }

  /** Recompute root-space transforms from local rotations/positions. */
  private fk(): void {
    for (let i = 0; i < this.lq.length; i++) {
      const par = PARENT[i]!;
      if (par < 0) {
        this.rq[i]!.copy(this.lq[i]!);
        this.rp[i]!.copy(this.lp[i]!);
      } else {
        this.rq[i]!.multiplyQuaternions(this.rq[par]!, this.lq[i]!);
        this.rp[i]!.copy(this.lp[i]!).applyQuaternion(this.rq[par]!).add(this.rp[par]!);
      }
    }
  }

  /** Analytic two-bone IK in root space. `pole` hints which way the middle joint bends. */
  private solveLimb(upper: number, lower: number, end: number, target: THREE.Vector3, pole: THREE.Vector3): void {
    const a = LEN[upper]!;
    const b = LEN[lower]!;
    const root = this.rp[upper]!;
    const toT = tmpV.copy(target).sub(root);
    let d = toT.length();
    d = Math.max(Math.abs(a - b) + 1e-3, Math.min(a + b - 1e-3, d));
    const n = toT.normalize();
    const cosA = (a * a + d * d - b * b) / (2 * a * d);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const p = tmpV2.copy(pole).sub(n.clone().multiplyScalar(pole.dot(n)));
    if (p.lengthSq() < 1e-6) p.set(0, 0, -1);
    p.normalize();
    const mid = root.clone().addScaledVector(n, a * cosA).addScaledVector(p, a * sinA);
    // Upper bone: rotate bind axis onto root→mid.
    const parQ = this.rq[PARENT[upper]!]!;
    const d1 = mid.clone().sub(root).normalize();
    const wq = tmpQ.setFromUnitVectors(AXIS[upper]!, d1.applyQuaternion(parQ.clone().invert()));
    this.lq[upper]!.copy(wq);
    this.fk();
    // Lower bone: rotate bind axis onto mid→target.
    const endP = root.clone().addScaledVector(n, d);
    const d2 = endP.sub(mid).normalize().applyQuaternion(this.rq[upper]!.clone().invert());
    this.lq[lower]!.setFromUnitVectors(AXIS[lower]!, d2);
    this.fk();
    void end;
  }

  private writeBones(): void {
    for (let i = 0; i < this.bones.length; i++) {
      const b = this.bones[i]!;
      b.quaternion.copy(this.lq[i]!);
      b.position.copy(this.lp[i]!);
    }
  }

  dispose(): void {
    this.root.parent?.remove(this.root);
    for (const w of this.weapons.values()) {
      w.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) m.geometry.dispose();
      });
    }
  }
}

void Q_ID;
void UP;

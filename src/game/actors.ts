import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { BUILDINGS, ZDEFS, type Aabb, type BuildId, type Job, type ZombieKind } from "./config";
import { labelTexture, mats, type MatKey } from "./mats";
import { Character, type Look } from "./anim/rig";
import { Bucket, car, tuftGeometry } from "./gfx/kit";
import { boxUV } from "./gfx/texgen";

export { Character };

export type Zombie = {
  alive: boolean;
  kind: ZombieKind;
  group: THREE.Group;
  rig: Character;
  hp: number;
  maxHp: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  /** World velocity this frame, for the gait. */
  vx: number;
  vz: number;
  atk: number;
  anim: number;
  scream: number;
  screamT: number;
  /** Raiders march on the homestead and never despawn. */
  raid: boolean;
  /** Seconds left chasing after hearing noise or seeing the player. */
  alert: number;
  /** Last place the player was seen or heard. */
  lastX: number;
  lastZ: number;
  flinch: number;
  /** Seconds the corpse stays on the ground (>0 while dead). */
  dying: number;
  spit: number;
  slow: number;
  growl: number;
  /** Sidestep direction while sliding around an obstacle. */
  detour: number;
  detourT: number;
  /** Perception tick accumulator. */
  senseT: number;
  sees: boolean;
};

const ZLOOK: Record<ZombieKind, { skin: number[]; top: number[]; bottom: number[] }> = {
  walker: { skin: [0xb4b8a0, 0xa4ac90, 0xbcb0a0], top: [0x6e6a5e, 0x7e6a54, 0x56687e, 0x8a8a76], bottom: [0x3e4658, 0x564c3c] },
  runner: { skin: [0xc0a898, 0xb0a090], top: [0x8a3a30, 0x5a5a5a], bottom: [0x3a3a3a, 0x4a4a60] },
  crawler: { skin: [0xa0a890, 0x949c86], top: [0x7a7a6c, 0x665a4e], bottom: [0x48483e] },
  screamer: { skin: [0xc8b8a4, 0xbcae9c], top: [0xa8966e, 0x86769a], bottom: [0x50505a] },
  spitter: { skin: [0xa0b896, 0x92ac8c], top: [0x667a58], bottom: [0x525244] },
  brute: { skin: [0xa09684, 0x908a7a], top: [0x56564c, 0x6a523c], bottom: [0x3e3e38] },
  armored: { skin: [0x9aa092], top: [0x56604a, 0x5e6052], bottom: [0x48503e] },
};

export function zombieLook(kind: ZombieKind, seed: number): Look {
  const l = ZLOOK[kind];
  const pick = (a: number[], k: number) => a[Math.abs(Math.floor(seed * 7919 + k * 31)) % a.length]!;
  return { skin: pick(l.skin, 1), top: pick(l.top, 2), bottom: pick(l.bottom, 3), hair: pick([0x1a1410, 0x2a2018, 0x3a3a38], 4), seed };
}

let zSeed = 1;
export function makeZombie(kind: ZombieKind): Zombie {
  const def = ZDEFS[kind];
  const seed = zSeed++;
  const rig = new Character(kind, zombieLook(kind, seed));
  const g = rig.root;
  g.visible = false;
  return {
    alive: false,
    kind,
    group: g,
    rig,
    hp: def.hp,
    maxHp: def.hp,
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    vx: 0,
    vz: 0,
    atk: 0,
    anim: 0,
    scream: 0,
    screamT: 0,
    raid: false,
    alert: 0,
    lastX: 0,
    lastZ: 0,
    flinch: 0,
    dying: 0,
    spit: 2,
    slow: 0,
    growl: Math.random() * 6,
    detour: 0,
    detourT: 0,
    senseT: Math.random() * 0.3,
    sees: false,
  };
}

/** Remove a group from the scene and free geometry it owns (shared templates are kept). */
export function disposeGroup(g: THREE.Object3D): void {
  g.parent?.remove(g);
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && !m.geometry.userData.shared) m.geometry.dispose();
    const sk = o as THREE.SkinnedMesh;
    if (sk.isSkinnedMesh) sk.skeleton.dispose();
  });
}

export type Survivor = {
  id: number;
  name: string;
  role: string;
  trait: string;
  combat: number;
  farm: number;
  build: number;
  medical: number;
  hp: number;
  hunger: number;
  fatigue: number;
  morale: number;
  job: Job;
  x: number;
  z: number;
  yaw: number;
  anim: number;
  group: THREE.Group;
  recruitable?: boolean;
  away: boolean;
  awayT: number;
  restT: number;
  atk: number;
  prevJob?: Job;
};

export type Structure = {
  id: number;
  kind: BuildId;
  x: number;
  z: number;
  yaw: number;
  hp: number;
  maxHp: number;
  group: THREE.Group;
  grow: number;
  box: Aabb;
  /** Seconds of red flash after being hit. */
  hitT: number;
};

// ───────────────────────────── Structures ─────────────────────────────

type Parts = [MatKey | THREE.Material, THREE.BufferGeometry, number?][];

function bx(w: number, h: number, d: number, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  g.rotateX(rx);
  g.rotateZ(rz);
  g.rotateY(ry);
  g.translate(x, y + h / 2, z);
  return g;
}

function cyl(r0: number, r1: number, h: number, x = 0, y = 0, z = 0, seg = 8, rx = 0, rz = 0): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(r0, r1, h, seg);
  g.rotateX(rx);
  g.rotateZ(rz);
  g.translate(x, y + h / 2, z);
  return g;
}

/** Merge parts per material into one mesh each. */
function assemble(parts: Parts, tileDefault = 1.2): THREE.Group {
  const g = new THREE.Group();
  const byMat = new Map<THREE.Material, THREE.BufferGeometry[]>();
  for (const [key, geo, tile] of parts) {
    const mat = typeof key === "string" ? mats[key] : key;
    if (!geo.attributes.normal) geo.computeVertexNormals();
    let ng = geo.index ? geo.toNonIndexed() : geo;
    if (ng !== geo) geo.dispose();
    boxUV(ng, tile ?? tileDefault);
    for (const n of Object.keys(ng.attributes)) if (n !== "position" && n !== "normal" && n !== "uv") ng.deleteAttribute(n);
    let arr = byMat.get(mat);
    if (!arr) byMat.set(mat, (arr = []));
    arr.push(ng);
    ng = ng as THREE.BufferGeometry;
  }
  for (const [mat, geos] of byMat) {
    const merged = mergeGeometries(geos, false)!;
    for (const x of geos) x.dispose();
    const m = new THREE.Mesh(merged, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  }
  return g;
}

let flameMat: THREE.MeshBasicMaterial[] | null = null;

export function makeBuilding(kind: BuildId): THREE.Group {
  const def = BUILDINGS[kind];
  const P: Parts = [];
  let extra: THREE.Object3D[] = [];

  if (kind === "hearth") {
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2;
      const st = new THREE.DodecahedronGeometry(0.2 + (i % 3) * 0.03, 1);
      st.scale(1.2, 0.75, 1);
      st.rotateY(a * 2);
      st.translate(Math.cos(a) * 0.74, 0.12, Math.sin(a) * 0.74);
      P.push(["stone", st, 0.8]);
    }
    for (let i = 0; i < 5; i++) {
      const log = new THREE.CylinderGeometry(0.07, 0.09, 1.0, 7);
      log.rotateX(Math.PI / 2 - 0.42);
      log.rotateY((i / 5) * Math.PI * 2);
      log.translate(0, 0.25, 0);
      P.push(["bark", log, 0.8]);
    }
    P.push(["ember", cyl(0.42, 0.48, 0.07, 0, 0.02, 0, 12)]);
    const g = assemble(P);
    const flame = new THREE.Group();
    flame.name = "flame";
    if (!flameMat) {
      flameMat = [0xff5a14, 0xff8a2a, 0xffb84a, 0xffe6a0].map(
        (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
      );
    }
    const mk = (r: number, h: number, mi: number, y: number, x = 0, z = 0) => {
      const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8, 1, true), flameMat![mi]!);
      m.position.set(x, y, z);
      flame.add(m);
    };
    mk(0.28, 0.75, 0, 0.5);
    mk(0.16, 0.6, 1, 0.5, 0.1, 0.05);
    mk(0.15, 0.55, 1, 0.48, -0.1, -0.06);
    mk(0.09, 0.42, 3, 0.44);
    g.add(flame);
    return g;
  }
  if (kind === "wall") {
    // Sharpened logs lashed to two rails.
    const n = 6;
    for (let i = 0; i < n; i++) {
      const x = -def.w / 2 + (i + 0.5) * (def.w / n);
      const h = def.h - 0.3 + Math.sin(i * 7.1) * 0.15;
      P.push(["bark", cyl(0.17, 0.19, h, x, -0.25, 0, 8), 1.2]);
      const tip = new THREE.ConeGeometry(0.17, 0.42, 8);
      tip.translate(x, h - 0.25 + 0.21, 0);
      P.push(["planks", tip, 0.6]);
    }
    for (const y of [0.55, def.h - 0.75]) P.push(["planks", bx(def.w, 0.14, 0.1, 0, y, -0.2)]);
    return assemble(P);
  }
  if (kind === "gate") {
    for (const x of [-def.w / 2 + 0.15, def.w / 2 - 0.15]) P.push(["bark", cyl(0.2, 0.22, def.h + 0.4, x, -0.2, 0, 8)]);
    const n = 9;
    for (let i = 0; i < n; i++) {
      const x = -def.w / 2 + 0.4 + (i + 0.5) * ((def.w - 0.8) / n);
      P.push(["planks", bx((def.w - 0.8) / n - 0.02, def.h - 0.2, 0.12, x, 0.05, 0)]);
    }
    for (const y of [0.45, def.h * 0.5, def.h - 0.6]) P.push(["darkMetal", bx(def.w - 0.7, 0.1, 0.14, 0, y, 0)]);
    P.push(["planks", bx(def.w - 0.8, 0.12, 0.14, 0, def.h * 0.25, 0.02, 0, 0, Math.atan2(def.h * 0.5, def.w - 0.8))]);
    return assemble(P);
  }
  if (kind === "tower") {
    const h = def.h - 1.6;
    for (const [x, z] of [
      [1.05, 1.05],
      [-1.05, 1.05],
      [1.05, -1.05],
      [-1.05, -1.05],
    ] as [number, number][])
      P.push(["bark", cyl(0.12, 0.14, h + 1.8, x, -0.2, z, 7), 1.4]);
    P.push(["planks", bx(def.w + 0.3, 0.14, def.d + 0.3, 0, h, 0)]);
    for (const [w, d, x, z] of [
      [def.w + 0.3, 0.08, 0, def.d / 2 + 0.1],
      [def.w + 0.3, 0.08, 0, -def.d / 2 - 0.1],
      [0.08, def.d + 0.3, def.w / 2 + 0.1, 0],
      [0.08, def.d + 0.3, -def.w / 2 - 0.1, 0],
    ] as [number, number, number, number][]) {
      P.push(["planks", bx(w, 0.12, d, x, h + 0.95, z)]);
      P.push(["planks", bx(w, 0.12, d, x, h + 0.45, z)]);
    }
    const roof = new THREE.ConeGeometry(def.w * 1.0, 1.0, 4, 1);
    roof.rotateY(Math.PI / 4);
    roof.translate(0, h + 2.3, 0);
    P.push(["corrugated", roof]);
    // Cross bracing and a ladder.
    for (const s of [1, -1]) P.push(["planks", bx(0.08, Math.hypot(2.1, h), 0.08, 0, 0, s * 1.05, 0, 0, s * Math.atan2(2.1, h))]);
    for (const x of [-0.25, 0.25]) P.push(["planks", bx(0.07, h + 0.2, 0.07, x, 0, 1.35, -0.12)]);
    for (let y = 0.4; y < h; y += 0.4) P.push(["planks", bx(0.55, 0.05, 0.05, 0, y, 1.35 + y * 0.12 - 0.02)]);
    return assemble(P);
  }
  if (kind === "spikes") {
    for (let i = 0; i < 12; i++) {
      const x = ((i % 4) - 1.5) * 0.52;
      const z = (Math.floor(i / 4) - 1) * 0.6;
      const sp = new THREE.ConeGeometry(0.06, 0.95, 6);
      sp.translate(0, 0.47, 0);
      sp.rotateX(-0.55 + Math.sin(i * 3.7) * 0.1);
      sp.rotateY(Math.sin(i) * 0.2);
      sp.translate(x, 0, z);
      P.push(["planks", sp, 0.5]);
    }
    P.push(["bark", cyl(0.07, 0.07, def.w, 0, 0.1, 0.0, 6, 0, Math.PI / 2)]);
    return assemble(P);
  }
  if (kind === "farm" || kind === "greenhouse") {
    P.push(["dirt", bx(def.w, 0.16, def.d, 0, -0.04, 0), 1.4]);
    for (let r = 0; r < 4; r++) P.push(["dirt", bx(def.w * 0.85, 0.12, 0.26, 0, 0.1, -def.d * 0.35 + r * (def.d * 0.7) / 3), 1.4]);
    P.push(["planks", bx(def.w + 0.1, 0.22, 0.08, 0, 0, def.d / 2)]);
    P.push(["planks", bx(def.w + 0.1, 0.22, 0.08, 0, 0, -def.d / 2)]);
    P.push(["planks", bx(0.08, 0.22, def.d, def.w / 2, 0, 0)]);
    P.push(["planks", bx(0.08, 0.22, def.d, -def.w / 2, 0, 0)]);
    if (kind === "greenhouse") {
      for (const x of [-def.w / 2, 0, def.w / 2]) {
        for (const z of [-def.d / 2, def.d / 2]) P.push(["darkMetal", bx(0.06, def.h, 0.06, x, 0, z)]);
      }
      P.push(["darkMetal", bx(def.w, 0.06, 0.06, 0, def.h, 0)]);
    }
    const g = assemble(P);
    // Crops: a tuft per row slot, scaled together as they grow.
    const crop = new THREE.Group();
    crop.name = "crop";
    const tufts = new THREE.InstancedMesh(tuftGeometry(0.62), mats.crop, 28);
    const d = new THREE.Object3D();
    let i = 0;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 7; c++) {
        d.position.set(-def.w * 0.38 + c * (def.w * 0.76) / 6, 0.15, -def.d * 0.35 + r * (def.d * 0.7) / 3);
        d.rotation.set((Math.random() - 0.5) * 0.3, Math.random() * 6, (Math.random() - 0.5) * 0.3);
        d.scale.set(1, 0.7 + Math.random() * 0.6, 1);
        d.updateMatrix();
        tufts.setMatrixAt(i++, d.matrix);
      }
    }
    tufts.castShadow = true;
    crop.add(tufts);
    g.add(crop);
    if (kind === "greenhouse") {
      const glass = new THREE.Mesh(new THREE.BoxGeometry(def.w, def.h, def.d), mats.glass);
      glass.position.y = def.h / 2;
      glass.castShadow = false;
      g.add(glass);
    }
    return g;
  }
  if (kind === "well") {
    P.push(["metal", cyl(0.8, 0.8, 1.15, 0, 0, 0, 16)]);
    for (const y of [0.2, 0.6, 1.0]) {
      const ring = new THREE.TorusGeometry(0.81, 0.025, 4, 20);
      ring.rotateX(Math.PI / 2);
      ring.translate(0, y, 0);
      P.push(["darkMetal", ring]);
    }
    const funnel = new THREE.CylinderGeometry(0.95, 0.2, 0.4, 14, 1, true);
    funnel.translate(0, 1.4, 0);
    P.push(["darkMetal", funnel]);
    for (const a of [0, 2.1, 4.2]) P.push(["planks", cyl(0.05, 0.05, 2.0, Math.cos(a) * 0.9, 0, Math.sin(a) * 0.9, 6)]);
    return assemble(P);
  }
  if (kind === "turret") {
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + r * 0.4;
        const bag = new RoundedBoxGeometry(0.55, 0.2, 0.32, 2, 0.07);
        bag.rotateY(-a);
        bag.translate(Math.cos(a) * 0.62, 0.1 + r * 0.19, Math.sin(a) * 0.62);
        P.push(["sandbag", bag, 0.6]);
      }
    }
    P.push(["darkMetal", cyl(0.06, 0.08, 0.8, 0, 0.3, 0, 8)]);
    const g = assemble(P);
    const gunG = new THREE.Group();
    gunG.name = "gun";
    gunG.position.y = 1.15;
    const gp: Parts = [
      ["gunMetal", bx(0.22, 0.2, 0.5, 0, -0.1, 0)],
      ["gunMetal", cyl(0.035, 0.04, 0.9, 0, 0, 0, 10, Math.PI / 2)],
      ["darkMetal", bx(0.6, 0.35, 0.04, 0, -0.12, -0.15)],
      ["darkMetal", bx(0.12, 0.16, 0.16, 0.14, -0.15, 0.05)],
    ];
    const gm = assemble(gp, 0.8);
    gm.children.forEach((c) => (c.position.z -= 0.2));
    gunG.add(gm);
    g.add(gunG);
    return g;
  }
  if (kind === "radio") {
    P.push(["concrete", bx(1.3, 0.25, 1.3, 0, -0.05, 0)]);
    P.push(["darkMetal", bx(0.8, 0.6, 0.6, 0.15, 0.2, 0.25)]);
    const H = def.h;
    for (const [x, z] of [
      [0.32, 0.32],
      [-0.32, 0.32],
      [0.32, -0.32],
      [-0.32, -0.32],
    ] as [number, number][]) {
      P.push(["metal", bx(0.05, H, 0.05, x * 0.7, 0.2, z * 0.7, z * 0.03, 0, -x * 0.03)]);
    }
    for (let y = 0.6; y < H; y += 0.7) {
      const s = 0.46 * (1 - y / H / 3);
      P.push(["metal", bx(s, 0.03, 0.03, 0, y, s / 2)]);
      P.push(["metal", bx(s, 0.03, 0.03, 0, y, -s / 2)]);
      P.push(["metal", bx(0.03, 0.03, s, s / 2, y, 0)]);
      P.push(["metal", bx(0.03, 0.03, s, -s / 2, y, 0)]);
    }
    P.push(["metal", cyl(0.015, 0.02, 1.6, 0, H + 0.2, 0, 6)]);
    const dish = new THREE.SphereGeometry(0.42, 14, 6, 0, Math.PI * 2, 0, 0.7);
    dish.rotateX(Math.PI / 2);
    dish.translate(0, H * 0.7, -0.35);
    P.push(["metal", dish]);
    const g = assemble(P);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mats.glow);
    beacon.name = "beacon";
    beacon.position.y = H + 1.85;
    g.add(beacon);
    return g;
  }
  if (kind === "generator") {
    P.push(["paintYellow", bx(def.w * 0.8, 0.8, def.d * 0.6, 0, 0.05, 0)]);
    P.push(["darkMetal", bx(def.w * 0.84, 0.08, def.d * 0.64, 0, 0.85, 0)]);
    P.push(["darkMetal", bx(def.w * 0.9, 0.12, def.d * 0.7, 0, -0.05, 0)]);
    P.push(["darkMetal", cyl(0.06, 0.06, 0.7, def.w * 0.25, 0.85, -def.d * 0.15, 8)]);
    P.push(["paintRed", bx(0.25, 0.32, 0.16, -def.w * 0.55, -0.05, def.d * 0.3)]);
    for (let i = 0; i < 5; i++) P.push(["darkMetal", bx(0.02, 0.4, 0.3, -def.w * 0.25 + i * 0.08, 0.25, def.d * 0.31)]);
    const g = assemble(P);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.1), mats.glow);
    lamp.name = "lamp";
    lamp.position.set(-def.w * 0.25, 0.92, -def.d * 0.15);
    g.add(lamp);
    return g;
  }
  if (kind === "bed") {
    for (const [x, z] of [
      [def.w / 2 - 0.06, def.d / 2 - 0.06],
      [-def.w / 2 + 0.06, def.d / 2 - 0.06],
      [def.w / 2 - 0.06, -def.d / 2 + 0.06],
      [-def.w / 2 + 0.06, -def.d / 2 + 0.06],
    ] as [number, number][])
      P.push(["planks", bx(0.08, 0.45, 0.08, x, 0, z)]);
    P.push(["planks", bx(def.w, 0.08, def.d, 0, 0.3, 0)]);
    const matt = new RoundedBoxGeometry(def.w * 0.95, 0.14, def.d * 0.9, 2, 0.05);
    matt.translate(0, 0.45, 0);
    P.push([mats.canvasWhite, matt, 1]);
    const blanket = new RoundedBoxGeometry(def.w * 0.97, 0.06, def.d * 0.6, 2, 0.03);
    blanket.translate(0, 0.53, -def.d * 0.12);
    P.push([mats.canvasOlive, blanket, 1]);
    const pillow = new RoundedBoxGeometry(0.42, 0.1, 0.32, 2, 0.05);
    pillow.translate(0, 0.56, def.d * 0.3);
    P.push([mats.canvasWhite, pillow, 1]);
    return assemble(P);
  }
  if (kind === "clinic") {
    // Field hospital tent.
    const half = def.w / 2;
    const h = def.h;
    const sl = Math.hypot(half, h * 0.6);
    const a = Math.atan2(h * 0.6, half);
    for (const s of [1, -1]) {
      const g2 = new THREE.BoxGeometry(sl, 0.04, def.d);
      g2.rotateZ(-s * a);
      g2.translate((s * half) / 2, h * 0.4 + h * 0.3, 0);
      P.push([mats.canvasWhite, g2, 1.5]);
      P.push([mats.canvasWhite, bx(0.04, h * 0.4, def.d, s * half, 0, 0), 1.5]);
    }
    for (const z of [def.d / 2, -def.d / 2]) P.push(["darkMetal", cyl(0.04, 0.04, h, 0, 0, z, 6)]);
    const g = assemble(P);
    const cross = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.9),
      new THREE.MeshStandardMaterial({ map: labelTexture("+", { w: 128, h: 128, fg: "#b01818", font: "bold 150px Arial" }), transparent: true, roughness: 0.8 }),
    );
    cross.position.set(0, h * 0.62, def.d / 2 + 0.02);
    g.add(cross);
    return g;
  }

  // Sheds: kitchen, workshop, storage.
  const w = def.w;
  const d = def.d;
  const h = def.h - 0.4;
  const wall: MatKey = kind === "kitchen" ? "planks" : kind === "workshop" ? "corrugated" : "planks";
  P.push(["concrete", bx(w + 0.2, 0.15, d + 0.2, 0, -0.05, 0)]);
  P.push([wall, bx(w, h, 0.1, 0, 0.1, -d / 2 + 0.05)]);
  P.push([wall, bx(0.1, h, d, -w / 2 + 0.05, 0.1, 0)]);
  P.push([wall, bx(0.1, h, d, w / 2 - 0.05, 0.1, 0)]);
  for (const x of [-w / 2 + 0.05, w / 2 - 0.05]) P.push(["bark", cyl(0.07, 0.08, h + 0.5, x, 0, d / 2 - 0.05, 7)]);
  const roof = new THREE.BoxGeometry(w + 0.5, 0.08, d + 0.6);
  roof.rotateX(0.12);
  roof.translate(0, h + 0.38, 0);
  P.push(["corrugated", roof]);
  if (kind === "kitchen") {
    P.push(["rock", bx(0.9, 0.7, 0.6, -w * 0.25, 0.1, -d * 0.25), 0.6]);
    P.push(["darkMetal", cyl(0.08, 0.08, h + 0.8, -w * 0.25, 0.8, -d * 0.3, 8)]);
    P.push(["planks", bx(1.2, 0.08, 0.6, w * 0.2, 0.85, -d * 0.3)]);
  } else if (kind === "workshop") {
    P.push(["planks", bx(1.8, 0.08, 0.7, 0, 0.9, -d / 2 + 0.45)]);
    for (const x of [-0.8, 0.8]) P.push(["planks", bx(0.08, 0.9, 0.6, x, 0, -d / 2 + 0.45)]);
    P.push(["darkMetal", bx(0.3, 0.2, 0.2, -0.4, 0.98, -d / 2 + 0.4)]);
    P.push(["paintRed", bx(0.5, 0.3, 0.25, 0.5, 0.98, -d / 2 + 0.45)]);
    P.push(["planks", bx(1.4, 0.9, 0.04, 0, 1.3, -d / 2 + 0.13)]);
  } else {
    for (let i = 0; i < 5; i++) P.push(["crate", bx(0.7, 0.7, 0.7, -w * 0.3 + (i % 3) * 0.75, Math.floor(i / 3) * 0.7 + 0.1, -d * 0.25), 0.7]);
    P.push(["paintBlue", cyl(0.28, 0.28, 0.85, w * 0.3, 0.1, -d * 0.2, 12)]);
  }
  const g = assemble(P);
  if (kind === "kitchen" || kind === "workshop") {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.2), mats.glow);
    lamp.position.set(0, h + 0.15, 0);
    g.add(lamp);
  }
  extra = [];
  for (const e of extra) g.add(e);
  return g;
}

export function makeVehicle(kind: "truck" | "sedan"): THREE.Group {
  const b = new Bucket();
  car(b, () => 0, 0, 0, Math.PI, kind === "truck" ? "paintRed" : "paintBlue", { van: kind === "truck" });
  const g = new THREE.Group();
  b.build(g);
  for (const c of g.children) c.matrixAutoUpdate = true;
  return g;
}

export function faceYaw(g: THREE.Group, yaw: number): void {
  g.rotation.y = yaw;
}

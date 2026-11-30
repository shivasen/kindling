import * as THREE from "three";
import { BUILDINGS, ZDEFS, type Aabb, type BuildId, type Job, type WeaponId, type ZombieKind } from "./config";
import { clothMat, mats, skinMat } from "./mats";

const EYE = new THREE.MeshStandardMaterial({ color: 0xff5030, emissive: 0xff2a10, emissiveIntensity: 1.6 });

function add(parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function makePerson(opts: {
  body: number;
  cloth: number;
  scale?: number;
  player?: boolean;
  zombie?: boolean;
  kind?: ZombieKind;
}): THREE.Group {
  const g = new THREE.Group();
  const s = opts.scale ?? 1;
  const skin = skinMat(opts.body);
  const cloth = clothMat(opts.cloth);
  const dark = mats.boot;
  const zomb = !!opts.zombie;
  const kind = opts.kind;

  const hips = new THREE.Group();
  hips.position.y = 0.92 * s;
  hips.name = "hips";
  g.add(hips);

  const torso = new THREE.Group();
  torso.name = "torso";
  hips.add(torso);
  if (zomb) torso.rotation.x = kind === "crawler" ? 1.15 : 0.28;

  add(torso, new THREE.CapsuleGeometry(0.17 * s, 0.38 * s, 4, 8), cloth, 0, 0.18 * s, 0);
  const chest = add(torso, new THREE.SphereGeometry(0.2 * s, 8, 6), cloth, 0, 0.36 * s, 0.02 * s);
  chest.scale.set(1.05, 0.7, 0.85);

  const head = new THREE.Group();
  head.name = "head";
  head.position.set(0, 0.58 * s, 0.02 * s);
  torso.add(head);
  add(head, new THREE.SphereGeometry(0.125 * s, 10, 8), skin);
  add(head, new THREE.SphereGeometry(0.128 * s, 8, 6), zomb ? clothMat(0x2a241c) : clothMat(0x1a1814), 0, 0.04 * s, 0).scale.set(1, 0.55, 1.05);
  if (opts.player) {
    const band = add(head, new THREE.TorusGeometry(0.13 * s, 0.018 * s, 6, 12), new THREE.MeshStandardMaterial({ color: 0xc9a36a, roughness: 0.4, metalness: 0.5 }), 0, 0.02 * s, 0);
    band.rotation.x = Math.PI / 2;
  }
  if (zomb) {
    add(head, new THREE.BoxGeometry(0.08 * s, 0.03 * s, 0.05 * s), mats.boot, 0, -0.06 * s, 0.1 * s);
    add(head, new THREE.SphereGeometry(0.02 * s, 6, 4), EYE, 0.04 * s, 0.02 * s, 0.1 * s);
    add(head, new THREE.SphereGeometry(0.02 * s, 6, 4), EYE, -0.04 * s, 0.02 * s, 0.1 * s);
    if (kind === "armored") {
      add(head, new THREE.SphereGeometry(0.15 * s, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), mats.metal, 0, 0.03 * s, 0);
    }
  } else {
    add(head, new THREE.SphereGeometry(0.016 * s, 6, 4), mats.boot, 0.045 * s, 0.02 * s, 0.1 * s);
    add(head, new THREE.SphereGeometry(0.016 * s, 6, 4), mats.boot, -0.045 * s, 0.02 * s, 0.1 * s);
  }

  if (kind === "armored") {
    add(torso, new THREE.BoxGeometry(0.42 * s, 0.28 * s, 0.28 * s), mats.metal, 0, 0.28 * s, 0.04 * s);
  }
  if (kind === "brute") {
    add(torso, new THREE.SphereGeometry(0.28 * s, 8, 6), cloth, 0, 0.22 * s, 0).scale.set(1.3, 0.8, 1);
  }
  if (kind === "spitter") {
    add(torso, new THREE.SphereGeometry(0.22 * s, 8, 6), clothMat(0x4a6a48), 0, 0.08 * s, 0.12 * s);
  }
  if (opts.player) {
    add(torso, new THREE.BoxGeometry(0.28 * s, 0.32 * s, 0.12 * s), clothMat(0x3a4038), 0, 0.2 * s, 0.18 * s);
    add(torso, new THREE.BoxGeometry(0.22 * s, 0.04 * s, 0.24 * s), mats.stock, 0, 0.02 * s, 0);
  }

  const mkArm = (side: number, name: string) => {
    const arm = new THREE.Group();
    arm.name = name;
    arm.position.set(0.22 * s * side, 0.4 * s, 0);
    torso.add(arm);
    add(arm, new THREE.CapsuleGeometry(0.048 * s, 0.26 * s, 3, 6), zomb ? skin : cloth, 0, -0.16 * s, 0);
    const forearm = new THREE.Group();
    forearm.name = name + "Fore";
    forearm.position.set(0, -0.32 * s, 0);
    arm.add(forearm);
    add(forearm, new THREE.CapsuleGeometry(0.042 * s, 0.24 * s, 3, 6), skin, 0, -0.14 * s, 0);
    const hand = add(forearm, new THREE.SphereGeometry(0.045 * s, 6, 6), skin, 0, -0.28 * s, 0);
    hand.name = name + "Hand";
    return arm;
  };
  mkArm(-1, "armL");
  mkArm(1, "armR");

  const mkLeg = (side: number, name: string) => {
    const leg = new THREE.Group();
    leg.name = name;
    leg.position.set(0.09 * s * side, 0, 0);
    hips.add(leg);
    add(leg, new THREE.CapsuleGeometry(0.07 * s, 0.36 * s, 3, 6), cloth, 0, -0.22 * s, 0);
    add(leg, new THREE.CapsuleGeometry(0.055 * s, 0.34 * s, 3, 6), dark, 0, -0.58 * s, 0);
    add(leg, new THREE.BoxGeometry(0.12 * s, 0.06 * s, 0.2 * s), dark, 0, -0.8 * s, 0.04 * s);
    return leg;
  };
  mkLeg(1, "legL");
  mkLeg(-1, "legR");

  const mount = new THREE.Group();
  mount.name = "weaponMount";
  mount.position.set(0.26 * s, 1.2 * s, -0.48 * s);
  mount.rotation.set(-0.08, 0, 0.05);
  g.add(mount);
  if (opts.player) {
    for (const id of ["knife", "pistol", "shotgun", "rifle"] as WeaponId[]) {
      const w = makeWeapon(id);
      w.name = id;
      w.visible = id === "pistol";
      mount.add(w);
    }
  }

  if (kind === "crawler") {
    g.rotation.x = 0;
    hips.rotation.x = 1.2;
  }
  return g;
}

export function makeWeapon(id: WeaponId): THREE.Group {
  const g = new THREE.Group();
  const gm = mats.gunMetal;
  const pol = mats.polymer;
  const wood = mats.stock;
  const blade = mats.blade;
  if (id === "pistol") {
    add(g, new THREE.BoxGeometry(0.045, 0.09, 0.16), gm, 0, 0.02, -0.04);
    add(g, new THREE.BoxGeometry(0.038, 0.12, 0.04), pol, 0, -0.06, 0.04);
    add(g, new THREE.CylinderGeometry(0.012, 0.014, 0.14, 8), gm, 0, 0.04, -0.14).rotation.x = Math.PI / 2;
    add(g, new THREE.BoxGeometry(0.02, 0.02, 0.03), gm, 0, 0.07, -0.02);
    const muz = add(g, new THREE.SphereGeometry(0.03, 8, 6), mats.glow, 0, 0.04, -0.22);
    muz.name = "muzzle";
    muz.visible = false;
  } else if (id === "shotgun") {
    add(g, new THREE.BoxGeometry(0.055, 0.07, 0.22), gm, 0, 0.02, -0.08);
    add(g, new THREE.CylinderGeometry(0.018, 0.02, 0.42, 8), gm, 0, 0.03, -0.36).rotation.x = Math.PI / 2;
    add(g, new THREE.CylinderGeometry(0.014, 0.016, 0.32, 8), gm, 0, -0.01, -0.28).rotation.x = Math.PI / 2;
    add(g, new THREE.BoxGeometry(0.05, 0.08, 0.22), wood, 0, -0.02, 0.14);
    add(g, new THREE.BoxGeometry(0.04, 0.12, 0.04), wood, 0, -0.08, 0.22);
    const muz = add(g, new THREE.SphereGeometry(0.05, 8, 6), mats.glow, 0, 0.03, -0.58);
    muz.name = "muzzle";
    muz.visible = false;
  } else if (id === "rifle") {
    add(g, new THREE.BoxGeometry(0.05, 0.08, 0.28), gm, 0, 0.02, -0.06);
    add(g, new THREE.CylinderGeometry(0.012, 0.015, 0.48, 8), gm, 0, 0.03, -0.4).rotation.x = Math.PI / 2;
    add(g, new THREE.BoxGeometry(0.04, 0.1, 0.18), wood, 0, -0.01, 0.18);
    add(g, new THREE.BoxGeometry(0.03, 0.14, 0.04), pol, 0, -0.08, 0.04);
    add(g, new THREE.BoxGeometry(0.018, 0.04, 0.08), gm, 0, 0.08, -0.04);
    add(g, new THREE.BoxGeometry(0.06, 0.04, 0.1), gm, 0, -0.04, -0.12);
    const muz = add(g, new THREE.SphereGeometry(0.035, 8, 6), mats.glow, 0, 0.03, -0.64);
    muz.name = "muzzle";
    muz.visible = false;
  } else {
    add(g, new THREE.BoxGeometry(0.03, 0.1, 0.025), wood, 0, -0.02, 0);
    add(g, new THREE.BoxGeometry(0.018, 0.2, 0.008), blade, 0, 0.12, 0);
    const tip = add(g, new THREE.ConeGeometry(0.012, 0.06, 4), blade, 0, 0.24, 0);
    tip.rotation.x = Math.PI;
  }
  g.scale.setScalar(id === "knife" ? 1.35 : 1.55);
  return g;
}

export function showWeapon(person: THREE.Group, id: WeaponId): void {
  const mount = person.getObjectByName("weaponMount");
  if (!mount) return;
  for (const c of mount.children) c.visible = c.name === id;
}

export function flashMuzzle(person: THREE.Group, on: boolean): void {
  person.traverse((o) => {
    if (o.name === "muzzle") o.visible = on && !!o.parent?.visible;
  });
}

export function swingLimbs(g: THREE.Group, t: number, speed: number, aiming = false, pitch = 0): void {
  const a = Math.sin(t) * Math.min(0.55, speed * 0.1);
  const l = g.getObjectByName("legL");
  const r = g.getObjectByName("legR");
  if (l) l.rotation.x = a;
  if (r) r.rotation.x = -a;
  const al = g.getObjectByName("armL");
  const ar = g.getObjectByName("armR");
  const hips = g.getObjectByName("hips");
  if (hips) hips.position.y = 0.92 + Math.abs(Math.sin(t)) * Math.min(0.04, speed * 0.008);
  if (aiming) {
    if (ar) ar.rotation.set(-1.15 - pitch * 0.4, -0.35, -0.72);
    if (al) al.rotation.set(-0.7 - pitch * 0.15, 0.2, 0.45);
    const fore = g.getObjectByName("armRFore");
    if (fore) fore.rotation.x = -0.35;
    const mount = g.getObjectByName("weaponMount");
    if (mount) {
      mount.position.set(0.3, 1.22, -0.58);
      mount.rotation.set(-0.22 - pitch * 0.45, 0.04, 0.08);
    }
  } else {
    if (al) al.rotation.set(-a * 0.7, 0, 0.12);
    if (ar) ar.rotation.set(a * 0.7, 0, -0.12);
    const fore = g.getObjectByName("armRFore");
    if (fore) fore.rotation.x = 0.2;
    const mount = g.getObjectByName("weaponMount");
    if (mount) {
      mount.position.set(0.22, 1.02, -0.18);
      mount.rotation.set(0.55, 0, 0.1);
    }
  }
}

export type Zombie = {
  alive: boolean;
  kind: ZombieKind;
  group: THREE.Group;
  hp: number;
  maxHp: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  atk: number;
  anim: number;
  scream: number;
  /** Raiders march on the homestead and never despawn. */
  raid: boolean;
  /** Seconds left chasing the player after hearing noise. */
  alert: number;
  flinch: number;
  dying: number;
  spit: number;
  slow: number;
  growl: number;
  /** Sidestep direction while sliding around an obstacle. */
  detour: number;
  detourT: number;
};

export function makeZombie(kind: ZombieKind): Zombie {
  const def = ZDEFS[kind];
  const g = makePerson({
    body: def.color,
    cloth: 0x3a342c,
    scale: kind === "brute" ? 1.38 : kind === "crawler" ? 0.85 : kind === "runner" ? 0.92 : 1,
    zombie: true,
    kind,
  });
  g.visible = false;
  return {
    alive: false,
    kind,
    group: g,
    hp: def.hp,
    maxHp: def.hp,
    x: 0,
    y: 0,
    z: 0,
    yaw: 0,
    atk: 0,
    anim: 0,
    scream: 0,
    raid: false,
    alert: 0,
    flinch: 0,
    dying: 0,
    spit: 2,
    slow: 0,
    growl: Math.random() * 6,
    detour: 0,
    detourT: 0,
  };
}

/** Free a group's geometries (materials are shared/cached). */
export function disposeGroup(g: THREE.Object3D): void {
  g.parent?.remove(g);
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) m.geometry.dispose();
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

export function makeBuilding(kind: BuildId): THREE.Group {
  const def = BUILDINGS[kind];
  const g = new THREE.Group();
  const wood = mats.wood;
  const metal = mats.metal;
  const green = mats.crop;
  const dirt = mats.dirt;
  const glow = mats.glow;

  if (kind === "hearth") {
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const st = add(g, new THREE.DodecahedronGeometry(0.22, 0), mats.rock, Math.cos(a) * 0.72, 0.14, Math.sin(a) * 0.72);
      st.scale.set(1.1, 0.7, 1);
    }
    for (let i = 0; i < 4; i++) {
      const log = add(g, new THREE.CylinderGeometry(0.08, 0.1, 1.0, 6), mats.bark, 0, 0.22, 0);
      log.rotation.set(Math.PI / 2 - 0.35, (i / 4) * Math.PI, 0);
    }
    const flame = new THREE.Group();
    flame.name = "flame";
    g.add(flame);
    const mk = (r: number, h: number, color: number, y: number, x = 0, z = 0) => {
      const m = new THREE.Mesh(
        new THREE.ConeGeometry(r, h, 7),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      m.position.set(x, y, z);
      flame.add(m);
      return m;
    };
    mk(0.26, 0.7, 0xff6a20, 0.5);
    mk(0.14, 0.55, 0xffb040, 0.48, 0.1, 0.05);
    mk(0.13, 0.5, 0xff8a30, 0.46, -0.1, -0.06);
    mk(0.08, 0.38, 0xffe6a0, 0.42);
    const coals = add(g, new THREE.CylinderGeometry(0.42, 0.48, 0.08, 10), new THREE.MeshBasicMaterial({ color: 0x9a3a10 }), 0, 0.06, 0);
    coals.castShadow = false;
    return g;
  }
  if (kind === "wall") {
    for (let i = -1; i <= 1; i++) {
      add(g, new THREE.CylinderGeometry(0.16, 0.2, def.h, 6), wood, i * 0.7, def.h / 2, 0);
    }
    add(g, new THREE.BoxGeometry(def.w, 0.12, 0.12), wood, 0, def.h - 0.2, 0);
    return g;
  }
  if (kind === "farm" || kind === "greenhouse") {
    add(g, new THREE.BoxGeometry(def.w, 0.18, def.d), dirt, 0, 0.09, 0);
    const crop = add(g, new THREE.BoxGeometry(def.w * 0.72, 0.5, def.d * 0.72), green, 0, 0.4, 0);
    crop.name = "crop";
    if (kind === "greenhouse") {
      add(g, new THREE.BoxGeometry(def.w, def.h, def.d), new THREE.MeshStandardMaterial({
        color: 0x88aa88,
        transparent: true,
        opacity: 0.22,
        roughness: 0.15,
      }), 0, def.h / 2, 0);
    }
    return g;
  }
  if (kind === "spikes") {
    for (let i = 0; i < 9; i++) {
      const sp = add(g, new THREE.ConeGeometry(0.08, 0.7, 5), mats.stock, ((i % 3) - 1) * 0.55, 0.35, (Math.floor(i / 3) - 1) * 0.55);
      sp.rotation.x = 0.15;
    }
    return g;
  }
  if (kind === "well") {
    add(g, new THREE.CylinderGeometry(0.85, 0.95, 0.9, 10), mats.concrete, 0, 0.45, 0);
    add(g, new THREE.TorusGeometry(0.75, 0.08, 6, 12), mats.wood, 0, 0.95, 0).rotation.x = Math.PI / 2;
    add(g, new THREE.CylinderGeometry(0.04, 0.04, 1.4, 6), wood, 0.7, 1.4, 0);
    return g;
  }
  if (kind === "turret") {
    add(g, new THREE.CylinderGeometry(0.45, 0.55, 0.5, 8), metal, 0, 0.25, 0);
    add(g, new THREE.BoxGeometry(0.5, 0.4, 0.5), mats.darkMetal, 0, 0.7, 0);
    const gun = add(g, new THREE.CylinderGeometry(0.06, 0.08, 1.2, 8), mats.gunMetal, 0, 0.85, -0.4);
    gun.rotation.x = Math.PI / 2;
    gun.name = "gun";
    return g;
  }
  if (kind === "radio") {
    add(g, new THREE.BoxGeometry(1.1, 0.8, 1.1), mats.darkMetal, 0, 0.4, 0);
    add(g, new THREE.CylinderGeometry(0.05, 0.08, 6.2, 6), metal, 0, 3.5, 0);
    add(g, new THREE.BoxGeometry(0.8, 0.05, 0.05), glow, 0, 6.4, 0);
    return g;
  }
  if (kind === "generator") {
    add(g, new THREE.BoxGeometry(def.w, 0.9, def.d), mats.rust, 0, 0.45, 0);
    add(g, new THREE.CylinderGeometry(0.25, 0.25, 0.4, 10), metal, 0.4, 1.05, 0);
    add(g, new THREE.BoxGeometry(0.3, 0.15, 0.3), glow, -0.5, 0.95, 0.4);
    return g;
  }
  if (kind === "bed") {
    add(g, new THREE.BoxGeometry(def.w, 0.22, def.d), wood, 0, 0.28, 0);
    add(g, new THREE.BoxGeometry(def.w * 0.9, 0.1, def.d * 0.85), clothMat(0x8a7a62), 0, 0.42, 0);
    add(g, new THREE.BoxGeometry(0.4, 0.12, 0.5), clothMat(0xd8c8b0), 0, 0.5, def.d * 0.28);
    return g;
  }

  const body = add(g, new THREE.BoxGeometry(def.w, def.h, def.d), kind === "clinic" ? mats.concrete : wood, 0, def.h / 2, 0);
  void body;
  add(g, new THREE.BoxGeometry(def.w + 0.5, 0.16, def.d + 0.5), mats.rust, 0, def.h + 0.05, 0);
  if (kind === "gate") {
    add(g, new THREE.BoxGeometry(def.w * 0.9, 0.14, 0.1), mats.metal, 0, def.h * 0.3, def.d / 2 + 0.03);
    add(g, new THREE.BoxGeometry(def.w * 0.9, 0.14, 0.1), mats.metal, 0, def.h * 0.75, def.d / 2 + 0.03);
    return g;
  }
  add(g, new THREE.BoxGeometry(0.18, def.h * 0.55, 0.08), mats.stock, 0, def.h * 0.38, def.d / 2 + 0.02);
  add(g, new THREE.BoxGeometry(0.35, 0.35, 0.04), mats.darkGlass, def.w * 0.22, def.h * 0.62, def.d / 2 + 0.03);
  add(g, new THREE.BoxGeometry(0.35, 0.35, 0.04), mats.darkGlass, -def.w * 0.22, def.h * 0.62, def.d / 2 + 0.03);
  if (kind === "tower") {
    add(g, new THREE.BoxGeometry(def.w + 0.5, 0.12, def.d + 0.5), wood, 0, def.h, 0);
    add(g, new THREE.BoxGeometry(0.08, 0.7, def.d + 0.5), wood, def.w / 2, def.h + 0.4, 0);
    add(g, new THREE.BoxGeometry(0.08, 0.7, def.d + 0.5), wood, -def.w / 2, def.h + 0.4, 0);
  }
  if (kind === "kitchen" || kind === "clinic") {
    add(g, new THREE.BoxGeometry(0.28, 0.1, 0.28), glow, 0, def.h - 0.15, 0);
  }
  return g;
}

export function makeVehicle(kind: "truck" | "sedan"): THREE.Group {
  const g = new THREE.Group();
  const bodyC = kind === "truck" ? mats.rust : new THREE.MeshStandardMaterial({ color: 0x4a5a62, roughness: 0.45, metalness: 0.35, map: mats.rust.map });
  const dark = mats.darkMetal;
  const L = kind === "truck" ? 5.2 : 4.3;
  add(g, new THREE.BoxGeometry(2.05, 0.72, L), bodyC, 0, 0.62, 0);
  add(g, new THREE.BoxGeometry(1.88, 0.62, 1.55), bodyC, 0, 1.22, kind === "truck" ? 1.15 : 0.55);
  add(g, new THREE.BoxGeometry(1.7, 0.42, 1.2), mats.darkGlass, 0, 1.28, kind === "truck" ? 1.15 : 0.55);
  add(g, new THREE.BoxGeometry(2.12, 0.08, L + 0.1), dark, 0, 0.28, 0);
  add(g, new THREE.BoxGeometry(0.18, 0.12, 0.12), mats.glow, 0.7, 0.7, L / 2 - 0.1);
  add(g, new THREE.BoxGeometry(0.18, 0.12, 0.12), mats.glow, -0.7, 0.7, L / 2 - 0.1);
  for (const [x, z] of [
    [0.88, 1.45],
    [-0.88, 1.45],
    [0.88, -1.55],
    [-0.88, -1.55],
  ]) {
    const w = add(g, new THREE.CylinderGeometry(0.4, 0.4, 0.28, 10), dark, x, 0.4, z);
    w.rotation.z = Math.PI / 2;
    add(g, new THREE.CylinderGeometry(0.22, 0.22, 0.3, 8), mats.metal, x, 0.4, z).rotation.z = Math.PI / 2;
  }
  if (kind === "truck") add(g, new THREE.BoxGeometry(1.95, 0.12, 2.4), mats.darkMetal, 0, 1.02, -1.1);
  return g;
}

export function makeWreck(): THREE.Group {
  const g = new THREE.Group();
  add(g, new THREE.BoxGeometry(1.8, 0.55, 3.6), mats.rust, 0, 0.45, 0).rotation.z = 0.12;
  add(g, new THREE.BoxGeometry(1.5, 0.4, 1.2), mats.rust, 0.1, 0.85, 0.6).rotation.y = 0.2;
  add(g, new THREE.BoxGeometry(1.4, 0.3, 1), mats.darkGlass, 0.1, 0.95, 0.55);
  const w = add(g, new THREE.CylinderGeometry(0.35, 0.35, 0.22, 8), mats.darkMetal, 0.9, 0.32, 1.1);
  w.rotation.z = Math.PI / 2;
  return g;
}

export function faceYaw(g: THREE.Group, yaw: number): void {
  g.rotation.y = yaw;
}

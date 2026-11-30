import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { LOCATIONS, MAP, mulberry32, type Aabb } from "./config";
import { makeWreck } from "./actors";
import { cloneRepeat, mats, tex } from "./mats";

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
}

export type VehicleSpot = {
  x: number;
  z: number;
  yaw: number;
  kind: "truck" | "sedan";
};

export type World = {
  group: THREE.Group;
  colliders: Aabb[];
  grid: ColliderGrid;
  loots: LootSpot[];
  spawnCrate: (x: number, z: number, label: string, special?: "drop" | "cache") => LootSpot;
  removeCrate: (l: LootSpot) => void;
  vehicles: VehicleSpot[];
  sun: THREE.DirectionalLight;
  hemi: THREE.HemisphereLight;
  ambient: THREE.AmbientLight;
  water: THREE.Mesh;
  dispose: () => void;
};

function hash2(x: number, z: number): number {
  const n = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function placed(w: number, h: number, d: number, x: number, y: number, z: number, ry = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Matrix4();
  m.makeRotationY(ry);
  m.setPosition(x, y + h / 2, z);
  g.applyMatrix4(m);
  return g;
}

function aabb(x: number, z: number, w: number, d: number, h: number, y0 = 0): Aabb {
  return {
    minx: x - w / 2,
    maxx: x + w / 2,
    minz: z - d / 2,
    maxz: z + d / 2,
    miny: y0,
    maxy: y0 + h,
  };
}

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

export function buildWorld(scene: THREE.Scene, seed: number): World {
  const rng = mulberry32(seed);
  const group = new THREE.Group();
  const colliders: Aabb[] = [];
  const loots: LootSpot[] = [];
  const vehicles: VehicleSpot[] = [];

  const grassMap = cloneRepeat(tex.grass, 48, 48);
  const matGrass = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: grassMap,
    roughness: 0.95,
    vertexColors: true,
  });
  const matWood = mats.wood.clone();
  matWood.map = cloneRepeat(tex.wood, 2, 2);
  const matBrick = mats.brick.clone();
  matBrick.map = cloneRepeat(tex.brick, 3, 2);
  const matConcrete = mats.concrete.clone();
  matConcrete.map = cloneRepeat(tex.concrete, 2, 2);
  const matRust = mats.rust;
  const matDark = mats.darkMetal;
  const matCrop = mats.crop;
  const matPine = mats.pine;
  const matRock = mats.rock;
  const matGlow = mats.glow;
  const matRoad = mats.asphalt.clone();
  matRoad.map = cloneRepeat(tex.asphalt, 8, 40);
  const matWater = new THREE.MeshStandardMaterial({
    color: 0x3a6a78,
    map: tex.water,
    roughness: 0.08,
    metalness: 0.45,
    transparent: true,
    opacity: 0.88,
  });

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(MAP * 2 + 40, MAP * 2 + 40, 56, 56), matGrass);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  const pos = ground.geometry.attributes.position!;
  const colors = new Float32Array(pos.count * 3);
  const col = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getY(i);
    const h = (hash2(x * 0.03, z * 0.03) - 0.5) * 1.8 + (hash2(x * 0.01, z * 0.01) - 0.5) * 3;
    pos.setZ(i, h);
    const river = Math.abs(z - Math.sin(x * 0.018) * 18 + 12) < 9;
    const roadish = Math.abs(x) < 6 || Math.abs(z) < 6 || Math.abs(x - z) < 5;
    if (river) col.set(0x5a7a58);
    else if (roadish) col.set(0x748058);
    else if (z < -140) col.set(0x7a8a68);
    else col.set(0x6a8a4a);
    col.offsetHSL(0, 0, (hash2(x, z) - 0.5) * 0.08);
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  ground.geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  ground.geometry.computeVertexNormals();
  group.add(ground);

  const water = new THREE.Mesh(new THREE.PlaneGeometry(70, 48), matWater);
  water.rotation.x = -Math.PI / 2;
  water.position.set(-152, 0.12, 12);
  group.add(water);

  const riverGeo = new THREE.PlaneGeometry(420, 11, 40, 1);
  const rp = riverGeo.attributes.position!;
  for (let i = 0; i < rp.count; i++) {
    const x = rp.getX(i);
    rp.setY(i, Math.sin(x * 0.018) * 18 - 12);
  }
  riverGeo.computeVertexNormals();
  const river = new THREE.Mesh(riverGeo, matWater);
  river.rotation.x = -Math.PI / 2;
  river.position.y = 0.1;
  group.add(river);

  const roadGeos: THREE.BufferGeometry[] = [];
  const addRoad = (w: number, d: number, x: number, z: number, ry = 0) => {
    roadGeos.push(placed(w, 0.06, d, x, 0.04, z, ry));
  };
  addRoad(9, 400, 0, 0);
  addRoad(400, 9, 0, 0);
  addRoad(8, 220, 60, -60, 0.4);
  addRoad(8, 180, -40, 80, -0.3);
  const roadMesh = new THREE.Mesh(mergeGeometries(roadGeos, false)!, matRoad);
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  const woodG: THREE.BufferGeometry[] = [];
  const brickG: THREE.BufferGeometry[] = [];
  const concG: THREE.BufferGeometry[] = [];
  const rustG: THREE.BufferGeometry[] = [];
  const darkG: THREE.BufferGeometry[] = [];
  const roofG: THREE.BufferGeometry[] = [];
  const winMats: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();

  const box = (
    dest: THREE.BufferGeometry[],
    x: number,
    z: number,
    w: number,
    d: number,
    h: number,
    colide = true,
  ) => {
    dest.push(placed(w, h, d, x, 0, z));
    if (colide) colliders.push(aabb(x, z, w, d, h));
    roofG.push(placed(w + 0.7, 0.22, d + 0.7, x, h, z));
    const faces: [number, number, number][] = [
      [x, z + d / 2 + 0.04, 0],
      [x, z - d / 2 - 0.04, Math.PI],
      [x + w / 2 + 0.04, z, Math.PI / 2],
      [x - w / 2 - 0.04, z, -Math.PI / 2],
    ];
    for (const [fx, fz, ry] of faces) {
      dummy.position.set(fx, h * 0.55, fz);
      dummy.rotation.set(0, ry, 0);
      dummy.scale.set(Math.min(w, d) * 0.22, h * 0.22, 1);
      dummy.updateMatrix();
      winMats.push(dummy.matrix.clone());
    }
  };

  const farmhouse = (cx: number, cz: number) => {
    box(woodG, cx, cz, 9, 7, 4.2);
    box(woodG, cx + 5.2, cz - 1, 4, 4, 3.2);
    darkG.push(placed(0.5, 1.4, 0.12, cx, 0, cz + 3.55));
    woodG.push(placed(0.4, 1.6, 0.4, cx + 3.2, 4.2, cz - 2.2));
  };
  farmhouse(0, -6);
  box(woodG, -7, 4, 3.2, 4.2, 2.6);
  box(woodG, 8, 5, 4, 3.2, 2.2);

  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 1.4 - 0.4;
    const r = 18 + (i % 3) * 1.2;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r + 2;
    woodG.push(placed(0.42, 2.6, 0.42, x, 0, z));
    colliders.push(aabb(x, z, 0.5, 0.5, 2.6));
  }

  const town = (ox: number, oz: number) => {
    const spots = [
      [0, 0, 12, 8, 7],
      [16, 4, 8, 10, 9],
      [-14, 6, 10, 7, 5],
      [4, -16, 14, 8, 6],
      [-18, -10, 8, 8, 8],
      [22, -12, 7, 9, 11],
      [-6, 18, 11, 6, 4],
    ];
    for (const [x, z, w, d, h] of spots) box(brickG, ox + x, oz + z, w, d, h);
  };
  town(118, 8);

  box(concG, 52, -128, 22, 14, 8);
  box(concG, 64, -122, 10, 10, 12);
  box(concG, 40, -136, 8, 8, 5);
  box(concG, 108, 98, 18, 12, 7);
  box(rustG, 118, 104, 8, 6, 4);
  box(concG, 98, 108, 10, 8, 5);
  box(concG, 158, -78, 16, 10, 4);
  box(darkG, 166, -72, 6, 8, 3);
  box(concG, 150, -88, 8, 6, 5);
  box(woodG, -78, 52, 8, 6, 3.2);
  box(woodG, -70, 58, 5, 5, 2.6);
  box(woodG, -42, 86, 6, 5, 2.8);
  box(woodG, -36, 90, 4, 4, 2.2);
  box(rustG, 168, 58, 9, 7, 3.4);
  box(darkG, 174, 64, 5, 5, 2.4);

  const mergeAdd = (geos: THREE.BufferGeometry[], mat: THREE.Material) => {
    if (!geos.length) return;
    const m = new THREE.Mesh(mergeGeometries(geos, false)!, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  };
  mergeAdd(woodG, matWood);
  mergeAdd(brickG, matBrick);
  mergeAdd(concG, matConcrete);
  mergeAdd(rustG, matRust);
  mergeAdd(darkG, matDark);
  mergeAdd(roofG, mats.rust);

  const winGeo = new THREE.PlaneGeometry(1, 1);
  const wins = new THREE.InstancedMesh(winGeo, mats.darkGlass, winMats.length);
  winMats.forEach((mx, i) => wins.setMatrixAt(i, mx));
  wins.instanceMatrix.needsUpdate = true;
  group.add(wins);

  const foliageA = new THREE.ConeGeometry(1.7, 3.2, 7);
  foliageA.translate(0, 4.2, 0);
  const foliageB = new THREE.ConeGeometry(1.25, 2.4, 7);
  foliageB.translate(0, 5.6, 0);
  const foliageC = new THREE.ConeGeometry(0.8, 1.6, 6);
  foliageC.translate(0, 6.8, 0);
  const treeGeo = mergeGeometries([foliageA, foliageB, foliageC], false)!;
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.28, 2.4, 6);
  trunkGeo.translate(0, 1.2, 0);
  const pine = new THREE.InstancedMesh(treeGeo, matPine, 200);
  const trunks = new THREE.InstancedMesh(trunkGeo, mats.bark, 200);
  pine.castShadow = true;
  trunks.castShadow = true;
  let ti = 0;
  for (let i = 0; i < 380 && ti < 200; i++) {
    const x = (rng() - 0.5) * MAP * 1.8;
    const z = (rng() - 0.5) * MAP * 1.8;
    if (Math.hypot(x, z) < 22) continue;
    if (Math.abs(x) < 8 || Math.abs(z) < 8) continue;
    dummy.position.set(x, 0, z);
    const s = 0.75 + rng() * 0.85;
    dummy.scale.set(s, s, s);
    dummy.rotation.set(0, rng() * 6, 0);
    dummy.updateMatrix();
    pine.setMatrixAt(ti, dummy.matrix);
    trunks.setMatrixAt(ti, dummy.matrix);
    if (s > 1.15) colliders.push(aabb(x, z, 0.8, 0.8, 4));
    ti++;
  }
  pine.count = ti;
  trunks.count = ti;
  group.add(pine, trunks);

  const rockGeo = new THREE.DodecahedronGeometry(0.75, 0);
  const rocks = new THREE.InstancedMesh(rockGeo, matRock, 70);
  rocks.castShadow = true;
  for (let i = 0; i < 70; i++) {
    dummy.position.set((rng() - 0.5) * 380, 0.25, (rng() - 0.5) * 380);
    dummy.scale.set(0.7 + rng(), 0.45 + rng() * 0.7, 0.7 + rng());
    dummy.rotation.set(rng(), rng(), rng());
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
  }
  group.add(rocks);

  const cropGeo = new THREE.ConeGeometry(0.12, 0.8, 5);
  const crops = new THREE.InstancedMesh(cropGeo, matCrop, 80);
  let ci = 0;
  for (let gx = -4; gx <= 4; gx++) {
    for (let gz = 2; gz <= 8; gz++) {
      if (ci >= 80) break;
      dummy.position.set(gx * 1.1 - 8, 0.4, gz * 1.1);
      dummy.scale.set(1, 0.7 + rng() * 0.9, 1);
      dummy.rotation.set(0, rng(), 0);
      dummy.updateMatrix();
      crops.setMatrixAt(ci++, dummy.matrix);
    }
  }
  crops.count = ci;
  group.add(crops);

  const wreckAt = (x: number, z: number, ry: number) => {
    const w = makeWreck();
    w.position.set(x, 0, z);
    w.rotation.y = ry;
    group.add(w);
    colliders.push(aabb(x, z, 2.2, 4.2, 1.4));
  };
  wreckAt(6, 24, 0.2);
  wreckAt(14, 110, 1.4);
  wreckAt(110, 16, -0.4);
  wreckAt(-12, 96, 0.1);
  wreckAt(160, -70, 0.5);

  vehicles.push({ x: 9, z: 13, yaw: 0.9, kind: "truck" });
  vehicles.push({ x: 124, z: 22, yaw: -0.8, kind: "sedan" });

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
  });
  const dropMat = new THREE.MeshStandardMaterial({ color: 0x5a6a48, roughness: 0.7 });
  const makeCrate = (x: number, z: number, label: string, special?: "drop" | "cache") => {
    const mesh = new THREE.Group();
    const body = new THREE.Mesh(crateGeo, special ? dropMat : matWood);
    body.position.y = 0.36;
    body.castShadow = true;
    mesh.add(body);
    const latch = new THREE.Mesh(latchGeo, mats.metal);
    latch.position.y = 0.72;
    mesh.add(latch);
    mesh.position.set(x, 0, z);
    mesh.rotation.y = hash2(x, z) * 6;
    group.add(mesh);
    const spot: LootSpot = { x, z, taken: false, label, mesh, special };
    if (special) {
      body.scale.setScalar(1.4);
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(x, 0, z);
      group.add(beacon);
      spot.beacon = beacon;
    }
    return spot;
  };
  const addLoot = (x: number, z: number, label: string) => {
    loots.push(makeCrate(x, z, label));
  };
  addLoot(3.2, -3.4, "kitchen scraps");
  addLoot(-8, 6, "toolbox");
  addLoot(110, 4, "shop shelves");
  addLoot(122, -6, "pharmacy drawer");
  addLoot(48, -124, "med cart");
  addLoot(58, -132, "locked fridge");
  addLoot(104, 94, "parts crate");
  addLoot(154, -82, "ammo can");
  addLoot(162, -74, "fuel drum");
  addLoot(-150, 8, "fishing hut");
  addLoot(-74, 48, "barn loft");
  addLoot(-40, 84, "trader stash");
  addLoot(8, 112, "glove box");
  addLoot(-90, -70, "hunter camp");
  addLoot(4, -172, "lookout pack");
  addLoot(12, -168, "quarry rubble");
  addLoot(-4, -180, "quarry rubble");
  addLoot(128, 14, "diner shelves");
  addLoot(104, 18, "collapsed wall rubble");
  addLoot(112, 104, "garage bench");
  addLoot(60, -118, "ward lockers");
  addLoot(164, -86, "armory shelf");
  addLoot(-100, -66, "timber pile");
  addLoot(-82, 58, "farm pump");
  addLoot(172, 52, "raider stash");
  addLoot(-6, 104, "trunk of a wreck");

  for (const [x, z] of [
    [6, 6],
    [-6, 8],
    [10, -4],
  ] as [number, number][]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.4, 6), matDark);
    pole.position.set(x, 1.7, z);
    pole.castShadow = true;
    group.add(pole);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.4), matGlow);
    head.position.set(x, 3.45, z);
    group.add(head);
    const pl = new THREE.PointLight(0xffc07a, 5.2, 18, 1.15);
    pl.position.set(x, 3.2, z);
    group.add(pl);
  }

  const hemi = new THREE.HemisphereLight(0xc8d8f0, 0x4a4030, 1.2);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xc4d0c0, 0.85);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.1);
  sun.position.set(40, 70, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 90;
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 28;
  sun.shadow.camera.bottom = -28;
  sun.shadow.bias = -0.0008;
  scene.add(sun);
  scene.add(sun.target);
  scene.fog = new THREE.Fog(0x8aa0a8, 42, 200);
  scene.background = new THREE.Color(0x8aa0a8);
  scene.add(group);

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
    sun,
    hemi,
    ambient,
    water,
    dispose: () => {
      scene.remove(group, hemi, ambient, sun, sun.target);
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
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
    if (b.maxy < 0.4) continue;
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

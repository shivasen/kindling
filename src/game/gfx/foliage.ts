import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Aabb } from "../config";
import { matVC } from "../mats";
import { atmo } from "./atmosphere";
import { GLSL_NOISE } from "./glsl";
import { GLSL_TERRAIN_HEIGHT, WATER_LEVEL, computeHeight, type Terrain } from "./terrain";
import type { TexGen } from "./texgen";

/**
 * Vegetation: instanced trees in culled chunks with near/far LOD, and a GPU grass field
 * that follows the camera. Wind comes from the shared atmosphere buffer.
 */

type TreeKind = "pine" | "oak" | "dead" | "bush";
type Inst = { x: number; y: number; z: number; s: number; r: number; kind: TreeKind };

function rand(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function colorize(g: THREE.BufferGeometry, fn: (x: number, y: number, z: number) => number, tint: THREE.Color): THREE.BufferGeometry {
  const p = g.attributes.position as THREE.BufferAttribute;
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const k = fn(p.getX(i), p.getY(i), p.getZ(i));
    c[i * 3] = tint.r * k;
    c[i * 3 + 1] = tint.g * k;
    c[i * 3 + 2] = tint.b * k;
  }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  return g;
}

function clean(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const ng = g.index ? g.toNonIndexed() : g;
  for (const n of Object.keys(ng.attributes)) if (!["position", "normal", "uv", "color"].includes(n)) ng.deleteAttribute(n);
  return ng;
}

function jitter(g: THREE.BufferGeometry, amt: number, seed: number, droop = 0): void {
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const a = Math.atan2(z, x);
    const r = Math.hypot(x, z);
    const n = Math.sin(a * 7 + seed) * 0.5 + Math.sin(a * 13 + seed * 2.3) * 0.3 + Math.sin(a * 23 + y * 3 + seed) * 0.2;
    const k = 1 + n * amt;
    p.setXYZ(i, x * k, y - droop * r * r, z * k);
  }
  g.computeVertexNormals();
}

function pineCrown(lod: 0 | 1): THREE.BufferGeometry {
  const layers = lod === 0 ? 7 : 3;
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const r = 2.1 * (1 - t * 0.82) + 0.25;
    const h = (lod === 0 ? 1.9 : 3.2) * (1 - t * 0.35);
    const y = 2.0 + t * 5.6;
    const g = new THREE.ConeGeometry(r, h, lod === 0 ? 14 : 8, lod === 0 ? 3 : 1, true);
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * Math.max(2, r * 6), uv.getY(k) * Math.max(1, h * 1.6));
    if (lod === 0) jitter(g, 0.22, i * 3.7, 0.06);
    g.translate(0, y + h / 2, 0);
    parts.push(clean(g));
  }
  const top = new THREE.ConeGeometry(0.35, 1.2, 6, 1);
  top.translate(0, 8.1, 0);
  parts.push(clean(top));
  const g = mergeGeometries(parts, false)!;
  return colorize(g, (x, y, z) => 0.55 + 0.45 * Math.min(1, Math.hypot(x, z) / 1.6) * (0.6 + y / 20), new THREE.Color(1, 1, 1));
}

function trunk(h: number, r: number, lod: 0 | 1): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(r * 0.45, r, h, lod === 0 ? 8 : 5, 1);
  g.translate(0, h / 2 - 0.2, 0);
  return colorize(clean(g), (_x, y) => 0.6 + Math.min(0.4, y / 6), new THREE.Color(1, 1, 1));
}

/** Recursive branch skeleton for broadleaf and dead trees. */
function branches(depth: number, dead: boolean, seed: number): { wood: THREE.BufferGeometry; tips: THREE.Vector3[] } {
  const rnd = rand(seed);
  const parts: THREE.BufferGeometry[] = [];
  const tips: THREE.Vector3[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const grow = (from: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, d: number) => {
    const to = from.clone().addScaledVector(dir, len);
    const g = new THREE.CylinderGeometry(rad * 0.62, rad, len, d > 1 ? 7 : 5, 1);
    g.translate(0, len / 2, 0);
    const q = new THREE.Quaternion().setFromUnitVectors(up, dir);
    g.applyQuaternion(q);
    g.translate(from.x, from.y, from.z);
    parts.push(clean(g));
    if (d <= 0) {
      tips.push(to);
      return;
    }
    const n = d === depth ? 3 + Math.floor(rnd() * 2) : 2 + Math.floor(rnd() * 2);
    for (let i = 0; i < n; i++) {
      const nd = dir.clone();
      const axis = new THREE.Vector3(rnd() - 0.5, 0, rnd() - 0.5).normalize();
      nd.applyAxisAngle(axis, 0.45 + rnd() * (dead ? 0.7 : 0.55));
      nd.applyAxisAngle(up, (i / n) * Math.PI * 2 + rnd());
      nd.normalize();
      grow(to, nd, len * (0.58 + rnd() * 0.2), rad * 0.6, d - 1);
    }
  };
  grow(new THREE.Vector3(0, -0.2, 0), new THREE.Vector3(0.04, 1, 0.02).normalize(), dead ? 3.6 : 3.0, dead ? 0.3 : 0.36, depth);
  const wood = colorize(mergeGeometries(parts, false)!, (_x, y) => 0.65 + Math.min(0.35, y / 10), new THREE.Color(dead ? 0.85 : 1, dead ? 0.82 : 1, dead ? 0.8 : 1));
  return { wood, tips };
}

function leafBlobs(tips: THREE.Vector3[], size: number, lod: 0 | 1, seed: number): THREE.BufferGeometry {
  const rnd = rand(seed);
  const parts: THREE.BufferGeometry[] = [];
  const pick = lod === 0 ? tips : tips.filter((_, i) => i % 3 === 0);
  for (const t of pick) {
    const g = new THREE.IcosahedronGeometry(size * (0.75 + rnd() * 0.5) * (lod === 0 ? 1 : 1.5), lod === 0 ? 2 : 0);
    // Leaf texture at real leaf scale (~10 cm), not one tile per blob.
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * size * 5, uv.getY(i) * size * 3);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const k = 1 + (rnd() - 0.5) * 0.35;
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.8, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    g.translate(t.x, t.y + size * 0.2, t.z);
    parts.push(clean(g));
  }
  const g = mergeGeometries(parts, false)!;
  return colorize(g, (x, y, z) => 0.5 + 0.5 * Math.min(1, (y - 2.5) / 5) * 0.6 + Math.min(0.3, Math.hypot(x, z) / 10), new THREE.Color(1, 1, 1));
}

type Geo = { wood: THREE.BufferGeometry; leaf: THREE.BufferGeometry | null };

function treeGeos(): Record<TreeKind, [Geo, Geo]> {
  const oak = branches(3, false, 7);
  const dead = branches(3, true, 13);
  const bushTips = [0, 1, 2, 3, 4].map((i) => new THREE.Vector3(Math.cos(i * 1.3) * 0.5, 0.4 + (i % 2) * 0.3, Math.sin(i * 1.3) * 0.5));
  return {
    pine: [
      { wood: trunk(3.2, 0.32, 0), leaf: pineCrown(0) },
      { wood: trunk(3.2, 0.32, 1), leaf: pineCrown(1) },
    ],
    oak: [
      { wood: oak.wood, leaf: leafBlobs(oak.tips, 1.5, 0, 3) },
      { wood: trunk(3.8, 0.36, 1), leaf: leafBlobs(oak.tips, 1.5, 1, 3) },
    ],
    dead: [
      { wood: dead.wood, leaf: null },
      { wood: dead.wood, leaf: null },
    ],
    bush: [
      { wood: new THREE.BufferGeometry(), leaf: leafBlobs(bushTips, 0.75, 0, 11) },
      { wood: new THREE.BufferGeometry(), leaf: leafBlobs(bushTips, 0.75, 1, 11) },
    ],
  };
}

/** Material with wind sway applied in the vertex shader (per-instance phase). */
function windMat(base: THREE.MeshStandardMaterial, stiffness: number, flutter: number, key: string): THREE.MeshStandardMaterial {
  const prev = base.onBeforeCompile;
  const prevKey = base.customProgramCacheKey.bind(base);
  base.onBeforeCompile = (shader, r) => {
    prev?.call(base, shader, r);
    shader.uniforms.uWind = { value: atmo.wind };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nuniform vec4 uWind;")
      .replace(
        "#include <begin_vertex>",
        /* glsl */ `#include <begin_vertex>
#ifdef USE_INSTANCING
  vec3 iPos = instanceMatrix[3].xyz;
  mat3 kWim = mat3(instanceMatrix);
  vec3 wObj = transpose(kWim) * vec3(uWind.x, 0.0, uWind.y) / max(dot(kWim[0], kWim[0]), 1e-4);
#else
  vec3 iPos = vec3(0.0);
  vec3 wObj = vec3(uWind.x, 0.0, uWind.y);
#endif
  float hgt = max(transformed.y, 0.0);
  float ph = iPos.x * 0.13 + iPos.z * 0.11;
  float sway = sin(uWind.w * 1.1 + ph) * 0.6 + sin(uWind.w * 2.3 + ph * 2.7) * 0.3;
  float bend = uWind.z * ${stiffness.toFixed(4)} * hgt * hgt;
  transformed.xz += wObj.xz * (sway + 0.7) * bend;
  transformed += vec3(sin(uWind.w * 7.0 + position.x * 5.0 + ph * 9.0), 0.0, cos(uWind.w * 6.1 + position.z * 5.0 + ph * 7.0))
    * ${flutter.toFixed(4)} * uWind.z * smoothstep(1.0, 3.0, hgt);
`,
      );
  };
  base.customProgramCacheKey = () => `${prevKey()}|wind${key}`;
  return base;
}

const GRASS_VERT_PARS = /* glsl */ `
uniform vec4 uWind;
uniform vec3 uCam;
uniform vec3 uPush;
uniform float uCell;
uniform float uGrid;
uniform float uRadius;
uniform sampler2D tCtrl;
uniform vec4 uCtrlBox;
uniform sampler2D tGrassA;
attribute float aT;
varying vec3 vGrassCol;
${GLSL_TERRAIN_HEIGHT}
${GLSL_NOISE}
`;

const GRASS_BEGIN = /* glsl */ `
  float gid = float(gl_InstanceID);
  vec2 cellIdx = vec2(mod(gid, uGrid), floor(gid / uGrid)) - uGrid * 0.5;
  vec2 baseCell = floor(uCam.xz / uCell);
  vec2 wcell = baseCell + cellIdx;
  vec2 rnd = kHash22(wcell);
  vec2 wp = (wcell + rnd) * uCell;
  float dist = length(wp - uCam.xz);
  vec4 ctrl = texture2D(tCtrl, (wp - uCtrlBox.xy) * uCtrlBox.z);
  float h0 = terrainH(wp);
  float keep = (1.0 - smoothstep(0.25, 0.55, ctrl.r)) * (1.0 - smoothstep(0.3, 0.6, ctrl.b)) * (1.0 - smoothstep(0.2, 0.5, ctrl.a))
             * (1.0 - smoothstep(0.35, 0.7, ctrl.g))
             * step(${(WATER_LEVEL + 0.25).toFixed(2)}, h0);
  float patchN = kValueNoise(wp * 0.11);
  keep *= smoothstep(0.3, 0.55, patchN + 0.15);
  float fade = 1.0 - smoothstep(uRadius * 0.6, uRadius, dist);
  float s = keep * fade * (0.65 + rnd.x * 0.7) * (0.7 + patchN * 0.6);
  float ang = rnd.y * 6.2831853;
  float ca = cos(ang);
  float sa = sin(ang);
  vec3 p = position;
  p = vec3(ca * p.x - sa * p.z, p.y, sa * p.x + ca * p.z);
  p *= vec3(1.0, s, 1.0);
  p.xz *= step(0.001, s);
  // Wind: gusts travel across the field.
  float gust = kValueNoise(wp * 0.05 - uWind.xy * uWind.w * 0.6) * 1.4;
  float w = (sin(uWind.w * 2.2 + dot(wp, vec2(0.21, 0.17))) * 0.35 + gust) * uWind.z;
  float t2 = aT * aT;
  p.xz += uWind.xy * w * t2 * 0.55 * s;
  // Part around whoever is walking through.
  vec2 dp = wp - uPush.xz;
  float pd = length(dp);
  p.xz += (dp / max(pd, 0.001)) * (1.0 - smoothstep(0.2, 1.4, pd)) * t2 * 0.6 * s;
  p.y -= (1.0 - smoothstep(0.2, 1.4, pd)) * t2 * 0.25 * s;
  vec3 transformed = vec3(wp.x, h0 - 0.03, wp.y) + p;
  vec3 gtex = texture2D(tGrassA, wp / 3.2).rgb;
  vec3 tip = mix(gtex * 2.1, vec3(0.42, 0.4, 0.18), 0.2 + rnd.x * 0.25);
  vGrassCol = mix(gtex * 0.95, tip, aT) * (0.9 + patchN * 0.25);
`;

export class Foliage {
  readonly group = new THREE.Group();
  readonly colliders: Aabb[] = [];
  private chunks: { center: THREE.Vector3; radius: number; near: THREE.InstancedMesh[]; far: THREE.InstancedMesh[] }[] = [];
  private grass: THREE.Mesh | null = null;
  private grassMat: THREE.MeshStandardMaterial | null = null;
  private grassU: Record<string, THREE.IUniform> | null = null;
  private frustum = new THREE.Frustum();
  private pm = new THREE.Matrix4();
  private sphere = new THREE.Sphere();
  private density: number;
  private gen: TexGen;

  constructor(
    private terrain: Terrain,
    gen: TexGen,
    seed: number,
    density: 0 | 1 | 2 | 3,
    blocked: (x: number, z: number) => boolean,
  ) {
    this.density = density;
    this.gen = gen;
    const rnd = rand(seed ^ 0x51ed27);
    const insts: Inst[] = [];
    const scale = [0.55, 0.75, 1, 1.25][density]!;
    const tries = Math.round(5200 * scale);
    for (let i = 0; i < tries; i++) {
      const x = (rnd() - 0.5) * 640;
      const z = (rnd() - 0.5) * 640;
      const inside = Math.abs(x) < 222 && Math.abs(z) < 222;
      const [dirt, forest, mud, rock] = inside ? terrain.ctrlAt(x, z) : [0, 0.8, 0, 0];
      let p = 0.05 + forest * 0.85;
      if (!inside) p = 0.55;
      if (rnd() > p) continue;
      if (dirt > 0.35 || mud > 0.3 || rock > 0.6) continue;
      const y = terrain.heightAt(x, z);
      if (inside && (y < WATER_LEVEL + 0.4 || blocked(x, z))) continue;
      const r = rnd();
      const kind: TreeKind = forest > 0.5 ? (r < 0.78 ? "pine" : r < 0.9 ? "dead" : "oak") : r < 0.42 ? "pine" : r < 0.62 ? "oak" : r < 0.8 ? "bush" : "dead";
      const s = kind === "bush" ? 0.7 + rnd() * 0.7 : 0.75 + rnd() * 0.75;
      insts.push({ x, y: inside ? y : computeHeight(x, z) - 0.6, z, s, r: rnd() * Math.PI * 2, kind });
      if (inside && kind !== "bush" && s > 1.05) {
        const tr = 0.32 * s;
        this.colliders.push({ minx: x - tr, maxx: x + tr, minz: z - tr, maxz: z + tr, miny: y, maxy: y + 4 });
      }
    }
    // Hedgerows of bushes along field edges.
    for (let i = 0; i < 260 * scale; i++) {
      const x = (rnd() - 0.5) * 420;
      const z = (rnd() - 0.5) * 420;
      const [dirt, forest, mud] = terrain.ctrlAt(x, z);
      if (dirt > 0.3 || mud > 0.3 || forest > 0.4) continue;
      const y = terrain.heightAt(x, z);
      if (y < WATER_LEVEL + 0.4 || blocked(x, z)) continue;
      insts.push({ x, y, z, s: 0.6 + rnd() * 0.8, r: rnd() * 6.28, kind: "bush" });
    }
    this.buildChunks(insts, gen);
    if (density > 0) this.buildGrass(gen, density);
  }

  private buildChunks(insts: Inst[], gen: TexGen): void {
    void gen;
    const geos = treeGeos();
    const bark = windMat(matVC("bark").clone() as THREE.MeshStandardMaterial, 0.0025, 0, "bark");
    copyPatch(matVC("bark"), bark);
    const pine = matVC("pine");
    pine.alphaTest = 0.42;
    pine.side = THREE.DoubleSide;
    windMat(pine, 0.0025, 0.02, "pine");
    const leaf = matVC("leaf");
    leaf.alphaTest = 0.45;
    leaf.side = THREE.DoubleSide;
    windMat(leaf, 0.0025, 0.04, "leaf");
    const C = 80;
    const map = new Map<string, Inst[]>();
    for (const t of insts) {
      const key = `${Math.floor(t.x / C)},${Math.floor(t.z / C)}`;
      let a = map.get(key);
      if (!a) map.set(key, (a = []));
      a.push(t);
    }
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    for (const [key, list] of map) {
      const [cx, cz] = key.split(",").map(Number) as [number, number];
      const center = new THREE.Vector3((cx + 0.5) * C, 0, (cz + 0.5) * C);
      let ymax = 0;
      for (const t of list) ymax = Math.max(ymax, t.y + 12 * t.s);
      center.y = ymax / 2;
      const chunk = { center, radius: C * 0.75 + ymax, near: [] as THREE.InstancedMesh[], far: [] as THREE.InstancedMesh[] };
      for (const kind of ["pine", "oak", "dead", "bush"] as TreeKind[]) {
        const sub = list.filter((t) => t.kind === kind);
        if (!sub.length) continue;
        for (const lod of [0, 1] as const) {
          const g = geos[kind][lod];
          const parts: [THREE.BufferGeometry, THREE.Material][] = [];
          if (g.wood.attributes.position) parts.push([g.wood, bark]);
          if (g.leaf) parts.push([g.leaf, kind === "pine" ? pine : leaf]);
          for (const [geo, mat] of parts) {
            const im = new THREE.InstancedMesh(geo, mat, sub.length);
            sub.forEach((t, i) => {
              dummy.position.set(t.x, t.y, t.z);
              dummy.rotation.set(0, t.r, 0);
              dummy.scale.setScalar(t.s);
              dummy.updateMatrix();
              im.setMatrixAt(i, dummy.matrix);
              const v = 0.8 + ((Math.sin(t.x * 3.1 + t.z * 1.7) + 1) / 2) * 0.4;
              tint.setRGB(v * (kind === "oak" ? 1.08 : 1), v, v * (kind === "oak" ? 0.85 : 1));
              im.setColorAt(i, tint);
            });
            im.instanceMatrix.needsUpdate = true;
            if (im.instanceColor) im.instanceColor.needsUpdate = true;
            im.castShadow = lod === 0;
            im.receiveShadow = true;
            im.frustumCulled = false;
            im.visible = false;
            this.group.add(im);
            (lod === 0 ? chunk.near : chunk.far).push(im);
          }
        }
      }
      this.chunks.push(chunk);
    }
  }

  private buildGrass(gen: TexGen, density: number): void {
    // One clump: five tapered blades, three segments each.
    const pos: number[] = [];
    const ts: number[] = [];
    const nor: number[] = [];
    const idx: number[] = [];
    const blades = 5;
    for (let b = 0; b < blades; b++) {
      const a = (b / blades) * Math.PI * 2 + b * 0.7;
      const ox = Math.cos(a) * 0.12 * (b % 2 ? 1 : 0.4);
      const oz = Math.sin(a) * 0.12 * (b % 2 ? 1 : 0.4);
      const h = 0.3 + (b % 3) * 0.09;
      const lean = 0.12 + (b % 2) * 0.08;
      const fa = a + 1.3;
      const base = pos.length / 3;
      const seg = 3;
      for (let i = 0; i <= seg; i++) {
        const t = i / seg;
        const wdt = 0.045 * (1 - t * 0.9);
        const cx = ox + Math.cos(a) * lean * t * t;
        const cz = oz + Math.sin(a) * lean * t * t;
        const y = h * t;
        pos.push(cx - Math.cos(fa) * wdt, y, cz - Math.sin(fa) * wdt, cx + Math.cos(fa) * wdt, y, cz + Math.sin(fa) * wdt);
        ts.push(t, t);
        nor.push(Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3, Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3);
        if (i < seg) {
          const k = base + i * 2;
          idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
        }
      }
    }
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute("aT", new THREE.Float32BufferAttribute(ts, 1));
    g.setIndex(idx);
    // Clump grid per density: ~150k / 330k / 770k blade triangles around the camera.
    const grid = [0, 70, 105, 160][density]!;
    const radius = [0, 18, 26, 36][density]!;
    g.instanceCount = grid * grid;
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0, side: THREE.DoubleSide });
    const grassSet = gen.get("grass");
    const u = {
      uWind: { value: atmo.wind },
      uCam: { value: new THREE.Vector3() },
      uPush: { value: new THREE.Vector3(9999, 0, 9999) },
      uCell: { value: (radius * 2) / grid },
      uGrid: { value: grid },
      uRadius: { value: radius },
      tCtrl: { value: this.terrain.ctrlTex },
      uCtrlBox: { value: this.terrain.box },
      tHeight: { value: this.terrain.heightTex },
      uTerrBox: { value: this.terrain.box },
      tGrassA: { value: grassSet.map },
    };
    this.grassU = u;
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, u);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\n${GRASS_VERT_PARS}`)
        .replace("#include <begin_vertex>", GRASS_BEGIN)
        .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0.0, 1.0, 0.0);");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vGrassCol;")
        .replace("#include <map_fragment>", "diffuseColor.rgb *= vGrassCol;")
        // Both faces of a blade take light like the ground beneath them (no back-face darkening).
        .replace("#include <normal_fragment_maps>", "normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);");
    };
    mat.customProgramCacheKey = () => "kd-grass";
    this.grassMat = mat;
    this.grass = new THREE.Mesh(g, mat);
    this.grass.frustumCulled = false;
    this.grass.receiveShadow = true;
    this.grass.castShadow = false;
    this.group.add(this.grass);
  }

  /** Change grass density live (trees keep their placement). */
  setGrass(density: 0 | 1 | 2 | 3): void {
    if (density === this.density) return;
    this.density = density;
    if (this.grass) {
      this.group.remove(this.grass);
      this.grass.geometry.dispose();
      this.grassMat?.dispose();
      this.grass = null;
      this.grassMat = null;
      this.grassU = null;
    }
    if (density > 0) this.buildGrass(this.gen, density);
  }

  /** Per frame: chunk culling + LOD, grass follows the camera. */
  update(cam: THREE.Camera, push: THREE.Vector3): void {
    this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.pm);
    const cp = cam.position;
    const nearD = [0, 70, 105, 140][this.density] ?? 105;
    for (const c of this.chunks) {
      this.sphere.set(c.center, c.radius);
      const vis = this.frustum.intersectsSphere(this.sphere);
      const d = Math.hypot(c.center.x - cp.x, c.center.z - cp.z);
      const near = d < nearD;
      const tooFar = d > 520;
      for (const m of c.near) m.visible = vis && near;
      for (const m of c.far) m.visible = vis && !near && !tooFar;
    }
    if (this.grassU) {
      (this.grassU.uCam!.value as THREE.Vector3).copy(cp);
      (this.grassU.uPush!.value as THREE.Vector3).copy(push);
    }
  }

  dispose(): void {
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) m.geometry.dispose();
    });
    this.grassMat?.dispose();
    this.group.parent?.remove(this.group);
  }
}

function copyPatch(src: THREE.MeshStandardMaterial, dst: THREE.MeshStandardMaterial): void {
  // clone() drops onBeforeCompile; carry the PBR patch over beneath the wind patch.
  const wind = dst.onBeforeCompile;
  const windKey = dst.customProgramCacheKey.bind(dst);
  const srcCompile = src.onBeforeCompile;
  dst.onBeforeCompile = (shader, r) => {
    srcCompile.call(src, shader, r);
    wind.call(dst, shader, r);
  };
  dst.customProgramCacheKey = () => `${src.customProgramCacheKey()}|${windKey()}`;
}

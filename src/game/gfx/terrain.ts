import * as THREE from "three";
import { GLSL_NOISE } from "./glsl";
import type { TexGen } from "./texgen";

/**
 * Heightfield terrain.
 *
 * One continuous grid: 256 uniform cells (1.84 m) across the playable valley, then cells that
 * grow geometrically out to 1.4 km so the ground runs on to the mountain ring with no seams.
 * `heightAt` interpolates the exact triangles the GPU draws, so feet land on the visible
 * surface. Roads, the homestead and every settlement are flattened; the river and lake are
 * carved; Ash Ridge rises to the south.
 */

export const T_SIZE = 470;
export const T_SEG = 256;
const T_CELL = T_SIZE / T_SEG;
const T_HALF = T_SIZE / 2;
const FAR_CELLS = 26;
const FAR_EXTENT = 1450;
export const WATER_LEVEL = -0.32;
export const LAKE = { x: -152, z: 12, rx: 36, rz: 25 };

export type RoadSeg = { ax: number; az: number; bx: number; bz: number; hw: number };

function roadFrom(cx: number, cz: number, ry: number, len: number, w: number): RoadSeg {
  const dx = Math.sin(ry) * len * 0.5;
  const dz = Math.cos(ry) * len * 0.5;
  return { ax: cx - dx, az: cz - dz, bx: cx + dx, bz: cz + dz, hw: w / 2 };
}

export const ROADS: RoadSeg[] = [
  roadFrom(0, 0, 0, 420, 9),
  roadFrom(0, 0, Math.PI / 2, 420, 9),
  roadFrom(60, -60, 0.4, 220, 8),
  roadFrom(-40, 80, -0.3, 180, 8),
];

/** Flattened building lots: x, z, inner radius (fully flat), outer radius (blend). */
const LOTS: [number, number, number, number][] = [
  [0, 2.5, 42, 60],
  [118, 8, 36, 52],
  [52, -128, 26, 40],
  [108, 98, 24, 36],
  [158, -78, 24, 36],
  [-78, 52, 16, 26],
  [-42, 86, 12, 22],
  [168, 58, 15, 25],
  [-150, 8, 6, 12],
  [-95, -70, 10, 20],
  [8, 108, 10, 18],
];

/** River centreline. It bends south around Milltown rather than through it. */
export function riverZ(x: number): number {
  const t = (x - 126) / 30;
  return 12 - 18 * Math.sin(x * 0.018) - 22 * Math.exp(-t * t);
}

export function segDist(px: number, pz: number, s: RoadSeg): number {
  const vx = s.bx - s.ax;
  const vz = s.bz - s.az;
  const t = Math.max(0, Math.min(1, ((px - s.ax) * vx + (pz - s.az) * vz) / (vx * vx + vz * vz)));
  return Math.hypot(px - (s.ax + vx * t), pz - (s.az + vz * t));
}

export function roadDist(x: number, z: number): number {
  let d = 1e9;
  for (const r of ROADS) d = Math.min(d, segDist(x, z, r) - r.hw);
  return d;
}

function smooth(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function hash2(ix: number, iz: number): number {
  let h = (ix * 374761393 + iz * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function vnoise(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm(x: number, z: number, oct: number): number {
  let s = 0;
  let a = 0.5;
  let n = 0;
  for (let i = 0; i < oct; i++) {
    s += vnoise(x, z) * a;
    n += a;
    const nx = x * 1.6 + z * 1.2 + 17.3;
    z = -x * 1.2 + z * 1.6 + 5.1;
    x = nx;
    a *= 0.5;
  }
  return s / n;
}

function rawHeight(x: number, z: number): number {
  let h = (fbm(x * 0.011, z * 0.011, 5) - 0.45) * 9 + 1.3;
  h += (fbm(x * 0.045 + 40, z * 0.045, 3) - 0.5) * 1.6;
  // Ash Ridge along the south.
  const ridge = smooth(-118, -178, z);
  h += ridge * (8 + fbm(x * 0.02, z * 0.02 + 9, 4) * 10);
  // The valley walls rise beyond the playable square.
  const edge = Math.max(Math.abs(x), Math.abs(z));
  h += smooth(175, 260, edge) * 16;
  const r = Math.hypot(x, z);
  h += smooth(300, 1100, r) * (70 + fbm(x * 0.004, z * 0.004, 4) * 120);
  return h;
}

/** Final terrain height at a world position (before triangulation). */
export function computeHeight(x: number, z: number): number {
  let h = rawHeight(x, z);
  // Building lots.
  for (const [lx, lz, r0, r1] of LOTS) {
    const d = Math.hypot(x - lx, z - lz);
    if (d < r1) {
      const target = lz < -150 ? rawHeight(lx, lz) : 0;
      h = h + (target - h) * (1 - smooth(r0, r1, d));
    }
  }
  // Ridge lookout keeps its height but becomes a level platform.
  {
    const d = Math.hypot(x - 6, z + 174);
    if (d < 26) h = h + (rawHeight(6, -174) - h) * (1 - smooth(12, 26, d));
  }
  // River channel and lake basin.
  const dr = Math.abs(z - riverZ(x));
  const carve = 1 - smooth(3.2, 7.5, dr);
  if (carve > 0 && Math.abs(x) < 230) h = h + (-1.9 - h) * carve;
  const le = Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz);
  if (le < 1.35) h = h + (-2.6 - h) * (1 - smooth(0.82, 1.35, le));
  // Roads win over everything (fords where they cross water).
  const rd = roadDist(x, z);
  if (rd < 16) h = h + (0 - h) * (1 - smooth(2.5, 16, rd));
  return h;
}

/** Growth ratio so FAR_CELLS cells starting at T_CELL span exactly out to FAR_EXTENT. */
const FAR_GROWTH = (() => {
  const span = FAR_EXTENT - T_HALF;
  let lo = 1.0001;
  let hi = 2;
  for (let it = 0; it < 60; it++) {
    const g = (lo + hi) / 2;
    const sum = (T_CELL * (Math.pow(g, FAR_CELLS) - 1)) / (g - 1);
    if (sum > span) hi = g;
    else lo = g;
  }
  return (lo + hi) / 2;
})();

function axisCoord(i: number): number {
  const j = i - FAR_CELLS;
  if (j >= 0 && j <= T_SEG) return -T_HALF + j * T_CELL;
  const k = j < 0 ? -j : j - T_SEG;
  const off = (T_CELL * (Math.pow(FAR_GROWTH, k) - 1)) / (FAR_GROWTH - 1);
  return j < 0 ? -T_HALF - off : T_HALF + off;
}

const TERRAIN_FRAG_PARS = /* glsl */ `
uniform sampler2D tCtrl;
uniform vec4 uCtrlBox;
uniform sampler2D tGrassA;
uniform sampler2D tGrassN;
uniform sampler2D tDirtA;
uniform sampler2D tDirtN;
uniform sampler2D tRockA;
uniform sampler2D tRockN;
uniform sampler2D tForestA;
uniform sampler2D tForestN;
varying vec3 vTWorld;
varying vec3 vTNormal;
${GLSL_NOISE}
vec4 kTerr;
vec3 kTerrN;
`;

const TERRAIN_SPLAT = /* glsl */ `
{
  vec2 wp = vTWorld.xz;
  vec3 N0 = normalize(vTNormal);
  vec4 ctrl = texture2D(tCtrl, (wp - uCtrlBox.xy) * uCtrlBox.z);
  float slope = 1.0 - N0.y;
  float n1 = kValueNoise(wp * 0.07);
  float n2 = kValueNoise(wp * 0.23 + 31.0);
  float n3 = kValueNoise(wp * 0.011 + 7.0);

  vec2 uvG = wp / 3.2;
  vec2 uvD = wp / 2.6;
  vec2 uvR = wp / 5.5;
  vec2 uvF = wp / 2.8;
  vec4 gA = texture2D(tGrassA, uvG);
  vec4 gA2 = texture2D(tGrassA, wp / 13.0 + 0.37);
  gA.rgb = mix(gA.rgb, gA2.rgb, 0.45);
  vec4 dA = texture2D(tDirtA, uvD);
  vec4 rA = texture2D(tRockA, uvR);
  vec4 fA = texture2D(tForestA, uvF);

  float wR = clamp(smoothstep(0.2, 0.36, slope + (n1 - 0.5) * 0.12) + ctrl.a * smoothstep(0.35, 0.65, n2 + ctrl.a * 0.4), 0.0, 1.0);
  float wD = clamp(ctrl.r * (0.55 + n2 * 0.6) + smoothstep(0.7, 0.86, n1 * 0.6 + n3 * 0.4) * 0.6 + ctrl.b * 0.7, 0.0, 1.0);
  float wF = clamp(ctrl.g * smoothstep(0.2, 0.55, n2 + 0.25), 0.0, 1.0);
  // Beyond the valley floor the slopes are forested, not bare rock.
  float farK = smoothstep(240.0, 420.0, max(abs(wp.x), abs(wp.y)));
  wR *= 1.0 - farK * 0.85;
  wF = max(wF, farK);
  float wG = 0.55;
  // Height-aware blending: the higher detail wins at transitions.
  float hG = gA.a + wG;
  float hD = dA.a + wD * 1.4;
  float hR = rA.a + wR * 1.8;
  float hF = fA.a + wF * 1.3;
  float hm = max(max(hG, hD), max(hR, hF)) - 0.22;
  vec4 w = max(vec4(hG, hD, hR, hF) - hm, 0.0);
  w /= max(w.x + w.y + w.z + w.w, 1e-4);

  vec3 alb = gA.rgb * w.x + dA.rgb * w.y + rA.rgb * w.z + fA.rgb * w.w;
  vec4 gN = texture2D(tGrassN, uvG);
  vec4 dN = texture2D(tDirtN, uvD);
  vec4 rN = texture2D(tRockN, uvR);
  vec4 fN = texture2D(tForestN, uvF);
  kTerr = gN * w.x + dN * w.y + rN * w.z + fN * w.w;
  // Macro variation breaks up tiling at distance.
  alb *= 0.82 + n3 * 0.3 + (n1 - 0.5) * 0.12;
  alb = mix(alb, vec3(0.035, 0.05, 0.03), farK * 0.75);
  alb = mix(alb, alb * vec3(1.08, 1.0, 0.82), smoothstep(0.55, 0.8, n3) * w.x * 0.6);
  // Mud along water: darker and smoother.
  float mud = ctrl.b * (0.6 + n2 * 0.4);
  alb = mix(alb, alb * vec3(0.55, 0.52, 0.5), mud);
  kTerr.b = mix(kTerr.b, 0.35, mud * 0.8);
  diffuseColor.rgb *= alb;

  vec3 tn = vec3(kTerr.rg * 2.0 - 1.0, 0.0);
  tn.z = sqrt(max(1e-4, 1.0 - dot(tn.xy, tn.xy)));
  vec3 T = normalize(vec3(1.0, 0.0, 0.0) - N0 * N0.x);
  vec3 B = normalize(vec3(0.0, 0.0, 1.0) - N0 * N0.z);
  kTerrN = normalize(T * tn.x + B * tn.y + N0 * tn.z);
}
`;

export class Terrain {
  readonly heights: Float32Array;
  readonly mesh: THREE.Mesh;
  readonly heightTex: THREE.DataTexture;
  readonly ctrlTex: THREE.DataTexture;
  /** World box covered by the control/height textures: minX, minZ, 1/size. */
  readonly box = new THREE.Vector4(-T_HALF, -T_HALF, 1 / T_SIZE, 0);
  private ctrlData: Uint8Array;
  private ctrlRes = 512;

  constructor(gen: TexGen) {
    // Gameplay heights on the uniform grid.
    const n = T_SEG + 1;
    this.heights = new Float32Array(n * n);
    for (let iz = 0; iz < n; iz++) {
      for (let ix = 0; ix < n; ix++) {
        this.heights[iz * n + ix] = computeHeight(-T_HALF + ix * T_CELL, -T_HALF + iz * T_CELL);
      }
    }
    this.heightTex = new THREE.DataTexture(this.heights, n, n, THREE.RedFormat, THREE.FloatType);
    this.heightTex.minFilter = this.heightTex.magFilter = THREE.NearestFilter;
    this.heightTex.needsUpdate = true;

    // Control map: R worn dirt, G forest floor, B wet mud, A rock.
    const cr = this.ctrlRes;
    this.ctrlData = new Uint8Array(cr * cr * 4);
    for (let j = 0; j < cr; j++) {
      for (let i = 0; i < cr; i++) {
        const x = -T_HALF + ((i + 0.5) / cr) * T_SIZE;
        const z = -T_HALF + ((j + 0.5) / cr) * T_SIZE;
        const k = (j * cr + i) * 4;
        const rd = roadDist(x, z);
        let dirt = (1 - smooth(0, 3.5, rd)) * 0.9;
        const home = Math.hypot(x, z - 2.5);
        dirt = Math.max(dirt, (1 - smooth(6, 22, home)) * 0.75 * (0.6 + fbm(x * 0.15, z * 0.15, 3) * 0.6));
        for (const [lx, lz, r0] of LOTS.slice(1)) {
          const d = Math.hypot(x - lx, z - lz);
          dirt = Math.max(dirt, (1 - smooth(r0 * 0.4, r0 * 1.05, d)) * 0.55);
        }
        const fy = fbm(x * 0.03 + 3, z * 0.03, 3);
        const forest = Math.max(
          (1 - smooth(30, 75, Math.hypot(x + 95, z + 72))) * (0.7 + fy * 0.5),
          (1 - smooth(10, 40, Math.hypot(x - 40, z + 40))) * 0.6 * fy,
          smooth(150, 200, Math.max(Math.abs(x), Math.abs(z))) * 0.7,
        );
        const dr = Math.abs(z - riverZ(x));
        const le = Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz);
        const mud = Math.max(1 - smooth(4.5, 9.5, dr), 1 - smooth(0.9, 1.25, le));
        const rock = Math.max(smooth(-140, -178, z) * 0.55, 1 - smooth(10, 24, Math.hypot(x - 6, z + 174)));
        this.ctrlData[k] = Math.round(Math.min(1, dirt) * 255);
        this.ctrlData[k + 1] = Math.round(Math.min(1, forest) * 255);
        this.ctrlData[k + 2] = Math.round(Math.min(1, mud) * 255);
        this.ctrlData[k + 3] = Math.round(Math.min(1, rock) * 255);
      }
    }
    this.ctrlTex = new THREE.DataTexture(this.ctrlData, cr, cr, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.ctrlTex.minFilter = THREE.LinearFilter;
    this.ctrlTex.magFilter = THREE.LinearFilter;
    this.ctrlTex.wrapS = this.ctrlTex.wrapT = THREE.ClampToEdgeWrapping;
    this.ctrlTex.needsUpdate = true;

    this.mesh = new THREE.Mesh(this.buildGeometry(), this.buildMaterial(gen));
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.name = "terrain";
  }

  private buildGeometry(): THREE.BufferGeometry {
    const N = T_SEG + FAR_CELLS * 2;
    const coords: number[] = [];
    for (let i = 0; i <= N; i++) coords.push(axisCoord(i));
    const vn = N + 1;
    const pos = new Float32Array(vn * vn * 3);
    const tn = T_SEG + 1;
    for (let iz = 0; iz < vn; iz++) {
      for (let ix = 0; ix < vn; ix++) {
        const x = coords[ix]!;
        const z = coords[iz]!;
        const jx = ix - FAR_CELLS;
        const jz = iz - FAR_CELLS;
        const inner = jx >= 0 && jx <= T_SEG && jz >= 0 && jz <= T_SEG;
        const h = inner ? this.heights[jz * tn + jx]! : computeHeight(x, z);
        const k = (iz * vn + ix) * 3;
        pos[k] = x;
        pos[k + 1] = h;
        pos[k + 2] = z;
      }
    }
    const idx = new Uint32Array(N * N * 6);
    let p = 0;
    for (let iz = 0; iz < N; iz++) {
      for (let ix = 0; ix < N; ix++) {
        const a = iz * vn + ix;
        const b = a + 1;
        const c = a + vn;
        const d = c + 1;
        // (v00, v01, v11) and (v00, v11, v10): matches heightAt().
        idx[p++] = a;
        idx[p++] = c;
        idx[p++] = d;
        idx[p++] = a;
        idx[p++] = d;
        idx[p++] = b;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    return g;
  }

  private buildMaterial(gen: TexGen): THREE.MeshStandardMaterial {
    const grass = gen.get("grass");
    const dirt = gen.get("dirt");
    const rock = gen.get("rock");
    const forest = gen.get("forest");
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 });
    m.defines = { KD_PUDDLES: "" };
    const uni = {
      tCtrl: { value: this.ctrlTex },
      uCtrlBox: { value: this.box },
      tGrassA: { value: grass.map },
      tGrassN: { value: grass.nrao },
      tDirtA: { value: dirt.map },
      tDirtN: { value: dirt.nrao },
      tRockA: { value: rock.map },
      tRockN: { value: rock.nrao },
      tForestA: { value: forest.map },
      tForestN: { value: forest.nrao },
    } satisfies Record<string, { value: unknown }>;
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uni);
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nvarying vec3 vTWorld;\nvarying vec3 vTNormal;",
        )
        .replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nvTWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvTNormal = normalize(mat3(modelMatrix) * objectNormal);",
        );
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>\n${TERRAIN_FRAG_PARS}`)
        .replace("#include <map_fragment>", TERRAIN_SPLAT)
        .replace("#include <roughnessmap_fragment>", "float roughnessFactor = roughness * kTerr.b;")
        .replace(
          "#include <normal_fragment_maps>",
          "normal = normalize((viewMatrix * vec4(kTerrN, 0.0)).xyz);",
        )
        .replace(
          "#include <aomap_fragment>",
          `{
  float ambientOcclusion = kTerr.a;
  reflectedLight.indirectDiffuse *= ambientOcclusion;
  float dotNVk = saturate( dot( geometryNormal, geometryViewDir ) );
  reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVk, ambientOcclusion, material.roughness );
}`,
        );
    };
    m.customProgramCacheKey = () => "kd-terrain";
    return m;
  }

  /** Height of the drawn surface at a world position (exact triangle interpolation). */
  heightAt(x: number, z: number): number {
    const fx = Math.max(0, Math.min(T_SEG - 1e-4, (x + T_HALF) / T_CELL));
    const fz = Math.max(0, Math.min(T_SEG - 1e-4, (z + T_HALF) / T_CELL));
    const ix = Math.floor(fx);
    const iz = Math.floor(fz);
    const u = fx - ix;
    const v = fz - iz;
    const n = T_SEG + 1;
    const h00 = this.heights[iz * n + ix]!;
    const h10 = this.heights[iz * n + ix + 1]!;
    const h01 = this.heights[(iz + 1) * n + ix]!;
    const h11 = this.heights[(iz + 1) * n + ix + 1]!;
    if (v >= u) return h00 * (1 - v) + h01 * (v - u) + h11 * u;
    return h00 * (1 - u) + h10 * (u - v) + h11 * v;
  }

  /** Approximate surface normal from neighbouring heights. */
  normalAt(x: number, z: number, out: THREE.Vector3): THREE.Vector3 {
    const e = T_CELL;
    const hx = this.heightAt(x + e, z) - this.heightAt(x - e, z);
    const hz = this.heightAt(x, z + e) - this.heightAt(x, z - e);
    return out.set(-hx, 2 * e, -hz).normalize();
  }

  /** Control map sample (0..1 each): worn dirt, forest floor, mud, rock. */
  ctrlAt(x: number, z: number): [number, number, number, number] {
    const cr = this.ctrlRes;
    const i = Math.max(0, Math.min(cr - 1, Math.floor(((x + T_HALF) / T_SIZE) * cr)));
    const j = Math.max(0, Math.min(cr - 1, Math.floor(((z + T_HALF) / T_SIZE) * cr)));
    const k = (j * cr + i) * 4;
    const d = this.ctrlData;
    return [d[k]! / 255, d[k + 1]! / 255, d[k + 2]! / 255, d[k + 3]! / 255];
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.heightTex.dispose();
    this.ctrlTex.dispose();
  }
}

/** GLSL helper for shaders that need terrain height (grass, rain, water). */
export const GLSL_TERRAIN_HEIGHT = /* glsl */ `
uniform sampler2D tHeight;
uniform vec4 uTerrBox;
float terrainH(vec2 wp) {
  float n = ${(T_SEG + 1).toFixed(1)};
  vec2 f = (wp - uTerrBox.xy) * uTerrBox.z * ${T_SEG.toFixed(1)};
  f = clamp(f, vec2(0.0), vec2(${(T_SEG - 0.001).toFixed(3)}));
  vec2 i = floor(f);
  vec2 t = f - i;
  float h00 = texture2D(tHeight, (i + 0.5) / n).r;
  float h10 = texture2D(tHeight, (i + vec2(1.5, 0.5)) / n).r;
  float h01 = texture2D(tHeight, (i + vec2(0.5, 1.5)) / n).r;
  float h11 = texture2D(tHeight, (i + 1.5) / n).r;
  return t.y >= t.x ? h00 * (1.0 - t.y) + h01 * (t.y - t.x) + h11 * t.x
                    : h00 * (1.0 - t.x) + h10 * (t.x - t.y) + h11 * t.y;
}
`;

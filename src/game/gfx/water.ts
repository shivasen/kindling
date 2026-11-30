import * as THREE from "three";
import { atmo } from "./atmosphere";
import { GLSL_TERRAIN_HEIGHT, LAKE, WATER_LEVEL, riverZ, type Terrain } from "./terrain";

/**
 * Lake and river surfaces.
 *
 * A single flat plane per body at WATER_LEVEL; the carved terrain decides where it shows.
 * Depth comes from the terrain heightmap, so the shallows are clear and green, the deeps
 * dark, and foam gathers where the water meets the bank. Normals are an animated sum of
 * directional waves plus rain rings, so the surface reflects the live sky (IBL) and the sun.
 */

const WATER_PARS = /* glsl */ `
varying vec3 vWWorld;
uniform vec4 uWindW;
${GLSL_TERRAIN_HEIGHT}
vec2 kWaveGrad(vec2 p, vec2 d, float freq, float speed, float amp, float t) {
  float ph = dot(p, d) * freq + t * speed;
  return d * cos(ph) * freq * amp;
}
float kWHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`;

const WATER_COLOR = /* glsl */ `
  float wDepth = max(0.0, ${WATER_LEVEL.toFixed(2)} - terrainH(vWWorld.xz));
  float shallow = 1.0 - smoothstep(0.0, 1.6, wDepth);
  vec3 deepC = vec3(0.012, 0.03, 0.034);
  vec3 shallowC = vec3(0.07, 0.09, 0.06);
  diffuseColor.rgb = mix(deepC, shallowC, shallow);
  float foamN = kWHash(floor(vWWorld.xz * 6.0)) * 0.5 + 0.5 * sin(vWWorld.x * 3.1 + uWindW.w * 1.7) * sin(vWWorld.z * 2.7 - uWindW.w * 1.3);
  float foam = smoothstep(0.22, 0.0, wDepth) * smoothstep(0.2, 0.8, foamN + 0.4);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.64, 0.6), foam * 0.7);
  diffuseColor.a = clamp(mix(0.97, 0.45, shallow * shallow) + foam * 0.3, 0.0, 1.0);
`;

const WATER_NORMAL = /* glsl */ `
{
  float t = uWindW.w;
  vec2 p = vWWorld.xz;
  float k = 0.35 + uWindW.z * 0.6;
  vec2 g = vec2(0.0);
  g += kWaveGrad(p, normalize(vec2(0.8, 0.6)), 0.55, 1.3, 0.06 * k, t);
  g += kWaveGrad(p, normalize(vec2(-0.4, 0.9)), 1.1, 1.9, 0.035 * k, t);
  g += kWaveGrad(p, normalize(vec2(0.95, -0.3)), 2.3, 2.7, 0.018 * k, t);
  g += kWaveGrad(p, normalize(vec2(-0.7, -0.7)), 4.7, 3.9, 0.008 * k, t);
  g += kWaveGrad(p, normalize(vec2(0.2, -0.98)), 9.1, 5.3, 0.004 * k, t);
  // Rain rings.
  vec2 rc = p * 1.7;
  vec2 ci = floor(rc);
  vec2 cf = fract(rc) - 0.5;
  float ph = fract(t * 1.1 + kWHash(ci) * 9.0);
  float rd = length(cf);
  float ring = sin((rd - ph * 0.55) * 40.0) * smoothstep(0.08, 0.0, abs(rd - ph * 0.55)) * (1.0 - ph);
  g += (cf / max(rd, 1e-3)) * ring * wetParams.w * 0.35;
  vec3 nW = normalize(vec3(-g.x, 1.0, -g.y));
  normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
}
`;

export function makeWater(terrain: Terrain): THREE.Mesh[] {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.035,
    metalness: 0,
    transparent: true,
    depthWrite: false,
  });
  mat.defines = { KD_DRY: "" };
  const u = {
    uWindW: { value: atmo.wind },
    tHeight: { value: terrain.heightTex },
    uTerrBox: { value: terrain.box },
  };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWWorld;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${WATER_PARS}`)
      .replace("#include <map_fragment>", WATER_COLOR)
      .replace("#include <normal_fragment_maps>", WATER_NORMAL);
  };
  mat.customProgramCacheKey = () => "kd-water";

  const out: THREE.Mesh[] = [];
  // Lake: an ellipse a little larger than the carved basin.
  const lake = new THREE.CircleGeometry(1, 64);
  lake.rotateX(-Math.PI / 2);
  lake.scale(LAKE.rx * 1.4, 1, LAKE.rz * 1.4);
  lake.translate(LAKE.x, WATER_LEVEL, LAKE.z);
  out.push(new THREE.Mesh(lake, mat));

  // River: a ribbon along the centreline.
  const seg = 220;
  const pos: number[] = [];
  const idx: number[] = [];
  const half = 8.5;
  for (let i = 0; i <= seg; i++) {
    const x = -235 + (i / seg) * 470;
    const z = riverZ(x);
    const dz = riverZ(x + 0.5) - riverZ(x - 0.5);
    const nx = -dz;
    const nz = 1;
    const nl = Math.hypot(nx, nz);
    pos.push(x - (nx / nl) * half, WATER_LEVEL, z - (nz / nl) * half, x + (nx / nl) * half, WATER_LEVEL, z + (nz / nl) * half);
    if (i < seg) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const river = new THREE.BufferGeometry();
  river.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const nor = new Float32Array(pos.length).map((_, i) => (i % 3 === 1 ? 1 : 0));
  river.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  river.setIndex(idx);
  out.push(new THREE.Mesh(river, mat));
  for (const m of out) {
    m.renderOrder = 1;
    m.receiveShadow = true;
    m.name = "water";
  }
  return out;
}

import * as THREE from "three";
import { GLSL_TILE_NOISE } from "./glsl";

/**
 * GPU procedural PBR texture sets.
 *
 * Every surface is a tileable height/albedo/roughness/AO function evaluated once on the
 * GPU into a two-attachment render target:
 *   0: albedo (sRGB storage) + metal mask in alpha
 *   1: tangent-space normal XY + roughness + ambient occlusion
 * Normals come from central differences of the height function, so they always match the
 * albedo detail. Targets keep their mip chain and anisotropic filtering; nothing is read
 * back to the CPU.
 */

export type TexKind =
  | "grass"
  | "dirt"
  | "rock"
  | "forest"
  | "asphalt"
  | "planks"
  | "siding"
  | "brick"
  | "concrete"
  | "plaster"
  | "corrugated"
  | "shingles"
  | "paint"
  | "rust"
  | "bark"
  | "cloth"
  | "skin"
  | "zskin"
  | "gunmetal"
  | "crate"
  | "leaves";

export type PbrSet = {
  /** Albedo (sRGB) with metal mask in alpha. */
  map: THREE.Texture;
  /** Normal XY, roughness, AO. */
  nrao: THREE.Texture;
  size: number;
};

type SurfaceDef = { hero?: boolean; normal: number; body: string; /** Store height (not metal) in albedo alpha: terrain layers blend on it. */ alphaHeight?: boolean };

// Each body defines: float H(vec2 uv) and void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal).
const SURFACES: Record<TexKind, SurfaceDef> = {
  grass: {
    hero: true,
    alphaHeight: true,
    normal: 1.6,
    body: /* glsl */ `
float H(vec2 uv) {
  float blades = kTilePerlin(uv * vec2(48.0, 150.0), vec2(48.0, 150.0), 3.0);
  float blades2 = kTilePerlin(uv * vec2(160.0, 52.0), vec2(160.0, 52.0), 4.0);
  float clump = kTileFbm(uv, 6.0, 4, 1.0);
  return clump * 0.5 + max(blades, blades2) * 0.5;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float patchN = kTileFbm(uv, 3.0, 4, 7.0);
  float dry = smoothstep(0.52, 0.72, kTileFbm(uv, 5.0, 4, 9.0));
  vec3 lush = vec3(0.105, 0.17, 0.045);
  vec3 deep = vec3(0.05, 0.09, 0.025);
  vec3 straw = vec3(0.29, 0.25, 0.11);
  alb = mix(deep, lush, smoothstep(0.25, 0.8, h));
  alb = mix(alb, straw, dry * 0.6 * smoothstep(0.4, 0.9, h));
  alb *= 0.85 + patchN * 0.3;
  float soil = smoothstep(0.32, 0.18, h) * 0.8;
  alb = mix(alb, vec3(0.13, 0.095, 0.06), soil);
  // Clover and tiny flowers.
  vec3 w = kTileWorley(uv, 40.0, 5.0);
  float flower = step(0.965, w.z) * smoothstep(0.18, 0.05, w.x);
  alb = mix(alb, mix(vec3(0.7, 0.68, 0.55), vec3(0.62, 0.55, 0.12), step(0.982, w.z)), flower);
  rough = 0.88 - h * 0.12;
  ao = mix(0.55, 1.0, smoothstep(0.1, 0.75, h));
  metal = 0.0;
}`,
  },
  dirt: {
    hero: true,
    alphaHeight: true,
    normal: 2.2,
    body: /* glsl */ `
float H(vec2 uv) {
  vec3 w = kTileWorley(uv, 22.0, 2.0);
  float pebbles = smoothstep(0.34, 0.1, w.x) * (0.4 + 0.6 * w.z);
  float clods = kTileFbm(uv, 7.0, 5, 3.0);
  return clods * 0.7 + pebbles * 0.45;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 w = kTileWorley(uv, 22.0, 2.0);
  float pebble = smoothstep(0.34, 0.1, w.x);
  vec3 soil = mix(vec3(0.16, 0.115, 0.075), vec3(0.24, 0.18, 0.12), kTileFbm(uv, 4.0, 4, 11.0));
  vec3 stone = mix(vec3(0.2, 0.185, 0.16), vec3(0.29, 0.26, 0.22), w.z);
  alb = mix(soil, stone, pebble * 0.7);
  float damp = smoothstep(0.55, 0.75, kTileFbm(uv, 3.0, 3, 21.0));
  alb *= 1.0 - damp * 0.3;
  // Dry cracks.
  vec3 cr = kTileWorley(uv, 9.0, 13.0);
  float crack = smoothstep(0.035, 0.0, cr.y - cr.x);
  alb *= 1.0 - crack * 0.45;
  rough = 0.95 - pebble * 0.2 - damp * 0.25;
  ao = mix(0.5, 1.0, smoothstep(0.15, 0.7, h)) * (1.0 - crack * 0.5);
  metal = 0.0;
}`,
  },
  rock: {
    hero: true,
    alphaHeight: true,
    normal: 3.0,
    body: /* glsl */ `
float H(vec2 uv) {
  vec3 w = kTileWorley(uv, 5.0, 4.0);
  float plates = smoothstep(0.0, 0.12, w.y - w.x);
  float grain = kTileFbm(uv, 16.0, 5, 5.0);
  float strata = kTilePerlin(uv * vec2(2.0, 28.0), vec2(2.0, 28.0), 8.0);
  return plates * 0.55 + grain * 0.3 + strata * 0.15;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 w = kTileWorley(uv, 5.0, 4.0);
  vec3 base = mix(vec3(0.27, 0.26, 0.24), vec3(0.42, 0.4, 0.37), w.z);
  base *= 0.8 + kTileFbm(uv, 10.0, 4, 6.0) * 0.4;
  float lichen = smoothstep(0.58, 0.72, kTileFbm(uv, 6.0, 5, 12.0)) * smoothstep(0.35, 0.7, h);
  alb = mix(base, mix(vec3(0.33, 0.35, 0.16), vec3(0.42, 0.38, 0.2), w.z), lichen * 0.75);
  float crack = 1.0 - smoothstep(0.0, 0.06, w.y - w.x);
  alb *= 1.0 - crack * 0.6;
  rough = 0.82 + lichen * 0.1 - smoothstep(0.7, 1.0, h) * 0.15;
  ao = mix(0.35, 1.0, smoothstep(0.1, 0.6, h));
  metal = 0.0;
}`,
  },
  forest: {
    hero: true,
    alphaHeight: true,
    normal: 2.0,
    body: /* glsl */ `
float needles(vec2 uv, float seed, float freq) {
  vec2 p = uv * freq;
  vec2 i = floor(p);
  float s = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = i + vec2(float(x), float(y));
    vec2 cw = mod(c, vec2(freq));
    vec2 o = kHash22(cw + seed);
    float a = kHash12(cw + seed * 3.1) * 3.14159;
    vec2 d = p - (c + o);
    vec2 r = vec2(cos(a) * d.x + sin(a) * d.y, -sin(a) * d.x + cos(a) * d.y);
    s = max(s, smoothstep(0.06, 0.0, abs(r.y)) * smoothstep(0.55, 0.3, abs(r.x)));
  }
  return s;
}
float H(vec2 uv) {
  float n = needles(uv, 1.0, 26.0) * 0.5 + needles(uv, 7.0, 37.0) * 0.4;
  vec3 w = kTileWorley(uv, 9.0, 3.0);
  float cone = smoothstep(0.22, 0.05, w.x) * step(0.8, w.z);
  return kTileFbm(uv, 8.0, 4, 2.0) * 0.35 + n + cone * 0.6;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float n = needles(uv, 1.0, 26.0);
  vec3 litter = mix(vec3(0.12, 0.075, 0.04), vec3(0.24, 0.15, 0.08), kTileFbm(uv, 5.0, 4, 31.0));
  vec3 needle = mix(vec3(0.22, 0.14, 0.07), vec3(0.3, 0.2, 0.1), kTileValue(uv * 60.0, vec2(60.0), 2.0));
  alb = mix(litter, needle, n * 0.75);
  float moss = smoothstep(0.56, 0.7, kTileFbm(uv, 3.0, 4, 41.0));
  alb = mix(alb, vec3(0.1, 0.15, 0.05), moss * 0.7);
  rough = 0.92;
  ao = mix(0.45, 1.0, smoothstep(0.1, 0.7, h));
  metal = 0.0;
}`,
  },
  asphalt: {
    hero: true,
    normal: 1.0,
    body: /* glsl */ `
float H(vec2 uv) {
  float agg = kTileValue(uv * 220.0, vec2(220.0), 1.0);
  vec3 cr = kTileWorley(uv, 4.0, 6.0);
  float crack = smoothstep(0.03, 0.0, cr.y - cr.x) * smoothstep(0.55, 0.62, kTileFbm(uv, 3.0, 3, 8.0));
  return 0.55 + agg * 0.35 - crack * 0.5 + kTileFbm(uv, 12.0, 3, 2.0) * 0.1;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float agg = kTileValue(uv * 220.0, vec2(220.0), 1.0);
  float stone = step(0.93, kTileValue(uv * 340.0, vec2(340.0), 9.0));
  vec3 base = vec3(0.05, 0.051, 0.053) * (0.85 + agg * 0.3);
  base = mix(base, vec3(0.16, 0.155, 0.15), stone * 0.35);
  float wear = kTileFbm(uv, 2.0, 4, 14.0);
  base = mix(base, vec3(0.13, 0.13, 0.125), smoothstep(0.45, 0.75, wear) * 0.65);
  float oil = smoothstep(0.66, 0.74, kTileFbm(uv, 4.0, 4, 17.0));
  base *= 1.0 - oil * 0.35;
  vec3 cr = kTileWorley(uv, 4.0, 6.0);
  float crack = smoothstep(0.03, 0.0, cr.y - cr.x) * smoothstep(0.55, 0.62, kTileFbm(uv, 3.0, 3, 8.0));
  float patchN = smoothstep(0.69, 0.71, kTileFbm(uv, 2.0, 2, 23.0));
  base = mix(base, vec3(0.035, 0.035, 0.038), patchN);
  alb = base * (1.0 - crack * 0.6);
  rough = 0.82 - oil * 0.35 - patchN * 0.15;
  ao = 1.0 - crack * 0.6;
  metal = 0.0;
}`,
  },
  planks: {
    hero: true,
    normal: 2.4,
    body: /* glsl */ `
float board(vec2 uv) { return floor(uv.y * 8.0); }
float grain(vec2 uv, float b) {
  float off = kHash12(vec2(b, 3.0)) * 10.0;
  float rings = kTilePerlin(vec2(uv.x * 3.0 + off, uv.y * 8.0 * 22.0), vec2(3.0, 176.0), b);
  float fibre = kTileValue(vec2(uv.x * 4.0, uv.y * 900.0), vec2(4.0, 900.0), b + 1.0);
  return rings * 0.7 + fibre * 0.3;
}
float H(vec2 uv) {
  float b = board(uv);
  float fy = fract(uv.y * 8.0);
  float gap = smoothstep(0.0, 0.045, fy) * smoothstep(1.0, 0.955, fy);
  float bevel = smoothstep(0.0, 0.15, fy) * 0.25;
  // Butt joints at staggered positions.
  float jx = fract(uv.x * 2.0 + kHash12(vec2(b, 9.0)));
  float joint = smoothstep(0.0, 0.01, jx) * smoothstep(1.0, 0.99, jx);
  return gap * joint * (0.6 + bevel + grain(uv, b) * 0.15);
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float b = board(uv);
  float g = grain(uv, b);
  float tone = kHash12(vec2(b, 1.0));
  vec3 wood = mix(vec3(0.2, 0.13, 0.08), vec3(0.34, 0.24, 0.15), tone);
  wood = mix(wood, wood * 0.62, smoothstep(0.45, 0.75, g));
  float weather = smoothstep(0.35, 0.8, kTileFbm(uv, 3.0, 4, 2.0 + b));
  wood = mix(wood, vec3(0.25, 0.235, 0.21), weather * 0.5);
  float stain = smoothstep(0.62, 0.8, kTileFbm(uv, 2.0, 4, 77.0));
  wood *= 1.0 - stain * 0.35;
  // Nail heads near the board ends.
  vec2 nv = vec2(fract(uv.x * 4.0) - 0.5, fract(uv.y * 8.0) - 0.5);
  float nail = smoothstep(0.022, 0.012, length(nv * vec2(1.0, 0.5)));
  alb = mix(wood, vec3(0.12, 0.1, 0.09), nail);
  rough = 0.78 + weather * 0.15 - nail * 0.4;
  ao = mix(0.3, 1.0, smoothstep(0.0, 0.5, h));
  metal = nail * 0.6;
}`,
  },
  siding: {
    normal: 2.6,
    body: /* glsl */ `
float H(vec2 uv) {
  float fy = fract(uv.y * 6.0);
  float lap = fy * 0.8 + 0.2;
  float lip = smoothstep(0.0, 0.03, fy);
  float peel = smoothstep(0.67, 0.72, kTileFbm(uv, 4.0, 5, 3.0));
  return lap * lip - peel * 0.08;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float fy = fract(uv.y * 6.0);
  float peelN = kTileFbm(uv, 4.0, 5, 3.0);
  float peel = smoothstep(0.67, 0.72, peelN);
  vec3 paint = vec3(0.78, 0.76, 0.71) * (0.9 + kTileFbm(uv, 8.0, 3, 5.0) * 0.15);
  float dirt = smoothstep(0.3, 1.0, kTileFbm(vec2(uv.x * 6.0, uv.y), 6.0, 3, 8.0)) * 0.25;
  vec3 wood = mix(vec3(0.28, 0.22, 0.16), vec3(0.4, 0.36, 0.3), kTileValue(vec2(uv.x * 3.0, uv.y * 400.0), vec2(3.0, 400.0), 2.0));
  alb = mix(paint * (1.0 - dirt), wood, peel);
  alb *= mix(0.62, 1.0, smoothstep(0.0, 0.25, fy));
  rough = mix(0.62, 0.9, peel) + dirt * 0.2;
  ao = mix(0.45, 1.0, smoothstep(0.0, 0.2, fy));
  metal = 0.0;
}`,
  },
  brick: {
    hero: true,
    normal: 3.0,
    body: /* glsl */ `
vec3 brickCell(vec2 uv) {
  vec2 p = uv * vec2(4.0, 12.0);
  float row = floor(p.y);
  p.x += mod(row, 2.0) * 0.5;
  vec2 id = floor(p);
  vec2 f = fract(p);
  return vec3(f, kHash12(mod(id, vec2(4.0, 12.0)) + 0.5));
}
float H(vec2 uv) {
  vec3 c = brickCell(uv);
  vec2 f = c.xy;
  float mx = smoothstep(0.0, 0.035, f.x) * smoothstep(1.0, 0.965, f.x);
  float my = smoothstep(0.0, 0.08, f.y) * smoothstep(1.0, 0.92, f.y);
  float chip = smoothstep(0.62, 0.7, kTileFbm(uv, 24.0, 3, c.z * 10.0));
  return mx * my * (0.85 + kTileFbm(uv, 32.0, 3, 2.0) * 0.15) - chip * 0.25 * mx * my;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 c = brickCell(uv);
  vec3 b1 = vec3(0.36, 0.13, 0.08);
  vec3 b2 = vec3(0.52, 0.24, 0.15);
  vec3 b3 = vec3(0.28, 0.12, 0.09);
  vec3 brick = mix(mix(b1, b2, c.z), b3, step(0.85, c.z));
  brick *= 0.85 + kTileFbm(uv, 20.0, 4, c.z * 5.0) * 0.3;
  float soot = smoothstep(0.55, 0.8, kTileFbm(uv, 3.0, 4, 9.0));
  brick = mix(brick, brick * 0.45, soot * 0.6);
  vec3 mortar = vec3(0.48, 0.45, 0.4) * (0.85 + kTileValue(uv * 140.0, vec2(140.0), 3.0) * 0.3);
  float isMortar = 1.0 - smoothstep(0.35, 0.6, h);
  alb = mix(brick, mortar, isMortar);
  rough = mix(0.82, 0.95, isMortar);
  ao = mix(0.55, 1.0, smoothstep(0.2, 0.7, h));
  metal = 0.0;
}`,
  },
  concrete: {
    hero: true,
    normal: 1.8,
    body: /* glsl */ `
float H(vec2 uv) {
  vec3 pores = kTileWorley(uv, 70.0, 1.0);
  float pore = smoothstep(0.12, 0.0, pores.x) * step(0.6, pores.z);
  float seam = smoothstep(0.004, 0.0, abs(fract(uv.y * 2.0) - 0.5) - 0.497);
  vec2 tie = fract(uv * 4.0) - 0.5;
  float tieHole = smoothstep(0.03, 0.02, length(tie));
  vec3 cr = kTileWorley(uv, 3.0, 5.0);
  float crack = smoothstep(0.012, 0.0, cr.y - cr.x) * smoothstep(0.6, 0.66, kTileFbm(uv, 2.0, 3, 4.0));
  return 0.7 + kTileFbm(uv, 10.0, 4, 2.0) * 0.12 - pore * 0.3 - seam * 0.3 - tieHole * 0.4 - crack * 0.4;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 base = vec3(0.42, 0.41, 0.39) * (0.86 + kTileFbm(uv, 5.0, 5, 3.0) * 0.28);
  float stain = smoothstep(0.5, 0.85, kTileFbm(vec2(uv.x * 2.0, uv.y), 4.0, 4, 6.0));
  base = mix(base, base * vec3(0.72, 0.7, 0.66), stain);
  float streak = smoothstep(0.55, 0.9, kTilePerlin(vec2(uv.x * 40.0, uv.y * 3.0), vec2(40.0, 3.0), 7.0));
  base *= 1.0 - streak * 0.18;
  float moss = smoothstep(0.66, 0.78, kTileFbm(uv, 3.0, 4, 19.0));
  alb = mix(base, vec3(0.16, 0.19, 0.09), moss * 0.6);
  rough = 0.88 - stain * 0.08;
  ao = mix(0.4, 1.0, smoothstep(0.35, 0.68, h));
  metal = 0.0;
}`,
  },
  plaster: {
    normal: 1.6,
    body: /* glsl */ `
float H(vec2 uv) {
  float stucco = kTileFbm(uv, 28.0, 4, 1.0);
  vec3 cr = kTileWorley(uv, 3.0, 2.0);
  float crack = smoothstep(0.01, 0.0, cr.y - cr.x) * smoothstep(0.58, 0.64, kTileFbm(uv, 2.0, 3, 8.0));
  float chip = smoothstep(0.64, 0.68, kTileFbm(uv, 4.0, 5, 12.0));
  return 0.6 + stucco * 0.25 - crack * 0.4 - chip * 0.25;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float chip = smoothstep(0.64, 0.68, kTileFbm(uv, 4.0, 5, 12.0));
  vec3 paint = vec3(0.72, 0.68, 0.6) * (0.88 + kTileFbm(uv, 6.0, 4, 2.0) * 0.2);
  float streak = smoothstep(0.4, 1.0, kTilePerlin(vec2(uv.x * 30.0, uv.y * 2.0), vec2(30.0, 2.0), 4.0));
  paint *= 1.0 - streak * 0.22;
  vec3 brickUnder = vec3(0.34, 0.16, 0.1);
  alb = mix(paint, brickUnder, chip);
  rough = 0.9;
  ao = mix(0.5, 1.0, smoothstep(0.3, 0.6, h));
  metal = 0.0;
}`,
  },
  corrugated: {
    hero: true,
    normal: 2.2,
    body: /* glsl */ `
float H(vec2 uv) {
  float wave = 0.5 + 0.5 * sin(uv.x * 6.2831853 * 14.0);
  float dent = kTileFbm(uv, 3.0, 3, 5.0) * 0.15;
  return wave * 0.85 + dent;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float rustN = kTileFbm(uv, 4.0, 5, 3.0);
  float drip = kTilePerlin(vec2(uv.x * 28.0, uv.y * 2.0), vec2(28.0, 2.0), 6.0);
  float rust = smoothstep(0.42, 0.62, rustN + (drip - 0.5) * 0.35 + (1.0 - h) * 0.12);
  vec3 zinc = vec3(0.55, 0.56, 0.57) * (0.8 + kTileFbm(uv, 12.0, 3, 2.0) * 0.3);
  vec3 r1 = vec3(0.32, 0.12, 0.04);
  vec3 r2 = vec3(0.5, 0.25, 0.09);
  vec3 rustC = mix(r1, r2, kTileFbm(uv, 20.0, 3, 8.0));
  alb = mix(zinc, rustC, rust);
  rough = mix(0.38, 0.92, rust);
  ao = mix(0.6, 1.0, h);
  metal = 1.0 - rust;
}`,
  },
  shingles: {
    normal: 2.6,
    body: /* glsl */ `
vec3 tab(vec2 uv) {
  vec2 p = uv * vec2(6.0, 10.0);
  float row = floor(p.y);
  p.x += mod(row, 2.0) * 0.5 + kHash12(vec2(row, 1.0)) * 0.2;
  vec2 id = floor(p);
  return vec3(fract(p), kHash12(mod(id, vec2(6.0, 10.0)) + 3.0));
}
float H(vec2 uv) {
  vec3 t = tab(uv);
  float slope = t.y;
  float gapX = smoothstep(0.0, 0.03, t.x) * smoothstep(1.0, 0.97, t.x);
  float missing = step(0.94, t.z);
  return (slope * 0.7 + 0.2) * gapX * (1.0 - missing * 0.8) + kTileValue(uv * 300.0, vec2(300.0), 1.0) * 0.08;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 t = tab(uv);
  vec3 c = mix(vec3(0.12, 0.11, 0.105), vec3(0.22, 0.19, 0.17), t.z);
  c *= 0.85 + kTileValue(uv * 300.0, vec2(300.0), 1.0) * 0.3;
  float moss = smoothstep(0.6, 0.75, kTileFbm(uv, 4.0, 4, 7.0)) * (1.0 - t.y);
  c = mix(c, vec3(0.13, 0.17, 0.07), moss * 0.7);
  float missing = step(0.94, t.z);
  alb = mix(c, vec3(0.2, 0.15, 0.1), missing);
  rough = 0.9;
  ao = mix(0.35, 1.0, smoothstep(0.0, 0.4, t.y));
  metal = 0.0;
}`,
  },
  paint: {
    normal: 1.4,
    body: /* glsl */ `
float H(vec2 uv) {
  float chip = smoothstep(0.7, 0.73, kTileFbm(uv, 9.0, 5, 2.0));
  return 0.7 - chip * 0.15 + kTileFbm(uv, 30.0, 3, 1.0) * 0.03;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  // Mostly sound paint: small chips, a little rust in the worst of them, light dust.
  float chipN = kTileFbm(uv, 9.0, 5, 2.0);
  float chip = smoothstep(0.7, 0.73, chipN);
  float rust = smoothstep(0.77, 0.81, chipN);
  vec3 paint = uColorA * (0.9 + kTileFbm(uv, 6.0, 4, 3.0) * 0.12);
  float dust = smoothstep(0.5, 0.9, kTileFbm(uv, 3.0, 3, 9.0)) * 0.2;
  paint = mix(paint, vec3(0.45, 0.42, 0.37), dust);
  vec3 primer = vec3(0.35, 0.36, 0.37);
  vec3 rustC = vec3(0.36, 0.15, 0.05);
  alb = mix(mix(paint, primer, chip), rustC, rust);
  rough = mix(0.3 + dust * 0.4, 0.9, chip);
  ao = 1.0 - chip * 0.2;
  metal = (chip - rust) * 0.8;
}`,
  },
  rust: {
    normal: 2.4,
    body: /* glsl */ `
float H(vec2 uv) {
  float scale = kTileFbm(uv, 14.0, 5, 4.0);
  float pits = smoothstep(0.12, 0.0, kTileWorley(uv, 30.0, 2.0).x);
  return scale * 0.7 - pits * 0.3;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float n = kTileFbm(uv, 8.0, 5, 6.0);
  vec3 a = vec3(0.24, 0.09, 0.035);
  vec3 b = vec3(0.47, 0.22, 0.08);
  vec3 c = vec3(0.16, 0.12, 0.1);
  alb = mix(mix(a, b, smoothstep(0.3, 0.7, n)), c, smoothstep(0.65, 0.85, h));
  float bare = smoothstep(0.7, 0.78, kTileFbm(uv, 4.0, 4, 13.0));
  alb = mix(alb, vec3(0.4, 0.4, 0.41), bare);
  rough = mix(0.9, 0.45, bare);
  ao = mix(0.5, 1.0, h);
  metal = bare;
}`,
  },
  bark: {
    normal: 3.2,
    body: /* glsl */ `
float H(vec2 uv) {
  float ridges = kTileWorley(vec2(uv.x * 4.0, uv.y), 2.0, 3.0).x;
  float fiss = kTilePerlin(vec2(uv.x * 10.0, uv.y * 2.0), vec2(10.0, 2.0), 5.0);
  return smoothstep(0.0, 0.6, ridges) * 0.5 + fiss * 0.4 + kTileFbm(uv, 16.0, 3, 1.0) * 0.1;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 dark = vec3(0.07, 0.05, 0.035);
  vec3 lite = vec3(0.24, 0.19, 0.14);
  alb = mix(dark, lite, smoothstep(0.25, 0.85, h));
  float moss = smoothstep(0.6, 0.72, kTileFbm(uv, 3.0, 4, 8.0));
  alb = mix(alb, vec3(0.12, 0.16, 0.06), moss * 0.6);
  rough = 0.95;
  ao = mix(0.35, 1.0, smoothstep(0.1, 0.7, h));
  metal = 0.0;
}`,
  },
  cloth: {
    normal: 1.2,
    body: /* glsl */ `
float H(vec2 uv) {
  vec2 p = uv * 96.0;
  float twill = 0.5 + 0.5 * sin((p.x + p.y) * 3.14159);
  float warp = 0.5 + 0.5 * sin(p.x * 6.2831853);
  float weft = 0.5 + 0.5 * sin(p.y * 6.2831853);
  float wrinkle = kTileFbm(uv, 3.0, 4, 5.0);
  return mix(warp, weft, step(0.5, fract(p.x * 0.5 + p.y * 0.5))) * 0.25 + twill * 0.15 + wrinkle * 0.6;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 base = vec3(0.7) * (0.85 + kTileFbm(uv, 8.0, 3, 2.0) * 0.25);
  float wear = smoothstep(0.55, 0.85, kTileFbm(uv, 5.0, 4, 9.0));
  float stain = smoothstep(0.62, 0.8, kTileFbm(uv, 3.0, 4, 13.0));
  alb = mix(base, base * 1.18, wear * 0.4);
  alb = mix(alb, alb * vec3(0.55, 0.45, 0.38), stain * 0.7);
  rough = 0.92;
  ao = mix(0.7, 1.0, h);
  metal = 0.0;
}`,
  },
  skin: {
    normal: 0.7,
    body: /* glsl */ `
float H(vec2 uv) {
  float pores = smoothstep(0.18, 0.0, kTileWorley(uv, 90.0, 1.0).x);
  return 0.6 - pores * 0.2 + kTileFbm(uv, 12.0, 3, 2.0) * 0.1;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float mottle = kTileFbm(uv, 6.0, 4, 3.0);
  alb = vec3(0.8, 0.72, 0.66) * (0.9 + mottle * 0.15);
  alb = mix(alb, alb * vec3(1.05, 0.88, 0.85), smoothstep(0.55, 0.8, kTileFbm(uv, 3.0, 3, 7.0)) * 0.5);
  rough = 0.52 + (1.0 - h) * 0.15;
  ao = 1.0;
  metal = 0.0;
}`,
  },
  zskin: {
    normal: 1.6,
    body: /* glsl */ `
float H(vec2 uv) {
  vec3 v = kTileWorley(uv, 7.0, 4.0);
  float vein = smoothstep(0.03, 0.0, v.y - v.x);
  float sore = smoothstep(0.6, 0.7, kTileFbm(uv, 5.0, 4, 2.0));
  return 0.55 + vein * 0.15 - sore * 0.25 + kTileFbm(uv, 24.0, 3, 1.0) * 0.12;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  vec3 v = kTileWorley(uv, 7.0, 4.0);
  float vein = smoothstep(0.03, 0.0, v.y - v.x);
  float bruise = smoothstep(0.45, 0.75, kTileFbm(uv, 3.0, 4, 6.0));
  float sore = smoothstep(0.6, 0.7, kTileFbm(uv, 5.0, 4, 2.0));
  float grime = smoothstep(0.5, 0.8, kTileFbm(uv, 8.0, 3, 11.0));
  vec3 c = vec3(0.7, 0.72, 0.62);
  c = mix(c, vec3(0.42, 0.38, 0.5), bruise * 0.5);
  c = mix(c, vec3(0.25, 0.3, 0.35), vein * 0.6);
  c = mix(c, vec3(0.32, 0.05, 0.04), sore * 0.85);
  alb = c * (1.0 - grime * 0.35);
  rough = mix(0.62, 0.3, sore);
  ao = mix(0.6, 1.0, h);
  metal = 0.0;
}`,
  },
  gunmetal: {
    normal: 0.8,
    body: /* glsl */ `
float H(vec2 uv) {
  return 0.6 + kTileValue(vec2(uv.x * 600.0, uv.y * 8.0), vec2(600.0, 8.0), 1.0) * 0.06 + kTileFbm(uv, 20.0, 3, 2.0) * 0.06;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float wear = smoothstep(0.6, 0.75, kTileFbm(uv, 6.0, 4, 3.0));
  alb = mix(vec3(0.08, 0.085, 0.09), vec3(0.42, 0.42, 0.43), wear);
  rough = mix(0.42, 0.28, wear) + kTileValue(uv * 200.0, vec2(200.0), 5.0) * 0.08;
  ao = 1.0;
  metal = 1.0;
}`,
  },
  crate: {
    normal: 2.4,
    body: /* glsl */ `
float H(vec2 uv) {
  float fx = fract(uv.x * 5.0);
  float slat = smoothstep(0.0, 0.04, fx) * smoothstep(1.0, 0.96, fx);
  float frame = step(0.88, max(abs(uv.x - 0.5), abs(uv.y - 0.5)) * 2.0);
  float diag = smoothstep(0.06, 0.04, abs(uv.x - uv.y));
  float g = kTileValue(vec2(uv.x * 900.0, uv.y * 6.0), vec2(900.0, 6.0), 1.0);
  return max(slat * 0.6 + g * 0.08, max(frame, diag) * 0.9);
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float tone = kHash12(vec2(floor(uv.x * 5.0), 2.0));
  vec3 wood = mix(vec3(0.33, 0.24, 0.14), vec3(0.5, 0.38, 0.24), tone);
  wood *= 0.85 + kTileValue(vec2(uv.x * 900.0, uv.y * 6.0), vec2(900.0, 6.0), 1.0) * 0.25;
  float stencil = step(0.25, uv.x) * step(uv.x, 0.75) * step(0.42, uv.y) * step(uv.y, 0.58)
    * step(0.5, kTileValue(uv * vec2(24.0, 48.0), vec2(24.0, 48.0), 4.0));
  alb = mix(wood, vec3(0.06, 0.06, 0.05), stencil * 0.7);
  rough = 0.85;
  ao = mix(0.4, 1.0, smoothstep(0.0, 0.5, h));
  metal = 0.0;
}`,
  },
  leaves: {
    normal: 1.5,
    body: /* glsl */ `
float leafMask(vec2 uv, out float vein) {
  vec3 w = kTileWorley(uv, 6.0, 5.0);
  vec2 p = uv * 6.0;
  vec2 c = floor(p) + kHash22(mod(floor(p), vec2(6.0)) + 5.0 * 7.7);
  vec2 d = p - c;
  float a = w.z * 6.28;
  vec2 r = vec2(cos(a) * d.x + sin(a) * d.y, -sin(a) * d.x + cos(a) * d.y);
  float leaf = smoothstep(0.02, -0.02, length(r * vec2(1.0, 1.9)) - 0.42);
  vein = smoothstep(0.03, 0.0, abs(r.y)) * leaf;
  return max(leaf, step(w.x, 0.25));
}
float H(vec2 uv) {
  float vein;
  float m = leafMask(uv, vein);
  return m * 0.6 - vein * 0.2 + kTileFbm(uv, 8.0, 3, 2.0) * 0.2;
}
void S(vec2 uv, float h, out vec3 alb, out float rough, out float ao, out float metal) {
  float vein;
  float m = leafMask(uv, vein);
  float tone = kTileFbm(uv, 4.0, 3, 9.0);
  alb = mix(vec3(0.06, 0.1, 0.03), vec3(0.17, 0.22, 0.06), tone);
  alb = mix(alb, vec3(0.28, 0.2, 0.06), smoothstep(0.62, 0.75, kTileFbm(uv, 3.0, 3, 21.0)) * 0.6);
  alb += vein * 0.04;
  rough = 0.72;
  ao = mix(0.5, 1.0, h);
  metal = m;
}`,
  },
};

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

function fragFor(def: SurfaceDef): string {
  return /* glsl */ `
precision highp float;
layout(location = 0) out vec4 oAlbedo;
layout(location = 1) out vec4 oNrao;
varying vec2 vUv;
uniform float uTexel;
uniform float uNormal;
uniform vec3 uColorA;
${GLSL_TILE_NOISE}
${def.body}
void main() {
  vec2 uv = vUv;
  float h = H(uv);
  float e = uTexel;
  float hx = H(fract(uv + vec2(e, 0.0))) - H(fract(uv - vec2(e, 0.0)));
  float hy = H(fract(uv + vec2(0.0, e))) - H(fract(uv - vec2(0.0, e)));
  // Height differences across two texels, normalised so strength is resolution independent.
  vec3 n = normalize(vec3(-hx * uNormal, -hy * uNormal, 1.0));
  vec3 alb;
  float rough;
  float ao;
  float metal;
  S(uv, h, alb, rough, ao, metal);
  #ifdef ALPHA_HEIGHT
  oAlbedo = vec4(clamp(alb, 0.0, 1.0), clamp(h, 0.0, 1.0));
  #else
  oAlbedo = vec4(clamp(alb, 0.0, 1.0), clamp(metal, 0.0, 1.0));
  #endif
  oNrao = vec4(n.xy * 0.5 + 0.5, clamp(rough, 0.04, 1.0), clamp(ao, 0.0, 1.0));
}
`;
}

export class TexGen {
  private cache = new Map<string, PbrSet>();
  private targets: THREE.WebGLRenderTarget[] = [];
  private quad: THREE.Mesh;
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private aniso: number;

  constructor(
    private renderer: THREE.WebGLRenderer,
    /** Resolution for hero surfaces (terrain, walls); others use half. */
    private heroSize: number,
  ) {
    const tri = new THREE.BufferGeometry();
    tri.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    tri.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    this.quad = new THREE.Mesh(tri);
    this.quad.frustumCulled = false;
    this.aniso = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  }

  /** Generate (or fetch) a texture set. `variant` keys distinct tints of the same surface. */
  get(kind: TexKind, opts: { color?: THREE.ColorRepresentation; variant?: string } = {}): PbrSet {
    const key = `${kind}:${opts.variant ?? ""}`;
    const hit = this.cache.get(key);
    if (hit) return hit;
    const def = SURFACES[kind];
    const size = def.hero ? this.heroSize : Math.max(256, this.heroSize / 2);
    const rt = new THREE.WebGLRenderTarget(size, size, {
      count: 2,
      type: THREE.UnsignedByteType,
      format: THREE.RGBAFormat,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.RepeatWrapping,
      wrapT: THREE.RepeatWrapping,
    });
    rt.textures[0]!.colorSpace = THREE.SRGBColorSpace;
    rt.textures[1]!.colorSpace = THREE.NoColorSpace;
    for (const t of rt.textures) {
      t.anisotropy = this.aniso;
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
    }
    const mat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: VERT,
      fragmentShader: fragFor(def),
      defines: def.alphaHeight ? { ALPHA_HEIGHT: "" } : {},
      uniforms: {
        uTexel: { value: 1 / size },
        uNormal: { value: def.normal * (size / 1024) * 1.6 },
        uColorA: { value: new THREE.Color(opts.color ?? 0x777777) },
      },
      depthTest: false,
      depthWrite: false,
    });
    this.quad.material = mat;
    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(rt);
    this.renderer.render(this.quad, this.cam);
    this.renderer.setRenderTarget(prev);
    mat.dispose();
    this.targets.push(rt);
    const set: PbrSet = { map: rt.textures[0]!, nrao: rt.textures[1]!, size };
    this.cache.set(key, set);
    return set;
  }

  dispose(): void {
    for (const rt of this.targets) rt.dispose();
    this.targets = [];
    this.cache.clear();
    this.quad.geometry.dispose();
  }
}

/**
 * Patch a MeshStandardMaterial to read a packed NRAO texture through `normalMap`:
 * RG → tangent normal, B → roughness, A → occlusion; albedo alpha → metal mask.
 */
export function patchPbr(mat: THREE.MeshStandardMaterial, aoStrength = 1): void {
  const prevCompile = mat.onBeforeCompile;
  mat.onBeforeCompile = (shader, renderer) => {
    prevCompile?.call(mat, shader, renderer);
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <roughnessmap_fragment>",
        /* glsl */ `float roughnessFactor = roughness;
#ifdef USE_NORMALMAP
  vec4 kNrao = texture2D( normalMap, vNormalMapUv );
  roughnessFactor *= kNrao.b;
#else
  vec4 kNrao = vec4( 0.5, 0.5, 1.0, 1.0 );
#endif`,
      )
      .replace(
        "#include <metalnessmap_fragment>",
        /* glsl */ `float metalnessFactor = metalness;
#if defined( USE_MAP ) && !defined( KD_NO_METAL_MASK )
  metalnessFactor *= sampledDiffuseColor.a;
#endif`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        /* glsl */ `#ifdef USE_NORMALMAP_TANGENTSPACE
  vec3 mapN = vec3( kNrao.rg * 2.0 - 1.0, 0.0 );
  mapN.xy *= normalScale;
  mapN.z = sqrt( max( 1e-4, 1.0 - dot( mapN.xy, mapN.xy ) ) );
  normal = normalize( tbn * mapN );
#endif`,
      )
      .replace(
        "#include <aomap_fragment>",
        /* glsl */ `{
  float ambientOcclusion = mix( 1.0, kNrao.a, ${aoStrength.toFixed(3)} );
  reflectedLight.indirectDiffuse *= ambientOcclusion;
  #if defined( USE_ENVMAP ) && defined( STANDARD )
    float dotNVk = saturate( dot( geometryNormal, geometryViewDir ) );
    reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVk, ambientOcclusion, material.roughness );
  #endif
}`,
      );
  };
  const prevKey = mat.customProgramCacheKey.bind(mat);
  mat.customProgramCacheKey = () => `${prevKey()}|kdpbr${aoStrength}`;
}

export type PbrOpts = {
  color?: THREE.ColorRepresentation;
  roughness?: number;
  metalness?: number;
  normalScale?: number;
  puddles?: boolean;
  side?: THREE.Side;
  vertexColors?: boolean;
  aoStrength?: number;
  emissive?: THREE.ColorRepresentation;
  emissiveIntensity?: number;
  alphaTest?: number;
  flatShading?: boolean;
  dry?: boolean;
  noMetalMask?: boolean;
};

export function pbrMaterial(set: PbrSet, o: PbrOpts = {}): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({
    color: o.color ?? 0xffffff,
    map: set.map,
    normalMap: set.nrao,
    roughness: o.roughness ?? 1,
    metalness: o.metalness ?? 1,
    side: o.side ?? THREE.FrontSide,
    vertexColors: !!o.vertexColors,
    flatShading: !!o.flatShading,
  });
  m.normalScale.set(o.normalScale ?? 1, o.normalScale ?? 1);
  if (o.emissive !== undefined) {
    m.emissive.set(o.emissive);
    m.emissiveIntensity = o.emissiveIntensity ?? 1;
  }
  if (o.alphaTest) m.alphaTest = o.alphaTest;
  if (o.puddles) m.defines = { ...m.defines, KD_PUDDLES: "" };
  if (o.dry) m.defines = { ...m.defines, KD_DRY: "" };
  if (o.noMetalMask) m.defines = { ...m.defines, KD_NO_METAL_MASK: "" };
  patchPbr(m, o.aoStrength ?? 1);
  return m;
}

/**
 * Replace a geometry's UVs with box projection from its (world or local) positions so
 * texel density is the same on every face regardless of the original box size.
 */
export function boxUV(geo: THREE.BufferGeometry, tile: number, offset = 0): THREE.BufferGeometry {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const nor = geo.attributes.normal as THREE.BufferAttribute | undefined;
  if (!nor) geo.computeVertexNormals();
  const n = geo.attributes.normal as THREE.BufferAttribute;
  const uv = new Float32Array(pos.count * 2);
  const k = 1 / tile;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ax = Math.abs(n.getX(i));
    const ay = Math.abs(n.getY(i));
    const az = Math.abs(n.getZ(i));
    let u: number;
    let v: number;
    if (ay >= ax && ay >= az) {
      u = x;
      v = z;
    } else if (ax >= az) {
      u = z * Math.sign(n.getX(i) || 1);
      v = y;
    } else {
      u = -x * Math.sign(n.getZ(i) || 1);
      v = y;
    }
    uv[i * 2] = u * k + offset;
    uv[i * 2 + 1] = v * k + offset * 0.37;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geo;
}

/** Shared GLSL snippets: hashing, value/gradient noise, fbm (plain and tileable). */

export const GLSL_HASH = /* glsl */ `
float kHash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float kHash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 kHash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
vec3 kHash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
`;

export const GLSL_NOISE = /* glsl */ `
${GLSL_HASH}
float kValueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = kHash12(i);
  float b = kHash12(i + vec2(1.0, 0.0));
  float c = kHash12(i + vec2(0.0, 1.0));
  float d = kHash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float kFbm(vec2 p, int oct) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 8; i++) {
    if (i >= oct) break;
    s += a * kValueNoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 11.7;
    a *= 0.5;
  }
  return s;
}
`;

/** Tileable noise: every lattice coordinate is wrapped by \`per\`, so a unit tile repeats seamlessly. */
export const GLSL_TILE_NOISE = /* glsl */ `
${GLSL_HASH}
float kTileHash(vec2 i, vec2 per, float seed) {
  i = mod(i, per);
  return kHash12(i + seed * 17.13);
}
float kTileValue(vec2 p, vec2 per, float seed) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = kTileHash(i, per, seed);
  float b = kTileHash(i + vec2(1.0, 0.0), per, seed);
  float c = kTileHash(i + vec2(0.0, 1.0), per, seed);
  float d = kTileHash(i + vec2(1.0, 1.0), per, seed);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
vec2 kTileGrad(vec2 i, vec2 per, float seed) {
  float a = kTileHash(i, per, seed) * 6.2831853;
  return vec2(cos(a), sin(a));
}
float kTilePerlin(vec2 p, vec2 per, float seed) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(kTileGrad(i, per, seed), f);
  float b = dot(kTileGrad(i + vec2(1.0, 0.0), per, seed), f - vec2(1.0, 0.0));
  float c = dot(kTileGrad(i + vec2(0.0, 1.0), per, seed), f - vec2(0.0, 1.0));
  float d = dot(kTileGrad(i + vec2(1.0, 1.0), per, seed), f - vec2(1.0, 1.0));
  return 0.5 + 0.7 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
/** fbm over a [0,1) tile; \`freq\` must be an integer so the tile wraps. */
float kTileFbm(vec2 uv, float freq, int oct, float seed) {
  float s = 0.0;
  float a = 0.5;
  float norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= oct) break;
    s += a * kTilePerlin(uv * freq, vec2(freq), seed + float(i) * 3.1);
    norm += a;
    freq *= 2.0;
    a *= 0.5;
  }
  return s / norm;
}
/** Worley (cellular) distance over a tile. Returns (F1, F2, cell id). */
vec3 kTileWorley(vec2 uv, float freq, float seed) {
  vec2 p = uv * freq;
  vec2 i = floor(p);
  vec2 f = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  float id = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 cell = mod(i + g, vec2(freq));
      vec2 o = kHash22(cell + seed * 7.7);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1) {
        f2 = f1;
        f1 = d;
        id = kHash12(cell + seed);
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  return vec3(sqrt(f1), sqrt(f2), id);
}
`;

/** Linear <-> sRGB helpers. */
export const GLSL_COLOR = /* glsl */ `
vec3 kToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
vec3 kToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float kLuma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}
`;

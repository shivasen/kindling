import * as THREE from "three";
import { GLSL_COLOR, GLSL_HASH } from "./glsl";
import type { GfxSettings } from "./quality";
import type { SkySystem } from "./sky";

/**
 * HDR post-processing pipeline.
 *
 * The scene is rendered once into a half-float target with a depth texture; every
 * screen-space effect reuses that depth rather than re-rendering the scene (which is
 * what three's GTAO/SSR passes would do and would double the draw calls).
 *
 *   scene ─┬─ SAO (½) ─ bilateral blur
 *          ├─ bloom: prefilter → 6-level down/up chain (½ … 1/64)
 *          ├─ light shafts: sky mask (¼) → 2× radial blur
 *          ├─ eye adaptation: log-luminance 64² → 1² → temporal smoothing
 *          └─ [combine → DOF → motion blur] → grade (AgX, CDL, vignette, grain) → FXAA/CAS → screen
 */

const FS_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const SAO_FRAG = /* glsl */ `
uniform sampler2D tDepth;
uniform mat4 uProjInv;
uniform vec2 uTexel;
uniform float uRadius;
uniform float uIntensity;
uniform float uBias;
uniform float uProjScale;
uniform float uFrame;
varying vec2 vUv;

vec3 viewPos(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  vec4 p = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}

void main() {
  float d = texture2D(tDepth, vUv).x;
  if (d >= 0.99999) {
    gl_FragColor = vec4(1.0);
    return;
  }
  vec3 P = viewPos(vUv);
  vec3 r = viewPos(vUv + vec2(uTexel.x, 0.0));
  vec3 l = viewPos(vUv - vec2(uTexel.x, 0.0));
  vec3 t = viewPos(vUv + vec2(0.0, uTexel.y));
  vec3 b = viewPos(vUv - vec2(0.0, uTexel.y));
  vec3 dx = abs(r.z - P.z) < abs(P.z - l.z) ? r - P : P - l;
  vec3 dy = abs(t.z - P.z) < abs(P.z - b.z) ? t - P : P - b;
  vec3 N = normalize(cross(dx, dy));

  float ssR = min(uProjScale * uRadius / -P.z, 90.0);
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uFrame * 5.588238, vec2(0.06711056, 0.00583715))));
  float rot = ign * 6.2831853;
  float r2 = uRadius * uRadius;
  float sum = 0.0;
  const int N_SAMPLES = 14;
  for (int i = 0; i < N_SAMPLES; i++) {
    float a = (float(i) + 0.5) / float(N_SAMPLES);
    float ang = a * 43.98 + rot;
    vec2 off = vec2(cos(ang), sin(ang)) * a * ssR * uTexel;
    vec3 Q = viewPos(vUv + off);
    vec3 v = Q - P;
    float vv = dot(v, v);
    float vn = dot(v, N);
    float f = max(r2 - vv, 0.0);
    sum += f * f * f * max((vn - uBias) / (0.01 + vv), 0.0);
  }
  float ao = max(0.0, 1.0 - sum * uIntensity / (r2 * r2 * r2) * (5.0 / float(N_SAMPLES)));
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}
`;

const BLUR_AO_FRAG = /* glsl */ `
uniform sampler2D tAO;
uniform sampler2D tDepth;
uniform vec2 uDir;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;
float lin(float d) {
  return uNear * uFar / (uFar - d * (uFar - uNear));
}
void main() {
  float zc = lin(texture2D(tDepth, vUv).x);
  float sum = 0.0;
  float wsum = 0.0;
  for (int i = -3; i <= 3; i++) {
    vec2 uv = vUv + uDir * float(i);
    float z = lin(texture2D(tDepth, uv).x);
    float w = exp(-float(i * i) * 0.18) * max(0.0, 1.0 - abs(z - zc) / (0.05 * zc + 0.1));
    sum += texture2D(tAO, uv).r * w;
    wsum += w;
  }
  float ao = sum / max(wsum, 1e-4);
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}
`;

const BLOOM_PRE_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
uniform float uExposure;
varying vec2 vUv;
${GLSL_COLOR}
vec3 karis(vec3 c) {
  return c / (1.0 + kLuma(c));
}
vec3 thresh(vec3 c) {
  // Threshold on exposed brightness, but keep the result in scene units: exposure is applied once, in the grade.
  vec3 e = c * uExposure;
  float br = max(e.r, max(e.g, e.b));
  float rq = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  rq = rq * rq / (4.0 * uKnee + 1e-4);
  float w = max(rq, br - uThreshold) / max(br, 1e-4);
  return c * w;
}
void main() {
  vec2 t = uTexel;
  vec3 a = thresh(texture2D(tIn, vUv + t * vec2(-1.0, -1.0)).rgb);
  vec3 b = thresh(texture2D(tIn, vUv + t * vec2(1.0, -1.0)).rgb);
  vec3 c = thresh(texture2D(tIn, vUv + t * vec2(-1.0, 1.0)).rgb);
  vec3 d = thresh(texture2D(tIn, vUv + t * vec2(1.0, 1.0)).rgb);
  // Karis-weighted average suppresses single-pixel fireflies.
  float wa = 1.0 / (1.0 + kLuma(a));
  float wb = 1.0 / (1.0 + kLuma(b));
  float wc = 1.0 / (1.0 + kLuma(c));
  float wd = 1.0 / (1.0 + kLuma(d));
  vec3 col = (a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd);
  gl_FragColor = vec4(min(col, vec3(64.0)), 1.0);
}
`;

const DOWN_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 a = texture2D(tIn, vUv + t * vec2(-2.0, -2.0)).rgb;
  vec3 b = texture2D(tIn, vUv + t * vec2(0.0, -2.0)).rgb;
  vec3 c = texture2D(tIn, vUv + t * vec2(2.0, -2.0)).rgb;
  vec3 d = texture2D(tIn, vUv + t * vec2(-2.0, 0.0)).rgb;
  vec3 e = texture2D(tIn, vUv).rgb;
  vec3 f = texture2D(tIn, vUv + t * vec2(2.0, 0.0)).rgb;
  vec3 g = texture2D(tIn, vUv + t * vec2(-2.0, 2.0)).rgb;
  vec3 h = texture2D(tIn, vUv + t * vec2(0.0, 2.0)).rgb;
  vec3 i = texture2D(tIn, vUv + t * vec2(2.0, 2.0)).rgb;
  vec3 j = texture2D(tIn, vUv + t * vec2(-1.0, -1.0)).rgb;
  vec3 k = texture2D(tIn, vUv + t * vec2(1.0, -1.0)).rgb;
  vec3 l = texture2D(tIn, vUv + t * vec2(-1.0, 1.0)).rgb;
  vec3 m = texture2D(tIn, vUv + t * vec2(1.0, 1.0)).rgb;
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}
`;

const UP_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform float uScatter;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 col = texture2D(tIn, vUv).rgb * 4.0;
  col += (texture2D(tIn, vUv + vec2(-t.x, 0.0)).rgb + texture2D(tIn, vUv + vec2(t.x, 0.0)).rgb
        + texture2D(tIn, vUv + vec2(0.0, -t.y)).rgb + texture2D(tIn, vUv + vec2(0.0, t.y)).rgb) * 2.0;
  col += texture2D(tIn, vUv + vec2(-t.x, -t.y)).rgb + texture2D(tIn, vUv + vec2(t.x, -t.y)).rgb
       + texture2D(tIn, vUv + vec2(-t.x, t.y)).rgb + texture2D(tIn, vUv + vec2(t.x, t.y)).rgb;
  gl_FragColor = vec4(col / 16.0 * uScatter, 1.0);
}
`;

const GOD_MASK_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform sampler2D tDepth;
uniform vec2 uSun;
uniform float uAspect;
varying vec2 vUv;
void main() {
  float d = texture2D(tDepth, vUv).x;
  float sky = step(0.99999, d);
  vec3 c = min(texture2D(tIn, vUv).rgb, vec3(12.0));
  float r = length((vUv - uSun) * vec2(uAspect, 1.0));
  gl_FragColor = vec4(c * sky * clamp(1.0 - r * 1.25, 0.0, 1.0), 1.0);
}
`;

const GOD_BLUR_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform vec2 uSun;
uniform float uDensity;
uniform float uDecay;
varying vec2 vUv;
void main() {
  const int N = 40;
  vec2 delta = (vUv - uSun) * uDensity / float(N);
  vec2 tc = vUv;
  vec3 acc = vec3(0.0);
  float illum = 1.0;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  tc -= delta * ign;
  for (int i = 0; i < N; i++) {
    tc -= delta;
    acc += texture2D(tIn, tc).rgb * illum;
    illum *= uDecay;
  }
  gl_FragColor = vec4(acc / float(N), 1.0);
}
`;

const LUM_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform vec2 uTexel;
varying vec2 vUv;
${GLSL_COLOR}
void main() {
  float s = 0.0;
  for (int y = -1; y <= 2; y++) {
    for (int x = -1; x <= 2; x++) {
      vec3 c = texture2D(tIn, vUv + (vec2(float(x), float(y)) - 0.5) * uTexel).rgb;
      s += log(max(kLuma(c), 1e-4));
    }
  }
  float l = s / 16.0;
  gl_FragColor = vec4(l, l, l, 1.0);
}
`;

const LUM_DOWN_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  float s = 0.0;
  for (int y = -1; y <= 2; y++) {
    for (int x = -1; x <= 2; x++) {
      s += texture2D(tIn, vUv + (vec2(float(x), float(y)) - 0.5) * uTexel).r;
    }
  }
  float l = s / 16.0;
  gl_FragColor = vec4(l, l, l, 1.0);
}
`;

const ADAPT_FRAG = /* glsl */ `
uniform sampler2D tPrev;
uniform sampler2D tCur;
uniform float uRate;
varying vec2 vUv;
void main() {
  float p = texture2D(tPrev, vec2(0.5)).r;
  float c = texture2D(tCur, vec2(0.5)).r;
  float l = p + (c - p) * uRate;
  gl_FragColor = vec4(l, l, l, 1.0);
}
`;

const COMBINE_CHUNK = /* glsl */ `
  c *= mix(1.0, texture2D(tAO, uv).r, uAOAmt);
  c += texture2D(tBloom, uv).rgb * uBloom;
  c += texture2D(tGod, uv).rgb * uGodCol * uGodAmt;
`;

const COMBINE_FRAG = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tAO;
uniform sampler2D tBloom;
uniform sampler2D tGod;
uniform float uAOAmt;
uniform float uBloom;
uniform float uGodAmt;
uniform vec3 uGodCol;
varying vec2 vUv;
void main() {
  vec2 uv = vUv;
  vec3 c = texture2D(tScene, uv).rgb;
  ${COMBINE_CHUNK}
  gl_FragColor = vec4(c, 1.0);
}
`;

const DOF_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform sampler2D tDepth;
uniform vec2 uTexel;
uniform float uFocus;
uniform float uScale;
uniform float uMaxBlur;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;
float lin(float d) {
  return uNear * uFar / (uFar - d * (uFar - uNear));
}
float coc(float z) {
  return clamp(abs(1.0 / uFocus - 1.0 / z) * uScale, 0.0, 1.0) * uMaxBlur;
}
void main() {
  float cz = lin(texture2D(tDepth, vUv).x);
  float cs = coc(cz);
  vec3 col = texture2D(tIn, vUv).rgb;
  float tot = 1.0;
  float radius = 0.9;
  float ang = 0.0;
  for (int i = 0; i < 90; i++) {
    if (radius >= uMaxBlur) break;
    vec2 tc = vUv + vec2(cos(ang), sin(ang)) * uTexel * radius;
    vec3 sc = texture2D(tIn, tc).rgb;
    float sz = lin(texture2D(tDepth, tc).x);
    float ss = coc(sz);
    if (sz > cz) ss = clamp(ss, 0.0, cs * 2.0);
    float m = smoothstep(radius - 0.5, radius + 0.5, ss);
    col += mix(col / tot, sc, m);
    tot += 1.0;
    radius += 0.9 / radius;
    ang += 2.39996323;
  }
  gl_FragColor = vec4(col / tot, 1.0);
}
`;

const MB_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform sampler2D tDepth;
uniform mat4 uInvViewProj;
uniform mat4 uPrevViewProj;
uniform float uStrength;
uniform float uNear;
uniform float uFar;
varying vec2 vUv;
float lin(float d) {
  return uNear * uFar / (uFar - d * (uFar - uNear));
}
void main() {
  float d = texture2D(tDepth, vUv).x;
  vec4 wp = uInvViewProj * vec4(vUv * 2.0 - 1.0, min(d, 0.99999) * 2.0 - 1.0, 1.0);
  wp /= wp.w;
  vec4 pp = uPrevViewProj * vec4(wp.xyz, 1.0);
  vec2 puv = pp.xy / pp.w * 0.5 + 0.5;
  vec2 vel = (vUv - puv) * uStrength;
  float len = length(vel);
  if (len > 0.035) vel *= 0.035 / len;
  vel *= smoothstep(3.5, 8.0, lin(d));
  vec3 col = vec3(0.0);
  const int N = 10;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  for (int i = 0; i < N; i++) {
    float t = (float(i) + ign) / float(N) - 0.5;
    col += texture2D(tIn, vUv + vel * t).rgb;
  }
  gl_FragColor = vec4(col / float(N), 1.0);
}
`;

const GRADE_FRAG = /* glsl */ `
uniform sampler2D tScene;
uniform sampler2D tAO;
uniform sampler2D tBloom;
uniform sampler2D tGod;
uniform sampler2D tLum;
uniform float uAOAmt;
uniform float uBloom;
uniform float uGodAmt;
uniform vec3 uGodCol;
uniform float uExposure;
uniform float uAdapt;
uniform vec3 uWB;
uniform float uContrast;
uniform float uSat;
uniform float uLookPow;
uniform vec3 uLift;
uniform vec3 uGain;
uniform vec3 uShadowTint;
uniform vec3 uHighTint;
uniform float uVignette;
uniform float uGrain;
uniform float uCA;
uniform float uTime;
uniform float uLowHealth;
uniform float uHurt;
uniform float uFade;
uniform float uLetterbox;
uniform float uAspect;
varying vec2 vUv;
${GLSL_COLOR}
${GLSL_HASH}

const mat3 SRGB_TO_2020 = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
const mat3 R2020_TO_SRGB = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
const mat3 AGX_IN = mat3(
  vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
  vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
  vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
const mat3 AGX_OUT = mat3(
  vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
  vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
  vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));

vec3 agxCurve(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

vec3 agx(vec3 c) {
  c = AGX_IN * (SRGB_TO_2020 * c);
  c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.500999, 0.0, 1.0);
  c = agxCurve(c);
  // Look: a little punch in the sigmoid domain.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = pow(max(c, 0.0), vec3(uLookPow));
  c = l + uSat * (c - l);
  c = AGX_OUT * c;
  c = pow(max(c, 0.0), vec3(2.2));
  return clamp(R2020_TO_SRGB * c, 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  vec2 dc = uv - 0.5;
  float r2 = dot(dc * vec2(uAspect, 1.0), dc * vec2(uAspect, 1.0));
  vec3 c;
  if (uCA > 0.0) {
    vec2 off = dc * r2 * uCA * 0.0035;
    c = vec3(texture2D(tScene, uv + off).r, texture2D(tScene, uv).g, texture2D(tScene, uv - off).b);
  } else {
    c = texture2D(tScene, uv).rgb;
  }
  #ifdef COMBINE
  ${COMBINE_CHUNK}
  #endif

  float avg = exp(texture2D(tLum, vec2(0.5)).r);
  float adapt = clamp(pow(0.16 / max(avg, 1e-4), 0.5), 0.72, 1.75);
  c *= uExposure * mix(1.0, adapt, uAdapt);
  c *= uWB;

  // Danger: drain colour and pull the edges red.
  float hl = kLuma(c);
  c = mix(c, vec3(hl), uLowHealth * 0.55);

  c = agx(c);

  // Grade in display (sRGB-encoded) space so contrast, tints and grain behave perceptually.
  c = kToSrgb(c);
  float l = kLuma(c);
  c = mix(c, c * uShadowTint, 1.0 - smoothstep(0.0, 0.5, l));
  c = mix(c, c * uHighTint, smoothstep(0.55, 1.0, l));
  c = (c - 0.45) * uContrast + 0.45;
  c = c * uGain + uLift * (1.0 - c);

  float vig = smoothstep(1.0, 0.3, sqrt(r2) * 1.05);
  c *= mix(1.0, vig, uVignette);
  float edge = smoothstep(0.25, 0.9, sqrt(r2));
  float pulse = 0.65 + 0.35 * sin(uTime * 5.5);
  c = mix(c, vec3(0.42, 0.04, 0.03), edge * (uLowHealth * 0.5 * pulse + uHurt * 0.6));

  if (uGrain > 0.0) {
    float n = kHash12(gl_FragCoord.xy + fract(uTime * 13.7) * 431.0) + kHash12(gl_FragCoord.yx * 1.37 + fract(uTime * 7.3) * 97.0) - 1.0;
    c += n * uGrain * (1.0 - 0.5 * smoothstep(0.2, 0.9, kLuma(c)));
  }
  c *= 1.0 - uFade;
  float bar = uLetterbox * 0.11;
  if (uv.y < bar || uv.y > 1.0 - bar) c = vec3(0.0);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`;

const OUTPUT_FRAG = /* glsl */ `
uniform sampler2D tIn;
uniform vec2 uTexel;
uniform float uSharpen;
uniform float uFxaa;
varying vec2 vUv;
${GLSL_HASH}
float lum(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}
vec3 fxaa(vec2 uv) {
  vec2 r = uTexel;
  vec3 nw = texture2D(tIn, uv + vec2(-1.0, -1.0) * r).rgb;
  vec3 ne = texture2D(tIn, uv + vec2(1.0, -1.0) * r).rgb;
  vec3 sw = texture2D(tIn, uv + vec2(-1.0, 1.0) * r).rgb;
  vec3 se = texture2D(tIn, uv + vec2(1.0, 1.0) * r).rgb;
  vec3 m = texture2D(tIn, uv).rgb;
  float lNW = lum(nw);
  float lNE = lum(ne);
  float lSW = lum(sw);
  float lSE = lum(se);
  float lM = lum(m);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) return m;
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float red = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
  float rcpMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + red);
  dir = clamp(dir * rcpMin, vec2(-8.0), vec2(8.0)) * r;
  vec3 a = 0.5 * (texture2D(tIn, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tIn, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tIn, uv - dir * 0.5).rgb + texture2D(tIn, uv + dir * 0.5).rgb);
  float lb = lum(b);
  return (lb < lMin || lb > lMax) ? a : b;
}
void main() {
  vec3 c = uFxaa > 0.5 ? fxaa(vUv) : texture2D(tIn, vUv).rgb;
  if (uSharpen > 0.0) {
    vec3 n = texture2D(tIn, vUv + vec2(0.0, -uTexel.y)).rgb;
    vec3 s = texture2D(tIn, vUv + vec2(0.0, uTexel.y)).rgb;
    vec3 e = texture2D(tIn, vUv + vec2(uTexel.x, 0.0)).rgb;
    vec3 w = texture2D(tIn, vUv + vec2(-uTexel.x, 0.0)).rgb;
    vec3 mn = min(c, min(min(n, s), min(e, w)));
    vec3 mx = max(c, max(max(n, s), max(e, w)));
    // Contrast-adaptive: sharpen less where the local range is already high.
    vec3 amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, 1e-4), 0.0, 1.0));
    vec3 wgt = -amp * uSharpen * 0.2;
    c = clamp((c + (n + s + e + w) * wgt) / (1.0 + 4.0 * wgt), 0.0, 1.0);
  }
  c += (kHash12(gl_FragCoord.xy) + kHash12(gl_FragCoord.xy + 17.0) - 1.0) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}
`;

type RT = THREE.WebGLRenderTarget;

function makeRT(w: number, h: number, opts: { half?: boolean; depth?: boolean; samples?: number; nearest?: boolean } = {}): RT {
  const rt = new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), {
    type: opts.half === false ? THREE.UnsignedByteType : THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    depthBuffer: !!opts.depth,
    stencilBuffer: false,
    samples: opts.samples ?? 0,
    minFilter: opts.nearest ? THREE.NearestFilter : THREE.LinearFilter,
    magFilter: opts.nearest ? THREE.NearestFilter : THREE.LinearFilter,
    generateMipmaps: false,
  });
  rt.texture.colorSpace = THREE.NoColorSpace;
  if (opts.depth) {
    rt.depthTexture = new THREE.DepthTexture(Math.max(1, w), Math.max(1, h), THREE.UnsignedIntType);
    rt.depthTexture.minFilter = THREE.NearestFilter;
    rt.depthTexture.magFilter = THREE.NearestFilter;
  }
  return rt;
}

function shader(frag: string, uniforms: Record<string, THREE.IUniform>, defines: Record<string, string> = {}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: FS_VERT,
    fragmentShader: frag,
    uniforms,
    defines,
    depthTest: false,
    depthWrite: false,
  });
}

/** Per-frame look and state that the game drives. */
export type PostParams = {
  exposure: number;
  /** Colour-temperature multiplier in linear RGB. */
  wb: THREE.Color;
  contrast: number;
  saturation: number;
  lift: THREE.Color;
  gain: THREE.Color;
  shadowTint: THREE.Color;
  highTint: THREE.Color;
  vignette: number;
  lowHealth: number;
  hurt: number;
  fade: number;
  letterbox: number;
  /** Distance to keep in focus when depth of field is on (metres). */
  focus: number;
  /** Depth of field strength 0..1 (title screen, death, photo mode use more). */
  dofAmount: number;
  sunColor: THREE.Color;
  /** World-space direction of the body that casts light shafts. */
  sunDir: THREE.Vector3;
  shafts: number;
};

export function defaultPostParams(): PostParams {
  return {
    exposure: 1,
    wb: new THREE.Color(1, 1, 1),
    contrast: 1.04,
    saturation: 1.12,
    lift: new THREE.Color(0, 0, 0),
    gain: new THREE.Color(1, 1, 1),
    shadowTint: new THREE.Color(1, 1, 1),
    highTint: new THREE.Color(1, 1, 1),
    vignette: 0.32,
    lowHealth: 0,
    hurt: 0,
    fade: 0,
    letterbox: 0,
    focus: 10,
    dofAmount: 0,
    sunColor: new THREE.Color(1, 0.9, 0.7),
    sunDir: new THREE.Vector3(0, 1, 0),
    shafts: 1,
  };
}

export class PostFX {
  readonly params = defaultPostParams();
  /** Seconds the last few frames took, smoothed, for dynamic resolution and the HUD. */
  frameMs = 16;
  scale = 1;
  private cfg: GfxSettings;
  private quad: THREE.Mesh;
  private ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private sceneRT!: RT;
  private hdrA!: RT;
  private hdrB!: RT;
  private ldrRT!: RT;
  private aoA!: RT;
  private aoB!: RT;
  private bloom: RT[] = [];
  private godA!: RT;
  private godB!: RT;
  private lum64!: RT;
  private lum16!: RT;
  private lum4!: RT;
  private lum1!: RT;
  private adaptA!: RT;
  private adaptB!: RT;
  private adaptFresh = true;
  private w = 0;
  private h = 0;
  private outW = 0;
  private outH = 0;
  private frame = 0;
  private prevVP = new THREE.Matrix4();
  private curVP = new THREE.Matrix4();
  private invVP = new THREE.Matrix4();
  private hasPrev = false;
  private resizeHold = 0;
  private slowT = 0;
  private fastT = 0;
  private tmpV = new THREE.Vector3();
  private sunScreen = new THREE.Vector2(0.5, 0.5);
  private sizeV = new THREE.Vector2();

  private mSAO: THREE.ShaderMaterial;
  private mAOBlur: THREE.ShaderMaterial;
  private mBloomPre: THREE.ShaderMaterial;
  private mDown: THREE.ShaderMaterial;
  private mUp: THREE.ShaderMaterial;
  private mGodMask: THREE.ShaderMaterial;
  private mGodBlur: THREE.ShaderMaterial;
  private mLum: THREE.ShaderMaterial;
  private mLumDown: THREE.ShaderMaterial;
  private mAdapt: THREE.ShaderMaterial;
  private mCombine: THREE.ShaderMaterial;
  private mDOF: THREE.ShaderMaterial;
  private mMB: THREE.ShaderMaterial;
  private mGrade: THREE.ShaderMaterial;
  private mGradeC: THREE.ShaderMaterial;
  private mOut: THREE.ShaderMaterial;
  private white: THREE.DataTexture;
  private black: THREE.DataTexture;

  constructor(
    private renderer: THREE.WebGLRenderer,
    cfg: GfxSettings,
  ) {
    this.cfg = cfg;
    const tri = new THREE.BufferGeometry();
    tri.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    tri.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    this.quad = new THREE.Mesh(tri);
    this.quad.frustumCulled = false;
    this.white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    this.white.needsUpdate = true;
    this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    this.black.needsUpdate = true;

    const v2 = () => ({ value: new THREE.Vector2() });
    this.mSAO = shader(SAO_FRAG, {
      tDepth: { value: null },
      uProjInv: { value: new THREE.Matrix4() },
      uTexel: v2(),
      uRadius: { value: 1.4 },
      uIntensity: { value: 1.15 },
      uBias: { value: 0.025 },
      uProjScale: { value: 500 },
      uFrame: { value: 0 },
    });
    this.mAOBlur = shader(BLUR_AO_FRAG, {
      tAO: { value: null },
      tDepth: { value: null },
      uDir: v2(),
      uNear: { value: 0.1 },
      uFar: { value: 600 },
    });
    this.mBloomPre = shader(BLOOM_PRE_FRAG, {
      tIn: { value: null },
      uTexel: v2(),
      uThreshold: { value: 1.6 },
      uKnee: { value: 0.8 },
      uExposure: { value: 1 },
    });
    this.mDown = shader(DOWN_FRAG, { tIn: { value: null }, uTexel: v2() });
    this.mUp = shader(UP_FRAG, { tIn: { value: null }, uTexel: v2(), uScatter: { value: 0.8 } });
    this.mUp.blending = THREE.AdditiveBlending;
    this.mUp.transparent = true;
    this.mGodMask = shader(GOD_MASK_FRAG, {
      tIn: { value: null },
      tDepth: { value: null },
      uSun: { value: new THREE.Vector2(0.5, 0.5) },
      uAspect: { value: 1 },
    });
    this.mGodBlur = shader(GOD_BLUR_FRAG, {
      tIn: { value: null },
      uSun: { value: new THREE.Vector2(0.5, 0.5) },
      uDensity: { value: 0.9 },
      uDecay: { value: 0.97 },
    });
    this.mLum = shader(LUM_FRAG, { tIn: { value: null }, uTexel: v2() });
    this.mLumDown = shader(LUM_DOWN_FRAG, { tIn: { value: null }, uTexel: v2() });
    this.mAdapt = shader(ADAPT_FRAG, { tPrev: { value: null }, tCur: { value: null }, uRate: { value: 1 } });
    const combineU = () => ({
      tScene: { value: null },
      tAO: { value: this.white },
      tBloom: { value: this.black },
      tGod: { value: this.black },
      uAOAmt: { value: 0 },
      uBloom: { value: 0 },
      uGodAmt: { value: 0 },
      uGodCol: { value: new THREE.Color() },
    });
    this.mCombine = shader(COMBINE_FRAG, combineU());
    this.mDOF = shader(DOF_FRAG, {
      tIn: { value: null },
      tDepth: { value: null },
      uTexel: v2(),
      uFocus: { value: 10 },
      uScale: { value: 8 },
      uMaxBlur: { value: 9 },
      uNear: { value: 0.1 },
      uFar: { value: 600 },
    });
    this.mMB = shader(MB_FRAG, {
      tIn: { value: null },
      tDepth: { value: null },
      uInvViewProj: { value: new THREE.Matrix4() },
      uPrevViewProj: { value: new THREE.Matrix4() },
      uStrength: { value: 0.5 },
      uNear: { value: 0.1 },
      uFar: { value: 600 },
    });
    const gradeU = () => ({
      ...combineU(),
      tLum: { value: this.black },
      uExposure: { value: 1 },
      uAdapt: { value: 1 },
      uWB: { value: new THREE.Color(1, 1, 1) },
      uContrast: { value: 1 },
      uSat: { value: 1 },
      uLookPow: { value: 1.12 },
      uLift: { value: new THREE.Color(0, 0, 0) },
      uGain: { value: new THREE.Color(1, 1, 1) },
      uShadowTint: { value: new THREE.Color(1, 1, 1) },
      uHighTint: { value: new THREE.Color(1, 1, 1) },
      uVignette: { value: 0.3 },
      uGrain: { value: 0.03 },
      uCA: { value: 0.6 },
      uTime: { value: 0 },
      uLowHealth: { value: 0 },
      uHurt: { value: 0 },
      uFade: { value: 0 },
      uLetterbox: { value: 0 },
      uAspect: { value: 1 },
    });
    this.mGrade = shader(GRADE_FRAG, gradeU());
    this.mGradeC = shader(GRADE_FRAG, gradeU(), { COMBINE: "1" });
    this.mOut = shader(OUTPUT_FRAG, { tIn: { value: null }, uTexel: v2(), uSharpen: { value: 0 }, uFxaa: { value: 1 } });
    this.setSize(true);
  }

  configure(cfg: GfxSettings): void {
    const msaaChanged = cfg.msaa !== this.cfg.msaa;
    this.cfg = cfg;
    this.scale = Math.min(this.scale, cfg.renderScale);
    if (!cfg.dynamicRes) this.scale = cfg.renderScale;
    this.setSize(msaaChanged);
  }

  /** Allocate targets for the current canvas size and render scale. */
  setSize(force = false): void {
    this.renderer.getDrawingBufferSize(this.sizeV);
    const outW = Math.max(1, Math.round(this.sizeV.x));
    const outH = Math.max(1, Math.round(this.sizeV.y));
    const w = Math.max(16, Math.round(outW * this.scale));
    const h = Math.max(16, Math.round(outH * this.scale));
    if (!force && w === this.w && h === this.h && outW === this.outW && outH === this.outH) return;
    this.dispose(false);
    this.w = w;
    this.h = h;
    this.outW = outW;
    this.outH = outH;
    const maxS = this.renderer.capabilities.maxSamples;
    this.sceneRT = makeRT(w, h, { depth: true, samples: this.cfg.msaa ? Math.min(4, maxS) : 0 });
    this.hdrA = makeRT(w, h);
    this.hdrB = makeRT(w, h);
    this.ldrRT = makeRT(w, h, { half: false });
    const hw = Math.ceil(w / 2);
    const hh = Math.ceil(h / 2);
    this.aoA = makeRT(hw, hh, { half: false });
    this.aoB = makeRT(hw, hh, { half: false });
    this.bloom = [];
    let bw = hw;
    let bh = hh;
    for (let i = 0; i < 6; i++) {
      this.bloom.push(makeRT(bw, bh));
      bw = Math.max(1, Math.ceil(bw / 2));
      bh = Math.max(1, Math.ceil(bh / 2));
    }
    const qw = Math.ceil(w / 4);
    const qh = Math.ceil(h / 4);
    this.godA = makeRT(qw, qh);
    this.godB = makeRT(qw, qh);
    this.lum64 = makeRT(64, 64);
    this.lum16 = makeRT(16, 16);
    this.lum4 = makeRT(4, 4);
    this.lum1 = makeRT(1, 1, { nearest: true });
    if (!this.adaptA) {
      this.adaptA = makeRT(1, 1, { nearest: true });
      this.adaptB = makeRT(1, 1, { nearest: true });
      this.adaptFresh = true;
    }
  }

  /** The HDR target the world is drawn into. Shader programs depend on their target. */
  get sceneTarget(): THREE.WebGLRenderTarget {
    return this.sceneRT;
  }

  /** Compile every pass's shader during loading, each for the kind of target it draws into. */
  compile(): void {
    const r = this.renderer;
    if (!this.hdrA) return;
    const prev = r.getRenderTarget();
    const offscreen = [
      this.mSAO,
      this.mAOBlur,
      this.mBloomPre,
      this.mDown,
      this.mUp,
      this.mGodMask,
      this.mGodBlur,
      this.mLum,
      this.mLumDown,
      this.mAdapt,
      this.mCombine,
      this.mDOF,
      this.mMB,
      this.mGrade,
      this.mGradeC,
    ];
    r.setRenderTarget(this.hdrA);
    for (const m of offscreen) {
      this.quad.material = m;
      r.compile(this.quad, this.ortho);
    }
    r.setRenderTarget(null);
    this.quad.material = this.mOut;
    r.compile(this.quad, this.ortho);
    r.setRenderTarget(prev);
  }

  private pass(mat: THREE.Material, target: RT | null): void {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quad, this.ortho);
  }

  /** Render one frame: sky, world, then the full post stack to the canvas. */
  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, sky: SkySystem, dt: number, time: number): void {
    const r = this.renderer;
    const cfg = this.cfg;
    const p = this.params;
    this.frame++;
    this.trackFrame(dt);
    r.info.autoReset = false;
    r.info.reset();

    // ── Scene ──
    r.setRenderTarget(this.sceneRT);
    r.autoClear = false;
    r.setClearColor(0x000000, 1);
    r.clear(true, true, false);
    sky.render(camera);
    r.clearDepth();
    r.render(scene, camera);
    const depth = this.sceneRT.depthTexture!;
    const sceneTex = this.sceneRT.texture;
    const near = camera.near;
    const far = camera.far;

    // ── SAO ──
    let aoTex: THREE.Texture = this.white;
    if (cfg.ssao) {
      const u = this.mSAO.uniforms;
      u.tDepth!.value = depth;
      (u.uProjInv!.value as THREE.Matrix4).copy(camera.projectionMatrixInverse);
      (u.uTexel!.value as THREE.Vector2).set(1 / this.w, 1 / this.h);
      u.uProjScale!.value = (camera.projectionMatrix.elements[5]! * this.h) / 2;
      u.uFrame!.value = this.frame % 16;
      this.pass(this.mSAO, this.aoA);
      const b = this.mAOBlur.uniforms;
      b.tDepth!.value = depth;
      b.uNear!.value = near;
      b.uFar!.value = far;
      b.tAO!.value = this.aoA.texture;
      (b.uDir!.value as THREE.Vector2).set(1 / this.aoA.width, 0);
      this.pass(this.mAOBlur, this.aoB);
      b.tAO!.value = this.aoB.texture;
      (b.uDir!.value as THREE.Vector2).set(0, 1 / this.aoA.height);
      this.pass(this.mAOBlur, this.aoA);
      aoTex = this.aoA.texture;
    }

    // ── Bloom ──
    let bloomTex: THREE.Texture = this.black;
    if (cfg.bloom) {
      const pre = this.mBloomPre.uniforms;
      pre.tIn!.value = sceneTex;
      (pre.uTexel!.value as THREE.Vector2).set(1 / this.w, 1 / this.h);
      pre.uExposure!.value = p.exposure;
      this.pass(this.mBloomPre, this.bloom[0]!);
      for (let i = 1; i < this.bloom.length; i++) {
        const src = this.bloom[i - 1]!;
        this.mDown.uniforms.tIn!.value = src.texture;
        (this.mDown.uniforms.uTexel!.value as THREE.Vector2).set(1 / src.width, 1 / src.height);
        this.pass(this.mDown, this.bloom[i]!);
      }
      for (let i = this.bloom.length - 1; i > 0; i--) {
        const src = this.bloom[i]!;
        this.mUp.uniforms.tIn!.value = src.texture;
        (this.mUp.uniforms.uTexel!.value as THREE.Vector2).set(1 / src.width, 1 / src.height);
        this.pass(this.mUp, this.bloom[i - 1]!);
      }
      bloomTex = this.bloom[0]!.texture;
    }

    // ── Light shafts ──
    let godTex: THREE.Texture = this.black;
    let godAmt = 0;
    if (cfg.godRays && p.shafts > 0.01) {
      this.tmpV.copy(p.sunDir).multiplyScalar(1000).add(camera.position).project(camera);
      const facing = this.tmpV.z < 1 ? 1 : 0;
      const sx = this.tmpV.x * 0.5 + 0.5;
      const sy = this.tmpV.y * 0.5 + 0.5;
      const off = Math.max(Math.abs(sx - 0.5), Math.abs(sy - 0.5));
      godAmt = facing * THREE.MathUtils.clamp(1.3 - off * 1.4, 0, 1) * p.shafts;
      if (godAmt > 0.01) {
        this.sunScreen.set(sx, sy);
        const m = this.mGodMask.uniforms;
        m.tIn!.value = sceneTex;
        m.tDepth!.value = depth;
        (m.uSun!.value as THREE.Vector2).copy(this.sunScreen);
        m.uAspect!.value = this.w / this.h;
        this.pass(this.mGodMask, this.godA);
        const g = this.mGodBlur.uniforms;
        (g.uSun!.value as THREE.Vector2).copy(this.sunScreen);
        g.tIn!.value = this.godA.texture;
        g.uDensity!.value = 0.95;
        g.uDecay!.value = 0.965;
        this.pass(this.mGodBlur, this.godB);
        g.tIn!.value = this.godB.texture;
        g.uDensity!.value = 0.45;
        g.uDecay!.value = 0.985;
        this.pass(this.mGodBlur, this.godA);
        godTex = this.godA.texture;
      }
    }

    // ── Eye adaptation ──
    const lu = this.mLum.uniforms;
    lu.tIn!.value = sceneTex;
    (lu.uTexel!.value as THREE.Vector2).set(1 / 64, 1 / 64);
    this.pass(this.mLum, this.lum64);
    const ld = this.mLumDown.uniforms;
    ld.tIn!.value = this.lum64.texture;
    (ld.uTexel!.value as THREE.Vector2).set(1 / 64, 1 / 64);
    this.pass(this.mLumDown, this.lum16);
    ld.tIn!.value = this.lum16.texture;
    (ld.uTexel!.value as THREE.Vector2).set(1 / 16, 1 / 16);
    this.pass(this.mLumDown, this.lum4);
    ld.tIn!.value = this.lum4.texture;
    (ld.uTexel!.value as THREE.Vector2).set(1 / 4, 1 / 4);
    this.pass(this.mLumDown, this.lum1);
    const au = this.mAdapt.uniforms;
    au.tPrev!.value = this.adaptA.texture;
    au.tCur!.value = this.lum1.texture;
    au.uRate!.value = this.adaptFresh ? 1 : 1 - Math.exp(-dt * 1.4);
    this.adaptFresh = false;
    this.pass(this.mAdapt, this.adaptB);
    [this.adaptA, this.adaptB] = [this.adaptB, this.adaptA];

    // ── Combine + optional DOF / motion blur ──
    const wantDof = cfg.dof || p.dofAmount > 0.01;
    const wantMb = cfg.motionBlur && this.hasPrev;
    this.curVP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const godCol = p.sunColor;
    let gradeMat = this.mGradeC;
    let src: THREE.Texture = sceneTex;
    if (wantDof || wantMb) {
      const c = this.mCombine.uniforms;
      c.tScene!.value = sceneTex;
      c.tAO!.value = aoTex;
      c.uAOAmt!.value = cfg.ssao ? 0.85 : 0;
      c.tBloom!.value = bloomTex;
      c.uBloom!.value = cfg.bloom ? 0.07 : 0;
      c.tGod!.value = godTex;
      c.uGodAmt!.value = godAmt * 0.55;
      (c.uGodCol!.value as THREE.Color).copy(godCol);
      this.pass(this.mCombine, this.hdrA);
      let cur = this.hdrA;
      let other = this.hdrB;
      if (wantDof) {
        const d = this.mDOF.uniforms;
        d.tIn!.value = cur.texture;
        d.tDepth!.value = depth;
        (d.uTexel!.value as THREE.Vector2).set(1 / this.w, 1 / this.h);
        d.uFocus!.value = Math.max(0.5, p.focus);
        const amt = Math.max(cfg.dof ? 0.35 : 0, p.dofAmount);
        d.uScale!.value = 2 + amt * 18;
        d.uMaxBlur!.value = 3 + amt * 9 * (this.h / 1080 + 0.4);
        d.uNear!.value = near;
        d.uFar!.value = far;
        this.pass(this.mDOF, other);
        [cur, other] = [other, cur];
      }
      if (wantMb) {
        const m = this.mMB.uniforms;
        m.tIn!.value = cur.texture;
        m.tDepth!.value = depth;
        (m.uInvViewProj!.value as THREE.Matrix4).copy(this.invVP.copy(this.curVP).invert());
        (m.uPrevViewProj!.value as THREE.Matrix4).copy(this.prevVP);
        m.uStrength!.value = THREE.MathUtils.clamp((1 / 60 / Math.max(dt, 1e-3)) * 0.5, 0.15, 0.6);
        m.uNear!.value = near;
        m.uFar!.value = far;
        this.pass(this.mMB, other);
        [cur, other] = [other, cur];
      }
      src = cur.texture;
      gradeMat = this.mGrade;
    }
    this.prevVP.copy(this.curVP);
    this.hasPrev = true;

    // ── Grade ──
    const g = gradeMat.uniforms;
    g.tScene!.value = src;
    if (gradeMat === this.mGradeC) {
      g.tAO!.value = aoTex;
      g.uAOAmt!.value = cfg.ssao ? 0.85 : 0;
      g.tBloom!.value = bloomTex;
      g.uBloom!.value = cfg.bloom ? 0.07 : 0;
      g.tGod!.value = godTex;
      g.uGodAmt!.value = godAmt * 0.55;
      (g.uGodCol!.value as THREE.Color).copy(godCol);
    }
    g.tLum!.value = this.adaptA.texture;
    g.uExposure!.value = p.exposure;
    (g.uWB!.value as THREE.Color).copy(p.wb);
    g.uContrast!.value = p.contrast;
    g.uSat!.value = p.saturation;
    (g.uLift!.value as THREE.Color).copy(p.lift);
    (g.uGain!.value as THREE.Color).copy(p.gain);
    (g.uShadowTint!.value as THREE.Color).copy(p.shadowTint);
    (g.uHighTint!.value as THREE.Color).copy(p.highTint);
    g.uVignette!.value = p.vignette;
    g.uGrain!.value = cfg.filmic ? 0.022 : 0;
    g.uCA!.value = cfg.filmic ? 0.55 : 0;
    g.uTime!.value = time;
    g.uLowHealth!.value = p.lowHealth;
    g.uHurt!.value = p.hurt;
    g.uFade!.value = p.fade;
    g.uLetterbox!.value = p.letterbox;
    g.uAspect!.value = this.w / this.h;
    this.pass(gradeMat, this.ldrRT);

    // ── Output: FXAA + contrast-adaptive sharpening + dither, upscaled to the canvas ──
    const o = this.mOut.uniforms;
    o.tIn!.value = this.ldrRT.texture;
    (o.uTexel!.value as THREE.Vector2).set(1 / this.w, 1 / this.h);
    o.uSharpen!.value = this.scale < 0.98 ? 0.9 : 0.35;
    o.uFxaa!.value = 1;
    this.pass(this.mOut, null);
    r.autoClear = true;
  }

  /** Dynamic resolution: drop render scale when frames run long, recover when there's headroom. */
  private trackFrame(dt: number): void {
    const ms = Math.min(100, dt * 1000);
    this.frameMs += (ms - this.frameMs) * 0.05;
    if (!this.cfg.dynamicRes) return;
    this.resizeHold = Math.max(0, this.resizeHold - dt);
    if (this.frameMs > 21) {
      this.slowT += dt;
      this.fastT = 0;
    } else if (this.frameMs < 15.5) {
      this.fastT += dt;
      this.slowT = 0;
    } else {
      this.slowT = 0;
      this.fastT = 0;
    }
    if (this.resizeHold > 0) return;
    if (this.slowT > 0.6 && this.scale > 0.55) {
      this.scale = Math.max(0.55, this.scale - 0.08);
      this.slowT = 0;
      this.resizeHold = 1.2;
      this.setSize();
    } else if (this.fastT > 2.5 && this.scale < this.cfg.renderScale) {
      this.scale = Math.min(this.cfg.renderScale, this.scale + 0.05);
      this.fastT = 0;
      this.resizeHold = 1.5;
      this.setSize();
    }
  }

  get internalSize(): { w: number; h: number } {
    return { w: this.w, h: this.h };
  }

  dispose(all = true): void {
    const rts = [
      this.sceneRT,
      this.hdrA,
      this.hdrB,
      this.ldrRT,
      this.aoA,
      this.aoB,
      this.godA,
      this.godB,
      this.lum64,
      this.lum16,
      this.lum4,
      this.lum1,
      ...this.bloom,
    ];
    for (const rt of rts) {
      if (!rt) continue;
      rt.depthTexture?.dispose();
      rt.dispose();
    }
    this.bloom = [];
    if (all) {
      this.adaptA?.dispose();
      this.adaptB?.dispose();
      for (const m of [
        this.mSAO,
        this.mAOBlur,
        this.mBloomPre,
        this.mDown,
        this.mUp,
        this.mGodMask,
        this.mGodBlur,
        this.mLum,
        this.mLumDown,
        this.mAdapt,
        this.mCombine,
        this.mDOF,
        this.mMB,
        this.mGrade,
        this.mGradeC,
        this.mOut,
      ])
        m.dispose();
      this.quad.geometry.dispose();
      this.white.dispose();
      this.black.dispose();
    }
  }
}

import * as THREE from "three";
import { atmo, setVec3 } from "./atmosphere";
import { GLSL_NOISE } from "./glsl";

/**
 * Procedural sky, celestial lighting rig and image-based lighting.
 *
 * The sky lives in its own scene drawn before the world each frame (so the world's depth
 * buffer only ever contains world geometry). A cube camera re-captures it into a
 * persistent cube target whenever the light changes noticeably; three converts that to a
 * prefiltered radiance map that every PBR material reflects.
 */

// Site latitude and solar declination: sunrise ≈ 05:28, sunset ≈ 18:31.
const LAT = (45 * Math.PI) / 180;
const DECL = (8 * Math.PI) / 180;

type Key = {
  e: number;
  zenith: number[];
  horizon: number[];
  glow: number[];
  cloudLit: number[];
  cloudShade: number[];
  stars: number;
  exposure: number;
};

// Sky palette keyed by solar elevation in degrees. Linear HDR.
const KEYS: Key[] = [
  { e: -18, zenith: [0.0035, 0.0055, 0.014], horizon: [0.009, 0.012, 0.024], glow: [0.01, 0.012, 0.022], cloudLit: [0.018, 0.022, 0.036], cloudShade: [0.007, 0.009, 0.016], stars: 1, exposure: 2.3 },
  { e: -8, zenith: [0.011, 0.018, 0.045], horizon: [0.035, 0.04, 0.065], glow: [0.11, 0.065, 0.06], cloudLit: [0.055, 0.055, 0.085], cloudShade: [0.018, 0.022, 0.036], stars: 0.65, exposure: 2.0 },
  { e: -3, zenith: [0.045, 0.075, 0.17], horizon: [0.24, 0.15, 0.13], glow: [0.65, 0.28, 0.14], cloudLit: [0.48, 0.26, 0.23], cloudShade: [0.075, 0.065, 0.095], stars: 0.15, exposure: 1.55 },
  { e: 0, zenith: [0.11, 0.17, 0.36], horizon: [0.68, 0.4, 0.26], glow: [1.55, 0.68, 0.28], cloudLit: [1.15, 0.58, 0.38], cloudShade: [0.17, 0.13, 0.17], stars: 0, exposure: 1.25 },
  { e: 4, zenith: [0.17, 0.29, 0.58], horizon: [0.92, 0.68, 0.48], glow: [1.9, 1.05, 0.56], cloudLit: [1.75, 1.15, 0.82], cloudShade: [0.34, 0.31, 0.37], stars: 0, exposure: 1.1 },
  { e: 10, zenith: [0.19, 0.36, 0.78], horizon: [0.93, 0.83, 0.73], glow: [1.55, 1.17, 0.82], cloudLit: [1.95, 1.65, 1.35], cloudShade: [0.48, 0.5, 0.58], stars: 0, exposure: 1.02 },
  { e: 25, zenith: [0.17, 0.38, 0.92], horizon: [0.83, 0.9, 0.98], glow: [1.25, 1.17, 1.02], cloudLit: [2.3, 2.2, 2.1], cloudShade: [0.62, 0.67, 0.78], stars: 0, exposure: 0.95 },
  { e: 60, zenith: [0.14, 0.36, 0.98], horizon: [0.78, 0.88, 1.02], glow: [1.15, 1.1, 1.02], cloudLit: [2.5, 2.45, 2.4], cloudShade: [0.68, 0.73, 0.84], stars: 0, exposure: 0.92 },
];

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uGlow;
uniform vec3 uSunCol;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;
uniform float uSunVis;
uniform float uMoonVis;
uniform float uStars;
uniform float uCover;
uniform float uTime;
uniform float uFlash;
uniform float uEnvPass;
uniform vec2 uWind;
varying vec3 vDir;
${GLSL_NOISE}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  float sd = dot(d, uSunDir);
  float md = dot(d, uMoonDir);

  float t = pow(clamp(h, 0.0, 1.0), 0.42);
  vec3 col = mix(uHorizon, uZenith, t);
  vec2 dh = normalize(d.xz + vec2(1e-5));
  vec2 sh = normalize(uSunDir.xz + vec2(1e-5));
  float az = max(dot(dh, sh), 0.0);
  float band = exp(-max(h, 0.0) * 7.0);
  col += uGlow * band * pow(az, 5.0) * 0.55;
  col += uGlow * (pow(max(sd, 0.0), 10.0) * 0.32 + pow(max(sd, 0.0), 160.0) * 1.1) * uSunVis;

  // Stars and moon sit behind the clouds.
  vec3 back = vec3(0.0);
  if (uStars > 0.001 && uEnvPass < 0.5 && h > -0.05) {
    vec3 sp = d * 230.0;
    vec3 ci = floor(sp);
    float r = kHash13(ci);
    if (r > 0.9972) {
      vec3 c = ci + 0.5 + (kHash33(ci) - 0.5) * 0.7;
      float dd = length(sp - c);
      float tw = 0.55 + 0.45 * sin(uTime * (1.5 + r * 6.0) + r * 91.0);
      vec3 tint = mix(vec3(1.0, 0.85, 0.7), vec3(0.75, 0.85, 1.0), kHash13(ci + 3.0));
      back += tint * smoothstep(0.34, 0.0, dd) * tw * uStars * 3.0 * smoothstep(-0.02, 0.18, h);
    }
    // Faint galactic band.
    float gal = kFbm(vec2(atan(d.z, d.x) * 3.0, d.y * 6.0), 4);
    back += vec3(0.012, 0.014, 0.022) * smoothstep(0.45, 0.8, gal) * uStars * exp(-abs(dot(d, normalize(vec3(0.3, 0.6, -0.74)))) * 4.0);
  }
  if (uMoonVis > 0.001) {
    float ang = acos(clamp(md, -1.0, 1.0));
    float disc = smoothstep(0.034, 0.03, ang);
    vec3 mt = normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0)) + 1e-4);
    vec3 mb = cross(mt, uMoonDir);
    vec2 mp = vec2(dot(d, mt), dot(d, mb)) * 60.0;
    float crater = kFbm(mp * 1.7 + 3.0, 4);
    back += vec3(0.75, 0.8, 0.95) * disc * (0.65 + 0.5 * crater) * 1.6 * uMoonVis;
    col += vec3(0.05, 0.06, 0.09) * pow(max(md, 0.0), 60.0) * uMoonVis;
  }
  col += back;

  float sunAng = acos(clamp(sd, -1.0, 1.0));
  float disc = smoothstep(0.0105, 0.0085, sunAng);
  col += uSunCol * disc * 38.0 * uSunVis;

  // Clouds: a drifting fbm deck projected onto a plane above the valley.
  if (h > 0.0 && uCover > 0.01) {
    vec2 cuv = d.xz / (h + 0.085) * 0.5 + uWind * uTime;
    float n = kFbm(cuv * 1.1, uEnvPass > 0.5 ? 3 : 5);
    float thr = 1.0 - uCover;
    float dens = smoothstep(thr - 0.06, thr + 0.34, n);
    float n2 = kFbm((cuv + uSunDir.xz * 0.09) * 1.1, 3);
    float lit = clamp(0.55 + (n - n2) * 3.6, 0.0, 1.0);
    vec3 cc = mix(uCloudShade, uCloudLit, lit);
    cc += uGlow * pow(max(sd, 0.0), 5.0) * (1.0 - dens * 0.55) * 0.9 * uSunVis;
    cc += vec3(0.7, 0.78, 1.0) * uFlash * (2.0 + 4.0 * lit);
    float fade = smoothstep(0.0, 0.14, h);
    col = mix(col, cc, dens * fade * 0.97);
  }
  col += vec3(0.5, 0.55, 0.7) * uFlash * 0.35;

  float below = smoothstep(0.015, -0.07, h);
  col = mix(col, uGround, below);
  gl_FragColor = vec4(col, 1.0);
}
`;

const MOUNT_VERT = /* glsl */ `
attribute float aHaze;
attribute vec3 color;
varying vec3 vN;
varying vec3 vCol;
varying float vHaze;
varying float vH;
void main() {
  vN = normalize(mat3(modelMatrix) * normal);
  vCol = color;
  vHaze = aHaze;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vH = position.y;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const MOUNT_FRAG = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSunLight;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec3 uFog;
uniform float uFlash;
varying vec3 vN;
varying vec3 vCol;
varying float vHaze;
varying float vH;
void main() {
  vec3 n = normalize(vN);
  float diff = max(dot(n, uSunDir), 0.0);
  vec3 amb = mix(uHorizon * 0.35, uZenith * 0.6, n.y * 0.5 + 0.5);
  vec3 col = vCol * (uSunLight * diff * 0.9 + amb + vec3(0.6, 0.65, 0.8) * uFlash);
  float haze = clamp(vHaze + (1.0 - smoothstep(-40.0, 60.0, vH)) * 0.35, 0.0, 1.0);
  col = mix(col, uFog, haze);
  gl_FragColor = vec4(col, 1.0);
}
`;

function lerpArr(a: number[], b: number[], t: number, out: THREE.Color): THREE.Color {
  return out.setRGB(a[0]! + (b[0]! - a[0]!) * t, a[1]! + (b[1]! - a[1]!) * t, a[2]! + (b[2]! - a[2]!) * t);
}

export type SkyState = {
  sunDir: THREE.Vector3;
  moonDir: THREE.Vector3;
  /** Solar elevation in degrees. */
  elev: number;
  /** 0 night … 1 full day. */
  daylight: number;
  exposure: number;
  zenith: THREE.Color;
  horizon: THREE.Color;
  glow: THREE.Color;
};

function mountainRing(radius: number, amp: number, base: number, haze: number, seed: number, tint: THREE.Color): THREE.BufferGeometry {
  const seg = 220;
  const pos: number[] = [];
  const col: number[] = [];
  const hz: number[] = [];
  const idx: number[] = [];
  const rnd = (i: number) => {
    const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  const noise1 = (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return rnd(i % 512) * (1 - u) + rnd((i + 1) % 512) * u;
  };
  const height = (a: number) => {
    let h = 0;
    let amp2 = 1;
    let fr = 3;
    for (let o = 0; o < 6; o++) {
      const v = noise1((a / (Math.PI * 2)) * fr * 8 + o * 13);
      h += (1 - Math.abs(v * 2 - 1)) * amp2;
      amp2 *= 0.5;
      fr *= 2.03;
    }
    return base + h * amp;
  };
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    const h = height(a);
    const x = Math.cos(a) * radius;
    const z = Math.sin(a) * radius;
    const r2 = radius + 60;
    pos.push(x, h, z, Math.cos(a) * r2, -90, Math.sin(a) * r2);
    const v = 0.85 + rnd(i * 3.7) * 0.3;
    col.push(tint.r * v * 1.15, tint.g * v * 1.15, tint.b * v * 1.15, tint.r * 0.6, tint.g * 0.6, tint.b * 0.6);
    hz.push(haze, Math.min(1, haze + 0.5));
    if (i < seg) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("aHaze", new THREE.Float32BufferAttribute(hz, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export class SkySystem {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(60, 1, 5, 9000);
  readonly state: SkyState = {
    sunDir: new THREE.Vector3(0.3, 0.8, 0.2),
    moonDir: new THREE.Vector3(-0.3, 0.5, -0.2),
    elev: 30,
    daylight: 1,
    exposure: 1,
    zenith: new THREE.Color(),
    horizon: new THREE.Color(),
    glow: new THREE.Color(),
  };
  /** Exponential height fog base density before weather and mist. */
  fogBoost = 1;
  private dome: THREE.Mesh;
  private domeMat: THREE.ShaderMaterial;
  private mountMat: THREE.ShaderMaterial;
  private cubeRT: THREE.WebGLCubeRenderTarget;
  private cubeCam: THREE.CubeCamera;
  private envT = 0;
  private lastEnvElev = 999;
  private lastEnvWeather = -1;
  private cover = 0.3;
  private wet = 0;
  private puddles = 0;
  private flash = 0;
  private flashDir = new THREE.Vector3(0.2, 1, 0.1).normalize();
  private tmpC = new THREE.Color();
  private tmpC2 = new THREE.Color();
  private ground = new THREE.Color();
  private sunCol = new THREE.Color();
  private cloudLit = new THREE.Color();
  private cloudShade = new THREE.Color();
  private sunLight = new THREE.Color();
  private fogCol = new THREE.Color();

  constructor(
    private renderer: THREE.WebGLRenderer,
    private sun: THREE.DirectionalLight,
    private hemi: THREE.HemisphereLight,
    private world: THREE.Scene,
  ) {
    this.domeMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uSunDir: { value: this.state.sunDir },
        uMoonDir: { value: this.state.moonDir },
        uZenith: { value: this.state.zenith },
        uHorizon: { value: this.state.horizon },
        uGround: { value: this.ground },
        uGlow: { value: this.state.glow },
        uSunCol: { value: this.sunCol },
        uCloudLit: { value: this.cloudLit },
        uCloudShade: { value: this.cloudShade },
        uSunVis: { value: 1 },
        uMoonVis: { value: 0 },
        uStars: { value: 0 },
        uCover: { value: 0.3 },
        uTime: { value: 0 },
        uFlash: { value: 0 },
        uEnvPass: { value: 0 },
        uWind: { value: new THREE.Vector2(0.0035, 0.0012) },
      },
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 24), this.domeMat);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -10;
    this.scene.add(this.dome);

    this.mountMat = new THREE.ShaderMaterial({
      vertexShader: MOUNT_VERT,
      fragmentShader: MOUNT_FRAG,
      uniforms: {
        uSunDir: { value: this.state.sunDir },
        uSunLight: { value: this.sunLight },
        uHorizon: { value: this.state.horizon },
        uZenith: { value: this.state.zenith },
        uFog: { value: this.fogCol },
        uFlash: { value: 0 },
      },
    });
    const rings: [number, number, number, number, number][] = [
      [3200, 520, 40, 0.72, 3],
      [2100, 300, 10, 0.52, 7],
      [1150, 150, -20, 0.3, 11],
    ];
    for (const [r, amp, base, haze, seed] of rings) {
      const m = new THREE.Mesh(mountainRing(r, amp, base, haze, seed, new THREE.Color(0.11, 0.13, 0.11)), this.mountMat);
      m.frustumCulled = false;
      this.scene.add(m);
    }

    this.cubeRT = new THREE.WebGLCubeRenderTarget(128, {
      type: THREE.HalfFloatType,
      generateMipmaps: false,
    });
    this.cubeCam = new THREE.CubeCamera(5, 9000, this.cubeRT);
    this.scene.add(this.cubeCam);
    this.world.environment = this.cubeRT.texture;
  }

  /** Make the sun and moon follow the time of day and drive every light and colour from it. */
  update(tod: number, weather: number, dt: number, time: number, focusX: number, focusZ: number): void {
    const s = this.state;
    const H = (tod - 0.5) * Math.PI * 2;
    const sunV = (hA: number, d: number, out: THREE.Vector3) => {
      const east = -Math.cos(d) * Math.sin(hA);
      const up = Math.sin(LAT) * Math.sin(d) + Math.cos(LAT) * Math.cos(d) * Math.cos(hA);
      const north = Math.cos(LAT) * Math.sin(d) - Math.sin(LAT) * Math.cos(d) * Math.cos(hA);
      return out.set(east, up, -north).normalize();
    };
    sunV(H, DECL, s.sunDir);
    sunV(H + Math.PI * 0.94, (-4 * Math.PI) / 180, s.moonDir);
    s.elev = (Math.asin(THREE.MathUtils.clamp(s.sunDir.y, -1, 1)) * 180) / Math.PI;
    s.daylight = THREE.MathUtils.smoothstep(s.elev, -6, 8);

    // Palette lookup.
    let i = 0;
    while (i < KEYS.length - 2 && s.elev > KEYS[i + 1]!.e) i++;
    const a = KEYS[i]!;
    const b = KEYS[i + 1]!;
    const k = THREE.MathUtils.clamp((s.elev - a.e) / (b.e - a.e), 0, 1);
    lerpArr(a.zenith, b.zenith, k, s.zenith);
    lerpArr(a.horizon, b.horizon, k, s.horizon);
    lerpArr(a.glow, b.glow, k, s.glow);
    lerpArr(a.cloudLit, b.cloudLit, k, this.cloudLit);
    lerpArr(a.cloudShade, b.cloudShade, k, this.cloudShade);
    const stars = a.stars + (b.stars - a.stars) * k;
    s.exposure = a.exposure + (b.exposure - a.exposure) * k;

    // Weather: overcast decks flatten and darken the sky.
    const targetCover = weather === 2 ? 1 : weather === 1 ? 0.86 : 0.32;
    this.cover += (targetCover - this.cover) * Math.min(1, dt * 0.25);
    const overcast = THREE.MathUtils.smoothstep(this.cover, 0.4, 1);
    const gray = (c: THREE.Color, amt: number, dim: number) => {
      const l = c.r * 0.2126 + c.g * 0.7152 + c.b * 0.0722;
      c.lerp(this.tmpC.setRGB(l, l * 1.02, l * 1.08), amt).multiplyScalar(dim);
    };
    const dim = 1 - overcast * (weather === 2 ? 0.62 : 0.42);
    gray(s.zenith, overcast * 0.85, dim);
    gray(s.horizon, overcast * 0.75, dim);
    gray(s.glow, overcast * 0.8, dim * 0.8);
    gray(this.cloudLit, overcast * 0.6, dim * (1 - overcast * 0.3));
    gray(this.cloudShade, overcast * 0.4, dim * 0.9);

    const wetTarget = weather === 2 ? 1 : weather === 1 ? 0.8 : 0;
    this.wet += (wetTarget - this.wet) * Math.min(1, dt * (wetTarget > this.wet ? 0.05 : 0.012));
    this.puddles += ((weather > 0 ? 1 : 0) - this.puddles) * Math.min(1, dt * (weather > 0 ? 0.02 : 0.006));

    // Ground bounce seen below the horizon and in reflections.
    this.ground.setRGB(0.06, 0.055, 0.042).multiplyScalar(0.25 + s.daylight * 0.9).lerp(s.horizon, 0.12);

    // Direct light: the sun by day, the moon by night, crossing through zero at twilight.
    const sunAmt = THREE.MathUtils.smoothstep(s.elev, -1.5, 9) * (1 - overcast * (weather === 2 ? 0.88 : 0.68));
    const moonAmt = (1 - THREE.MathUtils.smoothstep(s.elev, -9, -2)) * THREE.MathUtils.smoothstep(s.moonDir.y, 0.02, 0.3) * (1 - overcast * 0.75);
    const warm = THREE.MathUtils.smoothstep(s.elev, 1, 28);
    this.sunCol.setRGB(1, 0.42 + warm * 0.52, 0.2 + warm * 0.68);
    const useSun = sunAmt >= moonAmt;
    const ldir = useSun ? s.sunDir : s.moonDir;
    this.sun.position.copy(ldir);
    if (useSun) {
      this.sun.color.copy(this.sunCol);
      this.sun.intensity = 4.8 * sunAmt;
    } else {
      this.sun.color.setRGB(0.55, 0.66, 1.0);
      this.sun.intensity = 0.55 * moonAmt;
    }
    this.sunLight.copy(this.sun.color).multiplyScalar(this.sun.intensity * 0.35);
    setVec3(atmo.sunDir, ldir.x, ldir.y, ldir.z);

    // Lightning.
    if (this.flash > 0) {
      this.flash = Math.max(0, this.flash - dt * 3.2);
      const f = this.flash * this.flash;
      if (f > this.sun.intensity * 0.3) {
        this.sun.position.copy(this.flashDir);
        this.sun.color.setRGB(0.8, 0.86, 1);
        this.sun.intensity = Math.max(this.sun.intensity, 4.5 * f);
      }
    }

    // Fill: low hemisphere so night stays readable without flattening the day.
    this.hemi.color.copy(s.zenith).multiplyScalar(1.4).lerp(this.tmpC2.setRGB(0.32, 0.38, 0.55), 1 - s.daylight).multiplyScalar(1);
    this.hemi.groundColor.copy(this.ground).multiplyScalar(1.6);
    this.hemi.intensity = 0.18 + (1 - s.daylight) * 0.62 + this.flash * 1.2;
    // Sky light is a fill: keep the sun-to-sky ratio near a real clear day (~4:1) so form and shadows read.
    this.world.environmentIntensity = 0.42 + overcast * 0.35 + (1 - s.daylight) * 0.5;

    // Fog: dawn mist pools in the low ground, rain and storms close the valley in.
    const mist = Math.max(0, 1 - Math.abs(tod - 0.235) / 0.045) * (weather === 0 ? 1 : 0.5);
    const density = (0.0017 + mist * 0.006 + overcast * (weather === 2 ? 0.013 : 0.0055) + (1 - s.daylight) * 0.0012) * this.fogBoost;
    atmo.params[0] = density;
    atmo.params[1] = 0.055 + mist * 0.09;
    atmo.params[2] = 0;
    atmo.wet[0] = this.wet;
    atmo.wet[1] = this.puddles;
    atmo.wet[2] = time;
    atmo.wet[3] = weather === 2 ? 1 : weather === 1 ? 0.6 : 0;
    atmo.wind[0] = 0.83;
    atmo.wind[1] = 0.55;
    atmo.wind[2] = 0.35 + overcast * 0.45 + (weather === 2 ? 0.6 : 0);
    atmo.wind[3] = time;
    this.fogCol.copy(s.horizon).lerp(s.zenith, 0.18);
    const fog = this.world.fog as THREE.Fog | null;
    if (fog) {
      fog.color.copy(this.fogCol);
      fog.near = weather === 2 ? 90 : 240;
      fog.far = weather === 2 ? 320 : weather === 1 ? 650 : 1150;
    }
    this.tmpC.copy(this.fogCol).lerp(s.glow, 0.65);
    setVec3(atmo.sunCol, this.tmpC.r, this.tmpC.g, this.tmpC.b);

    const u = this.domeMat.uniforms;
    u.uSunVis!.value = THREE.MathUtils.smoothstep(s.sunDir.y, -0.06, 0.02);
    u.uMoonVis!.value = THREE.MathUtils.smoothstep(s.moonDir.y, -0.03, 0.05) * (1 - s.daylight * 0.85);
    u.uStars!.value = stars * (1 - overcast);
    u.uCover!.value = this.cover;
    u.uTime!.value = time;
    u.uFlash!.value = this.flash * this.flash;
    this.mountMat.uniforms.uFlash!.value = this.flash * this.flash * 0.6;

    // Shadow camera follows the player, snapped to whole texels so edges don't crawl.
    this.placeShadow(focusX, focusZ);

    // Re-capture the environment when the light has moved enough to notice.
    this.envT -= dt;
    if (this.envT <= 0 && (Math.abs(s.elev - this.lastEnvElev) > 0.6 || weather !== this.lastEnvWeather)) {
      this.envT = 0.8;
      this.lastEnvElev = s.elev;
      this.lastEnvWeather = weather;
      this.captureEnv();
    }
  }

  lightning(): void {
    this.flash = 1;
    this.flashDir.set(Math.random() - 0.5, 1, Math.random() - 0.5).normalize();
    this.envT = 0;
    this.lastEnvElev = 999;
  }

  get flashAmount(): number {
    return this.flash * this.flash;
  }

  private snapM = new THREE.Matrix4();
  private snapInv = new THREE.Matrix4();
  private snapV = new THREE.Vector3();
  private placeShadow(x: number, z: number): void {
    const cam = this.sun.shadow.camera as THREE.OrthographicCamera;
    const range = cam.right;
    const size = this.sun.shadow.mapSize.x || 1024;
    const texel = (range * 2) / size;
    const dir = this.sun.position.clone().normalize();
    // Light-space basis.
    this.snapM.lookAt(dir, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0));
    this.snapInv.copy(this.snapM).invert();
    this.snapV.set(x, 0, z).applyMatrix4(this.snapInv);
    this.snapV.x = Math.round(this.snapV.x / texel) * texel;
    this.snapV.y = Math.round(this.snapV.y / texel) * texel;
    this.snapV.applyMatrix4(this.snapM);
    this.sun.target.position.copy(this.snapV);
    this.sun.position.copy(this.snapV).addScaledVector(dir, 90);
    this.sun.target.updateMatrixWorld();
  }

  private captureEnv(): void {
    const u = this.domeMat.uniforms;
    u.uEnvPass!.value = 1;
    const old = this.dome.position.clone();
    this.dome.position.set(0, 0, 0);
    this.cubeCam.position.set(0, 2, 0);
    this.cubeCam.update(this.renderer, this.scene);
    this.cubeRT.texture.needsPMREMUpdate = true;
    this.dome.position.copy(old);
    u.uEnvPass!.value = 0;
  }

  /** Draw the sky into whatever target is bound, matching the world camera. */
  render(cam: THREE.PerspectiveCamera): void {
    this.camera.fov = cam.fov;
    this.camera.aspect = cam.aspect;
    this.camera.updateProjectionMatrix();
    this.camera.position.copy(cam.position);
    this.camera.quaternion.copy(cam.quaternion);
    this.camera.updateMatrixWorld();
    this.dome.position.copy(cam.position);
    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    this.cubeRT.dispose();
    this.domeMat.dispose();
    this.mountMat.dispose();
    this.dome.geometry.dispose();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) m.geometry.dispose();
    });
  }
}

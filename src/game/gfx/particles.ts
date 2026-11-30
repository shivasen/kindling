import * as THREE from "three";
import { fogUniforms } from "./atmosphere";

/**
 * Pooled billboard particle system.
 *
 * Particles are simulated on the CPU in flat typed arrays and drawn as two instanced
 * batches: additive (fire, sparks, flashes, tracers — HDR so they bloom) and alpha-blended
 * (smoke, dust, blood), the latter depth-sorted each frame. A procedural sprite atlas
 * supplies smoke puffs, flame tongues, sparks, streaks, droplets and rings. Ground decals
 * (blood, acid, scorch) are a separate instanced layer that fades out over time.
 */

// Atlas frames (4×4).
export const F = {
  smoke0: 0,
  smoke1: 1,
  smoke2: 2,
  smoke3: 3,
  flame0: 4,
  flame1: 5,
  flame2: 6,
  flame3: 7,
  glow: 8,
  streak: 9,
  drop: 10,
  splat: 11,
  dust: 12,
  chunk: 13,
  star: 14,
  ring: 15,
} as const;

function makeAtlas(): THREE.CanvasTexture {
  const N = 1024;
  const S = N / 4;
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const ctx = c.getContext("2d")!;
  const cell = (i: number) => [(i % 4) * S, Math.floor(i / 4) * S] as const;
  const rnd = (() => {
    let s = 1234567;
    return () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
  })();
  // Smoke puffs: overlapping soft blobs.
  for (let f = 0; f < 4; f++) {
    const [ox, oy] = cell(f);
    for (let i = 0; i < 26; i++) {
      const a = rnd() * Math.PI * 2;
      const r = rnd() * S * 0.22;
      const x = ox + S / 2 + Math.cos(a) * r;
      const y = oy + S / 2 + Math.sin(a) * r;
      const rad = S * (0.12 + rnd() * 0.2);
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, `rgba(255,255,255,${0.16 + rnd() * 0.12})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(ox, oy, S, S);
    }
  }
  // Flame tongues.
  for (let f = 0; f < 4; f++) {
    const [ox, oy] = cell(4 + f);
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox, oy, S, S);
    ctx.clip();
    for (let i = 0; i < 14; i++) {
      const x = ox + S / 2 + (rnd() - 0.5) * S * 0.25;
      const y = oy + S * (0.55 + rnd() * 0.2);
      const g = ctx.createRadialGradient(x, y, 0, x, y - S * 0.1, S * (0.18 + rnd() * 0.12));
      g.addColorStop(0, "rgba(255,255,255,0.5)");
      g.addColorStop(0.5, "rgba(255,255,255,0.2)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, y - S * 0.12, S * 0.12, S * (0.28 + rnd() * 0.12), (rnd() - 0.5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  const radial = (i: number, stops: [number, string][], sx = 1, sy = 1) => {
    const [ox, oy] = cell(i);
    ctx.save();
    ctx.translate(ox + S / 2, oy + S / 2);
    ctx.scale(sx, sy);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, S / 2);
    for (const [o, col] of stops) g.addColorStop(o, col);
    ctx.fillStyle = g;
    ctx.fillRect(-S / 2, -S / 2, S, S);
    ctx.restore();
  };
  radial(F.glow, [
    [0, "rgba(255,255,255,1)"],
    [0.25, "rgba(255,255,255,0.55)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  radial(
    F.streak,
    [
      [0, "rgba(255,255,255,1)"],
      [0.5, "rgba(255,255,255,0.4)"],
      [1, "rgba(255,255,255,0)"],
    ],
    0.14,
    1,
  );
  radial(F.drop, [
    [0, "rgba(255,255,255,1)"],
    [0.55, "rgba(255,255,255,0.9)"],
    [0.75, "rgba(255,255,255,0.2)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  {
    // Splat: irregular droplets around a core.
    const [ox, oy] = cell(F.splat);
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.arc(ox + S / 2, oy + S / 2, S * 0.2, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 22; i++) {
      const a = rnd() * Math.PI * 2;
      const r = S * (0.12 + rnd() * 0.3);
      ctx.globalAlpha = 0.5 + rnd() * 0.5;
      ctx.beginPath();
      ctx.arc(ox + S / 2 + Math.cos(a) * r, oy + S / 2 + Math.sin(a) * r, S * (0.015 + rnd() * 0.06), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  radial(F.dust, [
    [0, "rgba(255,255,255,0.5)"],
    [0.6, "rgba(255,255,255,0.18)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  {
    const [ox, oy] = cell(F.chunk);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const r = S * (0.22 + rnd() * 0.18);
      const x = ox + S / 2 + Math.cos(a) * r;
      const y = oy + S / 2 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
  {
    const [ox, oy] = cell(F.star);
    ctx.save();
    ctx.translate(ox + S / 2, oy + S / 2);
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3 + (rnd() - 0.5) * 0.3);
      const g = ctx.createLinearGradient(0, 0, S / 2, 0);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -S * 0.04);
      ctx.lineTo(S * (0.3 + rnd() * 0.2), 0);
      ctx.lineTo(0, S * 0.04);
      ctx.fill();
    }
    ctx.restore();
    radial(F.star, [
      [0, "rgba(255,255,255,0.9)"],
      [0.3, "rgba(255,255,255,0.15)"],
      [1, "rgba(255,255,255,0)"],
    ]);
  }
  {
    const [ox, oy] = cell(F.ring);
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = S * 0.05;
    ctx.beginPath();
    ctx.arc(ox + S / 2, oy + S / 2, S * 0.38, 0, Math.PI * 2);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

const VERT = /* glsl */ `
attribute vec3 iPos;
attribute vec4 iColor;
attribute vec4 iParams;
attribute vec3 iVel;
varying vec2 vUv;
varying vec4 vColor;
#include <fog_pars_vertex>
void main() {
  float size = iParams.x;
  float rot = iParams.y;
  float frame = iParams.z;
  float stretch = iParams.w;
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 camFwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 corner;
  if (stretch > 0.0) {
    vec3 v = iVel - camFwd * dot(iVel, camFwd);
    float vl = length(v);
    vec3 ax = vl > 1e-4 ? v / vl : camUp;
    vec3 side = normalize(cross(ax, camFwd));
    corner = ax * position.y * size * (1.0 + stretch * vl) + side * position.x * size;
  } else {
    float c = cos(rot);
    float s = sin(rot);
    vec2 p = vec2(c * position.x - s * position.y, s * position.x + c * position.y) * size;
    corner = camRight * p.x + camUp * p.y;
  }
  vec3 wp = iPos + corner;
  vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  float fx = mod(frame, 4.0);
  float fy = floor(frame / 4.0);
  vUv = (vec2(fx, 3.0 - fy) + (position.xy + 0.5)) / 4.0;
  // Fade particles that get right up against the camera.
  float near = smoothstep(0.25, 1.6, -mvPosition.z);
  vColor = vec4(iColor.rgb, iColor.a * near);
  #include <fog_vertex>
}
`;

const FRAG = /* glsl */ `
uniform sampler2D tAtlas;
uniform vec3 uLight;
varying vec2 vUv;
varying vec4 vColor;
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(tAtlas, vUv);
  #ifdef KD_ADDITIVE
    vec3 c = vColor.rgb * t.a * vColor.a;
    gl_FragColor = vec4(c, 1.0);
  #else
    float a = t.a * vColor.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor.rgb * uLight, a);
  #endif
  #include <fog_fragment>
}
`;

type Batch = {
  mesh: THREE.Mesh;
  geo: THREE.InstancedBufferGeometry;
  pos: Float32Array;
  col: Float32Array;
  par: Float32Array;
  vel: Float32Array;
  max: number;
};

/** Per-particle simulation state. */
type Pool = {
  n: number;
  max: number;
  px: Float32Array;
  py: Float32Array;
  pz: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  vz: Float32Array;
  life: Float32Array;
  maxLife: Float32Array;
  s0: Float32Array;
  s1: Float32Array;
  rot: Float32Array;
  rv: Float32Array;
  c0: Float32Array;
  c1: Float32Array;
  frame: Uint8Array;
  grav: Float32Array;
  drag: Float32Array;
  stretch: Float32Array;
  ground: Uint8Array;
};

function pool(max: number): Pool {
  return {
    n: 0,
    max,
    px: new Float32Array(max),
    py: new Float32Array(max),
    pz: new Float32Array(max),
    vx: new Float32Array(max),
    vy: new Float32Array(max),
    vz: new Float32Array(max),
    life: new Float32Array(max),
    maxLife: new Float32Array(max),
    s0: new Float32Array(max),
    s1: new Float32Array(max),
    rot: new Float32Array(max),
    rv: new Float32Array(max),
    c0: new Float32Array(max * 4),
    c1: new Float32Array(max * 4),
    frame: new Uint8Array(max),
    grav: new Float32Array(max),
    drag: new Float32Array(max),
    stretch: new Float32Array(max),
    ground: new Uint8Array(max),
  };
}

export type Spawn = {
  x: number;
  y: number;
  z: number;
  vx?: number;
  vy?: number;
  vz?: number;
  life: number;
  size: number;
  size1?: number;
  color: [number, number, number, number];
  color1?: [number, number, number, number];
  frame: number;
  gravity?: number;
  drag?: number;
  stretch?: number;
  rot?: number;
  spin?: number;
  /** Stop at the ground. */
  ground?: boolean;
};

export type Emitter = {
  kind: "fire" | "smoke" | "chimney" | "exhaust";
  pos: THREE.Vector3;
  rate: number;
  scale: number;
  acc: number;
  on: boolean;
};

export class Particles {
  readonly group = new THREE.Group();
  readonly emitters: Emitter[] = [];
  private add: Pool;
  private alpha: Pool;
  private addB: Batch;
  private alphaB: Batch;
  private atlas: THREE.CanvasTexture;
  private light = new THREE.Color(1, 1, 1);
  private order: Uint16Array;
  private dist: Float32Array;
  private decals: THREE.InstancedMesh;
  private decalT: Float32Array;
  private decalLife: Float32Array;
  private decalNext = 0;
  private decalMat: THREE.MeshStandardMaterial;
  private dummy = new THREE.Object3D();
  private rnd = Math.random;

  constructor(private ground: (x: number, z: number) => number) {
    this.atlas = makeAtlas();
    this.add = pool(1600);
    this.alpha = pool(1800);
    this.addB = this.batch(this.add.max, true);
    this.alphaB = this.batch(this.alpha.max, false);
    this.order = new Uint16Array(this.alpha.max);
    this.dist = new Float32Array(this.alpha.max);
    // Ground decals.
    const dg = new THREE.PlaneGeometry(1, 1);
    dg.rotateX(-Math.PI / 2);
    const tex = this.atlas.clone();
    tex.repeat.set(0.25, 0.25);
    tex.offset.set(3 / 4, 1 / 4 + 0.0);
    tex.needsUpdate = true;
    this.decalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: tex,
      transparent: true,
      depthWrite: false,
      roughness: 0.25,
      metalness: 0,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      vertexColors: false,
    });
    this.decals = new THREE.InstancedMesh(dg, this.decalMat, 96);
    this.decals.count = 96;
    this.decals.frustumCulled = false;
    this.decals.renderOrder = 1;
    this.decalT = new Float32Array(96);
    this.decalLife = new Float32Array(96);
    const hide = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < 96; i++) {
      this.decals.setMatrixAt(i, hide);
      this.decals.setColorAt(i, new THREE.Color(0x4a0806));
    }
    this.group.add(this.decals, this.alphaB.mesh, this.addB.mesh);
  }

  private batch(max: number, additive: boolean): Batch {
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    const pos = new Float32Array(max * 3);
    const col = new Float32Array(max * 4);
    const par = new Float32Array(max * 4);
    const vel = new Float32Array(max * 3);
    const mk = (arr: Float32Array, n: number) => {
      const a = new THREE.InstancedBufferAttribute(arr, n);
      a.setUsage(THREE.DynamicDrawUsage);
      return a;
    };
    geo.setAttribute("iPos", mk(pos, 3));
    geo.setAttribute("iColor", mk(col, 4));
    geo.setAttribute("iParams", mk(par, 4));
    geo.setAttribute("iVel", mk(vel, 3));
    geo.instanceCount = 0;
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: { ...fogUniforms(), tAtlas: { value: this.atlas }, uLight: { value: this.light } },
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      fog: true,
      defines: additive ? { KD_ADDITIVE: "" } : {},
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = additive ? 4 : 3;
    return { mesh, geo, pos, col, par, vel, max };
  }

  /** Brightness for lit (alpha) particles: smoke and dust darken at night. */
  setLight(r: number, g: number, b: number): void {
    this.light.setRGB(r, g, b);
  }

  spawn(s: Spawn, additive: boolean): void {
    const p = additive ? this.add : this.alpha;
    let i: number;
    if (p.n < p.max) i = p.n++;
    else i = Math.floor(this.rnd() * p.max);
    p.px[i] = s.x;
    p.py[i] = s.y;
    p.pz[i] = s.z;
    p.vx[i] = s.vx ?? 0;
    p.vy[i] = s.vy ?? 0;
    p.vz[i] = s.vz ?? 0;
    p.life[i] = 0;
    p.maxLife[i] = s.life;
    p.s0[i] = s.size;
    p.s1[i] = s.size1 ?? s.size;
    p.rot[i] = s.rot ?? this.rnd() * Math.PI * 2;
    p.rv[i] = s.spin ?? 0;
    const c1 = s.color1 ?? s.color;
    for (let k = 0; k < 4; k++) {
      p.c0[i * 4 + k] = s.color[k]!;
      p.c1[i * 4 + k] = c1[k]!;
    }
    p.frame[i] = s.frame;
    p.grav[i] = s.gravity ?? 0;
    p.drag[i] = s.drag ?? 0;
    p.stretch[i] = s.stretch ?? 0;
    p.ground[i] = s.ground ? 1 : 0;
  }

  // ───────────────────────── Effects ─────────────────────────

  /** Muzzle blast: flash, sparks and a curl of smoke. */
  muzzle(x: number, y: number, z: number, dx: number, dy: number, dz: number, big: number): void {
    const r = this.rnd;
    this.spawn({ x, y, z, life: 0.06, size: 0.32 * big, size1: 0.5 * big, color: [9, 6.5, 3.2, 1], color1: [4, 2, 0.6, 0], frame: F.star }, true);
    this.spawn({ x: x + dx * 0.1, y: y + dy * 0.1, z: z + dz * 0.1, life: 0.08, size: 0.5 * big, size1: 0.2, color: [5, 3, 1.2, 0.7], color1: [2, 0.8, 0.2, 0], frame: F.glow }, true);
    for (let i = 0; i < 4 + big * 3; i++) {
      const sp = 10 + r() * 16;
      this.spawn(
        {
          x,
          y,
          z,
          vx: (dx + (r() - 0.5) * 0.35) * sp,
          vy: (dy + (r() - 0.5) * 0.35) * sp,
          vz: (dz + (r() - 0.5) * 0.35) * sp,
          life: 0.08 + r() * 0.1,
          size: 0.025,
          color: [8, 5, 2, 1],
          color1: [4, 1.2, 0.2, 0],
          frame: F.streak,
          stretch: 0.06,
          drag: 2,
        },
        true,
      );
    }
    for (let i = 0; i < 2 + big; i++) {
      this.spawn(
        {
          x: x + dx * 0.2,
          y: y + dy * 0.2,
          z: z + dz * 0.2,
          vx: dx * (1 + r()) + (r() - 0.5) * 0.4,
          vy: 0.35 + r() * 0.3,
          vz: dz * (1 + r()) + (r() - 0.5) * 0.4,
          life: 0.9 + r() * 0.8,
          size: 0.12 * big,
          size1: 0.7 * big,
          color: [0.72, 0.7, 0.68, 0.3],
          color1: [0.6, 0.6, 0.6, 0],
          frame: F.smoke0 + Math.floor(r() * 4),
          drag: 2.2,
          spin: (r() - 0.5) * 1.5,
        },
        false,
      );
    }
  }

  /** Glowing tracer travelling from a to b. */
  tracer(ax: number, ay: number, az: number, bx: number, by: number, bz: number): void {
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    const d = Math.max(0.1, Math.hypot(dx, dy, dz));
    const sp = 260;
    this.spawn(
      {
        x: ax + (dx / d) * 1.2,
        y: ay + (dy / d) * 1.2,
        z: az + (dz / d) * 1.2,
        vx: (dx / d) * sp,
        vy: (dy / d) * sp,
        vz: (dz / d) * sp,
        life: Math.min(0.5, d / sp),
        size: 0.03,
        color: [7, 5.5, 3, 0.9],
        color1: [5, 3, 1.2, 0.6],
        frame: F.streak,
        stretch: 0.012,
      },
      true,
    );
  }

  /** Blood: a misty puff, droplets with gravity, maybe a splat on the ground. */
  blood(x: number, y: number, z: number, dx: number, dz: number, amount: number): void {
    const r = this.rnd;
    this.spawn({ x, y, z, vx: dx * 0.6, vy: 0.2, vz: dz * 0.6, life: 0.45, size: 0.18, size1: 0.55 * amount, color: [0.32, 0.02, 0.015, 0.55], color1: [0.2, 0.01, 0.01, 0], frame: F.smoke1, drag: 3 }, false);
    const n = Math.round(6 + amount * 10);
    for (let i = 0; i < n; i++) {
      const sp = 1.5 + r() * 4.5;
      this.spawn(
        {
          x,
          y,
          z,
          vx: (dx + (r() - 0.5) * 1.2) * sp,
          vy: (0.4 + r() * 0.9) * sp * 0.6,
          vz: (dz + (r() - 0.5) * 1.2) * sp,
          life: 0.5 + r() * 0.5,
          size: 0.035 + r() * 0.04,
          color: [0.42, 0.02, 0.02, 1],
          color1: [0.3, 0.01, 0.01, 0.8],
          frame: F.drop,
          gravity: 14,
          stretch: 0.05,
          ground: true,
        },
        false,
      );
    }
    if (r() < 0.35 * amount) this.decal(x + dx * (0.4 + r() * 0.8), z + dz * (0.4 + r() * 0.8), 0.5 + r() * 0.7 * amount, 0x3a0605, 40);
  }

  /** Dust kicked up from the ground (footfalls, landing bodies, missed shots). */
  dust(x: number, z: number, amount: number, tint: [number, number, number] = [0.55, 0.5, 0.42]): void {
    const r = this.rnd;
    const y = this.ground(x, z);
    for (let i = 0; i < Math.round(2 + amount * 5); i++) {
      const a = r() * Math.PI * 2;
      const sp = 0.4 + r() * 1.4 * amount;
      this.spawn(
        {
          x: x + Math.cos(a) * 0.15,
          y: y + 0.08,
          z: z + Math.sin(a) * 0.15,
          vx: Math.cos(a) * sp,
          vy: 0.25 + r() * 0.6,
          vz: Math.sin(a) * sp,
          life: 0.9 + r() * 1.1,
          size: 0.2 * amount + 0.1,
          size1: 0.9 * amount + 0.4,
          color: [tint[0], tint[1], tint[2], 0.35],
          color1: [tint[0], tint[1], tint[2], 0],
          frame: F.dust,
          drag: 2.5,
          spin: (r() - 0.5),
        },
        false,
      );
    }
  }

  /** Bullet striking a hard surface: dust, chips and sometimes sparks. */
  impact(x: number, y: number, z: number, nx: number, ny: number, nz: number, metal: boolean): void {
    const r = this.rnd;
    this.spawn({ x, y, z, vx: nx * 0.6, vy: ny * 0.6 + 0.2, vz: nz * 0.6, life: 0.7, size: 0.1, size1: 0.6, color: [0.5, 0.47, 0.42, 0.45], color1: [0.5, 0.47, 0.42, 0], frame: F.dust, drag: 3 }, false);
    for (let i = 0; i < 5; i++) {
      const sp = 2 + r() * 4;
      this.spawn(
        {
          x,
          y,
          z,
          vx: (nx + (r() - 0.5)) * sp,
          vy: (ny + r() * 0.8) * sp,
          vz: (nz + (r() - 0.5)) * sp,
          life: 0.5 + r() * 0.4,
          size: 0.03 + r() * 0.03,
          color: [0.25, 0.22, 0.2, 1],
          frame: F.chunk,
          gravity: 14,
          spin: (r() - 0.5) * 20,
          ground: true,
        },
        false,
      );
    }
    if (metal || r() < 0.3) {
      for (let i = 0; i < 6; i++) {
        const sp = 3 + r() * 6;
        this.spawn(
          {
            x,
            y,
            z,
            vx: (nx + (r() - 0.5) * 1.4) * sp,
            vy: (ny + r()) * sp,
            vz: (nz + (r() - 0.5) * 1.4) * sp,
            life: 0.2 + r() * 0.3,
            size: 0.02,
            color: [9, 6, 2.5, 1],
            color1: [4, 1.2, 0.2, 0],
            frame: F.streak,
            stretch: 0.05,
            gravity: 9,
          },
          true,
        );
      }
    }
  }

  /** Wood splinters and dust when the dead tear at a structure; `big` when it comes down. */
  splinters(x: number, y: number, z: number, big: boolean): void {
    const r = this.rnd;
    const n = big ? 26 : 6;
    for (let i = 0; i < n; i++) {
      const sp = (big ? 3 : 1.5) + r() * (big ? 6 : 3);
      const a = r() * Math.PI * 2;
      this.spawn(
        {
          x: x + (r() - 0.5) * (big ? 2 : 0.5),
          y: y + r() * (big ? 2 : 0.6),
          z: z + (r() - 0.5) * (big ? 2 : 0.5),
          vx: Math.cos(a) * sp,
          vy: 2 + r() * sp,
          vz: Math.sin(a) * sp,
          life: 0.9 + r() * 0.8,
          size: 0.05 + r() * (big ? 0.14 : 0.07),
          color: [0.36, 0.26, 0.16, 1],
          frame: F.chunk,
          gravity: 14,
          spin: (r() - 0.5) * 16,
          ground: true,
        },
        false,
      );
    }
    for (let i = 0; i < (big ? 14 : 2); i++) {
      this.spawn(
        {
          x: x + (r() - 0.5) * (big ? 3 : 0.6),
          y: y + r() * (big ? 2 : 0.5),
          z: z + (r() - 0.5) * (big ? 3 : 0.6),
          vx: (r() - 0.5) * 2,
          vy: 0.4 + r(),
          vz: (r() - 0.5) * 2,
          life: 1.5 + r() * 2,
          size: big ? 0.8 : 0.3,
          size1: big ? 3.5 : 1.0,
          color: [0.5, 0.46, 0.4, big ? 0.5 : 0.35],
          color1: [0.5, 0.46, 0.4, 0],
          frame: F.smoke0 + Math.floor(r() * 4),
          drag: 1.5,
          spin: (r() - 0.5),
        },
        false,
      );
    }
  }

  /** Spitter acid: a glowing trail point, or a splash on landing. */
  acid(x: number, y: number, z: number, splash: boolean): void {
    const r = this.rnd;
    if (!splash) {
      this.spawn({ x, y, z, vx: (r() - 0.5) * 0.3, vy: r() * 0.3, vz: (r() - 0.5) * 0.3, life: 0.35, size: 0.14, size1: 0.04, color: [0.9, 2.4, 0.3, 0.8], color1: [0.3, 1, 0.1, 0], frame: F.glow }, true);
      return;
    }
    for (let i = 0; i < 14; i++) {
      const a = r() * Math.PI * 2;
      const sp = 1 + r() * 3;
      this.spawn(
        { x, y: y + 0.1, z, vx: Math.cos(a) * sp, vy: 1 + r() * 3, vz: Math.sin(a) * sp, life: 0.5 + r() * 0.4, size: 0.05, color: [0.5, 1.4, 0.2, 1], color1: [0.3, 0.8, 0.1, 0], frame: F.drop, gravity: 12, ground: true },
        true,
      );
    }
    this.spawn({ x, y: y + 0.3, z, vy: 0.5, life: 1.4, size: 0.4, size1: 1.6, color: [0.4, 0.6, 0.25, 0.4], color1: [0.4, 0.5, 0.3, 0], frame: F.smoke2, drag: 1 }, false);
    this.decal(x, z, 1.1, 0x3a5a10, 12);
  }

  /** A flat mark on the ground that fades over `life` seconds. */
  decal(x: number, z: number, size: number, color: number, life: number): void {
    const i = this.decalNext;
    this.decalNext = (this.decalNext + 1) % this.decalT.length;
    const y = this.ground(x, z) + 0.035;
    this.dummy.position.set(x, y, z);
    this.dummy.rotation.set(0, this.rnd() * Math.PI * 2, 0);
    this.dummy.scale.set(size, 1, size);
    this.dummy.updateMatrix();
    this.decals.setMatrixAt(i, this.dummy.matrix);
    this.decals.setColorAt(i, new THREE.Color(color));
    this.decals.instanceMatrix.needsUpdate = true;
    if (this.decals.instanceColor) this.decals.instanceColor.needsUpdate = true;
    this.decalT[i] = life;
    this.decalLife[i] = life;
  }

  addEmitter(kind: Emitter["kind"], pos: THREE.Vector3, rate: number, scale = 1): Emitter {
    const e: Emitter = { kind, pos: pos.clone(), rate, scale, acc: 0, on: true };
    this.emitters.push(e);
    return e;
  }

  removeEmitter(e: Emitter): void {
    const i = this.emitters.indexOf(e);
    if (i >= 0) this.emitters.splice(i, 1);
  }

  private emit(e: Emitter, dt: number, wx: number, wz: number): void {
    const r = this.rnd;
    e.acc += dt * e.rate;
    const p = e.pos;
    const s = e.scale;
    while (e.acc >= 1) {
      e.acc -= 1;
      if (e.kind === "fire") {
        // Flame tongues: hot core rising and cooling to orange then red.
        const a = r() * Math.PI * 2;
        const rr = r() * 0.28 * s;
        const hot = 3 + r() * 2;
        this.spawn(
          {
            x: p.x + Math.cos(a) * rr,
            y: p.y + 0.05,
            z: p.z + Math.sin(a) * rr,
            vx: (r() - 0.5) * 0.3 + wx * 0.25,
            vy: 1.0 + r() * 1.2 * s,
            vz: (r() - 0.5) * 0.3 + wz * 0.25,
            life: 0.45 + r() * 0.45,
            size: (0.32 + r() * 0.3) * s,
            size1: 0.08 * s,
            color: [hot * 1.3, hot * 0.75, hot * 0.25, 0.95],
            color1: [1.6, 0.35, 0.06, 0],
            frame: F.flame0 + Math.floor(r() * 4),
            drag: 0.6,
            rot: (r() - 0.5) * 0.4,
            spin: (r() - 0.5) * 0.8,
          },
          true,
        );
        if (r() < 0.25) {
          this.spawn(
            {
              x: p.x + (r() - 0.5) * 0.3 * s,
              y: p.y + 0.3,
              z: p.z + (r() - 0.5) * 0.3 * s,
              vx: (r() - 0.5) * 0.8 + wx * 0.5,
              vy: 1.5 + r() * 2.5,
              vz: (r() - 0.5) * 0.8 + wz * 0.5,
              life: 1.2 + r() * 1.6,
              size: 0.025,
              color: [8, 3.5, 0.8, 1],
              color1: [3, 0.6, 0.1, 0],
              frame: F.glow,
              drag: 0.3,
              gravity: -0.3,
            },
            true,
          );
        }
        if (r() < 0.16) {
          this.spawn(
            {
              x: p.x,
              y: p.y + 0.8 * s,
              z: p.z,
              vx: wx * 0.8 + (r() - 0.5) * 0.3,
              vy: 0.9 + r() * 0.6,
              vz: wz * 0.8 + (r() - 0.5) * 0.3,
              life: 4 + r() * 3,
              size: 0.35 * s,
              size1: 2.6 * s,
              color: [0.22, 0.2, 0.19, 0.45],
              color1: [0.4, 0.4, 0.4, 0],
              frame: F.smoke0 + Math.floor(r() * 4),
              drag: 0.25,
              spin: (r() - 0.5) * 0.5,
            },
            false,
          );
        }
      } else if (e.kind === "smoke" || e.kind === "chimney") {
        this.spawn(
          {
            x: p.x + (r() - 0.5) * 0.2,
            y: p.y,
            z: p.z + (r() - 0.5) * 0.2,
            vx: wx * 0.9,
            vy: 0.7 + r() * 0.5,
            vz: wz * 0.9,
            life: 4 + r() * 3,
            size: 0.25 * s,
            size1: 2.2 * s,
            color: e.kind === "chimney" ? [0.55, 0.53, 0.5, 0.35] : [0.3, 0.29, 0.28, 0.4],
            color1: [0.5, 0.5, 0.5, 0],
            frame: F.smoke0 + Math.floor(r() * 4),
            drag: 0.3,
            spin: (r() - 0.5) * 0.4,
          },
          false,
        );
      } else {
        this.spawn(
          { x: p.x, y: p.y, z: p.z, vx: wx * 0.5 + (r() - 0.5) * 0.3, vy: 0.4 + r() * 0.3, vz: wz * 0.5 + (r() - 0.5) * 0.3, life: 1.6 + r(), size: 0.12 * s, size1: 0.9 * s, color: [0.25, 0.24, 0.24, 0.35], color1: [0.4, 0.4, 0.4, 0], frame: F.smoke1, drag: 0.8 },
          false,
        );
      }
    }
  }

  /** Night-time fireflies drifting over the fields around a point. */
  fireflies(cx: number, cz: number, amount: number): void {
    const r = this.rnd;
    if (r() > amount) return;
    const a = r() * Math.PI * 2;
    const d = 4 + r() * 22;
    const x = cx + Math.cos(a) * d;
    const z = cz + Math.sin(a) * d;
    this.spawn(
      { x, y: this.ground(x, z) + 0.4 + r() * 1.4, z, vx: (r() - 0.5) * 0.4, vy: (r() - 0.5) * 0.2, vz: (r() - 0.5) * 0.4, life: 2 + r() * 3, size: 0.05, color: [2.2, 3.2, 0.6, 0], color1: [2.2, 3.2, 0.6, 0], frame: F.glow, drag: 0.2 },
      true,
    );
  }

  update(dt: number, cam: THREE.Camera, windX: number, windZ: number, near: (p: THREE.Vector3) => boolean): void {
    for (const e of this.emitters) if (e.on && near(e.pos)) this.emit(e, dt, windX, windZ);
    this.sim(this.add, dt, windX, windZ, true);
    this.sim(this.alpha, dt, windX, windZ, false);
    this.upload(this.add, this.addB, cam, false);
    this.upload(this.alpha, this.alphaB, cam, true);
    // Decals fade.
    let dirtyC = false;
    for (let i = 0; i < this.decalT.length; i++) {
      if (this.decalT[i]! <= 0) continue;
      this.decalT[i]! -= dt;
      if (this.decalT[i]! <= 0) {
        this.decals.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
        this.decals.instanceMatrix.needsUpdate = true;
      }
      dirtyC = true;
    }
    void dirtyC;
  }

  private sim(p: Pool, dt: number, wx: number, wz: number, additive: boolean): void {
    let i = 0;
    while (i < p.n) {
      p.life[i]! += dt;
      if (p.life[i]! >= p.maxLife[i]!) {
        this.kill(p, i);
        continue;
      }
      const dr = Math.exp(-p.drag[i]! * dt);
      p.vx[i] = p.vx[i]! * dr + wx * (1 - dr) * 0.6;
      p.vz[i] = p.vz[i]! * dr + wz * (1 - dr) * 0.6;
      p.vy[i] = p.vy[i]! * dr - p.grav[i]! * dt;
      p.px[i]! += p.vx[i]! * dt;
      p.py[i]! += p.vy[i]! * dt;
      p.pz[i]! += p.vz[i]! * dt;
      p.rot[i]! += p.rv[i]! * dt;
      if (p.ground[i]) {
        const gy = this.ground(p.px[i]!, p.pz[i]!) + 0.02;
        if (p.py[i]! < gy) {
          p.py[i] = gy;
          p.vy[i] = 0;
          p.vx[i]! *= 0.3;
          p.vz[i]! *= 0.3;
          p.rv[i] = 0;
          if (!additive && p.frame[i] === F.drop) p.stretch[i] = 0;
        }
      }
      i++;
    }
  }

  private kill(p: Pool, i: number): void {
    const last = --p.n;
    if (i === last) return;
    p.px[i] = p.px[last]!;
    p.py[i] = p.py[last]!;
    p.pz[i] = p.pz[last]!;
    p.vx[i] = p.vx[last]!;
    p.vy[i] = p.vy[last]!;
    p.vz[i] = p.vz[last]!;
    p.life[i] = p.life[last]!;
    p.maxLife[i] = p.maxLife[last]!;
    p.s0[i] = p.s0[last]!;
    p.s1[i] = p.s1[last]!;
    p.rot[i] = p.rot[last]!;
    p.rv[i] = p.rv[last]!;
    for (let k = 0; k < 4; k++) {
      p.c0[i * 4 + k] = p.c0[last * 4 + k]!;
      p.c1[i * 4 + k] = p.c1[last * 4 + k]!;
    }
    p.frame[i] = p.frame[last]!;
    p.grav[i] = p.grav[last]!;
    p.drag[i] = p.drag[last]!;
    p.stretch[i] = p.stretch[last]!;
    p.ground[i] = p.ground[last]!;
  }

  private upload(p: Pool, b: Batch, cam: THREE.Camera, sort: boolean): void {
    const n = p.n;
    let idx: ArrayLike<number> | null = null;
    if (sort && n > 1) {
      const cx = cam.position.x;
      const cy = cam.position.y;
      const cz = cam.position.z;
      for (let i = 0; i < n; i++) {
        this.order[i] = i;
        this.dist[i] = (p.px[i]! - cx) ** 2 + (p.py[i]! - cy) ** 2 + (p.pz[i]! - cz) ** 2;
      }
      const sub = this.order.subarray(0, n);
      sub.sort((a, c) => this.dist[c]! - this.dist[a]!);
      idx = sub;
    }
    for (let j = 0; j < n; j++) {
      const i = idx ? idx[j]! : j;
      const t = p.life[i]! / p.maxLife[i]!;
      b.pos[j * 3] = p.px[i]!;
      b.pos[j * 3 + 1] = p.py[i]!;
      b.pos[j * 3 + 2] = p.pz[i]!;
      b.vel[j * 3] = p.vx[i]!;
      b.vel[j * 3 + 1] = p.vy[i]!;
      b.vel[j * 3 + 2] = p.vz[i]!;
      // Fade in quickly, then blend start→end colour.
      const fin = Math.min(1, t * 12);
      for (let k = 0; k < 4; k++) {
        const c = p.c0[i * 4 + k]! + (p.c1[i * 4 + k]! - p.c0[i * 4 + k]!) * t;
        b.col[j * 4 + k] = k === 3 ? c * fin : c;
      }
      b.par[j * 4] = p.s0[i]! + (p.s1[i]! - p.s0[i]!) * Math.sqrt(t);
      b.par[j * 4 + 1] = p.rot[i]!;
      b.par[j * 4 + 2] = p.frame[i]!;
      b.par[j * 4 + 3] = p.stretch[i]!;
    }
    b.geo.instanceCount = n;
    for (const name of ["iPos", "iColor", "iParams", "iVel"]) {
      const a = b.geo.attributes[name] as THREE.InstancedBufferAttribute;
      a.clearUpdateRanges();
      a.addUpdateRange(0, n * a.itemSize);
      a.needsUpdate = true;
    }
  }

  clear(): void {
    this.add.n = 0;
    this.alpha.n = 0;
  }

  dispose(): void {
    this.atlas.dispose();
    this.addB.geo.dispose();
    this.alphaB.geo.dispose();
    (this.addB.mesh.material as THREE.Material).dispose();
    (this.alphaB.mesh.material as THREE.Material).dispose();
    this.decals.geometry.dispose();
    this.decalMat.dispose();
  }
}

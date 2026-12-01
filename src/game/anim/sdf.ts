import * as THREE from "three";

/**
 * Sculpting kit: signed-distance shapes blended like clay, meshed with surface nets.
 *
 * Characters, vehicles and props are described as a list of primitives combined with smooth
 * unions, subtractions and intersections. The mesher samples the field on a grid, places one
 * vertex per surface cell, projects it onto the true surface and takes its normal from the
 * field's gradient, so even coarse meshes shade smoothly. Each primitive can name a bone:
 * skin weights then follow the shapes a vertex sits on, which blends joints naturally.
 */

export type Vec3 = [number, number, number];
export type Sdf = (x: number, y: number, z: number) => number;
export type Bounds = [number, number, number, number, number, number];

export type Shape = { d: Sdf; b: Bounds };
type Op = "add" | "sub" | "and" | "w";
type Prim = Shape & { op: Op; k: number; bone: number; wt: number; cx: number; cy: number; cz: number; r: number };

export function smin(a: number, b: number, k: number): number {
  if (k <= 0) return Math.min(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}
export function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

function inverseRotation(rot?: Vec3): number[] | null {
  if (!rot || (rot[0] === 0 && rot[1] === 0 && rot[2] === 0)) return null;
  return new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])).invert().elements.slice();
}

function boundsAround(c: Vec3, R: number): Bounds {
  return [c[0] - R, c[1] - R, c[2] - R, c[0] + R, c[1] + R, c[2] + R];
}

export function sphere(c: Vec3, r: number): Shape {
  const [cx, cy, cz] = c;
  return { d: (x, y, z) => Math.hypot(x - cx, y - cy, z - cz) - r, b: boundsAround(c, r) };
}

/** Ellipsoid (Inigo Quilez's bound), optionally rotated. */
export function ellipsoid(c: Vec3, r: Vec3, rot?: Vec3): Shape {
  const [cx, cy, cz] = c;
  const [rx, ry, rz] = r;
  const e = inverseRotation(rot);
  return {
    d: (x, y, z) => {
      let px = x - cx;
      let py = y - cy;
      let pz = z - cz;
      if (e) {
        const lx = e[0]! * px + e[4]! * py + e[8]! * pz;
        const ly = e[1]! * px + e[5]! * py + e[9]! * pz;
        pz = e[2]! * px + e[6]! * py + e[10]! * pz;
        px = lx;
        py = ly;
      }
      const ax = px / rx;
      const ay = py / ry;
      const az = pz / rz;
      const k0 = Math.sqrt(ax * ax + ay * ay + az * az);
      const bx = ax / rx;
      const by = ay / ry;
      const bz = az / rz;
      const k1 = Math.sqrt(bx * bx + by * by + bz * bz);
      return k1 > 1e-9 ? (k0 * (k0 - 1)) / k1 : -Math.min(rx, ry, rz);
    },
    b: e ? boundsAround(c, Math.max(rx, ry, rz)) : [cx - rx, cy - ry, cz - rz, cx + rx, cy + ry, cz + rz],
  };
}

/** Tapered capsule from a (radius ra) to b (radius rb): exact round cone. */
export function cone(a: Vec3, ra: number, b: Vec3, rb: number): Shape {
  const [ax, ay, az] = a;
  const bax = b[0] - ax;
  const bay = b[1] - ay;
  const baz = b[2] - az;
  const l2 = bax * bax + bay * bay + baz * baz;
  const rr = ra - rb;
  const a2 = l2 - rr * rr;
  const il2 = 1 / l2;
  return {
    d: (x, y, z) => {
      const pax = x - ax;
      const pay = y - ay;
      const paz = z - az;
      const yy = pax * bax + pay * bay + paz * baz;
      const zz = yy - l2;
      const qx = pax * l2 - bax * yy;
      const qy = pay * l2 - bay * yy;
      const qz = paz * l2 - baz * yy;
      const x2 = qx * qx + qy * qy + qz * qz;
      const y2 = yy * yy * l2;
      const z2 = zz * zz * l2;
      const k = Math.sign(rr) * rr * rr * x2;
      if (Math.sign(zz) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - rb;
      if (Math.sign(yy) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - ra;
      return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - ra;
    },
    b: [Math.min(ax - ra, b[0] - rb), Math.min(ay - ra, b[1] - rb), Math.min(az - ra, b[2] - rb), Math.max(ax + ra, b[0] + rb), Math.max(ay + ra, b[1] + rb), Math.max(az + ra, b[2] + rb)],
  };
}

/** Rounded box with half extents `half` and corner radius r, optionally rotated. */
export function rbox(c: Vec3, half: Vec3, r: number, rot?: Vec3): Shape {
  const [cx, cy, cz] = c;
  const [hx, hy, hz] = half;
  const e = inverseRotation(rot);
  return {
    d: (x, y, z) => {
      let px = x - cx;
      let py = y - cy;
      let pz = z - cz;
      if (e) {
        const lx = e[0]! * px + e[4]! * py + e[8]! * pz;
        const ly = e[1]! * px + e[5]! * py + e[9]! * pz;
        pz = e[2]! * px + e[6]! * py + e[10]! * pz;
        px = lx;
        py = ly;
      }
      const qx = Math.abs(px) - hx + r;
      const qy = Math.abs(py) - hy + r;
      const qz = Math.abs(pz) - hz + r;
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const oz = Math.max(qz, 0);
      return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, qy, qz), 0) - r;
    },
    b: e ? boundsAround(c, Math.hypot(hx, hy, hz)) : [cx - hx, cy - hy, cz - hz, cx + hx, cy + hy, cz + hz],
  };
}

/** Torus around the local Y axis (major R, minor r), with optional x/z stretch and rotation. */
export function torus(c: Vec3, R: number, r: number, rot?: Vec3, sx = 1, sz = 1): Shape {
  const [cx, cy, cz] = c;
  const e = inverseRotation(rot);
  const s = Math.min(sx, sz);
  return {
    d: (x, y, z) => {
      let px = x - cx;
      let py = y - cy;
      let pz = z - cz;
      if (e) {
        const lx = e[0]! * px + e[4]! * py + e[8]! * pz;
        const ly = e[1]! * px + e[5]! * py + e[9]! * pz;
        pz = e[2]! * px + e[6]! * py + e[10]! * pz;
        px = lx;
        py = ly;
      }
      const q = Math.hypot(px / sx, pz / sz) * s - R;
      return Math.hypot(q, py) - r;
    },
    b: boundsAround(c, (R + r) * Math.max(sx, sz, 1)),
  };
}

/** Elliptic cylinder along Y between y0 and y1 (radii rx, rz), with rounded rims. */
export function ecyl(c: Vec3, rx: number, rz: number, y0: number, y1: number, round = 0.004): Shape {
  const [cx, , cz] = c;
  return {
    d: (x, y, z) => {
      const ax = (x - cx) / rx;
      const az = (z - cz) / rz;
      const k0 = Math.hypot(ax, az);
      const k1 = Math.hypot(ax / rx, az / rz);
      const de = k1 > 1e-9 ? (k0 * (k0 - 1)) / k1 : -Math.min(rx, rz);
      const dy = Math.max(y0 - y, y - y1);
      return smax(de, dy, round);
    },
    b: [cx - rx, y0, cz - rz, cx + rx, y1, cz + rz],
  };
}

/** Half-space: positive on the side `n` points to. Use with `and` to clip. */
export function plane(n: Vec3, p: Vec3): Shape {
  const l = Math.hypot(n[0], n[1], n[2]);
  const nx = n[0] / l;
  const ny = n[1] / l;
  const nz = n[2] / l;
  return { d: (x, y, z) => (x - p[0]) * nx + (y - p[1]) * ny + (z - p[2]) * nz, b: [-1e3, -1e3, -1e3, 1e3, 1e3, 1e3] };
}

/** A part being sculpted: primitives in order, plus meshing and skinning settings. */
export class Sculpt {
  readonly prims: Prim[] = [];
  /** Optional surface detail added to the field (wrinkles, strands, grain). */
  detail: Sdf | null = null;
  /** Inflate (positive) or shrink the whole part. */
  offset = 0;

  private push(s: Shape, op: Op, k: number, bone: number, wt: number): this {
    const b = s.b;
    const cx = (b[0] + b[3]) / 2;
    const cy = (b[1] + b[4]) / 2;
    const cz = (b[2] + b[5]) / 2;
    this.prims.push({ ...s, op, k, bone, wt, cx, cy, cz, r: Math.hypot(b[3] - cx, b[4] - cy, b[5] - cz) });
    return this;
  }
  add(s: Shape, bone = -1, k = 0.02, wt = 1): this {
    return this.push(s, "add", k, bone, wt);
  }
  sub(s: Shape, k = 0.01): this {
    return this.push(s, "sub", k, -1, 0);
  }
  and(s: Shape, k = 0): this {
    return this.push(s, "and", k, -1, 0);
  }
  /** Skin influence only: pulls nearby vertices toward a bone without changing the shape. */
  w(s: Shape, bone: number, wt = 1): this {
    return this.push(s, "w", 0, bone, wt);
  }

  field(): Sdf {
    const ps = this.prims.filter((p) => p.op !== "w");
    const n = ps.length;
    const det = this.detail;
    const off = this.offset;
    return (x, y, z) => {
      let d = 1e9;
      for (let i = 0; i < n; i++) {
        const p = ps[i]!;
        if (p.op === "add") {
          // Skip shapes too far away to change the blend.
          const lb = Math.hypot(x - p.cx, y - p.cy, z - p.cz) - p.r;
          if (lb * 0.8 > d + p.k) continue;
          d = smin(d, p.d(x, y, z), p.k);
        } else if (p.op === "sub") {
          const lb = Math.hypot(x - p.cx, y - p.cy, z - p.cz) - p.r;
          if (lb * 0.8 > p.k + Math.max(-d, 0)) continue;
          d = smax(d, -p.d(x, y, z), p.k);
        } else d = smax(d, p.d(x, y, z), p.k);
      }
      d -= off;
      return det ? d + det(x, y, z) : d;
    };
  }

  /** This whole sculpture as one shape, so it can be clipped on its own and then blended. */
  asShape(): Shape {
    return { d: this.field(), b: this.bounds(0) };
  }

  bounds(margin: number): Bounds {
    const b: Bounds = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    for (const p of this.prims) {
      if (p.op !== "add") continue;
      for (let i = 0; i < 3; i++) {
        b[i] = Math.min(b[i]!, p.b[i]! - p.k - margin);
        b[i + 3] = Math.max(b[i + 3]!, p.b[i + 3]! + p.k + margin);
      }
    }
    return b;
  }

  /** First surface hit marching from `from` along `dir` (unit), or null. */
  hit(from: Vec3, dir: Vec3, maxDist = 1): Vec3 | null {
    const f = this.field();
    let t = 0;
    for (let i = 0; i < 128 && t < maxDist; i++) {
      const x = from[0] + dir[0] * t;
      const y = from[1] + dir[1] * t;
      const z = from[2] + dir[2] * t;
      const d = f(x, y, z);
      if (d < 1e-4) return [x, y, z];
      t += Math.max(d * 0.9, 5e-4);
    }
    return null;
  }

  /** Mesh with surface nets at voxel size h. Returns an indexed geometry with position + normal. */
  mesh(h: number): THREE.BufferGeometry {
    const f = this.field();
    const [x0, y0, z0, x1, y1, z1] = this.bounds(h * 2 + this.offset);
    const nx = Math.ceil((x1 - x0) / h) + 1;
    const ny = Math.ceil((y1 - y0) / h) + 1;
    const nz = Math.ceil((z1 - z0) / h) + 1;
    // Sample only 4x4x4 blocks that can contain the surface; far blocks just take their sign.
    const grid = new Float32Array(nx * ny * nz).fill(NaN);
    const B4 = 4;
    const far = B4 * h * 0.866 * 1.7;
    const bx = Math.ceil((nx - 1) / B4);
    const by = Math.ceil((ny - 1) / B4);
    const bz = Math.ceil((nz - 1) / B4);
    const blockVal = new Float32Array(bx * by * bz);
    const near: number[] = [];
    for (let k = 0; k < bz; k++)
      for (let j = 0; j < by; j++)
        for (let i = 0; i < bx; i++) {
          const v0 = f(x0 + (i * B4 + B4 / 2) * h, y0 + (j * B4 + B4 / 2) * h, z0 + (k * B4 + B4 / 2) * h);
          const bi = i + j * bx + k * bx * by;
          blockVal[bi] = v0;
          if (Math.abs(v0) < far) near.push(bi);
        }
    const fillBlock = (bi: number, exact: boolean) => {
      const i = bi % bx;
      const j = Math.floor(bi / bx) % by;
      const k = Math.floor(bi / (bx * by));
      const v0 = blockVal[bi]!;
      for (let kk = k * B4; kk <= Math.min(nz - 1, k * B4 + B4); kk++)
        for (let jj = j * B4; jj <= Math.min(ny - 1, j * B4 + B4); jj++)
          for (let ii = i * B4; ii <= Math.min(nx - 1, i * B4 + B4); ii++) {
            const o = ii + jj * nx + kk * nx * ny;
            if (!Number.isNaN(grid[o]!)) continue;
            grid[o] = exact ? f(x0 + ii * h, y0 + jj * h, z0 + kk * h) : v0;
          }
    };
    for (const bi of near) fillBlock(bi, true);
    for (let bi = 0; bi < blockVal.length; bi++) fillBlock(bi, false);
    const cx = nx - 1;
    const cy = ny - 1;
    const cz = nz - 1;
    const cellVert = new Int32Array(cx * cy * cz).fill(-1);
    const verts: number[] = [];
    const sx = 1;
    const sy = nx;
    const sz = nx * ny;
    const corner = [0, sx, sy, sx + sy, sz, sz + sx, sz + sy, sz + sx + sy];
    const cornerXYZ = [
      [0, 0, 0],
      [1, 0, 0],
      [0, 1, 0],
      [1, 1, 0],
      [0, 0, 1],
      [1, 0, 1],
      [0, 1, 1],
      [1, 1, 1],
    ];
    const edges = [
      [0, 1],
      [2, 3],
      [4, 5],
      [6, 7],
      [0, 2],
      [1, 3],
      [4, 6],
      [5, 7],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ];
    const v = new Float32Array(8);
    for (let k = 0; k < cz; k++) {
      for (let j = 0; j < cy; j++) {
        for (let i = 0; i < cx; i++) {
          const base = i + j * sy + k * sz;
          let mask = 0;
          for (let c = 0; c < 8; c++) {
            v[c] = grid[base + corner[c]!]!;
            if (v[c]! < 0) mask |= 1 << c;
          }
          if (mask === 0 || mask === 255) continue;
          let px = 0;
          let py = 0;
          let pz = 0;
          let cnt = 0;
          for (const [a, b] of edges) {
            const va = v[a!]!;
            const vb = v[b!]!;
            if (va < 0 === vb < 0) continue;
            const t = va / (va - vb);
            const ca = cornerXYZ[a!]!;
            const cb = cornerXYZ[b!]!;
            px += ca[0]! + (cb[0]! - ca[0]!) * t;
            py += ca[1]! + (cb[1]! - ca[1]!) * t;
            pz += ca[2]! + (cb[2]! - ca[2]!) * t;
            cnt++;
          }
          cellVert[i + j * cx + k * cx * cy] = verts.length / 3;
          verts.push(x0 + (i + px / cnt) * h, y0 + (j + py / cnt) * h, z0 + (k + pz / cnt) * h);
        }
      }
    }
    // Quads across every sign-changing grid edge, oriented so normals point outward.
    const idx: number[] = [];
    const cell = (i: number, j: number, k: number) => cellVert[i + j * cx + k * cx * cy]!;
    const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
      if (a < 0 || b < 0 || c < 0 || d < 0) return;
      if (flip) [b, d] = [d, b];
      // Split along the shorter diagonal.
      const d1 = dist2(verts, a, c);
      const d2 = dist2(verts, b, d);
      if (d1 <= d2) idx.push(a, b, c, a, c, d);
      else idx.push(a, b, d, b, c, d);
    };
    for (let k = 1; k < cz; k++) {
      for (let j = 1; j < cy; j++) {
        for (let i = 1; i < cx; i++) {
          const p = i + j * sy + k * sz;
          const inside = grid[p]! < 0;
          // X edge: cells around it span j-1..j, k-1..k.
          if (inside !== grid[p + sx]! < 0 && i < cx) quad(cell(i, j - 1, k - 1), cell(i, j, k - 1), cell(i, j, k), cell(i, j - 1, k), !inside);
          if (inside !== grid[p + sy]! < 0 && j < cy) quad(cell(i - 1, j, k - 1), cell(i - 1, j, k), cell(i, j, k), cell(i, j, k - 1), !inside);
          if (inside !== grid[p + sz]! < 0 && k < cz) quad(cell(i - 1, j - 1, k), cell(i, j - 1, k), cell(i, j, k), cell(i - 1, j, k), !inside);
        }
      }
    }
    // Project vertices onto the surface; normals from the field gradient.
    const n = verts.length / 3;
    const pos = new Float32Array(verts);
    const nor = new Float32Array(n * 3);
    const e = h * 0.35;
    for (let i = 0; i < n; i++) {
      let x = pos[i * 3]!;
      let y = pos[i * 3 + 1]!;
      let z = pos[i * 3 + 2]!;
      let gx = 0;
      let gy = 0;
      let gz = 0;
      for (let it = 0; it < 3; it++) {
        gx = f(x + e, y, z) - f(x - e, y, z);
        gy = f(x, y + e, z) - f(x, y - e, z);
        gz = f(x, y, z + e) - f(x, y, z - e);
        const gl = Math.hypot(gx, gy, gz) || 1;
        gx /= gl;
        gy /= gl;
        gz /= gl;
        if (it === 2) break;
        const d = f(x, y, z);
        // Never move a vertex out of its own cell neighbourhood (keeps triangles sane).
        const step = Math.max(-h * 0.6, Math.min(h * 0.6, d));
        x -= gx * step;
        y -= gy * step;
        z -= gz * step;
      }
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      nor[i * 3] = gx;
      nor[i * 3 + 1] = gy;
      nor[i * 3 + 2] = gz;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    g.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), 1));
    return g;
  }

  /**
   * Skin weights from the primitives: each bone's influence is its nearest shape's falloff
   * exp(-d / sigma); the four strongest bones are kept and normalised.
   */
  skin(g: THREE.BufferGeometry, sigma: number, fallbackBone: number): void {
    const pos = g.attributes.position as THREE.BufferAttribute;
    const n = pos.count;
    const si = new Uint16Array(n * 4);
    const sw = new Float32Array(n * 4);
    const ps = this.prims.filter((p) => (p.op === "add" || p.op === "w") && p.bone >= 0);
    const best = new Map<number, number>();
    for (let i = 0; i < n; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      best.clear();
      for (const p of ps) {
        const d = p.d(x, y, z);
        const w = p.wt * (d <= 0 ? 1 : Math.exp(-d / sigma));
        if (w > (best.get(p.bone) ?? 0)) best.set(p.bone, w);
      }
      const top = [...best.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
      let sum = 0;
      for (const [, w] of top) sum += w;
      if (sum < 1e-6) {
        si[i * 4] = fallbackBone;
        sw[i * 4] = 1;
        continue;
      }
      top.forEach(([bone, w], j) => {
        si[i * 4 + j] = bone;
        sw[i * 4 + j] = w / sum;
      });
    }
    g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
  }
}

/** Drop triangles whose centre lies inside any of `hiders` (e.g. a hat's underside inside the head). */
export function cullInside(g: THREE.BufferGeometry, hiders: Sdf[], depth = 0.0015): void {
  if (!hiders.length || !g.index) return;
  const pos = g.attributes.position as THREE.BufferAttribute;
  const idx = g.index;
  const keep: number[] = [];
  for (let t = 0; t < idx.count; t += 3) {
    const a = idx.getX(t);
    const b = idx.getX(t + 1);
    const c = idx.getX(t + 2);
    const x = (pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3;
    const y = (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3;
    const z = (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3;
    let hidden = false;
    for (const f of hiders) if (f(x, y, z) < -depth) hidden = true;
    if (!hidden) keep.push(a, b, c);
  }
  g.setIndex(keep);
}

function dist2(v: number[], a: number, b: number): number {
  const dx = v[a * 3]! - v[b * 3]!;
  const dy = v[a * 3 + 1]! - v[b * 3 + 1]!;
  const dz = v[a * 3 + 2]! - v[b * 3 + 2]!;
  return dx * dx + dy * dy + dz * dz;
}

/** Smooth value noise in [0, 1] for surface detail. */
export function noise3(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);
  let s = 0;
  for (let dz = 0; dz < 2; dz++)
    for (let dy = 0; dy < 2; dy++)
      for (let dx = 0; dx < 2; dx++) {
        const w = (dx ? ux : 1 - ux) * (dy ? uy : 1 - uy) * (dz ? uz : 1 - uz);
        const hh = Math.sin((ix + dx) * 127.1 + (iy + dy) * 311.7 + (iz + dz) * 74.7) * 43758.5453;
        s += w * (hh - Math.floor(hh));
      }
  return s;
}

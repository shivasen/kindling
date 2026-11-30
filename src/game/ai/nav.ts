import type { Aabb } from "../config";

/**
 * Flow field toward a single goal (the hearth) over the homestead.
 *
 * Dijkstra from the goal outward on an 8-connected grid. Static scenery is impassable;
 * player-built walls and gates are *expensive* rather than solid, priced by their health,
 * so the herd prefers walking around to a gap and only breaks through when the ring is
 * closed — at its weakest point. Spike beds carry a small toll.
 */
export class FlowField {
  readonly n: number;
  readonly cell: number;
  private ox = 0;
  private oz = 0;
  private cost: Float32Array;
  private extra: Float32Array;
  private solid: Uint8Array;
  private heap: Int32Array;
  private heapCost: Float32Array;
  private heapN = 0;
  private gx = 0;
  private gz = 0;

  constructor(span = 170, cell = 1.25) {
    this.cell = cell;
    this.n = Math.ceil(span / cell);
    const N = this.n * this.n;
    this.cost = new Float32Array(N);
    this.extra = new Float32Array(N);
    this.solid = new Uint8Array(N);
    this.heap = new Int32Array(N * 4);
    this.heapCost = new Float32Array(N * 4);
  }

  private idx(ix: number, iz: number): number {
    return iz * this.n + ix;
  }

  private rasterize(b: Aabb, inflate: number, fn: (i: number) => void): void {
    const c = this.cell;
    const x0 = Math.max(0, Math.floor((b.minx - inflate - this.ox) / c));
    const x1 = Math.min(this.n - 1, Math.floor((b.maxx + inflate - this.ox) / c));
    const z0 = Math.max(0, Math.floor((b.minz - inflate - this.oz) / c));
    const z1 = Math.min(this.n - 1, Math.floor((b.maxz + inflate - this.oz) / c));
    for (let iz = z0; iz <= z1; iz++) for (let ix = x0; ix <= x1; ix++) fn(this.idx(ix, iz));
  }

  /** Rebuild the field. `structs` are player-built pieces with their health. */
  build(goalX: number, goalZ: number, statics: Aabb[], structs: { box: Aabb; hp: number; passable: boolean; spikes: boolean }[]): void {
    const n = this.n;
    const half = (n * this.cell) / 2;
    this.ox = goalX - half;
    this.oz = goalZ - half;
    this.solid.fill(0);
    this.extra.fill(0);
    for (const b of statics) {
      if (b.maxy - b.miny < 0.5) continue;
      if (b.maxx < this.ox || b.minx > this.ox + n * this.cell || b.maxz < this.oz || b.minz > this.oz + n * this.cell) continue;
      this.rasterize(b, 0.3, (i) => (this.solid[i] = 1));
    }
    for (const s of structs) {
      if (s.passable) {
        if (s.spikes) this.rasterize(s.box, 0, (i) => (this.extra[i] = Math.max(this.extra[i]!, 2.5)));
        continue;
      }
      const toll = 6 + s.hp / 12;
      this.rasterize(s.box, 0.25, (i) => (this.extra[i] = Math.max(this.extra[i]!, toll)));
    }
    this.cost.fill(Infinity);
    this.gx = Math.floor((goalX - this.ox) / this.cell);
    this.gz = Math.floor((goalZ - this.oz) / this.cell);
    const g = this.idx(this.gx, this.gz);
    this.cost[g] = 0;
    this.heapN = 0;
    this.push(g, 0);
    const D = Math.SQRT2;
    while (this.heapN > 0) {
      const [i, c] = this.pop();
      if (c > this.cost[i]!) continue;
      const ix = i % n;
      const iz = (i / n) | 0;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dz) continue;
          const jx = ix + dx;
          const jz = iz + dz;
          if (jx < 0 || jz < 0 || jx >= n || jz >= n) continue;
          const j = this.idx(jx, jz);
          if (this.solid[j]) continue;
          // No cutting corners past solid cells.
          if (dx && dz && (this.solid[this.idx(ix + dx, iz)] || this.solid[this.idx(ix, iz + dz)])) continue;
          const nc = c + (dx && dz ? D : 1) + this.extra[j]!;
          if (nc < this.cost[j]!) {
            this.cost[j] = nc;
            this.push(j, nc);
          }
        }
      }
    }
  }

  private push(i: number, c: number): void {
    let k = this.heapN++;
    this.heap[k] = i;
    this.heapCost[k] = c;
    while (k > 0) {
      const p = (k - 1) >> 1;
      if (this.heapCost[p]! <= this.heapCost[k]!) break;
      [this.heap[p], this.heap[k]] = [this.heap[k]!, this.heap[p]!];
      [this.heapCost[p], this.heapCost[k]] = [this.heapCost[k]!, this.heapCost[p]!];
      k = p;
    }
  }

  private pop(): [number, number] {
    const top = this.heap[0]!;
    const tc = this.heapCost[0]!;
    const last = --this.heapN;
    this.heap[0] = this.heap[last]!;
    this.heapCost[0] = this.heapCost[last]!;
    let k = 0;
    for (;;) {
      const l = k * 2 + 1;
      const r = l + 1;
      let m = k;
      if (l < this.heapN && this.heapCost[l]! < this.heapCost[m]!) m = l;
      if (r < this.heapN && this.heapCost[r]! < this.heapCost[m]!) m = r;
      if (m === k) break;
      [this.heap[m], this.heap[k]] = [this.heap[k]!, this.heap[m]!];
      [this.heapCost[m], this.heapCost[k]] = [this.heapCost[k]!, this.heapCost[m]!];
      k = m;
    }
    return [top, tc];
  }

  /** Steering direction toward the goal from (x, z), or null when outside the field. */
  dir(x: number, z: number, out: { x: number; z: number }): boolean {
    const n = this.n;
    const ix = Math.floor((x - this.ox) / this.cell);
    const iz = Math.floor((z - this.oz) / this.cell);
    if (ix < 1 || iz < 1 || ix >= n - 1 || iz >= n - 1) return false;
    const here = this.cost[this.idx(ix, iz)]!;
    let best = here;
    let bx = 0;
    let bz = 0;
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dz) continue;
        const c = this.cost[this.idx(ix + dx, iz + dz)]!;
        if (c < best) {
          best = c;
          bx = dx;
          bz = dz;
        }
      }
    }
    if (!isFinite(best) || (bx === 0 && bz === 0)) return false;
    const l = Math.hypot(bx, bz);
    out.x = bx / l;
    out.z = bz / l;
    return true;
  }
}

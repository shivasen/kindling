/// <reference lib="webworker" />
import { buildBody, type BodySpec } from "./body";

/**
 * Builds sculpted body templates off the main thread while the world loads.
 * Replies with raw attribute arrays (transferred, not copied).
 */
type Job = { key: string; spec: BodySpec; near: number | null };

self.onmessage = (e: MessageEvent<{ jobs: Job[] }>) => {
  for (const job of e.data.jobs) {
    const far = buildBody(job.spec, 1);
    const near = job.near === null ? null : buildBody(job.spec, 0, job.near);
    const pack = (g: ReturnType<typeof buildBody>) => ({
      attrs: Object.fromEntries(
        Object.entries(g.attributes).map(([name, a]) => [name, { array: (a as { array: ArrayLike<number> }).array, itemSize: a.itemSize }]),
      ),
      index: g.index!.array,
      groups: g.groups.map((gr) => ({ start: gr.start, count: gr.count, materialIndex: gr.materialIndex ?? 0 })),
    });
    const out = { key: job.key, far: pack(far), near: near ? pack(near) : null };
    const transfer: Transferable[] = [];
    for (const p of [out.far, out.near]) {
      if (!p) continue;
      for (const a of Object.values(p.attrs)) transfer.push((a.array as unknown as { buffer: ArrayBuffer }).buffer);
      transfer.push((p.index as unknown as { buffer: ArrayBuffer }).buffer);
    }
    (self as unknown as Worker).postMessage(out, transfer);
  }
  (self as unknown as Worker).postMessage({ done: true });
};

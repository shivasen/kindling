import * as THREE from "three";

function canvasTex(
  size: number,
  paint: (ctx: CanvasRenderingContext2D, n: number) => void,
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  paint(ctx, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

function noise(ctx: CanvasRenderingContext2D, n: number, a: number): void {
  const img = ctx.getImageData(0, 0, n, n);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const k = (Math.random() - 0.5) * a * 255;
    d[i] = Math.max(0, Math.min(255, d[i]! + k));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1]! + k));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2]! + k));
  }
  ctx.putImageData(img, 0, 0);
}

export const tex = {
  grass: canvasTex(256, (ctx, n) => {
    ctx.fillStyle = "#5d7a3e";
    ctx.fillRect(0, 0, n, n);
    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle = i % 3 ? "#6e8b4a" : "#4a6a32";
      ctx.fillRect(Math.random() * n, Math.random() * n, 2 + Math.random() * 4, 1 + Math.random() * 3);
    }
    noise(ctx, n, 0.08);
  }),
  dirt: canvasTex(128, (ctx, n) => {
    ctx.fillStyle = "#6b5438";
    ctx.fillRect(0, 0, n, n);
    noise(ctx, n, 0.18);
  }),
  wood: canvasTex(128, (ctx, n) => {
    for (let x = 0; x < n; x++) {
      const v = 90 + Math.sin(x * 0.4) * 18 + Math.random() * 12;
      ctx.fillStyle = `rgb(${v + 30},${v},${v - 20})`;
      ctx.fillRect(x, 0, 1, n);
    }
    noise(ctx, n, 0.1);
  }),
  bark: canvasTex(64, (ctx, n) => {
    ctx.fillStyle = "#3a2a1c";
    ctx.fillRect(0, 0, n, n);
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(20,12,8,${0.3 + Math.random() * 0.4})`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * n, 0);
      ctx.lineTo(Math.random() * n, n);
      ctx.stroke();
    }
  }),
  brick: canvasTex(128, (ctx, n) => {
    ctx.fillStyle = "#6a5048";
    ctx.fillRect(0, 0, n, n);
    const bw = 16;
    const bh = 8;
    for (let y = 0; y < n; y += bh) {
      const off = (y / bh) % 2 ? bw / 2 : 0;
      for (let x = -bw; x < n; x += bw) {
        ctx.fillStyle = `rgb(${140 + Math.random() * 30 | 0},${80 + Math.random() * 20 | 0},${70 + Math.random() * 16 | 0})`;
        ctx.fillRect(x + off + 1, y + 1, bw - 2, bh - 2);
      }
    }
  }),
  concrete: canvasTex(128, (ctx, n) => {
    ctx.fillStyle = "#9a968c";
    ctx.fillRect(0, 0, n, n);
    noise(ctx, n, 0.12);
    ctx.strokeStyle = "rgba(40,40,40,0.25)";
    ctx.strokeRect(4, 40, 80, 1);
    ctx.strokeRect(20, 90, 60, 1);
  }),
  rust: canvasTex(128, (ctx, n) => {
    ctx.fillStyle = "#6a4a38";
    ctx.fillRect(0, 0, n, n);
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = `rgba(${120 + Math.random() * 80 | 0},${50 + Math.random() * 40 | 0},30,0.5)`;
      ctx.beginPath();
      ctx.arc(Math.random() * n, Math.random() * n, 4 + Math.random() * 12, 0, 7);
      ctx.fill();
    }
    noise(ctx, n, 0.1);
  }),
  metal: canvasTex(64, (ctx, n) => {
    ctx.fillStyle = "#3a3e44";
    ctx.fillRect(0, 0, n, n);
    noise(ctx, n, 0.08);
  }),
  asphalt: canvasTex(128, (ctx, n) => {
    ctx.fillStyle = "#4a4c50";
    ctx.fillRect(0, 0, n, n);
    noise(ctx, n, 0.14);
    ctx.fillStyle = "#c4b86a";
    ctx.fillRect(n / 2 - 2, 0, 3, n);
  }),
  skin: canvasTex(64, (ctx, n) => {
    ctx.fillStyle = "#c4a07a";
    ctx.fillRect(0, 0, n, n);
    noise(ctx, n, 0.07);
  }),
  cloth: canvasTex(64, (ctx, n) => {
    ctx.fillStyle = "#4a5848";
    ctx.fillRect(0, 0, n, n);
    noise(ctx, n, 0.1);
  }),
  leaf: canvasTex(64, (ctx, n) => {
    ctx.fillStyle = "#2f4a28";
    ctx.fillRect(0, 0, n, n);
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = i % 2 ? "#3d5c32" : "#243c20";
      ctx.fillRect(Math.random() * n, Math.random() * n, 3, 2);
    }
  }),
  water: canvasTex(128, (ctx, n) => {
    ctx.fillStyle = "#3a5a62";
    ctx.fillRect(0, 0, n, n);
    ctx.strokeStyle = "rgba(180,210,220,0.25)";
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * n, Math.random() * n, 10 + Math.random() * 20, 0, 7);
      ctx.stroke();
    }
  }),
};

function std(
  color: number,
  opts: {
    map?: THREE.Texture;
    roughness?: number;
    metalness?: number;
    emissive?: number;
    emissiveIntensity?: number;
    repeat?: number;
    flat?: boolean;
  } = {},
): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({
    color,
    map: opts.map,
    roughness: opts.roughness ?? 0.86,
    metalness: opts.metalness ?? 0.04,
    emissive: opts.emissive ?? 0,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    flatShading: opts.flat ?? false,
  });
  if (opts.map && opts.repeat) {
    opts.map = opts.map.clone();
    opts.map.wrapS = opts.map.wrapT = THREE.RepeatWrapping;
    opts.map.repeat.set(opts.repeat, opts.repeat);
    m.map = opts.map;
  }
  return m;
}

export const mats = {
  grass: std(0xffffff, { map: tex.grass, roughness: 0.95 }),
  dirt: std(0xffffff, { map: tex.dirt, roughness: 1 }),
  wood: std(0xffffff, { map: tex.wood, roughness: 0.82 }),
  bark: std(0xffffff, { map: tex.bark, roughness: 1 }),
  brick: std(0xffffff, { map: tex.brick, roughness: 0.9 }),
  concrete: std(0xffffff, { map: tex.concrete, roughness: 0.92 }),
  rust: std(0xffffff, { map: tex.rust, roughness: 0.7, metalness: 0.25 }),
  metal: std(0xffffff, { map: tex.metal, roughness: 0.38, metalness: 0.72 }),
  darkMetal: std(0x1c1e22, { roughness: 0.35, metalness: 0.8 }),
  gunMetal: std(0x2a2c30, { roughness: 0.32, metalness: 0.85 }),
  polymer: std(0x1a1a1c, { roughness: 0.55, metalness: 0.12 }),
  stock: std(0x6a4a2e, { map: tex.wood, roughness: 0.7 }),
  asphalt: std(0xffffff, { map: tex.asphalt, roughness: 0.95 }),
  leaf: std(0xffffff, { map: tex.leaf, roughness: 0.88 }),
  pine: std(0x3a5a32, { map: tex.leaf, roughness: 0.9 }),
  water: std(0x4a7080, { map: tex.water, roughness: 0.12, metalness: 0.35 }),
  rock: std(0x8a8680, { roughness: 0.95, flat: true }),
  crop: std(0xb8a24a, { roughness: 0.8 }),
  glow: std(0xffcc88, { emissive: 0xffaa55, emissiveIntensity: 1.4, roughness: 0.4 }),
  glass: std(0x88aacc, { roughness: 0.15, metalness: 0.4, emissive: 0x223344, emissiveIntensity: 0.15 }),
  darkGlass: std(0x1a1e22, { roughness: 0.2, metalness: 0.5, emissive: 0x33220a, emissiveIntensity: 0.35 }),
  skin: std(0xc4a07a, { map: tex.skin, roughness: 0.62 }),
  cloth: std(0x4a5848, { map: tex.cloth, roughness: 0.9 }),
  boot: std(0x2a2420, { roughness: 0.7 }),
  blade: std(0xc8d0d8, { roughness: 0.18, metalness: 0.95 }),
};

const skinCache = new Map<number, THREE.MeshStandardMaterial>();
const clothCache = new Map<number, THREE.MeshStandardMaterial>();

export function skinMat(color: number): THREE.MeshStandardMaterial {
  const hit = skinCache.get(color);
  if (hit) return hit;
  const m = new THREE.MeshStandardMaterial({
    color,
    map: tex.skin,
    roughness: 0.58,
    metalness: 0.02,
  });
  skinCache.set(color, m);
  return m;
}

export function clothMat(color: number): THREE.MeshStandardMaterial {
  const hit = clothCache.get(color);
  if (hit) return hit;
  const m = new THREE.MeshStandardMaterial({
    color,
    map: tex.cloth,
    roughness: 0.88,
    metalness: 0.02,
  });
  clothCache.set(color, m);
  return m;
}

export function cloneRepeat(src: THREE.Texture, x: number, y: number): THREE.Texture {
  const t = src.clone();
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(x, y);
  t.needsUpdate = true;
  return t;
}

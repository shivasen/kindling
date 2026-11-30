import * as THREE from "three";
import { pbrMaterial, type PbrOpts, type TexGen, type TexKind } from "./gfx/texgen";

/**
 * Shared material library, built once from the GPU texture generator.
 *
 * Names match what the rest of the game already uses (`mats.wood`, `mats.metal`, …) so call
 * sites are unchanged; every entry is now a PBR material with albedo, normal, roughness and
 * occlusion maps. World geometry gets box-projected UVs in metres, so one texture tile covers
 * the same real-world area everywhere.
 */

export type MatLib = {
  grass: THREE.MeshStandardMaterial;
  dirt: THREE.MeshStandardMaterial;
  wood: THREE.MeshStandardMaterial;
  planks: THREE.MeshStandardMaterial;
  siding: THREE.MeshStandardMaterial;
  bark: THREE.MeshStandardMaterial;
  brick: THREE.MeshStandardMaterial;
  concrete: THREE.MeshStandardMaterial;
  plaster: THREE.MeshStandardMaterial;
  rust: THREE.MeshStandardMaterial;
  corrugated: THREE.MeshStandardMaterial;
  shingles: THREE.MeshStandardMaterial;
  metal: THREE.MeshStandardMaterial;
  darkMetal: THREE.MeshStandardMaterial;
  gunMetal: THREE.MeshStandardMaterial;
  polymer: THREE.MeshStandardMaterial;
  stock: THREE.MeshStandardMaterial;
  asphalt: THREE.MeshStandardMaterial;
  roadPaint: THREE.MeshStandardMaterial;
  leaf: THREE.MeshStandardMaterial;
  pine: THREE.MeshStandardMaterial;
  water: THREE.MeshStandardMaterial;
  rock: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  crop: THREE.MeshStandardMaterial;
  glow: THREE.MeshStandardMaterial;
  lampGlow: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  darkGlass: THREE.MeshStandardMaterial;
  interior: THREE.MeshStandardMaterial;
  skin: THREE.MeshStandardMaterial;
  cloth: THREE.MeshStandardMaterial;
  boot: THREE.MeshStandardMaterial;
  blade: THREE.MeshStandardMaterial;
  crate: THREE.MeshStandardMaterial;
  dropCrate: THREE.MeshStandardMaterial;
  trim: THREE.MeshStandardMaterial;
  tire: THREE.MeshStandardMaterial;
  canvasOlive: THREE.MeshStandardMaterial;
  canvasWhite: THREE.MeshStandardMaterial;
  sandbag: THREE.MeshStandardMaterial;
  hay: THREE.MeshStandardMaterial;
  paintRed: THREE.MeshStandardMaterial;
  paintBlue: THREE.MeshStandardMaterial;
  paintOlive: THREE.MeshStandardMaterial;
  paintWhite: THREE.MeshStandardMaterial;
  paintYellow: THREE.MeshStandardMaterial;
  containerRed: THREE.MeshStandardMaterial;
  containerBlue: THREE.MeshStandardMaterial;
  containerGreen: THREE.MeshStandardMaterial;
  ember: THREE.MeshStandardMaterial;
  wire: THREE.MeshStandardMaterial;
};

export type MatKey = keyof MatLib;
export const mats = {} as MatLib;
let gen: TexGen | null = null;
let factories: Record<MatKey, (vc: boolean) => THREE.MeshStandardMaterial> | null = null;
const vcCache = new Map<MatKey, THREE.MeshStandardMaterial>();

export function initMats(g: TexGen): void {
  gen = g;
  vcCache.clear();
  const t = (k: TexKind, opts?: { color?: THREE.ColorRepresentation; variant?: string }) => g.get(k, opts);
  const P = (k: TexKind, o: PbrOpts = {}, texOpts?: { color?: THREE.ColorRepresentation; variant?: string }) => (vc: boolean) =>
    pbrMaterial(t(k, texOpts), { ...o, vertexColors: vc });
  const plain = (o: THREE.MeshStandardMaterialParameters) => (vc: boolean) => new THREE.MeshStandardMaterial({ ...o, vertexColors: vc });
  const paint = (hex: number, v: string) => P("paint", { metalness: 1 }, { color: hex, variant: v });
  factories = {
    grass: P("grass", { metalness: 0, puddles: true }),
    dirt: P("dirt", { metalness: 0, puddles: true }),
    wood: P("planks", { metalness: 1 }),
    planks: P("planks", { metalness: 1 }),
    siding: P("siding", { metalness: 0 }),
    bark: P("bark", { metalness: 0 }),
    brick: P("brick", { metalness: 0 }),
    concrete: P("concrete", { metalness: 0, puddles: true }),
    plaster: P("plaster", { metalness: 0 }),
    rust: P("rust", { metalness: 1 }),
    corrugated: P("corrugated", { metalness: 1 }),
    shingles: P("shingles", { metalness: 0 }),
    metal: P("gunmetal", { color: 0xb8bcc2, metalness: 1, roughness: 1.3 }),
    darkMetal: P("gunmetal", { color: 0x7a7e86, metalness: 1, roughness: 1.4 }),
    gunMetal: P("gunmetal", { metalness: 1 }),
    polymer: plain({ color: 0x141416, roughness: 0.6, metalness: 0.05 }),
    stock: P("planks", { color: 0x9a6a44, metalness: 0, roughness: 0.8 }),
    asphalt: P("asphalt", { metalness: 0, puddles: true }),
    roadPaint: P("asphalt", { color: 0xffffff, metalness: 0, puddles: true }),
    leaf: P("leaves", { metalness: 0, noMetalMask: true }),
    pine: P("leaves", { color: 0x9aa890, metalness: 0, noMetalMask: true }),
    water: plain({ color: 0x1a2a2c, roughness: 0.05, metalness: 0 }),
    rock: P("rock", { metalness: 0, noMetalMask: true }),
    stone: P("rock", { color: 0x5a524c, metalness: 0, noMetalMask: true }),
    crop: P("grass", { color: 0xd8c070, metalness: 0, noMetalMask: true, side: THREE.DoubleSide }),
    glow: plain({ color: 0xffcc88, emissive: 0xffa04a, emissiveIntensity: 3.5, roughness: 0.4 }),
    lampGlow: plain({ color: 0xfff0d0, emissive: 0xffd8a0, emissiveIntensity: 9, roughness: 0.3 }),
    glass: plain({ color: 0x9fb4c0, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.35 }),
    darkGlass: plain({ color: 0x06080a, roughness: 0.06, metalness: 0.4 }),
    interior: plain({ color: 0x020202, roughness: 1, metalness: 0 }),
    skin: () => skinMat(0xc4a07a),
    cloth: () => clothMat(0x4a5848),
    boot: P("cloth", { color: 0x2a221c, metalness: 0, roughness: 0.75 }),
    blade: plain({ color: 0xc8d0d8, roughness: 0.16, metalness: 1 }),
    crate: P("crate", { metalness: 0 }),
    dropCrate: paint(0x4a5a38, "olive"),
    trim: P("paint", { metalness: 0.3 }, { color: 0xd8d2c4, variant: "trim" }),
    tire: plain({ color: 0x111112, roughness: 0.92, metalness: 0 }),
    canvasOlive: P("cloth", { color: 0x5a6038, metalness: 0, side: THREE.DoubleSide }),
    canvasWhite: P("cloth", { color: 0xd8d4c8, metalness: 0, side: THREE.DoubleSide }),
    sandbag: P("cloth", { color: 0xa89470, metalness: 0 }),
    hay: P("grass", { color: 0xe8c880, metalness: 0, noMetalMask: true }),
    paintRed: paint(0x6a1a14, "red"),
    paintBlue: paint(0x23384a, "blue"),
    paintOlive: paint(0x3e4a2a, "olivecar"),
    paintWhite: paint(0xbdb8ad, "white"),
    paintYellow: paint(0x9a7a18, "yellow"),
    containerRed: P("corrugated", { color: 0xb05040, metalness: 0.4 }),
    containerBlue: P("corrugated", { color: 0x4a6a9a, metalness: 0.4 }),
    containerGreen: P("corrugated", { color: 0x5a7a50, metalness: 0.4 }),
    ember: plain({ color: 0x220800, emissive: 0xff5a10, emissiveIntensity: 2.2, roughness: 1 }),
    wire: plain({ color: 0x15151a, roughness: 0.6, metalness: 0.5 }),
  };
  for (const k of Object.keys(factories) as MatKey[]) mats[k] = factories[k](false);
}

/** Vertex-coloured variant of a library material, for merged world geometry with per-object tints. */
export function matVC(key: MatKey): THREE.MeshStandardMaterial {
  const hit = vcCache.get(key);
  if (hit) return hit;
  if (!factories) throw new Error("materials not initialised");
  const m = key === "skin" || key === "cloth" ? mats[key] : factories[key](true);
  vcCache.set(key, m);
  return m;
}

const skinCache = new Map<number, THREE.MeshStandardMaterial>();
const clothCache = new Map<number, THREE.MeshStandardMaterial>();
const zskinCache = new Map<number, THREE.MeshStandardMaterial>();

export function skinMat(color: number): THREE.MeshStandardMaterial {
  const hit = skinCache.get(color);
  if (hit) return hit;
  if (!gen) throw new Error("materials not initialised");
  const m = pbrMaterial(gen.get("skin"), { color, metalness: 0, roughness: 1, normalScale: 0.6, dry: true });
  skinCache.set(color, m);
  return m;
}

export function zombieSkinMat(color: number): THREE.MeshStandardMaterial {
  const hit = zskinCache.get(color);
  if (hit) return hit;
  if (!gen) throw new Error("materials not initialised");
  const m = pbrMaterial(gen.get("zskin"), { color, metalness: 0, roughness: 1 });
  zskinCache.set(color, m);
  return m;
}

export function clothMat(color: number): THREE.MeshStandardMaterial {
  const hit = clothCache.get(color);
  if (hit) return hit;
  if (!gen) throw new Error("materials not initialised");
  const m = pbrMaterial(gen.get("cloth"), { color, metalness: 0, roughness: 1 });
  clothCache.set(color, m);
  return m;
}

/** Canvas-drawn label texture for signs and graffiti. */
export function labelTexture(
  text: string,
  opts: { w?: number; h?: number; bg?: string; fg?: string; font?: string; spray?: boolean } = {},
): THREE.CanvasTexture {
  const w = opts.w ?? 512;
  const h = opts.h ?? 128;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  if (opts.bg) {
    ctx.fillStyle = opts.bg;
    ctx.fillRect(0, 0, w, h);
    // Weathering.
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(${Math.random() < 0.5 ? "0,0,0" : "255,255,255"},${Math.random() * 0.06})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 30, 1 + Math.random() * 6);
    }
  }
  ctx.fillStyle = opts.fg ?? "#f0e8d8";
  ctx.font = opts.font ?? `bold ${Math.round(h * 0.55)}px "Arial Narrow", Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (opts.spray) {
    ctx.shadowColor = opts.fg ?? "#f0e8d8";
    ctx.shadowBlur = h * 0.06;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate((Math.random() - 0.5) * 0.12);
    ctx.fillText(text, 0, 0);
    ctx.restore();
    // Drips.
    ctx.shadowBlur = 0;
    for (let i = 0; i < 9; i++) {
      const x = w * (0.15 + Math.random() * 0.7);
      ctx.fillRect(x, h * 0.6, 2, h * (0.1 + Math.random() * 0.3));
    }
  } else {
    ctx.fillText(text, w / 2, h / 2 + h * 0.03);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

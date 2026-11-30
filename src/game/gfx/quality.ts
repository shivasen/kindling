export type QualityPreset = "low" | "medium" | "high" | "ultra" | "cinematic";

export type GfxSettings = {
  preset: QualityPreset | "custom";
  /** Internal resolution relative to the display (0.5 – 1). */
  renderScale: number;
  /** Lower the internal resolution automatically when frames run long. */
  dynamicRes: boolean;
  /** 0 off · 1 1024² · 2 2048² · 3 4096² */
  shadows: 0 | 1 | 2 | 3;
  ssao: boolean;
  bloom: boolean;
  godRays: boolean;
  motionBlur: boolean;
  dof: boolean;
  /** Film grain + chromatic aberration. */
  filmic: boolean;
  /** Multisampled scene buffer (otherwise FXAA only). */
  msaa: boolean;
  /** 0 none · 1 sparse · 2 normal · 3 dense */
  foliage: 0 | 1 | 2 | 3;
  /** Generated texture resolution. */
  texRes: 512 | 1024;
  /** The hearth casts real-time shadows. */
  fireShadows: boolean;
  /** Cap on device pixel ratio before render scale applies. */
  pixelCap: number;
  /** Show the frame-time overlay. */
  perfHud: boolean;
};

export const PRESETS: Record<QualityPreset, Omit<GfxSettings, "preset" | "perfHud">> = {
  low: {
    renderScale: 0.8,
    dynamicRes: true,
    shadows: 0,
    ssao: false,
    bloom: true,
    godRays: false,
    motionBlur: false,
    dof: false,
    filmic: false,
    msaa: false,
    foliage: 1,
    texRes: 512,
    fireShadows: false,
    pixelCap: 1,
  },
  medium: {
    renderScale: 1,
    dynamicRes: true,
    shadows: 1,
    ssao: false,
    bloom: true,
    godRays: false,
    motionBlur: false,
    dof: false,
    filmic: true,
    msaa: false,
    foliage: 2,
    texRes: 1024,
    fireShadows: false,
    pixelCap: 1.25,
  },
  high: {
    renderScale: 1,
    dynamicRes: true,
    shadows: 2,
    ssao: true,
    bloom: true,
    godRays: true,
    motionBlur: false,
    dof: false,
    filmic: true,
    msaa: true,
    foliage: 2,
    texRes: 1024,
    fireShadows: false,
    pixelCap: 1.5,
  },
  ultra: {
    renderScale: 1,
    dynamicRes: false,
    shadows: 3,
    ssao: true,
    bloom: true,
    godRays: true,
    motionBlur: false,
    dof: false,
    filmic: true,
    msaa: true,
    foliage: 3,
    texRes: 1024,
    fireShadows: true,
    pixelCap: 2,
  },
  cinematic: {
    renderScale: 1,
    dynamicRes: false,
    shadows: 3,
    ssao: true,
    bloom: true,
    godRays: true,
    motionBlur: true,
    dof: true,
    filmic: true,
    msaa: true,
    foliage: 3,
    texRes: 1024,
    fireShadows: true,
    pixelCap: 2,
  },
};

export const PRESET_LABEL: Record<QualityPreset, { name: string; blurb: string }> = {
  low: { name: "Low", blurb: "Phones and old laptops. No shadows, reduced resolution." },
  medium: { name: "Medium", blurb: "Integrated graphics. Soft shadows, bloom, grading." },
  high: { name: "High", blurb: "Dedicated GPU. Ambient occlusion, light shafts, MSAA." },
  ultra: { name: "Ultra", blurb: "4K shadow maps, dense grass, firelight shadows." },
  cinematic: { name: "Cinematic", blurb: "Ultra plus motion blur and depth of field." },
};

export function presetSettings(p: QualityPreset, perfHud = false): GfxSettings {
  return { preset: p, perfHud, ...PRESETS[p] };
}

/** Pick a starting preset from what the device reports. */
export function detectPreset(): QualityPreset {
  if (typeof window === "undefined") return "high";
  const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  if (coarse) return mem >= 6 && cores >= 8 ? "medium" : "low";
  if (mem <= 4 || cores <= 4) return "medium";
  return "high";
}

export const SHADOW_SIZE = [0, 1024, 2048, 4096] as const;
/** Half-extent of the sun shadow box in metres per shadow tier. */
export const SHADOW_RANGE = [0, 36, 52, 68] as const;

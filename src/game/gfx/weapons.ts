import * as THREE from "three";
import { Sculpt, cone, cullInside, noise3, rbox, sphere, type Sdf } from "../anim/sdf";
import { boxUV } from "./texgen";

/**
 * Sculpted weapon models. Frame: barrel along −Z (muzzle at negative z), +Y up, grip below.
 * Each weapon is a few meshes (one per material), built once and shared by every holder.
 */

export type WeaponMat = "gunMetal" | "polymer" | "stock" | "boot" | "blade";
type Part = { mat: WeaponMat; geo: THREE.BufferGeometry };
const cache = new Map<string, Part[]>();

/** Rounded rectangular ring (trigger guards). */
function ring(S: Sculpt, y: number, z: number, hy: number, hz: number, t: number, w: number): void {
  S.add(rbox([0, y, z], [w, hy, hz], Math.min(hy, hz) * 0.9), -1, 0.003);
  S.sub(rbox([0, y, z], [w * 3, hy - t, hz - t], Math.min(hy, hz) * 0.8), 0.002);
}

function emit(parts: Part[], mat: WeaponMat, s: Sculpt, h: number, hide: Sdf[] = [], tile = 0.12): void {
  const g = s.mesh(h);
  if (hide.length) cullInside(g, hide, 0.0008);
  if (!g.index || g.index.count === 0) return;
  boxUV(g, tile);
  g.userData.shared = true;
  parts.push({ mat, geo: g });
}

function pistol(): Part[] {
  const out: Part[] = [];
  const slide = new Sculpt();
  slide.add(rbox([0, 0.036, -0.06], [0.0145, 0.016, 0.095], 0.004));
  slide.sub(rbox([0.013, 0.043, -0.036], [0.006, 0.0065, 0.018], 0.002), 0.002);
  slide.sub(cone([0, 0.034, -0.17], 0.0048, [0, 0.034, -0.13], 0.0048), 0.001);
  slide.add(rbox([0, 0.055, -0.145], [0.0022, 0.004, 0.0035], 0.001), -1, 0.002);
  slide.add(rbox([0, 0.055, 0.02], [0.0095, 0.004, 0.004], 0.0015), -1, 0.002);
  slide.sub(rbox([0, 0.06, 0.02], [0.0022, 0.0045, 0.006], 0.0005), 0.001);
  slide.detail = (x, y, z) => (z > -0.005 && z < 0.03 && Math.abs(x) > 0.01 ? Math.max(0, Math.sin(z * 650)) * 0.0007 : 0);
  emit(out, "gunMetal", slide, 0.0028);
  const frame = new Sculpt();
  frame.add(rbox([0, 0.01, -0.05], [0.0135, 0.0115, 0.085], 0.004));
  frame.add(rbox([0, -0.045, 0.014], [0.0145, 0.05, 0.022], 0.008, [0.22, 0, 0]), -1, 0.008);
  ring(frame, -0.012, -0.03, 0.016, 0.024, 0.004, 0.0055);
  frame.add(rbox([0, -0.096, 0.026], [0.016, 0.005, 0.024], 0.003, [0.22, 0, 0]), -1, 0.003);
  frame.detail = (x, y, z) => (y < -0.012 && y > -0.088 ? (noise3(x * 900, y * 900, z * 900) - 0.5) * 0.0009 : 0);
  emit(out, "polymer", frame, 0.0028, [slide.field()]);
  const trig = new Sculpt();
  trig.add(cone([0, 0.0, -0.029], 0.0026, [0, -0.018, -0.024], 0.0022));
  emit(out, "gunMetal", trig, 0.0016, [frame.field()]);
  return out;
}

function rifle(): Part[] {
  const out: Part[] = [];
  const M = new Sculpt();
  M.add(rbox([0, 0.03, -0.06], [0.017, 0.022, 0.13], 0.005));
  M.add(rbox([0, 0.056, -0.08], [0.0085, 0.0045, 0.135], 0.0015), -1, 0.004);
  M.add(rbox([0, -0.004, -0.045], [0.016, 0.02, 0.085], 0.005), -1, 0.006);
  M.add(cone([0, 0.03, -0.37], 0.0095, [0, 0.03, -0.53], 0.0085), -1, 0.004);
  M.add(cone([0, 0.03, -0.528], 0.012, [0, 0.03, -0.566], 0.012), -1, 0.002);
  M.sub(cone([0, 0.03, -0.58], 0.0045, [0, 0.03, -0.54], 0.0045), 0.001);
  M.add(rbox([0, 0.072, 0.03], [0.008, 0.012, 0.012], 0.003), -1, 0.004);
  M.add(rbox([0, 0.063, -0.36], [0.004, 0.02, 0.006], 0.002), -1, 0.004);
  M.add(cone([0, 0.02, 0.07], 0.014, [0, 0.02, 0.24], 0.014), -1, 0.006);
  M.detail = (x, y, z) => (y > 0.054 && z > -0.21 && z < 0.05 ? Math.max(0, Math.sin(z * 420)) * 0.0012 : 0);
  emit(out, "gunMetal", M, 0.0038);
  const P = new Sculpt();
  P.add(rbox([0, 0.028, -0.28], [0.022, 0.025, 0.1], 0.012));
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) P.sub(rbox([s * 0.022, 0.03, -0.35 + i * 0.028], [0.006, 0.011, 0.007], 0.004), 0.003);
  P.add(rbox([0, -0.06, -0.075], [0.012, 0.05, 0.025], 0.004, [-0.15, 0, 0]), -1, 0.006);
  P.add(rbox([0, -0.112, -0.062], [0.012, 0.026, 0.024], 0.004, [-0.35, 0, 0]), -1, 0.006);
  P.add(rbox([0, -0.045, 0.055], [0.014, 0.045, 0.019], 0.007, [0.3, 0, 0]), -1, 0.006);
  ring(P, -0.03, -0.01, 0.014, 0.026, 0.004, 0.006);
  P.add(rbox([0, 0.012, 0.225], [0.02, 0.036, 0.075], 0.012), -1, 0.01);
  emit(out, "polymer", P, 0.0038, [M.field()]);
  const R = new Sculpt();
  R.add(rbox([0, 0.004, 0.306], [0.021, 0.044, 0.008], 0.006));
  emit(out, "boot", R, 0.0035, [P.field()]);
  return out;
}

function shotgun(): Part[] {
  const out: Part[] = [];
  const M = new Sculpt();
  M.add(rbox([0, 0.016, -0.03], [0.021, 0.03, 0.1], 0.008));
  M.add(cone([0, 0.032, -0.12], 0.0135, [0, 0.032, -0.69], 0.0135), -1, 0.004);
  M.sub(cone([0, 0.032, -0.71], 0.0105, [0, 0.032, -0.67], 0.0105), 0.001);
  M.add(rbox([0, 0.0465, -0.4], [0.004, 0.0022, 0.28], 0.0015), -1, 0.003);
  M.add(sphere([0, 0.05, -0.68], 0.003), -1, 0.002);
  M.add(cone([0, 0.0, -0.12], 0.0115, [0, 0.0, -0.585], 0.0115), -1, 0.004);
  M.sub(rbox([0.02, 0.026, -0.04], [0.006, 0.01, 0.03], 0.003), 0.002);
  ring(M, -0.024, -0.005, 0.015, 0.024, 0.004, 0.006);
  emit(out, "gunMetal", M, 0.0045);
  const W = new Sculpt();
  W.add(rbox([0, 0.006, -0.34], [0.022, 0.024, 0.085], 0.016));
  W.add(cone([0, -0.012, 0.07], 0.02, [0, -0.032, 0.18], 0.022), -1, 0.012);
  W.add(rbox([0, -0.036, 0.27], [0.021, 0.042, 0.11], 0.015, [-0.1, 0, 0]), -1, 0.02);
  W.detail = (x, y, z) => (z < -0.27 && z > -0.41 ? Math.max(0, Math.sin(z * 300)) * 0.0016 : 0) + (noise3(x * 140, y * 140, z * 30) - 0.5) * 0.0006;
  emit(out, "stock", W, 0.0045, [M.field()], 0.3);
  const R = new Sculpt();
  R.add(rbox([0, -0.048, 0.384], [0.022, 0.05, 0.008], 0.007, [-0.1, 0, 0]));
  emit(out, "boot", R, 0.004, [W.field()]);
  return out;
}

function knife(): Part[] {
  const out: Part[] = [];
  const Hd = new Sculpt();
  Hd.add(rbox([0, -0.04, 0], [0.011, 0.055, 0.015], 0.008));
  Hd.add(sphere([0, -0.098, 0], 0.013), -1, 0.006);
  Hd.detail = (x, y) => Math.max(0, Math.sin(y * 260)) * 0.0012;
  emit(out, "boot", Hd, 0.0026);
  const G = new Sculpt();
  G.add(rbox([0, 0.018, 0], [0.03, 0.005, 0.016], 0.004));
  emit(out, "gunMetal", G, 0.0022, [Hd.field()]);
  // Blade: a crisp extrusion with bevelled edges.
  const blade = new THREE.Shape();
  blade.moveTo(-0.012, 0);
  blade.lineTo(0.012, 0);
  blade.lineTo(0.011, 0.13);
  blade.quadraticCurveTo(0.004, 0.17, -0.011, 0.195);
  blade.lineTo(-0.012, 0.13);
  blade.closePath();
  const bg = new THREE.ExtrudeGeometry(blade, { depth: 0.0012, bevelEnabled: true, bevelThickness: 0.0009, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 10 });
  bg.translate(0, 0.022, -0.0006);
  bg.computeVertexNormals();
  boxUV(bg, 0.1);
  bg.userData.shared = true;
  out.push({ mat: "blade", geo: bg });
  return out;
}

/** Shared parts of a weapon model, one geometry per material. */
export function weaponParts(id: "pistol" | "rifle" | "shotgun" | "knife"): Part[] {
  let p = cache.get(id);
  if (!p) cache.set(id, (p = id === "pistol" ? pistol() : id === "rifle" ? rifle() : id === "shotgun" ? shotgun() : knife()));
  return p;
}

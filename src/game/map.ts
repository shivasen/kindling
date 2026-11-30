import { HEARTH_POS, HOME_RADIUS, LOCATIONS, MAP } from "./config";
import { riverZ } from "./gfx/terrain";

export type MapData = {
  px: number;
  pz: number;
  yaw: number;
  builds: { x: number; z: number; w: number; d: number; hp: number; kind: string }[];
  zombies: { x: number; z: number; raid: boolean }[];
  survivors: { x: number; z: number; recruit: boolean }[];
  loots: { x: number; z: number; special: boolean }[];
  vehicles: { x: number; z: number; wrecked: boolean }[];
  objective?: { x: number; z: number } | null;
  t: number;
};

const C = {
  bg: "#14160f",
  land: "#38402a",
  road: "#6a6852",
  water: "#3f6b78",
  home: "rgba(201,163,106,0.14)",
  homeEdge: "rgba(201,163,106,0.55)",
  text: "#ebe6d6",
  muted: "#9a9484",
  danger: "#c45c42",
  growth: "#7a9a62",
  accent: "#c9a36a",
  build: "#b8a07a",
  hurt: "#c45c42",
};

/** Paint the valley. North (−z) is up. `ppm` = pixels per metre. */
export function drawMap(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cz: number,
  ppm: number,
  d: MapData,
  big: boolean,
): void {
  const sx = (x: number) => w / 2 + (x - cx) * ppm;
  const sz = (z: number) => h / 2 + (z - cz) * ppm;
  ctx.save();
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = C.land;
  ctx.fillRect(sx(-MAP), sz(-MAP), MAP * 2 * ppm, MAP * 2 * ppm);

  // Water: river and lake
  ctx.strokeStyle = C.water;
  ctx.lineWidth = Math.max(2, 10 * ppm);
  ctx.beginPath();
  for (let x = -MAP; x <= MAP; x += 6) {
    const z = riverZ(x);
    if (x === -MAP) ctx.moveTo(sx(x), sz(z));
    else ctx.lineTo(sx(x), sz(z));
  }
  ctx.stroke();
  ctx.fillStyle = C.water;
  ctx.beginPath();
  ctx.ellipse(sx(-152), sz(12), 36 * ppm, 25 * ppm, 0, 0, Math.PI * 2);
  ctx.fill();

  // Roads
  ctx.strokeStyle = C.road;
  ctx.lineWidth = Math.max(1.5, 8 * ppm);
  const road = (x: number, z: number, ry: number, len: number) => {
    const dx = Math.sin(ry) * len * 0.5;
    const dz = Math.cos(ry) * len * 0.5;
    ctx.beginPath();
    ctx.moveTo(sx(x - dx), sz(z - dz));
    ctx.lineTo(sx(x + dx), sz(z + dz));
    ctx.stroke();
  };
  road(0, 0, 0, 400);
  road(0, 0, Math.PI / 2, 400);
  road(60, -60, 0.4, 220);
  road(-40, 80, -0.3, 180);

  // Homestead ring
  ctx.fillStyle = C.home;
  ctx.strokeStyle = C.homeEdge;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(sx(HEARTH_POS.x), sz(HEARTH_POS.z), HOME_RADIUS * ppm, 0, Math.PI * 2);
  ctx.fill();
  ctx.setLineDash([4, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Structures
  for (const b of d.builds) {
    const bw = Math.max(2, b.w * ppm);
    const bd = Math.max(2, b.d * ppm);
    ctx.fillStyle = b.kind === "hearth" ? C.accent : b.hp < 0.4 ? C.hurt : C.build;
    ctx.fillRect(sx(b.x) - bw / 2, sz(b.z) - bd / 2, bw, bd);
  }

  // Locations
  if (big) {
    ctx.font = "600 11px Barlow, system-ui, sans-serif";
    ctx.textAlign = "center";
    for (const l of LOCATIONS) {
      const x = sx(l.x);
      const y = sz(l.z);
      ctx.fillStyle = l.danger >= 4 ? C.danger : l.danger >= 3 ? C.accent : C.growth;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.text;
      ctx.fillText(l.name.toUpperCase(), x, y - 9);
      ctx.fillStyle = C.muted;
      ctx.font = "500 9px Barlow, system-ui, sans-serif";
      ctx.fillText("danger " + "▮".repeat(l.danger), x, y + 15);
      ctx.font = "600 11px Barlow, system-ui, sans-serif";
    }
  }

  // Loot
  for (const l of d.loots) {
    if (l.special) {
      const pulse = 4 + Math.sin(d.t * 5) * 2;
      ctx.strokeStyle = C.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx(l.x), sz(l.z), pulse + 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = C.accent;
      ctx.fillRect(sx(l.x) - 3, sz(l.z) - 3, 6, 6);
    } else {
      ctx.fillStyle = "rgba(201,163,106,0.75)";
      ctx.fillRect(sx(l.x) - 2, sz(l.z) - 2, 4, 4);
    }
  }

  for (const v of d.vehicles) {
    ctx.fillStyle = v.wrecked ? "#5a5650" : "#9aa8b0";
    ctx.fillRect(sx(v.x) - 3, sz(v.z) - 3, 6, 6);
  }

  for (const s of d.survivors) {
    ctx.fillStyle = s.recruit ? C.accent : C.growth;
    ctx.beginPath();
    ctx.arc(sx(s.x), sz(s.z), s.recruit ? 4 : 3, 0, Math.PI * 2);
    ctx.fill();
    if (s.recruit) {
      ctx.strokeStyle = C.text;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  for (const z of d.zombies) {
    ctx.fillStyle = z.raid ? "#e0603c" : "rgba(196,92,66,0.8)";
    ctx.beginPath();
    ctx.arc(sx(z.x), sz(z.z), z.raid ? 2.6 : 2, 0, Math.PI * 2);
    ctx.fill();
  }

  if (d.objective) {
    const ox = sx(d.objective.x);
    const oy = sz(d.objective.z);
    ctx.strokeStyle = C.text;
    ctx.lineWidth = 1.5;
    const r = 7 + Math.sin(d.t * 4) * 1.5;
    ctx.beginPath();
    ctx.moveTo(ox, oy - r);
    ctx.lineTo(ox + r, oy);
    ctx.lineTo(ox, oy + r);
    ctx.lineTo(ox - r, oy);
    ctx.closePath();
    ctx.stroke();
  }

  // Player arrow (camera yaw 0 faces −z = up)
  ctx.translate(sx(d.px), sz(d.pz));
  ctx.rotate(-d.yaw);
  ctx.fillStyle = C.text;
  ctx.strokeStyle = C.bg;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(5.5, 6);
  ctx.lineTo(0, 3);
  ctx.lineTo(-5.5, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

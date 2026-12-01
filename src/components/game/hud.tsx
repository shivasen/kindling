import { useEffect, useRef } from "react";
import {
  Backpack,
  CloudLightning,
  CloudRain,
  Droplets,
  Flame,
  Hammer,
  Heart,
  Map as MapIcon,
  Moon,
  Pause,
  Radio,
  Sun,
  Users,
  Utensils,
  Zap,
} from "lucide-react";
import { OBJECTIVES, WEAPONS, type ResourceId, type WeaponId } from "@/game/config";
import { mapCanvases, send, type HudState } from "@/game/store";
import { IconBtn, Kbd, Meter } from "./ui";
import { RES_ICON, cx } from "./tokens";

const RES_ORDER: ResourceId[] = ["food", "water", "wood", "metal", "stone", "ammo", "fuel", "meds"];
const SLOTS: WeaponId[] = ["knife", "pistol", "shotgun", "rifle"];

export function PlayHud({ hud }: { hud: HudState }) {
  const playing = hud.phase === "playing";
  // Low health and hurt flashes are part of the rendered image (post-processing grade).
  if (hud.photo) return <PhotoHint coarse={hud.coarse} />;
  return (
    <>
      <TopLeft hud={hud} />
      <TopRight hud={hud} />
      <TopCenter hud={hud} />

      {playing && !hud.driving && <Crosshair hud={hud} />}
      {hud.dmgT > 0 && <DamageArc dir={hud.dmgDir} t={hud.dmgT} />}

      <Toasts hud={hud} />
      {hud.interact && hud.phase !== "build" && (
        <div className="pointer-events-none absolute bottom-[8.5rem] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-sm border border-border bg-bg/75 px-3 py-2 backdrop-blur-sm sm:bottom-28">
          {hud.interactKey && !hud.coarse && <Kbd className="text-accent">{hud.interactKey}</Kbd>}
          <span className="font-display text-sm text-fg">{hud.interact}</span>
        </div>
      )}

      {!hud.coarse && hud.phase !== "build" && <Vitals hud={hud} />}
      {!hud.coarse && hud.phase !== "build" && <WeaponBar hud={hud} />}
    </>
  );
}

function TopLeft({ hud }: { hud: HudState }) {
  const WeatherIcon = hud.weather === "Storm" ? CloudLightning : hud.weather === "Rain" ? CloudRain : hud.isNight ? Moon : Sun;
  const obj = OBJECTIVES[hud.objIndex];
  return (
    <div className="pointer-events-none absolute left-3 top-3 w-[min(19rem,calc(100vw-9.5rem))] sm:left-6 sm:top-6">
      <div className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.24em] text-muted">
        <span>Day {hud.day}</span>
        <span className="text-subtle">·</span>
        <span className="tabular-nums text-fg">{hud.clock}</span>
        <WeatherIcon className={cx("size-3.5", hud.isNight ? "text-accent" : "text-warn")} aria-label={hud.weather} />
      </div>
      <p className="mt-1 font-display text-xl font-semibold leading-none sm:text-2xl">{hud.place}</p>
      <div className="mt-1.5 flex items-center gap-1" aria-label={`danger ${hud.placeDanger} of 5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={cx(
              "h-1 w-4 rounded-full",
              i <= hud.placeDanger ? (hud.placeDanger >= 4 ? "bg-danger" : "bg-accent") : "bg-bg-subtle",
            )}
          />
        ))}
        <span className="ml-1 font-mono text-[10px] text-subtle">{hud.weather.toLowerCase()}</span>
      </div>
      {hud.coarse && (
        <div className="mt-2 grid w-32 gap-1">
          <Meter value={hud.health} tone="danger" />
          <Meter value={hud.hunger} tone="warn" />
          <Meter value={hud.thirst} tone="growth" />
        </div>
      )}
      {obj && hud.phase !== "build" && (
        <div className="mt-3 rounded-md border border-border bg-bg/60 px-3 py-2.5 backdrop-blur-sm">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-display text-[11px] uppercase tracking-[0.22em] text-accent">
              Objective {Math.min(hud.objIndex + 1, OBJECTIVES.length)}/{OBJECTIVES.length}
            </p>
            {obj.target && (
              <span className="font-mono text-[11px] tabular-nums text-fg">
                {hud.objProgress}/{obj.target}
              </span>
            )}
          </div>
          <p className="mt-0.5 font-display text-base font-semibold leading-snug">{obj.title}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted max-sm:hidden">{obj.hint}</p>
          {obj.id === "rescue" && <Meter className="mt-2" value={hud.objProgress * 100} tone="accent" />}
        </div>
      )}
    </div>
  );
}

function TopRight({ hud }: { hud: HudState }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    mapCanvases.mini = el;
    return () => {
      if (mapCanvases.mini === el) mapCanvases.mini = null;
    };
  }, []);
  const hearthPct = (hud.hearthHp / Math.max(1, hud.hearthMax)) * 100;
  return (
    <div className="absolute right-3 top-3 flex flex-col items-end gap-2 sm:right-6 sm:top-6">
      <div className="relative">
        <canvas
          ref={ref}
          className="pointer-events-none block size-28 rounded-md border border-border-strong bg-bg shadow-lg sm:size-40"
          aria-label="Minimap"
        />
        <span className="pointer-events-none absolute left-1/2 top-1 -translate-x-1/2 font-display text-[9px] tracking-[0.3em] text-muted">
          N
        </span>
      </div>
      <div className="pointer-events-none w-28 rounded-md border border-border bg-bg/60 px-2.5 py-2 backdrop-blur-sm sm:w-40">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1 font-display text-[11px] uppercase tracking-[0.18em] text-muted">
            <Flame className={cx("size-3", hearthPct < 35 ? "text-danger" : "text-accent")} />
            Hearth
          </span>
          <span className={cx("font-mono text-[10px] tabular-nums", hearthPct < 35 ? "text-danger" : "text-fg")}>
            {Math.ceil(hud.hearthHp)}
          </span>
        </div>
        <Meter className="mt-1" value={hearthPct} tone={hearthPct < 35 ? "danger" : "accent"} />
        <div className="mt-1.5 flex justify-between gap-1 whitespace-nowrap font-mono text-[10px] text-subtle">
          <span>{hud.pop} souls</span>
          <span>
            <span className="max-sm:hidden">morale </span>
            <span className="sm:hidden">♥ </span>
            {Math.round(hud.morale)}
          </span>
        </div>
        {hud.damaged > 0 && <p className="mt-1 font-mono text-[10px] text-danger">{hud.damaged} badly damaged</p>}
      </div>
      {!hud.coarse && (
        <nav className="grid grid-cols-5 gap-1.5 sm:grid-cols-5" aria-label="Game menus">
          <IconBtn label="Build" hotkey="B" active={hud.phase === "build"} onClick={() => send({ type: "open", panel: "build" })}>
            <Hammer className="size-4" />
          </IconBtn>
          <IconBtn label="People" hotkey="T" onClick={() => send({ type: "open", panel: "settle" })}>
            <Users className="size-4" />
          </IconBtn>
          <IconBtn label="Map" hotkey="M" onClick={() => send({ type: "open", panel: "map" })}>
            <MapIcon className="size-4" />
          </IconBtn>
          <IconBtn label="Pack" hotkey="I" onClick={() => send({ type: "open", panel: "inventory" })}>
            <Backpack className="size-4" />
          </IconBtn>
          <IconBtn label="Pause" hotkey="Esc" onClick={() => send({ type: "pause" })}>
            <Pause className="size-4" />
          </IconBtn>
        </nav>
      )}
    </div>
  );
}

function TopCenter({ hud }: { hud: HudState }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-3 flex w-[min(36rem,calc(100vw-20rem))] -translate-x-1/2 flex-col items-center gap-2 max-sm:top-[13rem] max-sm:w-[calc(100vw-9rem)] sm:top-6">
      <div className="flex flex-wrap justify-center gap-1 max-sm:hidden">
        {RES_ORDER.map((k) => {
          const Icon = RES_ICON[k];
          const v = hud.res[k];
          const capped = (k === "food" || k === "water") && v >= hud.cap;
          const low = (k === "food" || k === "water" || k === "ammo") && v < 6;
          return (
            <span
              key={k}
              title={k}
              className={cx(
                "inline-flex items-center gap-1 rounded-xs border border-border bg-bg/60 px-1.5 py-1 font-mono text-[11px] tabular-nums backdrop-blur-sm",
                low ? "text-danger" : capped ? "text-warn" : "text-fg",
              )}
            >
              <Icon className="size-3 text-muted" aria-hidden />
              {v}
            </span>
          );
        })}
      </div>
      {hud.raidWarn && (
        <div className="ui-pulse rounded-sm border border-danger/60 bg-danger/20 px-3 py-1 font-display text-xs uppercase tracking-[0.22em] text-fg">
          The herd is coming {hud.raidWarn}
        </div>
      )}
      {hud.raidActive && hud.raidLeft > 0 && (
        <div className="rounded-sm border border-danger/60 bg-bg/70 px-3 py-1 font-display text-xs uppercase tracking-[0.22em] text-danger">
          Raid · {hud.raidLeft} left
        </div>
      )}
      {hud.broadcastActive && (
        <div className="w-60 rounded-sm border border-border bg-bg/70 px-3 py-1.5">
          <div className="flex items-center justify-between font-display text-[11px] uppercase tracking-[0.2em]">
            <span className="flex items-center gap-1.5 text-accent">
              <Radio className="size-3" /> On air
            </span>
            <span className={hud.broadcastPowered ? "text-fg" : "text-danger"}>
              {hud.broadcastPowered ? `${Math.floor(hud.broadcastProgress * 100)}%` : "No power"}
            </span>
          </div>
          <Meter className="mt-1" value={hud.broadcastProgress * 100} tone="accent" />
        </div>
      )}
      {hud.banner && (
        <div key={hud.banner} className="ui-banner mt-6 text-center max-sm:mt-0">
          <p className="font-display text-4xl font-semibold tracking-tight text-fg drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-5xl">
            {hud.banner}
          </p>
          {hud.bannerSub && <p className="mt-1 font-display text-base italic text-accent">{hud.bannerSub}</p>}
        </div>
      )}
    </div>
  );
}

function Crosshair({ hud }: { hud: HudState }) {
  const gap = hud.ads ? 3 : 7 + (hud.weaponId === "shotgun" ? 8 : 0);
  const hit = hud.hitT > 0;
  const kill = hud.killT > 0;
  const head = hud.hitT > 0.14;
  const color = kill ? "bg-danger" : "bg-fg";
  return (
    <div className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
      <div className="relative size-12">
        {hud.weaponId === "knife" ? (
          <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/90" />
        ) : (
          <>
            <span className={cx("absolute left-1/2 h-2.5 w-0.5 -translate-x-1/2", color)} style={{ bottom: `calc(50% + ${gap}px)` }} />
            <span className={cx("absolute left-1/2 h-2.5 w-0.5 -translate-x-1/2", color)} style={{ top: `calc(50% + ${gap}px)` }} />
            <span className={cx("absolute top-1/2 h-0.5 w-2.5 -translate-y-1/2", color)} style={{ right: `calc(50% + ${gap}px)` }} />
            <span className={cx("absolute top-1/2 h-0.5 w-2.5 -translate-y-1/2", color)} style={{ left: `calc(50% + ${gap}px)` }} />
            <span className="absolute left-1/2 top-1/2 size-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
          </>
        )}
        {(hit || kill) && (
          <span className={cx("absolute inset-0 flex items-center justify-center", head && "scale-150")}>
            <span className={cx("absolute h-4 w-0.5 rotate-45", kill || head ? "bg-danger" : "bg-fg")} />
            <span className={cx("absolute h-4 w-0.5 -rotate-45", kill || head ? "bg-danger" : "bg-fg")} />
          </span>
        )}
        {hud.reloading > 0 && (
          <svg className="absolute -inset-3 -rotate-90" viewBox="0 0 72 72" aria-label="Reloading">
            <circle cx="36" cy="36" r="30" fill="none" stroke="var(--color-border-strong)" strokeWidth="3" />
            <circle
              cx="36"
              cy="36"
              r="30"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="3"
              strokeDasharray={`${hud.reloading * 188.5} 188.5`}
            />
          </svg>
        )}
      </div>
      {hud.target && (
        <div className="absolute left-1/2 top-14 w-36 -translate-x-1/2 text-center">
          <p className="font-display text-[11px] uppercase tracking-[0.2em] text-fg drop-shadow">
            {hud.target.name}
            {hud.target.armored && <span className="ml-1 text-warn">· armored front</span>}
          </p>
          <Meter className="mt-1" value={hud.target.hp} max={hud.target.max} tone="danger" />
        </div>
      )}
    </div>
  );
}

function DamageArc({ dir, t }: { dir: number; t: number }) {
  // dir: 0 = in front; positive = to the left (counter-clockwise from above).
  const deg = (-dir * 180) / Math.PI;
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-[46%] size-0"
      style={{ transform: `rotate(${deg}deg)`, opacity: Math.min(1, t * 1.4) }}
    >
      <div className="absolute -left-10 -top-36 h-6 w-20 rounded-t-full border-t-4 border-danger" />
    </div>
  );
}

function Toasts({ hud }: { hud: HudState }) {
  return (
    <div
      className={cx(
        "pointer-events-none absolute bottom-[11.5rem] left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 sm:bottom-40",
        // Touch layouts keep a column of buttons on the right edge; stay clear of it.
        hud.coarse ? "w-[min(30rem,calc(100vw-9rem))]" : "w-[min(30rem,calc(100vw-1.5rem))]",
      )}
    >
      {hud.toasts.map((t) => (
        <p
          key={t.id}
          className={cx(
            "ui-toast max-w-full rounded-sm border px-3 py-1.5 text-center font-display text-sm backdrop-blur-sm",
            t.tone === "bad" && "border-danger/50 bg-danger/15 text-fg",
            t.tone === "good" && "border-growth/50 bg-growth/15 text-fg",
            t.tone === "loot" && "border-accent/40 bg-bg/70 text-accent",
            t.tone === "info" && "border-border bg-bg/70 text-fg",
          )}
        >
          {t.text}
        </p>
      ))}
      {/* Sound captions sit under the message stack so the two never overlap. */}
      {hud.caption && (
        <p role="status" className="max-w-full rounded-xs bg-bg/80 px-3 py-1.5 text-center font-display text-sm tracking-wide text-fg">
          {hud.caption}
        </p>
      )}
    </div>
  );
}

function Vitals({ hud }: { hud: HudState }) {
  const rows = [
    { label: "Health", icon: <Heart className="size-3 text-danger" />, v: hud.health, tone: "danger" as const },
    { label: "Stamina", icon: <Zap className="size-3 text-accent" />, v: hud.stamina, tone: "accent" as const },
    { label: "Hunger", icon: <Utensils className="size-3 text-warn" />, v: hud.hunger, tone: "warn" as const },
    { label: "Thirst", icon: <Droplets className="size-3 text-growth" />, v: hud.thirst, tone: "growth" as const },
  ];
  return (
    <div className="pointer-events-none absolute bottom-6 left-6 w-60 rounded-md bg-bg/45 px-3 pb-2.5 pt-0.5 backdrop-blur-sm">
      {rows.map((r) => (
        <div key={r.label} className="mt-2">
          <div className="mb-0.5 flex items-center justify-between font-display text-[11px] uppercase tracking-[0.18em] text-muted">
            <span className="flex items-center gap-1.5">
              {r.icon}
              {r.label}
            </span>
            <span className={cx("tabular-nums", r.v < 25 ? "text-danger" : "text-fg")}>{Math.ceil(r.v)}</span>
          </div>
          <Meter value={r.v} tone={r.tone} />
        </div>
      ))}
      <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-subtle">
        <span>
          <Kbd>Q</Kbd> eat/drink
        </span>
        <span>
          <Kbd>H</Kbd> medkit
        </span>
        <span>
          <Kbd>RMB</Kbd> aim
        </span>
      </p>
    </div>
  );
}

function WeaponBar({ hud }: { hud: HudState }) {
  const w = WEAPONS[hud.weaponId];
  return (
    <div className="absolute bottom-6 right-6 flex flex-col items-end gap-3">
      <div className="pointer-events-none rounded-md bg-bg/45 px-3 py-2 text-right backdrop-blur-sm">
        <p className="font-display text-xs uppercase tracking-[0.24em] text-muted">{w.name}</p>
        <p className="font-display text-5xl font-semibold leading-none tabular-nums">
          {hud.weaponId === "knife" ? "—" : hud.ammo}
          {hud.mag > 0 && <span className="ml-1 text-xl text-muted">/{hud.mag}</span>}
        </p>
        <p className={cx("mt-1 font-mono text-[11px] tabular-nums", hud.res.ammo < 12 ? "text-danger" : "text-subtle")}>
          {hud.res.ammo} rounds in stores {hud.weaponId !== "knife" && hud.ammo < hud.mag / 3 ? "· R reload" : ""}
        </p>
      </div>
      <div className="flex gap-1.5">
        {SLOTS.map((id, i) => {
          const owned = hud.owned.includes(id);
          const active = hud.weaponId === id;
          return (
            <button
              key={id}
              type="button"
              disabled={!owned}
              onClick={() => send({ type: "switch", weapon: id })}
              className={cx(
                "relative flex h-11 w-16 flex-col items-center justify-center rounded-sm border text-[10px] uppercase tracking-wider transition-colors",
                active ? "border-accent bg-accent/15 text-fg" : "border-border bg-bg/60 text-muted",
                !owned && "opacity-30",
              )}
            >
              <span className="absolute left-1 top-0.5 font-mono text-[9px] text-subtle">{i + 1}</span>
              <span className="font-display">{owned ? WEAPONS[id].short : "?"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Photo mode chrome: a drag surface for touch orbiting, and Save / Leave buttons. */
function PhotoHint({ coarse }: { coarse: boolean }) {
  const last = useRef<{ x: number; y: number } | null>(null);
  return (
    <>
      {coarse && (
        <div
          className="absolute inset-0 touch-none"
          onPointerDown={(e) => {
            last.current = { x: e.clientX, y: e.clientY };
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const l = last.current;
            if (!l) return;
            send({ type: "touchLook", dx: e.clientX - l.x, dy: e.clientY - l.y });
            last.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={() => (last.current = null)}
          onPointerCancel={() => (last.current = null)}
        />
      )}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-sm bg-bg/70 p-1.5 backdrop-blur-sm">
        <p className="hidden px-2 font-mono text-[11px] text-muted sm:block">
          {coarse ? "Drag to orbit" : "Move the mouse to orbit · scroll to zoom"}
        </p>
        <button type="button" onClick={() => send({ type: "photoSave" })} className="min-h-10 rounded-xs bg-accent px-3 font-display text-sm text-accent-fg">
          Save picture{coarse ? "" : " · Enter"}
        </button>
        <button type="button" onClick={() => send({ type: "photo" })} className="min-h-10 rounded-xs border border-border-strong px-3 font-display text-sm">
          Leave{coarse ? "" : " · P"}
        </button>
      </div>
    </>
  );
}

/** Frame-time overlay (Settings → Graphics → Performance overlay). */
export function PerfOverlay({ perf }: { perf: HudState["perf"] }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-0.5 z-50 -translate-x-1/2 whitespace-nowrap rounded-xs bg-black/60 px-2 py-0.5 font-mono text-[10px] leading-4 text-white/90">
      {perf.fps} fps · {perf.ms} ms
      {/* Phones only have room between the clock and the minimap for the frame rate. */}
      <span className="max-sm:hidden">
        {" "}
        · {perf.res} ({Math.round(perf.scale * 100)}%) · {perf.draws} draws · {(perf.tris / 1000).toFixed(0)}k tris
      </span>
    </div>
  );
}

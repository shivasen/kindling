import { useEffect, useRef, useState } from "react";
import { Check, Hammer, Lock, RotateCw, Trash2 } from "lucide-react";
import {
  BUILDINGS,
  EVENTS,
  JOB_INFO,
  LOCATIONS,
  OBJECTIVES,
  RECIPES,
  RES_LABEL,
  UPGRADES,
  WEAPONS,
  type BuildId,
  type Job,
  type ResourceId,
  type Upgrade,
  type WeaponId,
} from "@/game/config";
import { mapCanvases, send, type HudState } from "@/game/store";
import { Btn, CostChips, Eyebrow, Kbd, Meter, Modal, ModalHeader, Panel } from "./ui";
import { RES_ICON, cx } from "./tokens";

function affordable(cost: Partial<Record<ResourceId, number>>, res: Record<ResourceId, number>): boolean {
  return (Object.keys(cost) as ResourceId[]).every((k) => res[k] >= (cost[k] ?? 0));
}

// ───────────────────────────── Build ─────────────────────────────

const CATS = [
  { id: "defense", label: "Defense" },
  { id: "life", label: "Living" },
  { id: "work", label: "Work" },
] as const;

export function BuildPanel({ hud }: { hud: HudState }) {
  const current = hud.buildId ? BUILDINGS[hud.buildId].cat : "defense";
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>(current);
  const ids = (Object.keys(BUILDINGS) as BuildId[]).filter((id) => BUILDINGS[id].buildable && BUILDINGS[id].cat === cat);
  const sel = hud.buildId ? BUILDINGS[hud.buildId] : null;
  return (
    <>
      <Panel className="ui-slide absolute left-3 top-[9.5rem] bottom-24 flex w-80 flex-col overflow-hidden max-sm:inset-x-0 max-sm:bottom-0 max-sm:top-auto max-sm:h-auto max-sm:w-full max-sm:rounded-b-none sm:left-6 sm:top-36 sm:bottom-28">
        <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 max-sm:py-2">
          <div>
            <Eyebrow>Raise the homestead</Eyebrow>
            <p className="font-display text-lg font-semibold leading-tight max-sm:hidden">{sel ? sel.name : "Choose a structure"}</p>
          </div>
          <Btn size="sm" onClick={() => send({ type: "open", panel: "build" })}>
            Done {!hud.coarse && <Kbd>B</Kbd>}
          </Btn>
        </header>
        <div className="flex gap-1 border-b border-border px-3 py-2" role="tablist">
          {CATS.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => setCat(c.id)}
              className={cx(
                "min-h-9 flex-1 rounded-xs font-display text-xs uppercase tracking-[0.16em]",
                cat === c.id ? "bg-accent text-accent-fg" : "text-muted hover:text-fg",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
        <ul className="flex-1 space-y-1.5 overflow-y-auto px-3 py-3 max-sm:flex max-sm:gap-2 max-sm:space-y-0 max-sm:overflow-x-auto max-sm:py-2">
          {ids.map((id) => {
            const b = BUILDINGS[id];
            const ok = affordable(b.cost, hud.res);
            const active = hud.buildId === id;
            return (
              <li key={id} className="max-sm:w-44 max-sm:shrink-0">
                <button
                  type="button"
                  onClick={() => send({ type: "buildPick", id })}
                  className={cx(
                    "flex w-full flex-col gap-1.5 rounded-md border px-3 py-2.5 text-left transition-colors",
                    active ? "border-accent bg-accent/12" : "border-border bg-bg-subtle/40 hover:bg-bg-subtle",
                    !ok && "opacity-60",
                  )}
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-sm font-semibold">{b.name}</span>
                    <span className="font-mono text-[10px] text-subtle">{b.hp} hp</span>
                  </span>
                  <span className="text-xs leading-snug text-muted max-sm:hidden">{b.detail}</span>
                  <CostChips cost={b.cost} have={hud.res} />
                </button>
              </li>
            );
          })}
        </ul>
      </Panel>

      <div className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 max-sm:bottom-auto max-sm:top-[44%]">
        <div
          className={cx(
            "rounded-sm border px-3 py-1.5 font-display text-sm backdrop-blur-sm",
            hud.buildValid ? "border-growth/60 bg-growth/15 text-fg" : "border-danger/60 bg-danger/15 text-fg",
          )}
        >
          {hud.buildReason || "Point at the ground"}
        </div>
        {!hud.coarse && (
          <p className="flex flex-wrap justify-center gap-x-3 gap-y-1 rounded-sm bg-bg/60 px-3 py-1.5 font-mono text-[11px] text-muted backdrop-blur-sm">
            <span>
              <Kbd>Click</Kbd> place
            </span>
            <span>
              <Kbd>R</Kbd> rotate
            </span>
            <span>
              <Kbd>X</Kbd> demolish
            </span>
            <span>
              <Kbd>RMB</Kbd> drag to turn
            </span>
            <span>
              <Kbd>Wheel</Kbd> tilt
            </span>
            <span>
              <Kbd>WASD</Kbd> walk
            </span>
          </p>
        )}
      </div>

      {hud.coarse && (
        <div className="absolute right-3 top-[22rem] flex flex-col items-end gap-2">
          <Btn variant="primary" onClick={() => send({ type: "buildPlace" })} className="size-14 !px-0" title="Place">
            <Check className="size-6" />
          </Btn>
          <Btn onClick={() => send({ type: "buildRotate" })} className="size-12 !px-0" title="Rotate">
            <RotateCw className="size-5" />
          </Btn>
          <Btn onClick={() => send({ type: "buildDemolish" })} className="size-12 !px-0" title="Demolish">
            <Trash2 className="size-5" />
          </Btn>
        </div>
      )}
    </>
  );
}

// ───────────────────────────── Settlement ─────────────────────────────

const JOBS: Job[] = ["farm", "guard", "build", "cook", "scavenge", "heal", "sleep", "idle"];

export function SettlePanel({ hud }: { hud: HudState }) {
  const [tab, setTab] = useState<"people" | "workshop">("people");
  const awayCount = hud.survivors.filter((s) => s.away).length;
  return (
    <Modal className="max-w-3xl" onBackdrop={() => send({ type: "closePanel" })}>
      <ModalHeader eyebrow="Ledger" title="Hearth Farm" onClose={() => send({ type: "closePanel" })} closeKey={hud.coarse ? undefined : "T"}>
        <div className="mt-3 flex gap-1" role="tablist">
          {(["people", "workshop"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cx(
                "min-h-9 rounded-xs px-3 font-display text-xs uppercase tracking-[0.16em]",
                tab === t ? "bg-accent text-accent-fg" : "border border-border text-muted hover:text-fg",
              )}
            >
              {t === "people" ? `People · ${hud.survivors.length}` : "Workshop"}
            </button>
          ))}
        </div>
      </ModalHeader>
      {tab === "people" ? (
        <>
          <dl className="grid grid-cols-4 gap-3 border-b border-border px-5 py-3 font-mono text-xs sm:grid-cols-8">
            <Stat k="Food" v={`${hud.res.food}/${hud.cap}`} warn={hud.res.food < 8} />
            <Stat k="Water" v={`${hud.res.water}/${hud.cap}`} warn={hud.res.water < 8} />
            <Stat k="Meds" v={hud.res.meds} />
            <Stat k="Ammo" v={hud.res.ammo} warn={hud.res.ammo < 15} />
            <Stat k="Bunks" v={`${hud.beds}/${hud.survivors.length}`} warn={hud.beds < hud.survivors.length} />
            <Stat k="Power" v={hud.power > 0 ? "On" : "Off"} />
            <Stat k="Morale" v={Math.round(hud.morale)} warn={hud.morale < 30} />
            <Stat k="Away" v={awayCount} />
          </dl>
          <ul className="flex-1 space-y-2 overflow-y-auto px-4 py-4">
            {hud.survivors.length === 0 && (
              <li className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted">
                No one is left. Find people in the valley — look for smoke on your map.
              </li>
            )}
            {hud.survivors.map((s) => (
              <li key={s.id} className={cx("rounded-lg border border-border bg-bg-subtle/40 px-3 py-3", s.away && "opacity-70")}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-lg font-semibold">
                    {s.name} <span className="text-sm font-normal text-muted">· {s.role} · {s.trait}</span>
                  </p>
                  <p className="font-mono text-[11px] text-subtle">
                    fight {s.combat} · farm {s.farm} · build {s.build} · heal {s.medical}
                  </p>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-4">
                  <Mini label="Health" v={s.hp} tone="danger" />
                  <Mini label="Morale" v={s.morale} tone="accent" />
                  <Mini label="Fed" v={s.hunger} tone="warn" />
                  <Mini label="Rested" v={100 - s.fatigue} tone="growth" />
                </div>
                {s.away ? (
                  <p className="mt-2 font-display text-sm text-accent">Out scavenging · back in ~{s.awayLeft}s</p>
                ) : (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {JOBS.map((j) => {
                      const info = JOB_INFO[j];
                      const locked = j === "cook" && !hud.hasKitchen;
                      return (
                        <button
                          key={j}
                          type="button"
                          title={locked ? "Needs a kitchen" : info.desc}
                          disabled={locked}
                          onClick={() => send({ type: "job", id: s.id, job: j })}
                          className={cx(
                            "min-h-8 rounded-xs px-2.5 py-1 font-display text-[11px] uppercase tracking-wider disabled:opacity-35",
                            s.job === j ? "bg-accent text-accent-fg" : "border border-border text-muted hover:text-fg",
                          )}
                        >
                          {info.label}
                        </button>
                      );
                    })}
                  </div>
                )}
                {!s.away && <p className="mt-1.5 text-xs text-subtle">{JOB_INFO[s.job].desc}</p>}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <Workshop hud={hud} />
      )}
    </Modal>
  );
}

function Workshop({ hud }: { hud: HudState }) {
  if (!hud.hasWorkshop) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-12 text-center">
        <Hammer className="size-8 text-subtle" />
        <p className="font-display text-xl">No workshop yet</p>
        <p className="max-w-sm text-sm text-muted">
          Raise a Workshop (10 wood, 8 metal) to press ammunition, boil bandages and upgrade the homestead.
        </p>
      </div>
    );
  }
  return (
    <div className="flex-1 overflow-y-auto px-4 py-4">
      <Eyebrow>Craft</Eyebrow>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {RECIPES.map((r) => {
          const ok = affordable(r.cost, hud.res);
          return (
            <li key={r.id} className="flex items-center justify-between gap-3 rounded-md border border-border bg-bg-subtle/40 px-3 py-2.5">
              <div>
                <p className="font-display text-sm font-semibold">{r.name}</p>
                <p className="text-xs text-growth">{r.desc}</p>
                <CostChips className="mt-1" cost={r.cost} have={hud.res} />
              </div>
              <Btn size="sm" variant={ok ? "primary" : "ghost"} disabled={!ok} onClick={() => send({ type: "craft", id: r.id })}>
                Craft
              </Btn>
            </li>
          );
        })}
      </ul>
      <div className="mt-5">
        <Eyebrow>Upgrades</Eyebrow>
      </div>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {(Object.keys(UPGRADES) as Upgrade[]).map((id) => {
          const u = UPGRADES[id];
          const own = hud.upgrades.includes(id);
          const ok = affordable(u.cost, hud.res);
          return (
            <li key={id} className={cx("rounded-md border px-3 py-2.5", own ? "border-growth/50 bg-growth/10" : "border-border bg-bg-subtle/40")}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-semibold">{u.name}</p>
                  <p className="text-xs leading-snug text-muted">{u.desc}</p>
                  {!own && <CostChips className="mt-1" cost={u.cost} have={hud.res} />}
                </div>
                {own ? (
                  <span className="flex items-center gap-1 font-display text-xs uppercase tracking-wider text-growth">
                    <Check className="size-3.5" /> Done
                  </span>
                ) : (
                  <Btn size="sm" variant={ok ? "primary" : "ghost"} disabled={!ok} onClick={() => send({ type: "upgrade", id })}>
                    Build
                  </Btn>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Stat({ k, v, warn }: { k: string; v: string | number; warn?: boolean }) {
  return (
    <div>
      <dt className="text-subtle">{k}</dt>
      <dd className={cx("tabular-nums", warn ? "text-danger" : "text-fg")}>{v}</dd>
    </div>
  );
}

function Mini({ label, v, tone }: { label: string; v: number; tone: "danger" | "accent" | "warn" | "growth" }) {
  return (
    <div>
      <div className="flex justify-between font-mono text-[10px] text-subtle">
        <span>{label}</span>
        <span className={v < 25 ? "text-danger" : "text-fg"}>{Math.round(v)}</span>
      </div>
      <Meter value={v} tone={tone} className="mt-0.5 h-1" />
    </div>
  );
}

// ───────────────────────────── Map ─────────────────────────────

export function MapPanel({ hud }: { hud: HudState }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    mapCanvases.big = el;
    return () => {
      if (mapCanvases.big === el) mapCanvases.big = null;
    };
  }, []);
  const obj = OBJECTIVES[hud.objIndex];
  return (
    <Modal className="max-w-4xl" onBackdrop={() => send({ type: "closePanel" })}>
      <ModalHeader eyebrow="The valley" title="Marked land" onClose={() => send({ type: "closePanel" })} closeKey={hud.coarse ? undefined : "M"} />
      <div className="grid flex-1 gap-4 overflow-y-auto p-4 md:grid-cols-[1fr_15rem]">
        <canvas ref={ref} className="aspect-square w-full rounded-md border border-border bg-bg" aria-label="Map of the valley" />
        <div className="space-y-4">
          {obj && (
            <div className="rounded-md border border-border bg-bg-subtle/40 p-3">
              <Eyebrow tone="accent">Objective</Eyebrow>
              <p className="mt-1 font-display text-base font-semibold">{obj.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{obj.hint}</p>
              <p className="mt-2 font-mono text-[10px] text-subtle">◇ marks it on the map</p>
            </div>
          )}
          <div>
            <Eyebrow>Legend</Eyebrow>
            <ul className="mt-2 space-y-1.5 text-xs text-muted">
              <Legend swatch="bg-fg" label="You" />
              <Legend swatch="bg-growth" label="Your people" />
              <Legend swatch="bg-accent" label="Someone to recruit" ring />
              <Legend swatch="bg-danger" label="The dead" />
              <Legend swatch="bg-accent/75" label="Unlooted cache" square />
              <Legend swatch="bg-[#9aa8b0]" label="Vehicle" square />
            </ul>
          </div>
          <div>
            <Eyebrow>Places</Eyebrow>
            <ul className="mt-2 space-y-1 text-xs">
              {LOCATIONS.filter((l) => l.id !== "home").map((l) => (
                <li key={l.id} className="flex justify-between gap-2">
                  <span className={hud.place === l.name ? "text-accent" : "text-fg"}>{l.name}</span>
                  <span className="truncate text-subtle">{l.blurb}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function Legend({ swatch, label, square, ring }: { swatch: string; label: string; square?: boolean; ring?: boolean }) {
  return (
    <li className="flex items-center gap-2">
      <span className={cx("inline-block size-2.5", swatch, square ? "rounded-[1px]" : "rounded-full", ring && "ring-1 ring-fg")} />
      {label}
    </li>
  );
}

// ───────────────────────────── Pack ─────────────────────────────

const RES_ORDER: ResourceId[] = ["food", "water", "wood", "metal", "stone", "meds", "ammo", "fuel"];

export function PackPanel({ hud }: { hud: HudState }) {
  return (
    <Modal className="max-w-xl" onBackdrop={() => send({ type: "closePanel" })}>
      <ModalHeader eyebrow="Stores & pack" title="What we keep" onClose={() => send({ type: "closePanel" })} closeKey={hud.coarse ? undefined : "I"} />
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-3 gap-2">
          <Btn onClick={() => send({ type: "consume", what: "food" })} disabled={hud.res.food < 1}>
            Eat
          </Btn>
          <Btn onClick={() => send({ type: "consume", what: "water" })} disabled={hud.res.water < 1}>
            Drink
          </Btn>
          <Btn onClick={() => send({ type: "consume", what: "meds" })} disabled={hud.res.meds < 1}>
            Medkit
          </Btn>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[11px] text-subtle">
          <span>hunger {Math.round(hud.hunger)}</span>
          <span>thirst {Math.round(hud.thirst)}</span>
          <span>health {Math.round(hud.health)}</span>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {RES_ORDER.map((k) => {
            const Icon = RES_ICON[k];
            const capped = k === "food" || k === "water";
            return (
              <li key={k} className="flex items-center justify-between rounded-md border border-border bg-bg-subtle/40 px-3 py-2">
                <span className="flex items-center gap-2 font-display text-sm text-muted">
                  <Icon className="size-4" /> {RES_LABEL[k]}
                </span>
                <span className="font-mono text-sm tabular-nums">
                  {hud.res[k]}
                  {capped && <span className="text-subtle">/{hud.cap}</span>}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-5">
          <Eyebrow>Weapons</Eyebrow>
        </div>
        <ul className="mt-2 space-y-1.5">
          {(Object.keys(WEAPONS) as WeaponId[]).map((id, i) => {
            const w = WEAPONS[id];
            const own = hud.owned.includes(id);
            return (
              <li
                key={id}
                className={cx(
                  "flex items-center justify-between gap-3 rounded-md border px-3 py-2",
                  hud.weaponId === id ? "border-accent bg-accent/10" : "border-border bg-bg-subtle/40",
                  !own && "opacity-50",
                )}
              >
                <span className="flex items-center gap-2">
                  {!hud.coarse && <Kbd>{i + 1}</Kbd>}
                  <span className="font-display text-sm font-semibold">{own ? w.name : "Not found yet"}</span>
                </span>
                {own ? (
                  <span className="font-mono text-[10px] text-subtle">
                    {w.melee ? "melee · silent" : `${w.pellets > 1 ? `${w.pellets}×` : ""}${w.dmg} dmg · ${w.rpm} rpm · ${w.mag} mag · ${w.range} m`}
                  </span>
                ) : (
                  <Lock className="size-3.5 text-subtle" />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Modal>
  );
}

// ───────────────────────────── Event ─────────────────────────────

export function EventModal({ hud }: { hud: HudState }) {
  if (!hud.eventId) return null;
  const ev = EVENTS[hud.eventId];
  return (
    <Modal className="max-w-md">
      <div className="p-6">
        <Eyebrow tone="accent">Day {hud.day} · something happens</Eyebrow>
        <h2 className="mt-1 font-display text-3xl font-semibold leading-tight">{ev.title}</h2>
        <p className="mt-3 leading-relaxed text-muted">{ev.body}</p>
        <div className="mt-6 flex flex-col gap-2">
          {ev.choices.map((c, i) => {
            const ok = !c.cost || affordable(c.cost, hud.res);
            return (
              <button
                key={c.label}
                type="button"
                disabled={!ok}
                onClick={() => send({ type: "event", choice: i })}
                className={cx(
                  "flex min-h-12 flex-col items-start gap-1 rounded-md px-4 py-2.5 text-left disabled:cursor-not-allowed disabled:opacity-45",
                  i === 0 ? "bg-accent text-accent-fg hover:brightness-110" : "border border-border-strong bg-bg-subtle/50 hover:bg-bg-subtle",
                )}
              >
                <span className="flex w-full items-center justify-between gap-2 font-display text-base font-semibold">
                  {c.label}
                  {c.cost && <CostChips cost={c.cost} have={hud.res} />}
                </span>
                {c.hint && <span className={cx("text-xs", i === 0 ? "text-accent-fg/80" : "text-muted")}>{c.hint}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}

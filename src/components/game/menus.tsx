import { useState, type ReactNode } from "react";
import { Camera, CircleHelp, Flame, Play, Radio, Save, Settings as SettingsIcon, Skull } from "lucide-react";
import { DIFFICULTY, type Difficulty } from "@/game/config";
import { send, withPreset, type HudState, type Settings } from "@/game/store";
import { PRESET_LABEL, type GfxSettings, type QualityPreset } from "@/game/gfx/quality";
import { Btn, Eyebrow, Kbd, Modal, ModalHeader } from "./ui";
import { cx } from "./tokens";

// ───────────────────────────── Title ─────────────────────────────

export function Title({ hud }: { hud: HudState }) {
  const [modal, setModal] = useState<"new" | "settings" | "help" | null>(null);
  return (
    <div className="ui-fade absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-bg via-bg/60 to-bg/0 px-6 pb-10 pt-16 sm:justify-center sm:bg-gradient-to-r sm:from-bg sm:via-bg/70 sm:to-transparent sm:px-14">
      <div className="max-w-lg">
        <p className="font-display text-sm italic text-accent">A valley still smoking</p>
        <h1 className="mt-2 font-display text-7xl font-semibold leading-[0.9] tracking-tight sm:text-9xl">Kindling</h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
          Lead the last of them. Scavenge the ruins by day, raise walls before dusk, and keep the hearth burning
          through the night. Then get the radio on the air — and hold until someone answers.
        </p>
        <div className="mt-8 flex flex-col gap-2 sm:max-w-xs">
          {hud.hasSave && (
            <Btn variant="primary" size="lg" onClick={() => send({ type: "continue" })}>
              <Play className="size-4" /> Continue · Day {hud.saveDay}
            </Btn>
          )}
          <Btn variant={hud.hasSave ? "ghost" : "primary"} size="lg" onClick={() => setModal("new")}>
            <Flame className="size-4" /> New valley
          </Btn>
          <div className="grid grid-cols-2 gap-2">
            <Btn onClick={() => setModal("help")}>
              <CircleHelp className="size-4" /> How to play
            </Btn>
            <Btn onClick={() => setModal("settings")}>
              <SettingsIcon className="size-4" /> Settings
            </Btn>
          </div>
        </div>
        <p className="mt-8 font-mono text-[11px] text-subtle">
          {hud.coarse ? "Touch controls enabled" : "Mouse & keyboard · gamepad supported"} · seed {hud.seed || "—"}
        </p>
      </div>
      {modal === "new" && <NewGame onClose={() => setModal(null)} hasSave={hud.hasSave} />}
      {modal === "settings" && <SettingsModal settings={hud.settings} onClose={() => setModal(null)} />}
      {modal === "help" && <HelpModal coarse={hud.coarse} onClose={() => setModal(null)} />}
    </div>
  );
}

export function NewGame({ onClose, hasSave }: { onClose: () => void; hasSave: boolean }) {
  const [diff, setDiff] = useState<Difficulty>("survivor");
  return (
    <Modal className="max-w-2xl" onBackdrop={onClose}>
      <ModalHeader eyebrow="A new valley" title="How hard is the world?" onClose={onClose} />
      <div className="grid gap-2 p-4 sm:grid-cols-3">
        {(Object.keys(DIFFICULTY) as Difficulty[]).map((d) => {
          const def = DIFFICULTY[d];
          return (
            <button
              key={d}
              type="button"
              onClick={() => setDiff(d)}
              aria-pressed={diff === d}
              className={cx(
                "flex flex-col gap-2 rounded-md border p-4 text-left transition-colors",
                diff === d ? "border-accent bg-accent/12" : "border-border bg-bg-subtle/40 hover:bg-bg-subtle",
              )}
            >
              <span className="font-display text-xl font-semibold">{def.name}</span>
              <span className="text-sm leading-snug text-muted">{def.blurb}</span>
              <span className="mt-auto font-mono text-[10px] text-subtle">
                herd ×{def.raid} · bite ×{def.zombieDmg} · loot ×{def.loot}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center">
        <p className="text-xs text-danger">{hasSave ? "Starting over replaces your saved valley." : ""}</p>
        <Btn variant="primary" size="lg" onClick={() => send({ type: "start", difficulty: diff })}>
          Take the farm
        </Btn>
      </div>
    </Modal>
  );
}

// ───────────────────────────── Pause ─────────────────────────────

export function PauseMenu({ hud }: { hud: HudState }) {
  const [modal, setModal] = useState<"settings" | "help" | null>(null);
  return (
    <>
      <Modal className="max-w-sm">
        <div className="p-6">
          <Eyebrow>Held · Day {hud.day} · {DIFFICULTY[hud.difficulty].name}</Eyebrow>
          <h2 className="mt-1 font-display text-3xl font-semibold">Paused</h2>
          <div className="mt-6 flex flex-col gap-2">
            <Btn variant="primary" onClick={() => send({ type: "resume" })}>
              Resume
            </Btn>
            <Btn onClick={() => send({ type: "open", panel: "settle" })}>People & workshop</Btn>
            <Btn onClick={() => send({ type: "save" })} disabled={hud.raidActive} title={hud.raidActive ? "Not during a raid" : undefined}>
              <Save className="size-4" /> {hud.raidActive ? "Can't save during a raid" : "Save"}
            </Btn>
            <div className="grid grid-cols-2 gap-2">
              <Btn onClick={() => setModal("settings")}>
                <SettingsIcon className="size-4" /> Settings
              </Btn>
              <Btn onClick={() => setModal("help")}>
                <CircleHelp className="size-4" /> Controls
              </Btn>
            </div>
            <Btn
              onClick={() => {
                send({ type: "resume" });
                send({ type: "photo" });
              }}
            >
              <Camera className="size-4" /> Photo mode
            </Btn>
            <Btn variant="quiet" onClick={() => send({ type: "quit" })}>
              Quit to title
            </Btn>
            <p className="text-center text-xs text-subtle">The game saves at every dawn and by the hearth.</p>
          </div>
        </div>
      </Modal>
      {modal === "settings" && <SettingsModal settings={hud.settings} onClose={() => setModal(null)} />}
      {modal === "help" && <HelpModal coarse={hud.coarse} onClose={() => setModal(null)} />}
    </>
  );
}

// ───────────────────────────── Settings ─────────────────────────────

export function SettingsModal({ settings, onClose }: { settings: Settings; onClose: () => void }) {
  const [tab, setTab] = useState<"game" | "graphics" | "audio" | "access">("graphics");
  const set = (patch: Partial<Settings>) => send({ type: "settings", settings: { ...settings, ...patch } });
  const g = settings.gfx;
  const setG = (patch: Partial<GfxSettings>) => set({ gfx: { ...g, ...patch, preset: "custom" } });
  return (
    <Modal className="max-w-xl" onBackdrop={onClose}>
      <ModalHeader eyebrow="Settings" title="Tune the valley" onClose={onClose}>
        <div className="mt-3 flex flex-wrap gap-1" role="tablist">
          {(
            [
              ["graphics", "Graphics"],
              ["game", "Controls"],
              ["audio", "Audio"],
              ["access", "Accessibility"],
            ] as const
          ).map(([id, l]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cx(
                "min-h-9 rounded-xs px-3 font-display text-xs uppercase tracking-[0.16em]",
                tab === id ? "bg-accent text-accent-fg" : "border border-border text-muted",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </ModalHeader>
      <div className="space-y-5 overflow-y-auto p-5">
        {tab === "graphics" && (
          <>
            <div>
              <p className="font-display text-sm">Preset</p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {(Object.keys(PRESET_LABEL) as QualityPreset[]).map((q) => (
                  <button
                    key={q}
                    type="button"
                    aria-pressed={g.preset === q}
                    onClick={() => send({ type: "settings", settings: withPreset(settings, q) })}
                    className={cx(
                      "min-h-11 rounded-sm border px-2 font-display text-sm",
                      g.preset === q ? "border-accent bg-accent/15" : "border-border text-muted hover:text-fg",
                    )}
                  >
                    {PRESET_LABEL[q].name}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted">
                {g.preset === "custom" ? "Custom — your own mix of the options below." : PRESET_LABEL[g.preset].blurb}
              </p>
            </div>
            <Slider
              label="Render resolution"
              value={g.renderScale}
              min={0.5}
              max={1}
              step={0.05}
              fmt={(v) => `${Math.round(v * 100)}%`}
              onChange={(v) => setG({ renderScale: v })}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Choice
                label="Shadows"
                value={g.shadows}
                options={[
                  [0, "Off"],
                  [1, "Low"],
                  [2, "High"],
                  [3, "Ultra"],
                ]}
                onChange={(v) => setG({ shadows: v as GfxSettings["shadows"] })}
              />
              <Choice
                label="Grass & foliage"
                value={g.foliage}
                options={[
                  [0, "Off"],
                  [1, "Sparse"],
                  [2, "Full"],
                  [3, "Dense"],
                ]}
                onChange={(v) => setG({ foliage: v as GfxSettings["foliage"] })}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Toggle label="Ambient occlusion" on={g.ssao} onChange={(v) => setG({ ssao: v })} />
              <Toggle label="Bloom" on={g.bloom} onChange={(v) => setG({ bloom: v })} />
              <Toggle label="Light shafts" on={g.godRays} onChange={(v) => setG({ godRays: v })} />
              <Toggle label="Anti-aliasing (MSAA)" on={g.msaa} onChange={(v) => setG({ msaa: v })} />
              <Toggle label="Motion blur" on={g.motionBlur} onChange={(v) => setG({ motionBlur: v })} />
              <Toggle label="Depth of field" on={g.dof} onChange={(v) => setG({ dof: v })} />
              <Toggle label="Film grain & lens" on={g.filmic} onChange={(v) => setG({ filmic: v })} />
              <Toggle label="Firelight shadows" on={g.fireShadows} onChange={(v) => setG({ fireShadows: v })} />
              <Toggle label="Dynamic resolution" on={g.dynamicRes} onChange={(v) => setG({ dynamicRes: v })} />
              <Toggle label="Performance overlay" on={g.perfHud} onChange={(v) => set({ gfx: { ...g, perfHud: v } })} />
            </div>
          </>
        )}
        {tab === "game" && (
          <>
            <Slider label="Look sensitivity" value={settings.sens} min={0.3} max={2.5} step={0.05} fmt={(v) => `${v.toFixed(2)}×`} onChange={(v) => set({ sens: v })} />
            <Slider label="Field of view" value={settings.fov} min={50} max={90} step={1} fmt={(v) => `${v}°`} onChange={(v) => set({ fov: v })} />
            <Slider label="Screen shake" value={settings.shake} min={0} max={1.5} step={0.05} fmt={(v) => (v === 0 ? "Off" : `${Math.round(v * 100)}%`)} onChange={(v) => set({ shake: v })} />
            <Toggle label="Invert look Y" on={settings.invertY} onChange={(v) => set({ invertY: v })} />
          </>
        )}
        {tab === "audio" && (
          <>
            <Slider label="Master volume" value={settings.volume} min={0} max={1} step={0.05} fmt={(v) => `${Math.round(v * 100)}%`} onChange={(v) => set({ volume: v })} />
            <Slider label="Music" value={settings.musicVolume} min={0} max={1} step={0.05} fmt={(v) => (v === 0 ? "Off" : `${Math.round(v * 100)}%`)} onChange={(v) => set({ musicVolume: v })} />
          </>
        )}
        {tab === "access" && (
          <>
            <Toggle label="Reduce motion (no head bob, softer camera)" on={settings.reduceMotion} onChange={(v) => set({ reduceMotion: v })} />
            <Toggle label="Sound captions" on={settings.captions} onChange={(v) => set({ captions: v })} />
            <Toggle label="Larger HUD text" on={settings.bigText} onChange={(v) => set({ bigText: v })} />
            <p className="text-xs text-muted">Captions name important sounds you can't see — growls behind you, a screamer, the horn — and the side they come from.</p>
          </>
        )}
      </div>
    </Modal>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: number;
  options: [number, string][];
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <p className="font-display text-sm">{label}</p>
      <div className="mt-2 grid grid-cols-4 gap-1">
        {options.map(([v, l]) => (
          <button
            key={v}
            type="button"
            aria-pressed={value === v}
            onClick={() => onChange(v)}
            className={cx(
              "min-h-9 rounded-xs border font-display text-xs",
              value === v ? "border-accent bg-accent/15" : "border-border text-muted hover:text-fg",
            )}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  fmt,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  fmt: (v: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between font-display text-sm">
        {label}
        <span className="font-mono text-xs text-muted">{fmt(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer accent-[var(--color-accent)]"
      />
    </label>
  );
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex w-full items-center justify-between gap-3 text-left">
      <span className="font-display text-sm">{label}</span>
      <span className={cx("relative h-6 w-11 shrink-0 rounded-full transition-colors", on ? "bg-accent" : "bg-bg-subtle")}>
        <span className={cx("absolute top-0.5 size-5 rounded-full bg-fg transition-transform", on ? "translate-x-5" : "translate-x-0.5")} />
      </span>
    </button>
  );
}

// ───────────────────────────── Help ─────────────────────────────

export function HelpModal({ coarse, onClose }: { coarse: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<"play" | "keys" | "pad">(coarse ? "play" : "play");
  return (
    <Modal className="max-w-2xl" onBackdrop={onClose}>
      <ModalHeader eyebrow="Field notes" title="How to survive" onClose={onClose}>
        <div className="mt-3 flex gap-1">
          {(
            [
              ["play", "The loop"],
              ["keys", "Keyboard"],
              ["pad", coarse ? "Touch" : "Gamepad"],
            ] as const
          ).map(([id, l]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cx(
                "min-h-9 rounded-xs px-3 font-display text-xs uppercase tracking-[0.16em]",
                tab === id ? "bg-accent text-accent-fg" : "border border-border text-muted",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </ModalHeader>
      <div className="overflow-y-auto p-5 text-sm leading-relaxed">
        {tab === "play" && (
          <ol className="space-y-3">
            <Step n={1} title="Day: scavenge">
              Crates are marked on your map. Towns and the hospital hold the best loot — and the most dead. Caches restock at dawn.
            </Step>
            <Step n={2} title="Dusk: fortify">
              A horn sounds at dusk and tells you where the herd is coming from. Palisades and gates stop them; brutes break them fast. Repair with E.
            </Step>
            <Step n={3} title="Night: hold the hearth">
              The dead march on the fire, clawing through anything in their way. If the hearth goes out, the farm is lost. Guards and sentries spend stored ammo.
            </Step>
            <Step n={4} title="Grow the farm">
              Recruit people (4 food), give them jobs, and keep them fed, watered and bunked. Low morale makes them leave.
            </Step>
            <Step n={5} title="Win: get on the air">
              Build a generator and the radio mast. Start the broadcast and keep the generator fuelled until the radio answers — every dead thing in the valley will hear it.
            </Step>
            <p className="rounded-md border border-border bg-bg-subtle/40 p-3 text-xs text-muted">
              All ammunition comes from the shared stores. Armored dead shrug off shots from the front — flank them. Spitters lob acid from range. Screamers call more.
            </p>
          </ol>
        )}
        {tab === "keys" && (
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            <Key k="W A S D">Move</Key>
            <Key k="Mouse">Look (click to capture)</Key>
            <Key k="Left click">Fire / swing</Key>
            <Key k="Right click">Aim down sights</Key>
            <Key k="Shift">Sprint</Key>
            <Key k="Space">Jump</Key>
            <Key k="R">Reload · rotate when building</Key>
            <Key k="E">Interact · scavenge · drive · repair</Key>
            <Key k="F">Leave vehicle</Key>
            <Key k="1–4 / wheel">Weapons</Key>
            <Key k="Q">Eat or drink</Key>
            <Key k="H">Use a medkit</Key>
            <Key k="B">Build mode</Key>
            <Key k="X">Demolish (build mode)</Key>
            <Key k="T / Tab">People & workshop</Key>
            <Key k="M">Map</Key>
            <Key k="I">Stores & pack</Key>
            <Key k="Esc">Pause</Key>
          </dl>
        )}
        {tab === "pad" &&
          (coarse ? (
            <ul className="space-y-2">
              <li>Left thumb on the lower-left: move. Drag on the right half: look.</li>
              <li>Fire, Aim, Jump, Reload and Use sit on the lower right. The arrow button swaps weapons.</li>
              <li>The column on the right opens Build, People, Map and Pack.</li>
              <li>In build mode the ghost sits at the screen centre — walk and turn to aim it, then tap the check.</li>
            </ul>
          ) : (
            <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              <Key k="Left stick">Move</Key>
              <Key k="Right stick">Look</Key>
              <Key k="RT">Fire</Key>
              <Key k="LT">Aim</Key>
              <Key k="A">Jump</Key>
              <Key k="X">Reload</Key>
              <Key k="Y">Interact</Key>
              <Key k="B">Build mode</Key>
              <Key k="LB / RB">Weapons</Key>
              <Key k="L3">Sprint</Key>
              <Key k="Back">Map</Key>
              <Key k="Start">Pause</Key>
            </dl>
          ))}
      </div>
    </Modal>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent font-display text-xs font-semibold text-accent-fg">{n}</span>
      <div>
        <p className="font-display font-semibold">{title}</p>
        <p className="text-muted">{children}</p>
      </div>
    </li>
  );
}

function Key({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border py-1.5">
      <dt className="text-muted">{children}</dt>
      <dd>
        <Kbd>{k}</Kbd>
      </dd>
    </div>
  );
}

// ───────────────────────────── End screens ─────────────────────────────

export function EndScreen({ hud }: { hud: HudState }) {
  const [newOpen, setNewOpen] = useState(false);
  const won = hud.phase === "won";
  const s = hud.stats;
  return (
    <>
      <Modal className="max-w-lg">
        <div className="p-7">
          <p className={cx("flex items-center gap-2 font-display text-xs uppercase tracking-[0.28em]", won ? "text-accent" : "text-danger")}>
            {won ? <Radio className="size-3.5" /> : <Skull className="size-3.5" />}
            {won ? "A voice on the static" : "The fire goes out"}
          </p>
          <h2 className="mt-1 font-display text-4xl font-semibold leading-tight">
            {won ? "The radio answers" : hud.deathReason || "You fell"}
          </h2>
          <p className="mt-3 text-muted">
            {won
              ? `Rotor noise over the ridge on day ${hud.day}. ${hud.pop} of you climb aboard. The valley keeps burning without you.`
              : `Day ${hud.day}. ${hud.pop - 1 > 0 ? `${hud.pop - 1} still at the farm, if the fence holds.` : "No one is left to keep the fire."}`}
          </p>
          <dl className="mt-6 grid grid-cols-3 gap-3 rounded-md border border-border bg-bg-subtle/40 p-4 font-mono text-xs">
            <EndStat k="Days" v={hud.day} />
            <EndStat k="Nights held" v={s.nights} />
            <EndStat k="Dead put down" v={s.kills} />
            <EndStat k="Structures" v={s.built} />
            <EndStat k="Recruited" v={s.recruited} />
            <EndStat k="Lost" v={s.lost} />
          </dl>
          <div className="mt-7 flex flex-col gap-2">
            {!won && hud.hasSave && (
              <Btn variant="primary" onClick={() => send({ type: "continue" })}>
                Return to day {hud.saveDay}
              </Btn>
            )}
            <Btn variant={!won && hud.hasSave ? "ghost" : "primary"} onClick={() => setNewOpen(true)}>
              A new valley
            </Btn>
            <Btn variant="quiet" onClick={() => send({ type: "quit" })}>
              Title
            </Btn>
          </div>
        </div>
      </Modal>
      {newOpen && <NewGame onClose={() => setNewOpen(false)} hasSave={hud.hasSave} />}
    </>
  );
}

function EndStat({ k, v }: { k: string; v: number }) {
  return (
    <div>
      <dt className="text-subtle">{k}</dt>
      <dd className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-fg">{v}</dd>
    </div>
  );
}

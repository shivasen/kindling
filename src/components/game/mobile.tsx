import { useRef, useState, type PointerEvent as RPointerEvent } from "react";
import {
  ArrowUp,
  Backpack,
  Crosshair,
  Hammer,
  Hand,
  Map as MapIcon,
  Pause,
  RotateCw,
  Swords,
  Users,
  Zap,
} from "lucide-react";
import { WEAPONS, type WeaponId } from "@/game/config";
import { send, type HudState } from "@/game/store";
import { cx } from "./tokens";

const ORDER: WeaponId[] = ["knife", "pistol", "shotgun", "rifle"];

export function MobileControls({ hud }: { hud: HudState }) {
  const build = hud.phase === "build";
  return (
    <div className="absolute inset-0 select-none">
      <Stick />
      <LookZone />

      {/* Menu column */}
      <div className="absolute right-3 top-[13.5rem] flex flex-col gap-2">
        <Round label="Pause" onTap={() => send({ type: "pause" })}>
          <Pause className="size-4" />
        </Round>
        <Round label="Build" active={build} onTap={() => send({ type: "open", panel: "build" })}>
          <Hammer className="size-4" />
        </Round>
        {!build && (
          <>
            <Round label="People" onTap={() => send({ type: "open", panel: "settle" })}>
              <Users className="size-4" />
            </Round>
            <Round label="Map" onTap={() => send({ type: "open", panel: "map" })}>
              <MapIcon className="size-4" />
            </Round>
            <Round label="Pack" onTap={() => send({ type: "open", panel: "inventory" })}>
              <Backpack className="size-4" />
            </Round>
          </>
        )}
      </div>

      {!build && (
        <div className="absolute bottom-4 right-3 grid grid-cols-3 items-end gap-2">
          <Round label="Swap weapon" onTap={() => cycle(hud)}>
            <span className="flex flex-col items-center leading-none">
              <Swords className="size-4" />
              <span className="mt-0.5 font-display text-[9px] uppercase">{WEAPONS[hud.weaponId].short.slice(0, 7)}</span>
            </span>
          </Round>
          <Round label="Reload" onTap={() => send({ type: "touchReload" })}>
            <span className="flex flex-col items-center leading-none">
              <RotateCw className="size-4" />
              <span className="mt-0.5 font-mono text-[9px]">{hud.weaponId === "knife" ? "—" : hud.ammo}</span>
            </span>
          </Round>
          <Round label="Use" accent={!!hud.interact} onTap={() => send({ type: "touchInteract" })}>
            <Hand className="size-4" />
          </Round>
          <Hold label="Aim" onChange={(d) => send({ type: "touchAim", down: d })}>
            <Crosshair className="size-5" />
          </Hold>
          <Round label="Jump" onTap={() => send({ type: "touchJump" })}>
            <ArrowUp className="size-5" />
          </Round>
          <Hold label="Fire" big onChange={(d) => send({ type: "touchFire", down: d })}>
            <span className="font-display text-xs font-semibold uppercase tracking-wider">Fire</span>
          </Hold>
        </div>
      )}
      {!build && <SprintToggle />}
    </div>
  );
}

function cycle(hud: HudState): void {
  const list = ORDER.filter((w) => hud.owned.includes(w));
  const i = list.indexOf(hud.weaponId);
  const next = list[(i + 1) % list.length];
  if (next) send({ type: "switch", weapon: next });
}

function Stick() {
  const base = useRef<{ x: number; y: number; id: number } | null>(null);
  const [knob, setKnob] = useState<{ x: number; y: number; bx: number; by: number } | null>(null);
  const R = 52;
  const end = () => {
    base.current = null;
    setKnob(null);
    send({ type: "touchMove", x: 0, y: 0 });
  };
  return (
    <div
      className="absolute bottom-0 left-0 h-[48%] w-[48%] touch-none"
      onPointerDown={(e: RPointerEvent<HTMLDivElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        base.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
        const r = e.currentTarget.getBoundingClientRect();
        setKnob({ x: 0, y: 0, bx: e.clientX - r.left, by: e.clientY - r.top });
      }}
      onPointerMove={(e) => {
        const b = base.current;
        if (!b || b.id !== e.pointerId) return;
        let dx = e.clientX - b.x;
        let dy = e.clientY - b.y;
        const m = Math.hypot(dx, dy);
        if (m > R) {
          dx = (dx / m) * R;
          dy = (dy / m) * R;
        }
        setKnob((k) => (k ? { ...k, x: dx, y: dy } : k));
        send({ type: "touchMove", x: dx / R, y: -dy / R });
      }}
      onPointerUp={end}
      onPointerCancel={end}
    >
      {knob ? (
        <div className="pointer-events-none absolute" style={{ left: knob.bx, top: knob.by }}>
          <div className="absolute -left-14 -top-14 size-28 rounded-full border border-border-strong bg-bg/30" />
          <div
            className="absolute -left-6 -top-6 size-12 rounded-full bg-fg/70"
            style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
          />
        </div>
      ) : (
        <div className="pointer-events-none absolute bottom-10 left-10 size-24 rounded-full border border-border-strong/60">
          <span className="absolute inset-0 flex items-center justify-center font-display text-[10px] uppercase tracking-[0.2em] text-subtle">
            Move
          </span>
        </div>
      )}
    </div>
  );
}

function LookZone() {
  const last = useRef<{ x: number; y: number; id: number } | null>(null);
  return (
    <div
      className="absolute bottom-0 right-0 top-[12%] w-[52%] touch-none"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        last.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
      }}
      onPointerMove={(e) => {
        const l = last.current;
        if (!l || l.id !== e.pointerId) return;
        send({ type: "touchLook", dx: e.clientX - l.x, dy: e.clientY - l.y });
        last.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
      }}
      onPointerUp={() => (last.current = null)}
      onPointerCancel={() => (last.current = null)}
    />
  );
}

function SprintToggle() {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label="Sprint"
      onClick={() => {
        setOn(!on);
        send({ type: "touchSprint", on: !on });
      }}
      className={cx(
        "absolute bottom-[calc(48%+0.5rem)] left-4 flex min-h-11 items-center gap-1.5 rounded-sm border px-3 font-display text-xs uppercase tracking-wider",
        on ? "border-accent bg-accent/20 text-accent" : "border-border bg-bg-elevated/80 text-muted",
      )}
    >
      <Zap className="size-3.5" /> Sprint
    </button>
  );
}

function Round({
  children,
  label,
  onTap,
  active,
  accent,
}: {
  children: React.ReactNode;
  label: string;
  onTap: () => void;
  active?: boolean;
  accent?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onTap}
      className={cx(
        "flex size-12 items-center justify-center rounded-full border backdrop-blur-sm",
        active || accent ? "border-accent bg-accent/25 text-fg" : "border-border-strong bg-bg-elevated/75 text-fg",
      )}
    >
      {children}
    </button>
  );
}

function Hold({
  children,
  label,
  onChange,
  big,
}: {
  children: React.ReactNode;
  label: string;
  onChange: (down: boolean) => void;
  big?: boolean;
}) {
  const [down, setDown] = useState(false);
  const set = (d: boolean) => {
    setDown(d);
    onChange(d);
  };
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => {
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        set(true);
      }}
      onPointerUp={() => set(false)}
      onPointerCancel={() => set(false)}
      onContextMenu={(e) => e.preventDefault()}
      className={cx(
        "flex touch-none items-center justify-center rounded-full border",
        big ? "size-[4.5rem] border-danger bg-danger/70" : "size-14 border-border-strong bg-bg-elevated/75",
        down && "scale-95 brightness-125",
      )}
    >
      {children}
    </button>
  );
}

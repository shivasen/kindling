import type { ReactNode } from "react";
import type { ResourceId } from "@/game/config";
import { RES_ICON, cx } from "./tokens";

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cx(
        "inline-flex min-w-5 items-center justify-center rounded-xs border border-border-strong bg-bg/70 px-1.5 py-0.5 font-mono text-[10px] uppercase leading-none text-fg",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

export function Eyebrow({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "accent" | "danger" }) {
  return (
    <p
      className={cx(
        "font-display text-xs uppercase tracking-[0.26em]",
        tone === "accent" ? "text-accent" : tone === "danger" ? "text-danger" : "text-muted",
      )}
    >
      {children}
    </p>
  );
}

export function Btn({
  children,
  onClick,
  variant = "ghost",
  disabled,
  className,
  title,
  size = "md",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "danger" | "quiet";
  disabled?: boolean;
  className?: string;
  title?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-sm font-display transition-[filter,transform,background-color] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
        size === "sm" && "min-h-9 px-3 text-sm",
        size === "md" && "min-h-11 px-4 text-base",
        size === "lg" && "min-h-12 px-6 text-lg font-semibold",
        variant === "primary" && "bg-accent text-accent-fg hover:brightness-110",
        variant === "ghost" && "border border-border-strong bg-bg-subtle/60 text-fg hover:bg-bg-subtle",
        variant === "danger" && "bg-danger text-fg hover:brightness-110",
        variant === "quiet" && "text-muted hover:text-fg",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Meter({
  value,
  max = 100,
  tone,
  className,
}: {
  value: number;
  max?: number;
  tone: "danger" | "accent" | "warn" | "growth" | "fg";
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  const bg = {
    danger: "bg-danger",
    accent: "bg-accent",
    warn: "bg-warn",
    growth: "bg-growth",
    fg: "bg-fg",
  }[tone];
  return (
    <div className={cx("h-1.5 overflow-hidden rounded-full bg-bg-subtle", className)}>
      <div className={cx("h-full rounded-full transition-[width] duration-200", bg)} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Panel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "rounded-lg border border-border bg-bg-elevated/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Modal({
  children,
  className,
  onBackdrop,
}: {
  children: ReactNode;
  className?: string;
  onBackdrop?: () => void;
}) {
  return (
    <div
      className="ui-fade absolute inset-0 z-30 flex items-end justify-center bg-bg/70 p-3 sm:items-center sm:p-6"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onBackdrop?.();
      }}
    >
      <Panel className={cx("ui-rise flex max-h-[92dvh] w-full flex-col overflow-hidden", className)}>{children}</Panel>
    </div>
  );
}

export function ModalHeader({
  eyebrow,
  title,
  onClose,
  closeKey,
  children,
}: {
  eyebrow: string;
  title: string;
  onClose?: () => void;
  closeKey?: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
      <div className="min-w-0">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-0.5 font-display text-2xl font-semibold leading-tight sm:text-3xl">{title}</h2>
        {children}
      </div>
      {onClose && (
        <Btn size="sm" onClick={onClose} className="shrink-0">
          Close {closeKey && <Kbd>{closeKey}</Kbd>}
        </Btn>
      )}
    </header>
  );
}

export function CostChips({
  cost,
  have,
  className,
}: {
  cost: Partial<Record<ResourceId, number>>;
  have?: Record<ResourceId, number>;
  className?: string;
}) {
  const entries = (Object.entries(cost) as [ResourceId, number][]).filter(([, v]) => v > 0);
  if (!entries.length) return null;
  return (
    <span className={cx("flex flex-wrap gap-1", className)}>
      {entries.map(([k, v]) => {
        const Icon = RES_ICON[k];
        const short = have ? have[k] < v : false;
        return (
          <span
            key={k}
            className={cx(
              "inline-flex items-center gap-1 rounded-xs px-1.5 py-0.5 font-mono text-[10px] tabular-nums",
              short ? "bg-danger/20 text-danger" : "bg-bg/60 text-fg",
            )}
          >
            <Icon className="size-3" aria-hidden />
            {v}
            <span className="sr-only">{k}</span>
          </span>
        );
      })}
    </span>
  );
}

export function IconBtn({
  children,
  onClick,
  label,
  hotkey,
  className,
  active,
}: {
  children: ReactNode;
  onClick: () => void;
  label: string;
  hotkey?: string;
  className?: string;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={hotkey ? `${label} (${hotkey})` : label}
      onClick={onClick}
      className={cx(
        "group relative flex size-11 items-center justify-center rounded-sm border bg-bg-elevated/80 backdrop-blur-sm transition-colors",
        active ? "border-accent text-accent" : "border-border text-fg hover:border-border-strong",
        className,
      )}
    >
      {children}
      {hotkey && (
        <span className="pointer-events-none absolute -bottom-1 -right-1 rounded-xs bg-bg px-1 font-mono text-[9px] leading-tight text-muted">
          {hotkey}
        </span>
      )}
    </button>
  );
}

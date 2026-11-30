const GAME_CODES = new Set([
  "KeyW", "KeyA", "KeyS", "KeyD", "KeyR", "KeyE", "KeyF", "KeyQ", "KeyC", "KeyX",
  "KeyB", "KeyM", "KeyI", "KeyT", "KeyG", "KeyV", "KeyH", "KeyP",
  "Space", "ShiftLeft", "ShiftRight", "ControlLeft", "Tab", "Escape",
  "Digit1", "Digit2", "Digit3", "Digit4",
  "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
]);

export class Input {
  keys = new Set<string>();
  just = new Set<string>();
  lookX = 0;
  lookY = 0;
  fireHeld = false;
  fireClick = false;
  adsHeld = false;
  /** Right mouse button drag in build mode rotates the camera. */
  dragLook = false;
  wheel = 0;
  touchMX = 0;
  touchMY = 0;
  touchFire = false;
  touchAim = false;
  touchSprint = false;
  jumpBuf = 0;
  pointerLocked = false;
  coarse = false;
  /** Pointer position in normalized device coords, for build placement. */
  ndcX = 0;
  ndcY = 0;
  hasPointer = false;
  /** Set when the browser released pointer lock without us asking (Esc). */
  lostLock = false;
  private expectUnlock = false;
  private canvas: HTMLCanvasElement | null = null;
  private unsub: Array<() => void> = [];

  attach(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    // Only a coarse primary pointer gets the touch scheme: a touchscreen laptop keeps
    // its keyboard and mouse controls.
    this.coarse = window.matchMedia("(pointer: coarse)").matches;

    const onKeyDown = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
      if (GAME_CODES.has(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code);
      this.just.add(e.code);
      if (e.code === "Space") this.jumpBuf = 0.14;
    };
    const onKeyUp = (e: KeyboardEvent) => this.keys.delete(e.code);
    const clear = () => {
      this.keys.clear();
      this.fireHeld = false;
      this.adsHeld = false;
      this.dragLook = false;
    };
    const onVis = () => {
      if (document.hidden) clear();
    };
    const onMouse = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      this.ndcX = ((e.clientX - r.left) / r.width) * 2 - 1;
      this.ndcY = -(((e.clientY - r.top) / r.height) * 2 - 1);
      this.hasPointer = true;
      if (this.pointerLocked || this.dragLook) {
        this.lookX += e.movementX;
        this.lookY += e.movementY;
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (e.button === 0) {
        this.fireHeld = true;
        this.fireClick = true;
      }
      if (e.button === 2) {
        this.adsHeld = true;
        this.dragLook = true;
      }
    };
    const onUp = (e: PointerEvent) => {
      if (e.button === 0) this.fireHeld = false;
      if (e.button === 2) {
        this.adsHeld = false;
        this.dragLook = false;
      }
    };
    const onLock = () => {
      const locked = document.pointerLockElement === canvas;
      if (this.pointerLocked && !locked && !this.expectUnlock) this.lostLock = true;
      this.expectUnlock = false;
      this.pointerLocked = locked;
    };
    const onContext = (e: Event) => e.preventDefault();
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 4) this.wheel += e.deltaY > 0 ? 1 : -1;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("mousemove", onMouse);
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerlockchange", onLock);
    canvas.addEventListener("contextmenu", onContext);
    canvas.addEventListener("wheel", onWheel, { passive: true });

    this.unsub.push(
      () => window.removeEventListener("keydown", onKeyDown),
      () => window.removeEventListener("keyup", onKeyUp),
      () => window.removeEventListener("blur", clear),
      () => document.removeEventListener("visibilitychange", onVis),
      () => window.removeEventListener("mousemove", onMouse),
      () => canvas.removeEventListener("pointerdown", onDown),
      () => window.removeEventListener("pointerup", onUp),
      () => document.removeEventListener("pointerlockchange", onLock),
      () => canvas.removeEventListener("contextmenu", onContext),
      () => canvas.removeEventListener("wheel", onWheel),
    );
  }

  async requestLock(): Promise<void> {
    if (!this.canvas || this.coarse || this.pointerLocked) return;
    try {
      const p = this.canvas.requestPointerLock({ unadjustedMovement: true } as PointerLockOptions);
      if (p) await p;
    } catch {
      try {
        const p2 = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
        if (p2 && typeof p2.catch === "function") await p2.catch(() => undefined);
      } catch {
        /* iframe without permission */
      }
    }
  }

  exitLock(): void {
    if (document.pointerLockElement) {
      this.expectUnlock = true;
      document.exitPointerLock();
    }
  }

  consumeLook(sens: number, invertY: boolean): { x: number; y: number } {
    const x = this.lookX * 0.0022 * sens;
    const y = this.lookY * 0.0022 * sens * (invertY ? -1 : 1);
    this.lookX = 0;
    this.lookY = 0;
    return { x, y };
  }

  /** Edge-triggered input is consumed by exactly one fixed step. */
  clearEdges(): void {
    this.just.clear();
    this.fireClick = false;
    this.wheel = 0;
  }

  endFrame(dt: number): void {
    this.jumpBuf = Math.max(0, this.jumpBuf - dt);
  }

  setKeys(codes: string[]): void {
    this.keys.clear();
    for (const c of codes) this.keys.add(c);
  }

  dispose(): void {
    for (const fn of this.unsub) fn();
    this.unsub.length = 0;
    this.exitLock();
  }
}

export function radialDeadzone(x: number, y: number, dz = 0.16): { x: number; y: number } {
  const m = Math.hypot(x, y);
  if (m < dz) return { x: 0, y: 0 };
  const scale = (m - dz) / (1 - dz) / m;
  return { x: x * scale, y: y * scale };
}

export type PadState = {
  mx: number;
  my: number;
  lookX: number;
  lookY: number;
  fire: boolean;
  aim: boolean;
  sprint: boolean;
  /** Edge-triggered buttons (true only on the frame they go down). */
  jump: boolean;
  reload: boolean;
  interact: boolean;
  prevWeapon: boolean;
  nextWeapon: boolean;
  pause: boolean;
  build: boolean;
  map: boolean;
};

const prevButtons: boolean[] = [];

/**
 * Standard mapping: A jump · X reload · Y interact · B build · LT aim · RT fire ·
 * LB/RB cycle weapons · L3 sprint · Start pause · Back map.
 */
export function pollGamepad(lookScale: number): PadState | null {
  const pads = navigator.getGamepads?.() ?? [];
  const g = pads.find((p) => p && p.mapping === "standard");
  if (!g) return null;
  const l = radialDeadzone(g.axes[0] ?? 0, g.axes[1] ?? 0);
  const r = radialDeadzone(g.axes[2] ?? 0, g.axes[3] ?? 0, 0.12);
  const down = (i: number) => !!g.buttons[i]?.pressed;
  const edge = (i: number) => {
    const now = down(i);
    const was = prevButtons[i] ?? false;
    prevButtons[i] = now;
    return now && !was;
  };
  return {
    mx: l.x,
    my: -l.y,
    lookX: r.x * lookScale,
    lookY: r.y * lookScale,
    fire: (g.buttons[7]?.value ?? 0) > 0.35,
    aim: (g.buttons[6]?.value ?? 0) > 0.35,
    sprint: down(10),
    jump: edge(0),
    build: edge(1),
    reload: edge(2),
    interact: edge(3),
    prevWeapon: edge(4),
    nextWeapon: edge(5),
    map: edge(8),
    pause: edge(9),
  };
}

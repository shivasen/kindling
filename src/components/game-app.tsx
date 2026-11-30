import { useEffect, useRef, useState } from "react";
import { send, useGameStore } from "@/game/store";
import { PlayHud } from "./game/hud";
import { BuildPanel, EventModal, MapPanel, PackPanel, SettlePanel } from "./game/panels";
import { EndScreen, PauseMenu, Title } from "./game/menus";
import { MobileControls } from "./game/mobile";

export function GameApp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hud = useGameStore();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let game: { start: () => void; dispose: () => void } | null = null;
    const modP = import("@/game/engine");
    const timer = window.setTimeout(() => {
      void modP
        .then(({ Game }) => {
          if (disposed || !canvas.isConnected) return;
          game = new Game(canvas);
          game.start();
          setReady(true);
        })
        .catch((err: unknown) => {
          setFailed(err instanceof Error ? err.message : String(err));
        });
    }, navigator.webdriver ? 1200 : 0);
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      game?.dispose();
    };
  }, []);

  const p = hud.phase;
  const inGame = p !== "title";
  const showTouch = hud.coarse && (p === "playing" || p === "build");

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-bg bg-[url('/og.jpg')] bg-cover bg-center text-fg">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full touch-none"
        onContextMenu={(e) => e.preventDefault()}
      />
      {!ready && !failed && (
        <div className="absolute inset-0 flex items-end justify-start bg-bg/40 p-8">
          <p className="ui-pulse font-display text-sm uppercase tracking-[0.3em] text-muted">Kindling the valley…</p>
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-bg/90 p-8 text-center">
          <div className="max-w-md">
            <p className="font-display text-2xl">The valley would not load</p>
            <p className="mt-2 text-sm text-muted">
              Your browser may not support WebGL, or it ran out of memory. Try reloading, or switch Graphics to Low.
            </p>
            <p className="mt-3 font-mono text-xs text-danger">{failed}</p>
          </div>
        </div>
      )}

      {ready && p === "title" && <Title hud={hud} />}
      {ready && inGame && <PlayHud hud={hud} />}
      {ready && p === "playing" && !hud.coarse && !hud.locked && (
        <button
          type="button"
          className="absolute left-1/2 top-[54%] z-10 -translate-x-1/2 rounded-sm border border-border-strong bg-bg-elevated/85 px-4 py-2 font-display text-xs uppercase tracking-[0.18em] backdrop-blur-sm"
          onClick={() => send({ type: "resume" })}
        >
          Click to look around
        </button>
      )}
      {ready && showTouch && <MobileControls hud={hud} />}
      {ready && p === "build" && <BuildPanel hud={hud} />}
      {ready && p === "settle" && <SettlePanel hud={hud} />}
      {ready && p === "map" && <MapPanel hud={hud} />}
      {ready && p === "inventory" && <PackPanel hud={hud} />}
      {ready && p === "event" && <EventModal hud={hud} />}
      {ready && p === "paused" && <PauseMenu hud={hud} />}
      {ready && (p === "dead" || p === "won") && <EndScreen hud={hud} />}
    </div>
  );
}

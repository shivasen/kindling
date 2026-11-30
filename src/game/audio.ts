/** Procedural Web Audio: no files, all synthesised. Supports stereo pan by world angle. */
export class GameAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private drone: OscillatorNode | null = null;
  private droneG: GainNode | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineG: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private unlocked = false;
  private volume = 0.8;
  stepT = 0;

  unlock(): void {
    if (this.unlocked) {
      void this.ctx?.resume();
      return;
    }
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.5 * this.volume;
    this.master.connect(this.ctx.destination);

    this.droneG = this.ctx.createGain();
    this.droneG.gain.value = 0.025;
    this.droneG.connect(this.master);
    this.drone = this.ctx.createOscillator();
    this.drone.type = "sine";
    this.drone.frequency.value = 62;
    this.drone.connect(this.droneG);
    this.drone.start();

    this.engineG = this.ctx.createGain();
    this.engineG.gain.value = 0;
    this.engineG.connect(this.master);
    this.engineOsc = this.ctx.createOscillator();
    this.engineOsc.type = "sawtooth";
    this.engineOsc.frequency.value = 40;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 420;
    this.engineOsc.connect(lp);
    lp.connect(this.engineG);
    this.engineOsc.start();

    const len = this.ctx.sampleRate * 0.6;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.unlocked = true;
  }

  setVolume(v: number): void {
    this.volume = v;
    if (this.master) this.master.gain.value = 0.5 * v;
  }

  setNight(n: boolean): void {
    if (!this.drone || !this.droneG) return;
    this.drone.frequency.value = n ? 48 : 70;
    this.droneG.gain.value = n ? 0.045 : 0.018;
  }

  /** speed 0..1, 0 mutes */
  setEngine(speed: number): void {
    if (!this.engineOsc || !this.engineG || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.engineG.gain.setTargetAtTime(speed > 0 ? 0.035 + speed * 0.05 : 0, t, 0.08);
    this.engineOsc.frequency.setTargetAtTime(38 + speed * 70, t, 0.1);
  }

  private out(pan: number, vol: number): AudioNode | null {
    if (!this.ctx || !this.master) return null;
    const g = this.ctx.createGain();
    g.gain.value = vol;
    if (pan !== 0 && this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      g.connect(p);
      p.connect(this.master);
    } else g.connect(this.master);
    return g;
  }

  private beep(freq: number, dur: number, type: OscillatorType, vol: number, slide = 0, pan = 0, delay = 0): void {
    if (!this.ctx) return;
    const dest = this.out(pan, 1);
    if (!dest) return;
    const t0 = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.linearRampToValueAtTime(Math.max(20, freq + slide), t0 + dur);
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g);
    g.connect(dest);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  private burst(dur: number, vol: number, cutoff: number, pan = 0): void {
    if (!this.ctx || !this.noise) return;
    const dest = this.out(pan, 1);
    if (!dest) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = cutoff;
    const g = this.ctx.createGain();
    const t = this.ctx.currentTime;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  shot(kind: "pistol" | "shotgun" | "rifle"): void {
    if (kind === "shotgun") {
      this.burst(0.32, 0.5, 1400);
      this.beep(70, 0.2, "sine", 0.3, -30);
    } else if (kind === "rifle") {
      this.burst(0.11, 0.32, 3200);
      this.beep(140, 0.06, "square", 0.08, -80);
    } else {
      this.burst(0.14, 0.34, 2400);
      this.beep(160, 0.08, "square", 0.1, -100);
    }
  }
  dry(): void {
    this.beep(900, 0.03, "square", 0.05);
  }
  reload(): void {
    this.beep(600, 0.04, "square", 0.05);
    this.beep(420, 0.05, "square", 0.05, 0, 0, 0.18);
  }
  melee(): void {
    this.burst(0.08, 0.15, 900);
  }
  hit(kill: boolean): void {
    this.beep(kill ? 320 : 240, kill ? 0.12 : 0.05, "triangle", kill ? 0.14 : 0.09, kill ? -160 : 0);
  }
  armor(): void {
    this.beep(1300, 0.05, "square", 0.05, -400);
  }
  hurt(pan = 0): void {
    this.beep(140, 0.2, "sawtooth", 0.16, -80, pan);
  }
  pickup(): void {
    this.beep(520, 0.09, "sine", 0.08, 180);
    this.beep(780, 0.09, "sine", 0.06, 120, 0, 0.07);
  }
  build(): void {
    this.burst(0.12, 0.16, 600);
    this.beep(160, 0.1, "square", 0.06);
  }
  thud(pan: number, vol: number): void {
    this.burst(0.1, 0.22 * vol, 380, pan);
  }
  crash(pan = 0): void {
    this.burst(0.5, 0.35, 700, pan);
    this.beep(60, 0.4, "sawtooth", 0.12, -30, pan);
  }
  growl(pan: number, vol: number): void {
    this.beep(62 + Math.random() * 30, 0.35, "sawtooth", 0.06 * vol, -18, pan);
  }
  spit(pan: number): void {
    this.burst(0.15, 0.12, 2000, pan);
  }
  ui(): void {
    this.beep(440, 0.04, "sine", 0.05);
  }
  event(): void {
    this.beep(260, 0.4, "triangle", 0.1, 80);
  }
  horn(): void {
    this.beep(110, 1.4, "sawtooth", 0.08, -12);
    this.beep(82, 1.6, "sawtooth", 0.06, -8, 0, 0.1);
  }
  objective(): void {
    this.beep(523, 0.14, "triangle", 0.1);
    this.beep(659, 0.14, "triangle", 0.1, 0, 0, 0.12);
    this.beep(784, 0.28, "triangle", 0.1, 0, 0, 0.24);
  }
  dawn(): void {
    this.beep(392, 0.5, "sine", 0.08);
    this.beep(587, 0.7, "sine", 0.07, 0, 0, 0.25);
  }
  victory(): void {
    [392, 494, 587, 784].forEach((f, i) => this.beep(f, 0.9, "triangle", 0.09, 0, 0, i * 0.18));
  }

  footsteps(dt: number, moving: boolean, sprint: boolean): void {
    if (!moving) {
      this.stepT = 0;
      return;
    }
    this.stepT -= dt;
    if (this.stepT <= 0) {
      this.burst(0.05, sprint ? 0.07 : 0.045, 500);
      this.stepT = sprint ? 0.28 : 0.42;
    }
  }

  dispose(): void {
    void this.ctx?.close();
    this.ctx = null;
    this.unlocked = false;
  }
}

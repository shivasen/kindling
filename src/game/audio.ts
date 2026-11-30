/**
 * Procedural audio engine: every sound is synthesised, nothing is loaded.
 *
 *  sources ─┬─ [occlusion low-pass] ─ HRTF panner ─┬─ sfx bus ──┐
 *           │                                        └─ reverb send ─ convolver ─┤
 *  ambience (wind, rain, birds, crickets, fire) ──────── amb bus ─────────────────┼─ compressor ─ master ─ out
 *  generative music (pads, pulse, drums) ─────────────── music bus ───────────────┘
 *
 * The listener follows the camera; 3D sounds are positioned in world space.
 */

export type Surface = "grass" | "dirt" | "road" | "wood" | "water";

type V3 = { x: number; y: number; z: number };

const NOTE = (n: number) => 440 * Math.pow(2, (n - 69) / 12);
// A natural minor: chord roots and voicings for the day pad.
const PROG: number[][] = [
  [57, 60, 64, 67],
  [53, 57, 60, 64],
  [48, 55, 60, 64],
  [55, 59, 62, 67],
];

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private comp: DynamicsCompressorNode | null = null;
  private sfx: GainNode | null = null;
  private amb: GainNode | null = null;
  private music: GainNode | null = null;
  private verbIn: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private pink: AudioBuffer | null = null;
  private unlocked = false;
  private volume = 0.8;
  private musicVol = 0.6;
  stepT = 0;
  // Ambience loops.
  private wind: { src: AudioBufferSourceNode; filt: BiquadFilterNode; gain: GainNode } | null = null;
  private rain: { src: AudioBufferSourceNode; filt: BiquadFilterNode; gain: GainNode } | null = null;
  private fire: { gain: GainNode; panner: PannerNode } | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineG: GainNode | null = null;
  private night = false;
  private weather = 0;
  private outdoorVerb = 0.18;
  private birdT = 2;
  private cricketT = 1;
  private crackleT = 0;
  private fireLevel = 0;
  // Music state.
  private musicT = 0;
  private nextBar = 0;
  private bar = 0;
  private threat = 0;
  private tension = 0;
  private musicNodes: { pad: GainNode; pulse: GainNode; drums: GainNode } | null = null;
  /** Optional sink for accessibility captions: (text, side). */
  onCaption: ((text: string, pan: number) => void) | null = null;

  unlock(): void {
    if (this.unlocked) {
      void this.ctx?.resume();
      return;
    }
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16;
    this.comp.knee.value = 12;
    this.comp.ratio.value = 4;
    this.comp.attack.value = 0.004;
    this.comp.release.value = 0.2;
    this.master = ctx.createGain();
    this.master.gain.value = 0.7 * this.volume;
    this.comp.connect(this.master);
    this.master.connect(ctx.destination);
    this.sfx = ctx.createGain();
    this.sfx.connect(this.comp);
    this.amb = ctx.createGain();
    this.amb.gain.value = 0.9;
    this.amb.connect(this.comp);
    this.music = ctx.createGain();
    this.music.gain.value = 0.32 * this.musicVol;
    this.music.connect(this.comp);

    // Noise buffers.
    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.pink = ctx.createBuffer(1, len, ctx.sampleRate);
    const p = this.pink.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.963 * b1 + w * 0.2965164;
      b2 = 0.57 * b2 + w * 1.0526913;
      p[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    }

    // Reverb: exponentially decaying stereo noise impulse.
    const irLen = Math.floor(ctx.sampleRate * 2.4);
    const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = ir.getChannelData(c);
      for (let i = 0; i < irLen; i++) {
        const t = i / irLen;
        ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3.2) * (i < 80 ? i / 80 : 1);
      }
    }
    const conv = ctx.createConvolver();
    conv.buffer = ir;
    this.verbIn = ctx.createGain();
    this.verbIn.gain.value = 1;
    const verbOut = ctx.createGain();
    verbOut.gain.value = 0.55;
    this.verbIn.connect(conv);
    conv.connect(verbOut);
    verbOut.connect(this.comp);

    // Vehicle engine.
    this.engineG = ctx.createGain();
    this.engineG.gain.value = 0;
    this.engineG.connect(this.sfx);
    this.engineOsc = ctx.createOscillator();
    this.engineOsc.type = "sawtooth";
    this.engineOsc.frequency.value = 40;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 380;
    this.engineOsc.connect(lp);
    lp.connect(this.engineG);
    this.engineOsc.start();

    this.startAmbience();
    this.startMusic();
    this.unlocked = true;
  }

  setVolume(v: number, music?: number): void {
    this.volume = v;
    if (music !== undefined) this.musicVol = music;
    if (this.master) this.master.gain.value = 0.7 * v;
    if (this.music) this.music.gain.value = 0.32 * this.musicVol;
  }

  // ───────────────────────── Listener & spatial ─────────────────────────

  /** Move the ears with the camera. */
  setListener(pos: V3, fwd: V3, up: V3 = { x: 0, y: 1, z: 0 }): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const l = ctx.listener;
    const t = ctx.currentTime;
    if (l.positionX) {
      l.positionX.setTargetAtTime(pos.x, t, 0.02);
      l.positionY.setTargetAtTime(pos.y, t, 0.02);
      l.positionZ.setTargetAtTime(pos.z, t, 0.02);
      l.forwardX.setTargetAtTime(fwd.x, t, 0.02);
      l.forwardY.setTargetAtTime(fwd.y, t, 0.02);
      l.forwardZ.setTargetAtTime(fwd.z, t, 0.02);
      l.upX.value = up.x;
      l.upY.value = up.y;
      l.upZ.value = up.z;
    } else {
      (l as unknown as { setPosition: (x: number, y: number, z: number) => void }).setPosition(pos.x, pos.y, pos.z);
      (l as unknown as { setOrientation: (a: number, b: number, c: number, d: number, e: number, f: number) => void }).setOrientation(fwd.x, fwd.y, fwd.z, up.x, up.y, up.z);
    }
  }

  /** How reverberant the surroundings are (0 open field … 1 between buildings). */
  setSpace(k: number): void {
    this.outdoorVerb = 0.12 + k * 0.35;
  }

  /**
   * Output chain for one sound. `at` positions it in 3D; `occluded` muffles it.
   * Returns the node to connect the sound's last stage to.
   */
  private out(at: V3 | null, vol: number, opts: { occluded?: boolean; verb?: number; ref?: number; pan?: number } = {}): AudioNode | null {
    const ctx = this.ctx;
    if (!ctx || !this.sfx || !this.verbIn) return null;
    const g = ctx.createGain();
    g.gain.value = vol;
    let head: AudioNode = g;
    if (opts.occluded) {
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 650;
      lp.connect(g);
      head = lp;
    }
    if (at) {
      const pn = ctx.createPanner();
      pn.panningModel = "HRTF";
      pn.distanceModel = "inverse";
      pn.refDistance = opts.ref ?? 3;
      pn.rolloffFactor = 1.15;
      pn.maxDistance = 400;
      if (pn.positionX) {
        pn.positionX.value = at.x;
        pn.positionY.value = at.y;
        pn.positionZ.value = at.z;
      } else (pn as unknown as { setPosition: (x: number, y: number, z: number) => void }).setPosition(at.x, at.y, at.z);
      g.connect(pn);
      pn.connect(this.sfx);
      const send = ctx.createGain();
      send.gain.value = (opts.verb ?? this.outdoorVerb) * (opts.occluded ? 1.6 : 1);
      pn.connect(send);
      send.connect(this.verbIn);
    } else {
      if (opts.pan && ctx.createStereoPanner) {
        const sp = ctx.createStereoPanner();
        sp.pan.value = Math.max(-1, Math.min(1, opts.pan));
        g.connect(sp);
        sp.connect(this.sfx);
      } else g.connect(this.sfx);
      const send = ctx.createGain();
      send.gain.value = opts.verb ?? this.outdoorVerb * 0.6;
      g.connect(send);
      send.connect(this.verbIn);
    }
    // Disconnect everything once the sound is long gone.
    setTimeout(() => {
      try {
        g.disconnect();
      } catch {
        /* already gone */
      }
    }, 6000);
    return head;
  }

  private tone(dest: AudioNode, freq: number, dur: number, type: OscillatorType, vol: number, slide = 0, delay = 0, attack = 0.002): void {
    const ctx = this.ctx!;
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(dest);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }

  private burst(dest: AudioNode, dur: number, vol: number, type: BiquadFilterType, freq: number, q = 0.8, delay = 0, freqEnd?: number, pink = false): void {
    const ctx = this.ctx!;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = pink ? this.pink : this.noise;
    src.playbackRate.value = 0.9 + Math.random() * 0.2;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t0);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest);
    src.start(t0, Math.random() * 1.2);
    src.stop(t0 + dur + 0.05);
  }

  // ───────────────────────── Weapons ─────────────────────────

  /** Player's own weapon (non-positional, close and punchy). */
  shot(kind: "pistol" | "shotgun" | "rifle", at?: V3, occluded = false): void {
    if (!this.ctx) return;
    const far = !!at;
    const o = this.out(at ?? null, far ? 1.4 : 1, { verb: this.outdoorVerb * 1.4, ref: 6, occluded });
    if (!o) return;
    const big = kind === "shotgun" ? 1.5 : kind === "rifle" ? 1.1 : 0.85;
    // Transient crack.
    this.burst(o, 0.012, 0.9 * big, "highpass", 3200, 0.7);
    // Body.
    this.burst(o, 0.09 + big * 0.08, 0.75 * big, "lowpass", kind === "shotgun" ? 1700 : 2600, 0.9, 0.003, 400);
    // Thump.
    this.tone(o, kind === "shotgun" ? 90 : 120, 0.14 + big * 0.05, "sine", 0.7 * big, -70);
    // Tail and slapback off the valley.
    this.burst(o, 0.5 + big * 0.4, 0.12 * big, "bandpass", 700, 0.6, 0.02, 220, true);
    this.burst(o, 0.25, 0.05 * big, "lowpass", 900, 0.6, 0.18 + Math.random() * 0.1);
    if (kind === "shotgun" && !far) {
      // Pump.
      this.burst(o, 0.04, 0.12, "bandpass", 1800, 4, 0.32);
      this.burst(o, 0.05, 0.14, "bandpass", 1300, 4, 0.45);
    }
  }

  dry(): void {
    const o = this.out(null, 1);
    if (!o) return;
    this.burst(o, 0.02, 0.2, "bandpass", 3500, 6);
    this.tone(o, 1400, 0.03, "square", 0.04);
  }

  /** Reload clicks spread across the reload time. */
  reload(dur = 1.4): void {
    const o = this.out(null, 1);
    if (!o) return;
    this.burst(o, 0.04, 0.22, "bandpass", 1500, 5, 0.05);
    this.burst(o, 0.05, 0.18, "bandpass", 900, 3, dur * 0.35);
    this.burst(o, 0.035, 0.3, "bandpass", 2400, 6, dur * 0.72);
    this.burst(o, 0.04, 0.26, "bandpass", 1800, 5, dur * 0.88);
  }

  melee(): void {
    const o = this.out(null, 1);
    if (!o) return;
    this.burst(o, 0.16, 0.35, "bandpass", 1200, 1.2, 0, 3500);
  }

  hit(kill: boolean, head = false): void {
    const o = this.out(null, 1);
    if (!o) return;
    this.burst(o, 0.07, 0.35, "lowpass", 900, 0.8);
    this.tone(o, kill ? 160 : 220, kill ? 0.18 : 0.06, "sine", kill ? 0.4 : 0.2, kill ? -90 : -40);
    if (head) this.burst(o, 0.03, 0.4, "highpass", 2600, 1);
    // Marker tick.
    this.tone(o, head ? 1900 : 1500, 0.035, "triangle", 0.07, 0, 0.005);
  }

  armor(): void {
    const o = this.out(null, 1);
    if (!o) return;
    this.tone(o, 2100, 0.12, "square", 0.05, -900);
    this.burst(o, 0.08, 0.2, "bandpass", 3200, 8);
  }

  hurt(pan = 0): void {
    const o = this.out(null, 1, { pan });
    if (!o) return;
    this.burst(o, 0.12, 0.5, "lowpass", 600, 0.8);
    this.tone(o, 110, 0.25, "sawtooth", 0.12, -40);
  }

  // ───────────────────────── World ─────────────────────────

  pickup(): void {
    const o = this.out(null, 1);
    if (!o) return;
    this.burst(o, 0.06, 0.2, "bandpass", 900, 2);
    this.tone(o, 660, 0.09, "sine", 0.08, 120, 0.04);
    this.tone(o, 880, 0.12, "sine", 0.06, 80, 0.1);
  }

  build(at?: V3): void {
    const o = this.out(at ?? null, 1, { ref: 4 });
    if (!o) return;
    this.burst(o, 0.09, 0.45, "lowpass", 700, 1);
    this.tone(o, 140, 0.12, "sine", 0.3, -50);
    this.burst(o, 0.05, 0.25, "bandpass", 1600, 3, 0.11);
  }

  thud(pan: number, vol: number, at?: V3, occluded = false): void {
    const o = this.out(at ?? null, 1, { pan, occluded, ref: 4 });
    if (!o) return;
    this.burst(o, 0.14, 0.45 * vol, "lowpass", 420, 1);
    this.tone(o, 90, 0.16, "sine", 0.3 * vol, -40);
    if (Math.random() < 0.5) this.burst(o, 0.06, 0.2 * vol, "bandpass", 1400, 3, 0.03);
  }

  crash(pan = 0, at?: V3): void {
    const o = this.out(at ?? null, 1.2, { pan, ref: 6 });
    if (!o) return;
    this.burst(o, 0.9, 0.6, "lowpass", 900, 0.8, 0, 200);
    this.tone(o, 60, 0.6, "sine", 0.4, -25);
    for (let i = 0; i < 5; i++) this.burst(o, 0.06, 0.25, "bandpass", 1200 + Math.random() * 1500, 3, 0.05 + i * 0.07);
  }

  /** Zombie vocalisation through vowel formants. `kind` shapes the voice. */
  growl(pan: number, vol: number, at?: V3, kind = "walker", occluded = false): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const o = this.out(at ?? null, vol, { pan, occluded, ref: 3 });
    if (!o) return;
    const t0 = ctx.currentTime;
    const brute = kind === "brute";
    const scream = kind === "screamer";
    const dur = scream ? 1.6 : brute ? 1.3 : 0.7 + Math.random() * 0.8;
    const base = scream ? 380 + Math.random() * 120 : brute ? 55 : kind === "runner" ? 140 : 85 + Math.random() * 40;
    const src = ctx.createOscillator();
    src.type = "sawtooth";
    src.frequency.setValueAtTime(base, t0);
    src.frequency.linearRampToValueAtTime(base * (scream ? 1.4 : 0.8 + Math.random() * 0.3), t0 + dur);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5 + Math.random() * 6;
    const lfoG = ctx.createGain();
    lfoG.gain.value = base * 0.06;
    lfo.connect(lfoG);
    lfoG.connect(src.frequency);
    const nz = ctx.createBufferSource();
    nz.buffer = this.noise;
    const nzG = ctx.createGain();
    nzG.gain.value = scream ? 0.5 : 0.35;
    nz.connect(nzG);
    const mix = ctx.createGain();
    src.connect(mix);
    nzG.connect(mix);
    // Formants: "uh" sliding to "ah".
    const f1 = ctx.createBiquadFilter();
    f1.type = "bandpass";
    f1.Q.value = 6;
    f1.frequency.setValueAtTime(scream ? 900 : 450, t0);
    f1.frequency.linearRampToValueAtTime(scream ? 1200 : 700, t0 + dur * 0.6);
    const f2 = ctx.createBiquadFilter();
    f2.type = "bandpass";
    f2.Q.value = 8;
    f2.frequency.setValueAtTime(scream ? 2400 : 1000, t0);
    f2.frequency.linearRampToValueAtTime(scream ? 2900 : 1250, t0 + dur * 0.6);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(scream ? 0.7 : 0.45, t0 + 0.08);
    env.gain.setValueAtTime(scream ? 0.6 : 0.35, t0 + dur * 0.7);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    mix.connect(f1);
    mix.connect(f2);
    f1.connect(env);
    f2.connect(env);
    env.connect(o);
    src.start(t0);
    lfo.start(t0);
    nz.start(t0, Math.random());
    src.stop(t0 + dur + 0.1);
    lfo.stop(t0 + dur + 0.1);
    nz.stop(t0 + dur + 0.1);
    if (this.onCaption && Math.abs(pan) > 0.15 && (scream || vol > 0.5)) this.onCaption(scream ? "Screamer" : brute ? "Brute growl" : "Growl", pan);
  }

  spit(pan: number, at?: V3): void {
    const o = this.out(at ?? null, 1, { pan });
    if (!o) return;
    this.burst(o, 0.25, 0.4, "bandpass", 1400, 2, 0, 600);
  }

  splash(at?: V3): void {
    const o = this.out(at ?? null, 0.6);
    if (!o) return;
    this.burst(o, 0.3, 0.3, "bandpass", 1800, 1, 0, 500);
  }

  thunder(dist: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.amb) return;
    const delay = Math.min(6, dist / 343);
    const g = ctx.createGain();
    g.gain.value = Math.max(0.25, 1.1 - dist / 2500);
    g.connect(this.amb);
    this.burst(g, 3.5, 0.9, "lowpass", 380, 0.7, delay, 90, true);
    this.burst(g, 0.6, 0.35, "lowpass", 1400, 0.7, delay);
    for (let i = 0; i < 4; i++) this.burst(g, 0.4, 0.3, "lowpass", 600, 1, delay + 0.2 + Math.random() * 1.5, 200);
    if (this.onCaption) this.onCaption("Thunder", 0);
  }

  // ───────────────────────── UI & cues ─────────────────────────

  ui(): void {
    const o = this.out(null, 1, { verb: 0 });
    if (!o) return;
    this.tone(o, 900, 0.035, "sine", 0.05);
  }

  event(): void {
    const o = this.out(null, 1);
    if (!o) return;
    this.tone(o, NOTE(64), 0.6, "triangle", 0.1, 0, 0, 0.05);
    this.tone(o, NOTE(67), 0.8, "triangle", 0.08, 0, 0.15, 0.05);
  }

  horn(): void {
    const o = this.out(null, 1, { verb: 0.8 });
    if (!o) return;
    for (const [f, d] of [
      [NOTE(40), 0],
      [NOTE(47), 0.04],
      [NOTE(52), 0.08],
    ] as [number, number][]) {
      this.tone(o, f, 2.6, "sawtooth", 0.07, -f * 0.03, d, 0.35);
    }
    if (this.onCaption) this.onCaption("A horn sounds", 0);
  }

  objective(): void {
    const o = this.out(null, 1);
    if (!o) return;
    [72, 76, 79].forEach((n, i) => this.tone(o, NOTE(n), 0.35, "triangle", 0.09, 0, i * 0.11, 0.01));
  }

  dawn(): void {
    const o = this.out(null, 1, { verb: 0.6 });
    if (!o) return;
    [64, 67, 71, 76].forEach((n, i) => this.tone(o, NOTE(n), 1.6, "sine", 0.06, 0, i * 0.22, 0.2));
  }

  victory(): void {
    const o = this.out(null, 1, { verb: 0.7 });
    if (!o) return;
    [60, 64, 67, 72, 76].forEach((n, i) => this.tone(o, NOTE(n), 2.2, "triangle", 0.08, 0, i * 0.2, 0.05));
  }

  death(): void {
    const o = this.out(null, 1, { verb: 0.9 });
    if (!o) return;
    this.tone(o, NOTE(45), 3, "sawtooth", 0.06, -40, 0, 0.2);
    this.tone(o, NOTE(48), 3, "sawtooth", 0.05, -40, 0.1, 0.2);
    this.burst(o, 2.5, 0.2, "lowpass", 300, 0.7, 0, 80, true);
  }

  // ───────────────────────── Footsteps ─────────────────────────

  footsteps(dt: number, moving: boolean, sprint: boolean, surface: Surface = "grass"): void {
    if (!moving) {
      this.stepT = 0;
      return;
    }
    this.stepT -= dt;
    if (this.stepT > 0 || !this.ctx) return;
    this.stepT = sprint ? 0.29 : 0.43;
    const o = this.out(null, sprint ? 1.2 : 0.8, { verb: this.outdoorVerb * 0.3 });
    if (!o) return;
    const v = 0.85 + Math.random() * 0.3;
    if (surface === "road") {
      this.burst(o, 0.035, 0.22 * v, "bandpass", 2200 * v, 2.5);
      this.burst(o, 0.06, 0.14 * v, "lowpass", 600, 1);
    } else if (surface === "wood") {
      this.tone(o, 160 * v, 0.07, "sine", 0.22, -40);
      this.burst(o, 0.05, 0.12 * v, "bandpass", 900, 2);
    } else if (surface === "water") {
      this.burst(o, 0.22, 0.25 * v, "bandpass", 1500 * v, 1.2, 0, 500);
    } else if (surface === "dirt") {
      this.burst(o, 0.08, 0.18 * v, "bandpass", 900 * v, 1.2);
    } else {
      this.burst(o, 0.09, 0.12 * v, "bandpass", 1300 * v, 0.8, 0, 600);
      this.burst(o, 0.05, 0.06 * v, "highpass", 3000, 0.5, 0.02);
    }
  }

  /** speed 0..1, 0 mutes */
  setEngine(speed: number): void {
    if (!this.engineOsc || !this.engineG || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.engineG.gain.setTargetAtTime(speed > 0 ? 0.05 + speed * 0.07 : 0, t, 0.08);
    this.engineOsc.frequency.setTargetAtTime(36 + speed * 75, t, 0.1);
  }

  // ───────────────────────── Ambience ─────────────────────────

  private loop(buf: AudioBuffer, type: BiquadFilterType, freq: number, q: number): { src: AudioBufferSourceNode; filt: BiquadFilterNode; gain: GainNode } {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = type;
    filt.frequency.value = freq;
    filt.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filt);
    filt.connect(gain);
    gain.connect(this.amb!);
    src.start();
    return { src, filt, gain };
  }

  private startAmbience(): void {
    const ctx = this.ctx!;
    this.wind = this.loop(this.pink!, "lowpass", 500, 0.7);
    this.rain = this.loop(this.noise!, "bandpass", 3500, 0.5);
    // Hearth crackle bed, positioned at the fire.
    const pn = ctx.createPanner();
    pn.panningModel = "HRTF";
    pn.distanceModel = "inverse";
    pn.refDistance = 2;
    pn.rolloffFactor = 1.4;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(pn);
    pn.connect(this.amb!);
    const bed = ctx.createBufferSource();
    bed.buffer = this.pink;
    bed.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 420;
    bed.connect(lp);
    lp.connect(gain);
    bed.start();
    this.fire = { gain, panner: pn };
  }

  setFire(pos: V3 | null, level: number): void {
    this.fireLevel = pos ? level : 0;
    if (!this.fire || !this.ctx || !pos) return;
    const pn = this.fire.panner;
    if (pn.positionX) {
      pn.positionX.value = pos.x;
      pn.positionY.value = pos.y;
      pn.positionZ.value = pos.z;
    }
    this.fire.gain.gain.setTargetAtTime(0.35 * level, this.ctx.currentTime, 0.3);
  }

  setNight(n: boolean): void {
    this.night = n;
  }

  setWeather(w: number, windStrength: number): void {
    this.weather = w;
    if (!this.ctx || !this.wind || !this.rain) return;
    const t = this.ctx.currentTime;
    this.wind.gain.gain.setTargetAtTime(0.1 + windStrength * 0.22, t, 1.5);
    this.rain.gain.gain.setTargetAtTime(w === 2 ? 0.32 : w === 1 ? 0.18 : 0, t, 2);
  }

  /** Per-frame: ambience modulation, wildlife, fire crackle, music. */
  tick(dt: number, threat: number, tension: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.amb) return;
    const t = ctx.currentTime;
    if (this.wind) this.wind.filt.frequency.setTargetAtTime(380 + Math.sin(t * 0.13) * 160 + Math.sin(t * 0.41) * 80 + (this.weather === 2 ? 300 : 0), t, 0.5);
    // Birds by day, crickets by night (quieter in rain).
    const quiet = this.weather > 0 ? 0.3 : 1;
    if (!this.night) {
      this.birdT -= dt;
      if (this.birdT <= 0) {
        this.birdT = 1.5 + Math.random() * 5;
        if (Math.random() < quiet) this.bird();
      }
    } else {
      this.cricketT -= dt;
      if (this.cricketT <= 0) {
        this.cricketT = 0.25 + Math.random() * 0.6;
        if (Math.random() < quiet) this.cricket();
      }
    }
    // Crackle pops near the fire.
    if (this.fireLevel > 0.05) {
      this.crackleT -= dt;
      if (this.crackleT <= 0 && this.fire) {
        this.crackleT = 0.04 + Math.random() * 0.3;
        const g = ctx.createGain();
        g.gain.value = 0.25 * this.fireLevel;
        g.connect(this.fire.gain);
        this.burst(g, 0.012 + Math.random() * 0.02, 0.6 + Math.random(), "highpass", 1800 + Math.random() * 3000, 0.7);
        setTimeout(() => g.disconnect(), 400);
      }
    }
    this.threat += (threat - this.threat) * Math.min(1, dt * (threat > this.threat ? 2 : 0.25));
    this.tension += (tension - this.tension) * Math.min(1, dt * 0.5);
    this.tickMusic(dt);
  }

  private bird(): void {
    const ctx = this.ctx!;
    const g = ctx.createGain();
    const p = ctx.createStereoPanner();
    p.pan.value = Math.random() * 2 - 1;
    g.gain.value = 0.025 + Math.random() * 0.03;
    g.connect(p);
    p.connect(this.amb!);
    const base = 2600 + Math.random() * 1800;
    const n = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < n; i++) {
      const t0 = ctx.currentTime + i * (0.09 + Math.random() * 0.06);
      const o = ctx.createOscillator();
      const e = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(base * (1 + Math.random() * 0.2), t0);
      o.frequency.exponentialRampToValueAtTime(base * (0.7 + Math.random() * 0.6), t0 + 0.07);
      e.gain.setValueAtTime(0.0001, t0);
      e.gain.linearRampToValueAtTime(1, t0 + 0.01);
      e.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.08);
      o.connect(e);
      e.connect(g);
      o.start(t0);
      o.stop(t0 + 0.1);
    }
    setTimeout(() => p.disconnect(), 2000);
  }

  private cricket(): void {
    const ctx = this.ctx!;
    const g = ctx.createGain();
    const p = ctx.createStereoPanner();
    p.pan.value = Math.random() * 2 - 1;
    g.gain.value = 0.008 + Math.random() * 0.01;
    g.connect(p);
    p.connect(this.amb!);
    const f = 4200 + Math.random() * 900;
    for (let i = 0; i < 3; i++) {
      const t0 = ctx.currentTime + i * 0.045;
      const o = ctx.createOscillator();
      const e = ctx.createGain();
      o.frequency.value = f;
      e.gain.setValueAtTime(0.0001, t0);
      e.gain.linearRampToValueAtTime(1, t0 + 0.006);
      e.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.03);
      o.connect(e);
      e.connect(g);
      o.start(t0);
      o.stop(t0 + 0.04);
    }
    setTimeout(() => p.disconnect(), 800);
  }

  // ───────────────────────── Music ─────────────────────────

  private startMusic(): void {
    const ctx = this.ctx!;
    const mk = () => {
      const g = ctx.createGain();
      g.gain.value = 0;
      g.connect(this.music!);
      const s = ctx.createGain();
      s.gain.value = 0.5;
      g.connect(s);
      s.connect(this.verbIn!);
      return g;
    };
    this.musicNodes = { pad: mk(), pulse: mk(), drums: mk() };
    this.nextBar = ctx.currentTime + 0.5;
  }

  private tickMusic(dt: number): void {
    const ctx = this.ctx;
    const m = this.musicNodes;
    if (!ctx || !m) return;
    this.musicT += dt;
    const t = ctx.currentTime;
    // Layer levels follow the game state.
    const calm = 1 - Math.min(1, this.threat * 1.4);
    m.pad.gain.setTargetAtTime(0.5 * (0.35 + calm * 0.65), t, 1.5);
    m.pulse.gain.setTargetAtTime(Math.min(1, this.tension + this.threat * 0.6) * 0.55, t, 1.2);
    m.drums.gain.setTargetAtTime(Math.min(1, this.threat) * 0.7, t, 0.8);
    // Schedule a bar ahead.
    const barLen = 60 / 84 * 4;
    while (this.nextBar < t + 0.6) {
      this.scheduleBar(this.nextBar, barLen);
      this.nextBar += barLen;
      this.bar++;
    }
  }

  private scheduleBar(t0: number, len: number): void {
    const ctx = this.ctx!;
    const m = this.musicNodes!;
    const chord = PROG[Math.floor(this.bar / 2) % PROG.length]!;
    const minorShift = this.night ? -2 : 0;
    // Pad: slow detuned triangles through a soft filter, re-voiced every two bars.
    if (this.bar % 2 === 0) {
      for (const n of chord) {
        for (const det of [-5, 5]) {
          const o = ctx.createOscillator();
          o.type = "triangle";
          o.frequency.value = NOTE(n + minorShift - 12);
          o.detune.value = det;
          const f = ctx.createBiquadFilter();
          f.type = "lowpass";
          f.frequency.value = this.night ? 700 : 1100;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(0.06, t0 + len * 0.6);
          g.gain.linearRampToValueAtTime(0.0001, t0 + len * 2.1);
          o.connect(f);
          f.connect(g);
          g.connect(m.pad);
          o.start(t0);
          o.stop(t0 + len * 2.2);
        }
      }
    }
    // Pulse: low root eighths with a closing filter.
    const root = NOTE(chord[0]! + minorShift - 24);
    for (let i = 0; i < 8; i++) {
      const tt = t0 + (i * len) / 8;
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = root;
      const f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.setValueAtTime(900, tt);
      f.frequency.exponentialRampToValueAtTime(140, tt + len / 8);
      const g = ctx.createGain();
      g.gain.setValueAtTime(i % 2 === 0 ? 0.09 : 0.05, tt);
      g.gain.exponentialRampToValueAtTime(0.0001, tt + len / 8);
      o.connect(f);
      f.connect(g);
      g.connect(m.pulse);
      o.start(tt);
      o.stop(tt + len / 8 + 0.02);
    }
    // Drums: toms and a ticking hat.
    const hits = [0, 0.375, 0.5, 0.75, 0.875];
    hits.forEach((h, i) => {
      const tt = t0 + h * len;
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(i === 0 || i === 2 ? 95 : 140, tt);
      o.frequency.exponentialRampToValueAtTime(45, tt + 0.25);
      const g = ctx.createGain();
      g.gain.setValueAtTime(i === 0 ? 0.5 : 0.3, tt);
      g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.3);
      o.connect(g);
      g.connect(m.drums);
      o.start(tt);
      o.stop(tt + 0.32);
    });
    for (let i = 0; i < 8; i++) {
      const tt = t0 + (i * len) / 8;
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      const f = ctx.createBiquadFilter();
      f.type = "highpass";
      f.frequency.value = 7000;
      const g = ctx.createGain();
      g.gain.setValueAtTime(i % 2 ? 0.03 : 0.05, tt);
      g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.04);
      src.connect(f);
      f.connect(g);
      g.connect(m.drums);
      src.start(tt, Math.random());
      src.stop(tt + 0.05);
    }
  }

  dispose(): void {
    void this.ctx?.close();
    this.ctx = null;
    this.unlocked = false;
  }
}

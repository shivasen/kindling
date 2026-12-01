import * as THREE from "three";
import {
  BROADCAST_LEN,
  BUILDINGS,
  CELL,
  DAY_LEN,
  DIFFICULTY,
  DUSK,
  EVENTS,
  HEARTH_POS,
  HOME_RADIUS,
  LOCATIONS,
  MAP,
  MAX_BUILDS,
  MAX_ZOMBIES,
  NIGHT_END,
  NIGHT_START,
  OBJECTIVES,
  PLAYER_R,
  RECIPES,
  SPRINT,
  START_RES,
  UPGRADES,
  WALK,
  WEAPONS,
  ZDEFS,
  mulberry32,
  type Aabb,
  type BuildId,
  type Difficulty,
  type EventId,
  type Phase,
  type ResourceId,
  type Upgrade,
  type WeaponId,
  type ZombieKind,
} from "./config";
import {
  cmdQueue,
  clearSave,
  emptyStats,
  mapCanvases,
  patchHud,
  readSave,
  saveSettings,
  useGameStore,
  writeSave,
  type ConsumeKind,
  type HudState,
  type Settings,
  type Stats,
  type Toast,
} from "./store";
import { GameAudio } from "./audio";
import { Input, pollGamepad, type PadState } from "./input";
import { buildWorld, nearestPlace, resolveCircle, type LootSpot, type World } from "./world";
import {
  Character,
  disposeGroup,
  faceYaw,
  makeBuilding,
  makeVehicle,
  makeZombie,
  type Structure,
  type Survivor,
  type Zombie,
} from "./actors";
import {
  addRes,
  canAfford,
  costText,
  gainText,
  lootTable,
  makeSurvivor,
  pay,
  pickEvent,
  storeCap,
  structMaxHp,
  tickColony,
  type Cost,
} from "./sim";
import { drawMap, type MapData } from "./map";
import { installAtmosphere } from "./gfx/atmosphere";
import { PostFX } from "./gfx/post";
import { SkySystem } from "./gfx/sky";
import { SHADOW_RANGE, SHADOW_SIZE } from "./gfx/quality";
import { TexGen } from "./gfx/texgen";
import { Terrain, WATER_LEVEL } from "./gfx/terrain";
import { initMats, matVC } from "./mats";
import { Particles, type Emitter } from "./gfx/particles";
import { atmo } from "./gfx/atmosphere";
import { rayAabb } from "./world";
import { FlowField } from "./ai/nav";
import { Rain } from "./gfx/weather";
import { prefetchBodies, setBodyDetail, setLodCenter, setLodDistance } from "./anim/rig";
import { roadDist } from "./gfx/terrain";

installAtmosphere();

const FIXED = 1 / 60;
const PITCH_MIN = 0.0;
const PITCH_MAX = 1.15;
const WEAPON_ORDER: WeaponId[] = ["knife", "pistol", "shotgun", "rifle"];
const CROSSHAIR_NDC = new THREE.Vector2(0, 0.08);

type Probe = {
  getYaw: () => number;
  getSpeed: () => number;
  getPitch: () => number;
  getPosition: () => { x: number; y: number; z: number };
  setKeys?: (codes: string[]) => void;
  /** Advance the simulation synchronously (QA only; works in background tabs). */
  step?: (seconds: number) => void;
  debug?: () => Record<string, unknown>;
  cmd?: (c: (typeof cmdQueue)[number]) => void;
};
declare global {
  interface Window {
    __controlsTest?: Probe;
  }
}

type Vehicle = {
  kind: "truck" | "sedan";
  mesh: THREE.Group;
  hp: number;
};

type SurvivorAnim = { rig: Character; vx: number; vz: number; work: boolean; aimT: number };

type Spit = { mesh: THREE.Mesh; vx: number; vy: number; vz: number; live: boolean; dmg: number };
type Interact = { label: string; key: string; run: () => void } | null;

type SaveV3 = {
  version: 3;
  seed: number;
  difficulty: Difficulty;
  day: number;
  tod: number;
  weather: number;
  res: Record<ResourceId, number>;
  player: {
    x: number;
    z: number;
    health: number;
    hunger: number;
    thirst: number;
    weapon: WeaponId;
    owned: WeaponId[];
    mag: Record<WeaponId, number>;
  };
  builds: { kind: BuildId; x: number; z: number; yaw: number; hp: number; grow: number }[];
  survivors: Omit<Survivor, "group">[];
  takenStatic: boolean[];
  specials: { x: number; z: number; label: string; special: "drop" | "cache" }[];
  vehicles: { x: number; z: number; yaw: number; hp: number }[];
  objIndex: number;
  stats: Stats;
  upgrades: Upgrade[];
  broadcast: { active: boolean; progress: number };
  radioMarked: boolean;
  nellId: number;
  nextId: number;
  savedAt: number;
};

export class Game {
  private renderer: THREE.WebGLRenderer;
  private post: PostFX;
  private skySys: SkySystem;
  private sun: THREE.DirectionalLight;
  private hemi: THREE.HemisphereLight;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private input = new Input();
  private audio = new GameAudio();
  private world!: World;
  private texgen!: TexGen;
  private terrain!: Terrain;
  private lightPool: THREE.PointLight[] = [];
  private lightPoolT = 0;
  private pushV = new THREE.Vector3();
  private staticLootCount = 0;
  private canvas: HTMLCanvasElement;
  private acc = 0;
  private last = 0;
  private running = false;
  private disposed = false;
  private booted = false;
  private phase: Phase = "title";
  private pre: Phase = "playing";
  private rng!: () => number;
  private seed = 1;
  private difficulty: Difficulty = "survivor";
  private settings: Settings;

  // Player
  private player!: THREE.Group;
  private px = 2;
  private py = 0;
  private pz = 7;
  private vy = 0;
  private bodyYaw = 0;
  private camYaw = 0;
  private camPitch = 0.32;
  private grounded = true;
  private stamina = 100;
  private health = 100;
  private hunger = 85;
  private thirst = 85;
  private speed = 0;
  private bob = 0;
  private invuln = 0;
  private medCool = 0;
  private warnedHunger = false;
  private warnedThirst = false;
  private knockX = 0;
  private knockZ = 0;

  // Vehicles
  private vehicles: Vehicle[] = [];
  private driving: Vehicle | null = null;
  private driveYaw = 0;
  private driveSpd = 0;

  // Weapons
  private weapon: WeaponId = "pistol";
  private mag: Record<WeaponId, number> = { knife: 0, pistol: 12, shotgun: 6, rifle: 24 };
  private owned: WeaponId[] = ["knife", "pistol"];
  private cool = 0;
  private reloadT = 0;
  private recoil = 0;
  private ads = false;
  private lastWep: WeaponId = "pistol";

  // Settlement
  private res: Record<ResourceId, number> = { ...START_RES };
  private zombies: Zombie[] = [];
  private survivors: Survivor[] = [];
  private builds: Structure[] = [];
  private hearth: Structure | null = null;
  private upgrades = new Set<Upgrade>();
  private power = 0;
  private nextId = 1;
  private nellId = -1;
  private objIndex = 0;
  private stats: Stats = { ...emptyStats };
  private radioMarked = false;
  private broadcastActive = false;
  private broadcastProgress = 0;
  private recruitTimer = 0;

  // Build mode
  private ghost!: THREE.Group;
  private ghostKind: BuildId | null = null;
  private buildId: BuildId | null = null;
  private buildYaw = 0;
  private buildValid = false;
  private buildReason = "";
  private buildBlock = "";
  private ghostX = 0;
  private ghostZ = 0;
  private homeRing!: THREE.Mesh;
  private matOk = new THREE.MeshBasicMaterial({ color: 0x9ccf6a, transparent: true, opacity: 0.45, depthWrite: false });
  private matBad = new THREE.MeshBasicMaterial({ color: 0xd8573c, transparent: true, opacity: 0.45, depthWrite: false });

  // Time and threat
  private day = 1;
  private tod = 0.25;
  private weather = 0;
  private raidActive = false;
  private raidQueue: { kind: ZombieKind; x: number; z: number }[] = [];
  private raidSpawnT = 0;
  private raidWarn = "";
  private raidBonus = 1;
  private broadcastPackT = 60;
  private lostThisNight = false;

  // Feedback
  private toasts: Toast[] = [];
  private toastExp = new Map<number, number>();
  private toastId = 1;
  private banner = "";
  private bannerSub = "";
  private bannerT = 0;
  private interact: Interact = null;
  private eventId: EventId | "" = "";
  private lastEvent = "";
  private eventAcc = 95;
  private hudAcc = 0;
  private simAcc = 0;
  private spawnAcc = 3;
  private hitT = 0;
  private killT = 0;
  private dmgDir = 0;
  private dmgT = 0;
  private deathReason = "";
  private shake = 0;
  private flashT = 0;
  private titleT = 0;
  private time = 0;

  // Scratch
  private camPos = new THREE.Vector3();
  private lookAt = new THREE.Vector3();
  private fwd = new THREE.Vector3();
  private right = new THREE.Vector3();
  private tmp = new THREE.Vector3();
  private tmp2 = new THREE.Vector3();
  private ray = new THREE.Raycaster();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private qbuf: Aabb[] = [];
  private col = { x: 0, z: 0, hit: null as Structure | null, blocked: false };

  // FX
  private muzLight!: THREE.PointLight;
  private playerRig!: Character;
  private pvx = 0;
  private pvz = 0;
  private sprinting = false;
  private kickT = 0;
  private meleeT = -1;
  private aimHoldT = 0;
  private lastHitX = 0;
  private lastHitZ = 0;
  private animFrame = 0;
  private muzzleV = new THREE.Vector3();
  private groundFn = (x: number, z: number) => this.terrain.heightAt(x, z);
  private fireLight!: THREE.PointLight;
  private spits: Spit[] = [];
  private fx!: Particles;
  private worldEmitters: Emitter[] = [];
  private buildEmitters = new Map<Structure, Emitter[]>();
  private stepDustT = 0;
  private walkVX = 0;
  private walkVZ = 0;
  private hitStop = 0;
  private photo = false;
  private photoYaw = 0;
  private photoPitch = 0.25;
  private photoDist = 4;
  private photoSaveReq = false;
  private flow = new FlowField();
  private rain!: Rain;
  private flowDirty = true;
  private flowT = 0;
  private flowV = { x: 0, z: 0 };
  private recoilPitch = 0;
  private camCol = 99;
  private deathCamA = 0;
  private letterboxT = 0;
  private letterboxK = 0;
  private lightningT = 8;
  private captionT = 0;
  private captionText = "";
  private perfT = 0;
  private threatK = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.settings = useGameStore.getState().settings;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: "high-performance",
      alpha: false,
      stencil: false,
      depth: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.camera = new THREE.PerspectiveCamera(this.settings.fov, 1, 0.15, 1600);
    this.scene.add(this.camera);

    // Celestial light: the sun by day, the moon by night (driven by SkySystem).
    this.sun = new THREE.DirectionalLight(0xfff0d0, 3);
    this.sun.castShadow = true;
    const sc = this.sun.shadow.camera;
    sc.near = 1;
    sc.far = 200;
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 0.035;
    this.sun.shadow.radius = 2.2;
    this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xc8d8f0, 0x4a4030, 0.4);
    this.scene.add(this.hemi);
    this.scene.fog = new THREE.Fog(0x8aa0a8, 150, 430);

    this.seed = (Math.random() * 1e9) | 0;
    this.rng = mulberry32(this.seed);
    this.skySys = new SkySystem(this.renderer, this.sun, this.hemi, this.scene);
    this.post = new PostFX(this.renderer, this.settings.gfx);
  }

  /**
   * Heavy start-up work, split into stages that yield to the browser so the loading screen
   * can show progress: textures, terrain, the valley, characters, then shader compilation.
   */
  async boot(progress: (p: number, label: string) => void = () => {}): Promise<void> {
    const pause = async () => {
      await new Promise<void>((r) => setTimeout(r, 0));
      if (this.disposed) throw new Error("boot cancelled");
    };
    progress(0.04, "Mixing paint");
    // Characters are sculpted in a worker while textures, terrain and the world are built.
    const preset = this.settings.gfx.preset;
    setBodyDetail(preset === "low" ? null : preset === "medium" ? 1.5 : preset === "high" ? 1.15 : 1);
    const bodies = prefetchBodies();
    await pause();
    this.texgen = new TexGen(this.renderer, this.settings.gfx.texRes);
    initMats(this.texgen);
    progress(0.28, "Raising the hills");
    await pause();
    this.terrain = new Terrain(this.texgen);
    // The valley floor only receives shadows: casting it would redraw ~190k triangles per shadow pass.
    this.terrain.mesh.castShadow = false;
    this.scene.add(this.terrain.mesh);
    progress(0.48, "Building the valley");
    await pause();
    this.world = buildWorld(this.scene, this.seed, this.worldCtx());
    // Pooled lights stay visible and idle at zero intensity. Hiding one changes the scene's
    // light count, and three.js recompiles every lit shader for each new count.
    for (let i = 0; i < 4; i++) {
      const pl = new THREE.PointLight(0xffc27a, 0, 18, 1.8);
      this.scene.add(pl);
      this.lightPool.push(pl);
    }
    this.staticLootCount = this.world.loots.length;

    progress(0.68, "Waking the dead");
    await Promise.race([bodies, new Promise<void>((r) => setTimeout(r, 20000))]);
    await pause();
    this.playerRig = new Character("player", { skin: 0xc49c84, top: 0x5e6e4a, bottom: 0x3e4a62, hair: 0x2a2018, seed: 7 });
    this.playerRig.setWeapon("pistol");
    this.player = this.playerRig.root;
    this.scene.add(this.player);
    this.muzLight = new THREE.PointLight(0xffc48a, 0, 9, 2);
    this.scene.add(this.muzLight);
    this.fireLight = new THREE.PointLight(0xff9a40, 9, 26, 1.6);
    this.fireLight.position.set(HEARTH_POS.x, this.groundY(HEARTH_POS.x, HEARTH_POS.z) + 1.3, HEARTH_POS.z);
    this.fireLight.shadow.mapSize.set(512, 512);
    this.fireLight.shadow.bias = -0.002;
    this.fireLight.shadow.camera.near = 0.3;
    this.fireLight.shadow.camera.far = 26;
    this.scene.add(this.fireLight);

    this.fx = new Particles(this.groundFn);
    this.scene.add(this.fx.group);
    this.rain = new Rain(this.terrain, 8000);
    this.scene.add(this.rain.mesh);
    this.spawnWorldEmitters();
    const spitGeo = new THREE.SphereGeometry(0.13, 10, 8);
    const spitMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.7, 1.6, 0.25), toneMapped: false });
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(spitGeo, spitMat);
      m.visible = false;
      this.scene.add(m);
      this.spits.push({ mesh: m, vx: 0, vy: 0, vz: 0, live: false, dmg: 0 });
    }

    this.ghost = new THREE.Group();
    this.scene.add(this.ghost);
    const ring = new THREE.RingGeometry(HOME_RADIUS - 0.4, HOME_RADIUS, 96);
    ring.rotateX(-Math.PI / 2);
    this.homeRing = new THREE.Mesh(
      ring,
      new THREE.MeshBasicMaterial({ color: 0xc9a36a, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    this.homeRing.position.set(HEARTH_POS.x, this.groundY(HEARTH_POS.x, HEARTH_POS.z) + 0.15, HEARTH_POS.z);
    this.homeRing.visible = false;
    this.scene.add(this.homeRing);

    this.makeVehicles();
    this.setupBase(true);

    this.audio.onCaption = (text, pan) => {
      if (!this.settings.captions) return;
      this.captionText = `${pan < -0.2 ? "◀  " : ""}${text}${pan > 0.2 ? "  ▶" : ""}`;
      this.captionT = 2.6;
    };
    this.input.attach(this.canvas);
    this.applySettings(this.settings);
    this.fit();
    window.addEventListener("resize", this.onResize);
    // One of each zombie type waits in the pool so its shaders compile now rather than on
    // the first spawn. Their materials are cached, so the programs outlive these bodies.
    for (const kind of Object.keys(ZDEFS) as ZombieKind[]) {
      const z = makeZombie(kind);
      this.scene.add(z.group);
      this.zombies.push(z);
    }
    progress(0.84, "Compiling shaders");
    await pause();
    try {
      // Programs depend on the target they draw into, and the world draws into the HDR target.
      this.renderer.setRenderTarget(this.post.sceneTarget);
      // Parallel compile where the GPU supports it; otherwise compile up front synchronously.
      if (this.renderer.extensions.has("KHR_parallel_shader_compile")) {
        await this.renderer.compileAsync(this.scene, this.camera);
        await this.renderer.compileAsync(this.skySys.scene, this.skySys.camera);
      } else {
        this.renderer.compile(this.scene, this.camera);
        this.renderer.compile(this.skySys.scene, this.skySys.camera);
      }
      this.renderer.setRenderTarget(null);
      this.post.compile();
    } catch {
      /* compiled lazily on first draw instead */
      this.renderer.setRenderTarget(null);
    }
    progress(1, "Ready");
    this.booted = true;
    if (import.meta.env.DEV) (window as unknown as { __game?: unknown }).__game = this;
    window.__controlsTest = {
      getYaw: () => (this.driving ? this.driveYaw : this.bodyYaw),
      getSpeed: () => this.speed,
      getPitch: () => this.camPitch,
      getPosition: () => ({ x: this.px, y: this.py, z: this.pz }),
      setKeys: (codes) => this.input.setKeys(codes),
      step: (sec) => {
        const n = Math.round(sec / FIXED);
        for (let i = 0; i < n; i++) {
          this.fixed(FIXED);
          this.input.clearEdges();
        }
        this.visuals(sec);
        this.syncHud();
      },
      cmd: (c) => cmdQueue.push(c),
      debug: () => ({
        eventId: this.eventId,
        kills: this.stats.kills,
        target: this.aimTarget()?.kind ?? null,
        phase: this.phase,
        day: this.day,
        tod: this.tod,
        health: this.health,
        hearth: this.hearth?.hp,
        zombies: this.liveCount(),
        raiders: this.liveCount(true),
        queue: this.raidQueue.length,
        builds: this.builds.length,
        survivors: this.survivors.map((s) => `${s.name}:${s.job}:${Math.round(s.hp)}${s.away ? ":away" : ""}`),
        res: { ...this.res },
        driving: !!this.driving,
        objIndex: this.objIndex,
        weapon: this.weapon,
        mag: this.mag[this.weapon],
        player: [Math.round(this.px), Math.round(this.pz)],
        zpos: this.zombies.filter((z) => z.alive).map((z) => `${z.kind[0]}${z.raid ? "R" : ""}@${Math.round(z.x)},${Math.round(z.z)}`),
        spos: this.survivors.map((s) => `${s.name}@${Math.round(s.x)},${Math.round(s.z)}`),
      }),
    };

  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.renderer.setAnimationLoop(this.frame);
    const save = readSave() as SaveV3 | null;
    patchHud({
      phase: "title",
      coarse: this.input.coarse,
      hasSave: !!save,
      saveDay: save?.day ?? 0,
      seed: this.seed,
    });
  }

  dispose(): void {
    this.disposed = true;
    this.running = false;
    this.renderer.setAnimationLoop(null);
    window.removeEventListener("resize", this.onResize);
    this.input.dispose();
    this.audio.dispose();
    if (!this.booted) {
      this.post.dispose();
      this.skySys.dispose();
      this.renderer.dispose();
      return;
    }
    this.world.dispose();
    this.fx.dispose();
    this.rain.dispose();
    this.terrain.dispose();
    this.texgen.dispose();
    this.post.dispose();
    this.skySys.dispose();
    this.renderer.dispose();
    delete window.__controlsTest;
  }

  private onResize = () => this.fit();
  private fit(): void {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.post?.setSize();
  }

  private applySettings(s: Settings): void {
    const g = s.gfx;
    this.settings = s;
    const lodDist: Record<string, number> = { low: 0, medium: 8, high: 12, ultra: 18, cinematic: 24 };
    setLodDistance(lodDist[g.preset] ?? 12);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, g.pixelCap));
    const tier = g.shadows;
    this.renderer.shadowMap.enabled = tier > 0 || g.fireShadows;
    this.sun.castShadow = tier > 0;
    if (tier > 0) {
      const size = SHADOW_SIZE[tier];
      const range = SHADOW_RANGE[tier];
      if (this.sun.shadow.mapSize.x !== size) {
        this.sun.shadow.map?.dispose();
        this.sun.shadow.map = null;
        this.sun.shadow.mapSize.set(size, size);
      }
      const cam = this.sun.shadow.camera;
      cam.left = cam.bottom = -range;
      cam.right = cam.top = range;
      cam.updateProjectionMatrix();
      this.sun.shadow.radius = tier >= 3 ? 2.6 : 2;
    }
    this.fireLight.castShadow = g.fireShadows;
    this.rain?.setCount([2500, 4500, 7000, 9000][g.foliage] ?? 6000);
    this.world?.foliage.setGrass(g.foliage);
    this.camera.fov = s.fov;
    this.camera.updateProjectionMatrix();
    this.audio.setVolume(s.volume, s.musicVolume);
    this.fit();
    this.post.configure(g);
  }

  // ───────────────────────────── Frame loop ─────────────────────────────

  private frame = (now: number): void => {
    if (this.disposed) return;
    // rAF timestamps can predate start() after a long synchronous boot: never let the clock run backwards.
    let dt = Math.max(0, Math.min((now - this.last) / 1000, 0.1));
    this.last = now;
    // Hit-stop: a few frames of slow time on a heavy kill.
    if (this.hitStop > 0) {
      this.hitStop -= dt;
      dt *= 0.12;
    }
    this.acc += dt;
    while (this.acc >= FIXED) {
      this.fixed(FIXED);
      this.input.clearEdges();
      this.acc -= FIXED;
    }
    this.visuals(this.photo ? 0 : dt);
    this.post.render(this.scene, this.camera, this.skySys, dt, this.time);
    if (this.photoSaveReq) {
      this.photoSaveReq = false;
      this.savePhoto();
    }
    this.syncHud();
    this.input.endFrame(dt);
  };

  private isActive(): boolean {
    return this.phase === "playing" || this.phase === "build";
  }

  private setPhase(p: Phase): void {
    if (p === this.phase) return;
    if (this.phase === "build") this.leaveBuild();
    this.phase = p;
    if (p === "playing") void this.input.requestLock();
    else this.input.exitLock();
    if (p !== "playing") this.ads = false;
  }

  private openPanel(p: Phase): void {
    if (this.isActive()) this.pre = this.phase;
    this.setPhase(p);
  }

  private closePanel(): void {
    const back = this.pre === "build" ? "build" : "playing";
    if (back === "build") this.enterBuild(this.buildId ?? "wall");
    else this.setPhase("playing");
  }

  private drain(): void {
    while (cmdQueue.length) {
      const c = cmdQueue.shift()!;
      switch (c.type) {
        case "start":
          this.audio.unlock();
          this.newGame(c.difficulty);
          break;
        case "continue":
          this.audio.unlock();
          this.loadGame();
          break;
        case "pause":
          if (this.isActive()) this.openPanel("paused");
          break;
        case "resume":
          if (this.phase === "paused") this.closePanel();
          else if (this.phase === "playing") void this.input.requestLock();
          break;
        case "quit":
          this.setPhase("title");
          this.refreshTitle();
          break;
        case "save":
          this.saveGame(true);
          break;
        case "open":
          if (c.panel === "build") {
            if (this.phase === "build") this.setPhase("playing");
            else if (this.isActive() && !this.driving) this.enterBuild(this.buildId ?? "wall");
          } else if (this.phase === c.panel) this.closePanel();
          else if (this.isActive() || this.phase === "settle" || this.phase === "map" || this.phase === "inventory") {
            if (this.isActive()) this.pre = this.phase;
            this.setPhase(c.panel);
          } else if (this.phase === "paused") {
            this.setPhase(c.panel);
          }
          break;
        case "closePanel":
          this.closePanel();
          break;
        case "buildPick":
          this.enterBuild(c.id);
          break;
        case "buildRotate":
          this.buildYaw = (this.buildYaw + Math.PI / 2) % (Math.PI * 2);
          break;
        case "buildDemolish":
          this.demolishAtGhost();
          break;
        case "buildPlace":
          this.placeGhost();
          break;
        case "job": {
          const s = this.survivors.find((x) => x.id === c.id);
          if (s && !s.recruitable) {
            if (c.job === "cook" && !this.has("kitchen")) {
              this.toast("A cook needs a kitchen", "bad");
              break;
            }
            s.job = c.job;
            s.prevJob = c.job;
            this.audio.ui();
          }
          break;
        }
        case "event":
          this.resolveEvent(c.choice);
          break;
        case "switch":
          this.switchWeapon(c.weapon);
          break;
        case "consume":
          this.consume(c.what);
          break;
        case "craft":
          this.craft(c.id);
          break;
        case "upgrade":
          this.buyUpgrade(c.id);
          break;
        case "settings":
          saveSettings(c.settings);
          this.applySettings(c.settings);
          patchHud({ settings: c.settings });
          break;
        case "touchMove":
          this.input.touchMX = c.x;
          this.input.touchMY = c.y;
          break;
        case "touchLook":
          this.input.lookX += c.dx * 1.6;
          this.input.lookY += c.dy * 1.6;
          break;
        case "touchFire":
          this.input.touchFire = c.down;
          if (c.down) this.input.fireClick = true;
          break;
        case "touchAim":
          this.input.touchAim = c.down;
          break;
        case "touchSprint":
          this.input.touchSprint = c.on;
          break;
        case "touchJump":
          this.input.jumpBuf = 0.14;
          break;
        case "touchReload":
          this.input.just.add("KeyR");
          break;
        case "touchInteract":
          this.input.just.add("KeyE");
          break;
        case "photo":
          if (this.photo || (this.phase === "playing" && !this.driving)) this.togglePhoto();
          break;
        case "photoSave":
          if (this.photo) this.photoSaveReq = true;
          break;
      }
    }
  }

  // ───────────────────────────── Setup ─────────────────────────────

  private makeVehicles(): void {
    for (const v of this.vehicles) disposeGroup(v.mesh);
    this.vehicles = [];
    for (const v of this.world.vehicles) {
      const g = makeVehicle(v.kind);
      g.rotation.y = v.yaw;
      this.seatVehicle(g, v.x, v.z, v.yaw);
      this.scene.add(g);
      this.vehicles.push({ kind: v.kind, mesh: g, hp: 100 });
    }
  }

  private rebuildWorld(seed: number): void {
    this.world.dispose();
    this.seed = seed;
    this.world = buildWorld(this.scene, seed, this.worldCtx());
    this.spawnWorldEmitters();
    this.staticLootCount = this.world.loots.length;
    this.applySettings(this.settings);
    this.makeVehicles();
  }

  private clearActors(): void {
    for (const z of this.zombies) disposeGroup(z.group);
    this.zombies = [];
    for (const s of this.survivors) disposeGroup(s.group);
    this.survivors = [];
    for (const b of this.builds) {
      disposeGroup(b.group);
      for (const e of this.buildEmitters.get(b) ?? []) this.fx.removeEmitter(e);
    }
    this.buildEmitters.clear();
    this.builds = [];
    this.fx.clear();
    this.hearth = null;
    for (const s of this.spits) {
      s.live = false;
      s.mesh.visible = false;
    }
    // Remove one-off crates and restock the rest.
    for (const l of [...this.world.loots]) {
      if (l.special) this.world.removeCrate(l);
    }
    for (const l of this.world.loots) {
      l.taken = false;
      l.mesh.visible = true;
    }
  }

  private resetState(diff: Difficulty): void {
    this.difficulty = diff;
    this.rng = mulberry32(this.seed ^ 0x5f3759df);
    this.clearActors();
    this.px = 2;
    this.py = 0;
    this.pz = 8;
    this.vy = 0;
    this.knockX = this.knockZ = 0;
    this.bodyYaw = 0;
    this.camYaw = 0;
    this.camPitch = 0.32;
    this.health = 100;
    this.stamina = 100;
    this.hunger = 85;
    this.thirst = 85;
    this.driving = null;
    this.driveSpd = 0;
    this.res = { ...START_RES };
    this.weapon = "pistol";
    this.owned = ["knife", "pistol"];
    this.mag = { knife: 0, pistol: 12, shotgun: 6, rifle: 24 };
    this.reloadT = 0;
    this.cool = 0;
    this.day = 1;
    this.tod = 0.25;
    this.weather = 0;
    this.raidActive = false;
    this.raidQueue = [];
    this.raidWarn = "";
    this.raidBonus = 1;
    this.upgrades = new Set();
    this.power = 0;
    this.objIndex = 0;
    this.stats = { ...emptyStats };
    this.radioMarked = false;
    this.broadcastActive = false;
    this.broadcastProgress = 0;
    this.eventAcc = 110;
    this.lastEvent = "";
    this.recruitTimer = 0;
    this.toasts = [];
    this.deathReason = "";
    this.nextId = 1;
    this.playerRig.revive();
    this.playerRig.setWeapon("pistol");
    this.lastHitX = this.px;
    this.lastHitZ = this.pz + 1;
    this.makeVehicles();
  }

  /** Builds the starting homestead. `preview` is the title-screen diorama. */
  private setupBase(preview: boolean): void {
    this.spawnBuild("hearth", HEARTH_POS.x, HEARTH_POS.z, 0, true);
    this.spawnBuild("bed", -3.3, -1.1, 0, true);
    this.spawnBuild("bed", 3.3, -1.1, 0, true);
    this.spawnBuild("farm", -8, 8, 0, true);
    const g1 = this.survivorRig(1, 0xd8b090, 0x6a7e92, 0x4a4a5a);
    const g2 = this.survivorRig(2, 0xa87a5a, 0x8e5e50, 0x3e4a62);
    const a = makeSurvivor(this.nextId++, this.rng, -4, 6, g1);
    const b = makeSurvivor(this.nextId++, this.rng, 5, 5, g2);
    Object.assign(a, { name: "Mara", role: "Farmer", farm: 8, combat: 3, build: 4, medical: 2, job: "farm", trait: "Careful" });
    Object.assign(b, { name: "Cal", role: "Guard", farm: 2, combat: 8, build: 5, medical: 2, job: "guard", trait: "Blunt" });
    this.survivors.push(a, b);
    const g3 = this.survivorRig(3, 0xc49a78, 0x7a8c5e, 0x5a5040);
    const c = makeSurvivor(this.nextId++, this.rng, -40, 84, g3, true, new Set(["Mara", "Cal"]));
    Object.assign(c, { name: "Nell", role: "Medic", medical: 9, job: "heal", trait: "Kind" });
    this.nellId = c.id;
    this.survivors.push(c);
    if (preview) {
      for (let i = 0; i < 4; i++) {
        const z = this.acquireZombie(i === 3 ? "runner" : "walker");
        if (!z) break;
        const a2 = 0.6 + i * 0.5;
        z.x = Math.cos(a2) * 26;
        z.z = Math.sin(a2) * 26;
        z.alive = true;
        z.group.visible = true;
        z.y = this.groundY(z.x, z.z);
        z.group.position.set(z.x, z.y, z.z);
      }
    }
  }

  private newGame(diff: Difficulty): void {
    this.resetState(diff);
    this.setupBase(false);
    clearSave();
    this.setPhase("playing");
    this.showBanner("Day 1", "The fire still takes", 4);
    this.toast("Scavenge, build, survive the night. The hearth must not go out.", "info");
    this.audio.dawn();
  }

  private refreshTitle(): void {
    const save = readSave() as SaveV3 | null;
    patchHud({ phase: "title", hasSave: !!save, saveDay: save?.day ?? 0 });
  }

  // ───────────────────────────── Save / load ─────────────────────────────

  private saveGame(manual: boolean): boolean {
    if (this.phase === "title" || this.phase === "dead" || this.phase === "won") return false;
    if (manual && this.raidActive) {
      this.toast("Not while the dead are at the fence", "bad");
      return false;
    }
    const blob: SaveV3 = {
      version: 3,
      seed: this.seed,
      difficulty: this.difficulty,
      day: this.day,
      tod: this.tod,
      weather: this.weather,
      res: { ...this.res },
      player: {
        x: this.px,
        z: this.pz,
        health: this.health,
        hunger: this.hunger,
        thirst: this.thirst,
        weapon: this.weapon,
        owned: [...this.owned],
        mag: { ...this.mag },
      },
      builds: this.builds.map((b) => ({ kind: b.kind, x: b.x, z: b.z, yaw: b.yaw, hp: b.hp, grow: b.grow })),
      survivors: this.survivors.map((s) => {
        const { group: _g, ...rest } = s;
        void _g;
        return rest;
      }),
      takenStatic: this.world.loots.slice(0, this.staticLootCount).map((l) => l.taken),
      specials: this.world.loots
        .filter((l) => l.special && !l.taken)
        .map((l) => ({ x: l.x, z: l.z, label: l.label, special: l.special! })),
      vehicles: this.vehicles.map((v) => ({ x: v.mesh.position.x, z: v.mesh.position.z, yaw: v.mesh.rotation.y, hp: v.hp })),
      objIndex: this.objIndex,
      stats: { ...this.stats },
      upgrades: [...this.upgrades],
      broadcast: { active: this.broadcastActive, progress: this.broadcastProgress },
      radioMarked: this.radioMarked,
      nellId: this.nellId,
      nextId: this.nextId,
      savedAt: Date.now(),
    };
    const ok = writeSave(blob);
    if (manual) this.toast(ok ? "Saved by the fire" : "Could not save — storage is full or blocked", ok ? "good" : "bad");
    patchHud({ hasSave: ok, saveDay: this.day });
    return ok;
  }

  private loadGame(): void {
    const s = readSave() as SaveV3 | null;
    if (!s) {
      this.newGame("survivor");
      return;
    }
    if (s.seed !== this.seed) this.rebuildWorld(s.seed);
    this.resetState(s.difficulty);
    this.day = s.day;
    this.tod = s.tod;
    this.weather = s.weather;
    this.res = { ...START_RES, ...s.res };
    // You always wake by the fire, rested enough to act.
    this.px = HEARTH_POS.x + 2;
    this.pz = HEARTH_POS.z + 5;
    this.health = Math.max(60, s.player.health);
    this.hunger = Math.max(50, s.player.hunger);
    this.thirst = Math.max(50, s.player.thirst);
    this.weapon = s.player.weapon;
    this.playerRig.setWeapon(this.weapon);
    this.owned = [...s.player.owned];
    this.mag = { ...s.player.mag };
    for (const b of s.builds) {
      const st = this.spawnBuild(b.kind, b.x, b.z, b.yaw, true);
      if (st) {
        st.hp = b.hp;
        st.grow = b.grow;
      }
    }
    this.upgrades = new Set(s.upgrades);
    for (const b of this.builds) {
      b.maxHp = structMaxHp(b.kind, this.upgrades);
      b.hp = Math.min(b.hp, b.maxHp);
    }
    for (const sv of s.survivors) {
      const g = this.survivorRig(sv.id);
      this.survivors.push({ ...sv, group: g });
    }
    s.takenStatic.forEach((t, i) => {
      const l = this.world.loots[i];
      if (l) {
        l.taken = t;
        l.mesh.visible = !t;
      }
    });
    for (const sp of s.specials) this.world.spawnCrate(sp.x, sp.z, sp.label, sp.special);
    s.vehicles.forEach((v, i) => {
      const veh = this.vehicles[i];
      if (!veh) return;
      this.seatVehicle(veh.mesh, v.x, v.z, v.yaw);
      veh.hp = v.hp;
    });
    this.objIndex = s.objIndex;
    this.stats = { ...emptyStats, ...s.stats };
    this.broadcastActive = s.broadcast.active;
    this.broadcastProgress = s.broadcast.progress;
    this.radioMarked = s.radioMarked;
    this.nellId = s.nellId;
    this.nextId = Math.max(s.nextId, this.nextId);
    this.setPhase("playing");
    this.showBanner(`Day ${this.day}`, "The fire was waiting", 3);
    this.audio.dawn();
  }

  // ───────────────────────────── Structures ─────────────────────────────

  private has(kind: BuildId): boolean {
    return this.builds.some((b) => b.kind === kind);
  }

  private footprint(kind: BuildId, x: number, z: number, yaw: number): Aabb {
    const def = BUILDINGS[kind];
    const quarter = Math.round(yaw / (Math.PI / 2)) % 2 !== 0;
    const w = quarter ? def.d : def.w;
    const d = quarter ? def.w : def.d;
    return { minx: x - w / 2, maxx: x + w / 2, minz: z - d / 2, maxz: z + d / 2, miny: 0, maxy: def.h };
  }

  private spawnBuild(kind: BuildId, x: number, z: number, yaw: number, free = false): Structure | null {
    if (!free && this.builds.length >= MAX_BUILDS) {
      this.toast("The homestead can hold no more", "bad");
      return null;
    }
    const def = BUILDINGS[kind];
    if (!free && !canAfford(this.res, def.cost)) {
      this.toast(`Need ${costText(def.cost)}`, "bad");
      return null;
    }
    if (!free) pay(this.res, def.cost);
    const group = makeBuilding(kind);
    group.position.set(x, this.groundY(x, z), z);
    group.rotation.y = yaw;
    this.scene.add(group);
    const maxHp = structMaxHp(kind, this.upgrades);
    const st: Structure = {
      id: this.nextId++,
      kind,
      x,
      z,
      yaw,
      hp: maxHp,
      maxHp,
      group,
      grow: kind === "farm" || kind === "greenhouse" ? 0.2 : 0,
      box: this.footprint(kind, x, z, yaw),
      hitT: 0,
    };
    this.builds.push(st);
    this.flowDirty = true;
    if (kind === "hearth") this.hearth = st;
    this.attachEmitters(st);
    if (!free) {
      this.audio.build();
      this.stats.built++;
      this.debris(x, z, 6);
    }
    return st;
  }

  private removeBuild(b: Structure, destroyed: boolean): void {
    const i = this.builds.indexOf(b);
    if (i < 0) return;
    this.builds.splice(i, 1);
    this.flowDirty = true;
    disposeGroup(b.group);
    for (const e of this.buildEmitters.get(b) ?? []) this.fx.removeEmitter(e);
    this.buildEmitters.delete(b);
    if (b === this.hearth) this.hearth = null;
    if (destroyed) {
      this.debris(b.x, b.z, 14);
      const pan = this.panOf(b.x, b.z);
      this.audio.crash(pan, this.at(b.x, b.z, 1));
      this.toast(`${BUILDINGS[b.kind].name} destroyed`, "bad");
      this.shake = Math.max(this.shake, 0.25 / Math.max(1, Math.hypot(b.x - this.px, b.z - this.pz) / 10));
      if (b.kind === "radio" && this.broadcastActive) {
        this.broadcastActive = false;
        this.toast("The mast is down. The broadcast stops.", "bad");
      }
    }
  }

  private damageBuild(b: Structure, dmg: number): void {
    b.hp -= dmg;
    b.hitT = 0.25;
    if (b.kind === "hearth") {
      if (b.hp <= 0) {
        b.hp = 0;
        this.die("The hearth went out");
      }
      return;
    }
    if (b.hp <= 0) this.removeBuild(b, true);
  }

  private enterBuild(id: BuildId): void {
    if (this.driving) {
      this.toast("Step out of the vehicle to build", "bad");
      return;
    }
    if (!BUILDINGS[id].buildable) return;
    if (this.isActive()) this.pre = this.phase;
    this.buildId = id;
    this.phase = "build";
    this.input.exitLock();
    this.homeRing.visible = true;
    if (this.ghostKind !== id) this.swapGhost(id);
    this.ghost.visible = true;
  }

  private leaveBuild(): void {
    this.ghost.visible = false;
    this.homeRing.visible = false;
  }

  private swapGhost(id: BuildId): void {
    disposeGroup(this.ghost);
    this.ghost = makeBuilding(id);
    this.ghostKind = id;
    this.ghost.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.material = this.matOk;
        m.castShadow = false;
        m.receiveShadow = false;
      }
    });
    this.scene.add(this.ghost);
  }

  private setGhostMat(ok: boolean): void {
    const mat = ok ? this.matOk : this.matBad;
    this.ghost.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && m.material !== mat) m.material = mat;
    });
  }

  private structureAt(x: number, z: number): Structure | null {
    for (const b of this.builds) {
      const bx = b.box;
      if (x >= bx.minx - 0.3 && x <= bx.maxx + 0.3 && z >= bx.minz - 0.3 && z <= bx.maxz + 0.3) return b;
    }
    return null;
  }

  private updateBuild(): void {
    const id = this.buildId;
    if (!id) return;
    const usePointer = !this.input.coarse && this.input.hasPointer && !this.input.dragLook;
    this.ray.setFromCamera(new THREE.Vector2(usePointer ? this.input.ndcX : 0, usePointer ? this.input.ndcY : 0), this.camera);
    this.groundPlane.constant = -this.groundY(this.px, this.pz);
    const hit = this.ray.ray.intersectPlane(this.groundPlane, this.tmp);
    let gx = this.px + this.fwd.x * 8;
    let gz = this.pz + this.fwd.z * 8;
    if (hit) {
      const d = Math.hypot(hit.x - this.px, hit.z - this.pz);
      const k = d > 34 ? 34 / d : 1;
      gx = this.px + (hit.x - this.px) * k;
      gz = this.pz + (hit.z - this.pz) * k;
    }
    const cx = Math.round(gx / CELL) * CELL;
    const cz = Math.round(gz / CELL) * CELL;
    this.ghostX = cx;
    this.ghostZ = cz;
    this.ghost.position.set(cx, this.groundY(cx, cz) + 0.02, cz);
    this.ghost.rotation.y = this.buildYaw;
    const def = BUILDINGS[id];
    const fp = this.footprint(id, cx, cz, this.buildYaw);
    let reason = "";
    if (Math.hypot(cx - HEARTH_POS.x, cz - HEARTH_POS.z) > HOME_RADIUS) reason = "Too far from the hearth";
    else if (this.builds.length >= MAX_BUILDS) reason = "The homestead is full";
    else {
      for (const b of this.builds) {
        if (overlap(fp, b.box, 0.02)) {
          reason = `Blocked by ${BUILDINGS[b.kind].name.toLowerCase()}`;
          break;
        }
      }
      if (!reason) {
        const near = this.world.grid.query(cx, cz, Math.max(def.w, def.d), this.qbuf);
        for (const b of near) {
          if (b.maxy >= 0.4 && overlap(fp, b, 0.02)) {
            reason = "Blocked";
            break;
          }
        }
      }
      if (!reason && !def.passable) {
        const r = PLAYER_R + 0.1;
        if (this.px + r > fp.minx && this.px - r < fp.maxx && this.pz + r > fp.minz && this.pz - r < fp.maxz)
          reason = "You're standing there";
      }
      if (!reason && !canAfford(this.res, def.cost)) {
        const missing = (Object.keys(def.cost) as ResourceId[])
          .filter((k) => this.res[k] < (def.cost[k] ?? 0))
          .map((k) => `${Math.ceil((def.cost[k] ?? 0) - this.res[k])} ${k}`);
        reason = `Need ${missing.join(", ")}`;
      }
    }
    this.buildValid = !reason;
    this.buildBlock = reason;
    const over = this.structureAt(cx, cz);
    this.buildReason =
      reason ||
      `${def.name}  ·  ${costText(def.cost)}`;
    if (over && reason.startsWith("Blocked by")) {
      this.buildReason = `${BUILDINGS[over.kind].name} ${Math.ceil(over.hp)}/${over.maxHp}${over.kind !== "hearth" ? "  ·  X to demolish" : ""}`;
    }
    this.setGhostMat(this.buildValid);

    if (this.input.fireClick || this.input.just.has("KeyE") || this.input.just.has("Enter")) this.placeGhost();
    if (this.input.just.has("KeyR")) this.buildYaw = (this.buildYaw + Math.PI / 2) % (Math.PI * 2);
    if (this.input.just.has("KeyX") || this.input.just.has("Delete")) this.demolishAtGhost();
  }

  private placeGhost(): void {
    if (this.phase !== "build" || !this.buildId) return;
    if (!this.buildValid) {
      this.toast(this.buildBlock || "Can't build here", "bad");
      this.audio.dry();
      return;
    }
    this.spawnBuild(this.buildId, this.ghostX, this.ghostZ, this.buildYaw);
  }

  private demolishAtGhost(): void {
    const b = this.structureAt(this.ghostX, this.ghostZ);
    if (!b || b.kind === "hearth") {
      this.toast("Nothing to take down here", "info");
      return;
    }
    const cost = BUILDINGS[b.kind].cost;
    const frac = 0.5 * (b.hp / b.maxHp);
    const refund: Cost = {};
    for (const k of Object.keys(cost) as ResourceId[]) refund[k] = Math.floor((cost[k] ?? 0) * frac);
    addRes(this.res, refund);
    this.removeBuild(b, false);
    this.debris(b.x, b.z, 8);
    this.audio.build();
    const t = gainText(refund);
    this.toast(`Took down ${BUILDINGS[b.kind].name.toLowerCase()}${t ? "  ·  " + t : ""}`, "info");
  }

  // ───────────────────────────── Collision ─────────────────────────────

  /** Resolve a circle against the world and structures. Result in `this.col`. */
  private collide(x: number, z: number, r: number, who: "player" | "zombie" | "vehicle"): typeof this.col {
    const near = this.world.grid.query(x, z, r + 0.5, this.qbuf);
    const s = resolveCircle(x, z, r, near);
    const blockedStatic = s.x !== x || s.z !== z;
    x = s.x;
    z = s.z;
    let hit: Structure | null = null;
    for (const b of this.builds) {
      const def = BUILDINGS[b.kind];
      if (def.passable) continue;
      if (who === "player" && b.kind === "gate") continue;
      const bx = b.box;
      if (x + r < bx.minx || x - r > bx.maxx || z + r < bx.minz || z - r > bx.maxz) continue;
      const one = resolveCircle(x, z, r, [bx]);
      if (one.x !== x || one.z !== z) hit = b;
      x = one.x;
      z = one.z;
    }
    this.col.x = Math.max(-MAP, Math.min(MAP, x));
    this.col.z = Math.max(-MAP, Math.min(MAP, z));
    this.col.hit = hit;
    this.col.blocked = blockedStatic;
    return this.col;
  }

  // ───────────────────────────── Fixed update ─────────────────────────────

  private fixed(dt: number): void {
    this.drain();
    if (this.photo) {
      this.photoInput();
      return;
    }
    this.time += dt;
    if (this.input.lostLock) {
      this.input.lostLock = false;
      if (this.phase === "playing") this.openPanel("paused");
    }
    const pad = pollGamepad(2.4);
    if (this.input.just.has("Escape") || pad?.pause) {
      if (this.isActive()) {
        if (this.phase === "build") this.setPhase("playing");
        else this.openPanel("paused");
      } else if (this.phase === "paused" || this.phase === "settle" || this.phase === "map" || this.phase === "inventory") {
        this.closePanel();
      }
    }
    this.tickToasts(dt);

    if (this.phase === "title") {
      this.titleT += dt;
      this.tod = 0.76 + Math.sin(this.titleT * 0.05) * 0.015;
      for (const z of this.zombies) {
        if (!z.alive) continue;
        const a = Math.atan2(z.z, z.x) + dt * 0.035;
        const nx = Math.cos(a) * 26;
        const nz = Math.sin(a) * 26;
        z.vx = (nx - z.x) / dt;
        z.vz = (nz - z.z) / dt;
        z.x = nx;
        z.z = nz;
        z.yaw = Math.atan2(-z.vx, -z.vz);
        z.y = this.groundY(z.x, z.z);
        z.group.position.set(z.x, z.y, z.z);
        faceYaw(z.group, z.yaw);
      }
      this.placeSurvivors();
      return;
    }

    // Panel hotkeys while paused-ish
    if (!this.isActive()) {
      if (this.phase === "map" && (this.input.just.has("KeyM") || pad?.map)) this.closePanel();
      else if (this.phase === "inventory" && this.input.just.has("KeyI")) this.closePanel();
      else if (this.phase === "settle" && (this.input.just.has("KeyT") || this.input.just.has("Tab"))) this.closePanel();
      return;
    }

    // ── Hotkeys ──
    const just = this.input.just;
    if (just.has("KeyB") || pad?.build) {
      if (this.phase === "build") this.setPhase("playing");
      else if (!this.driving) this.enterBuild(this.buildId ?? "wall");
    }
    if (just.has("Tab") || just.has("KeyT")) this.openPanel("settle");
    if (just.has("KeyM") || pad?.map) this.openPanel("map");
    if (just.has("KeyI")) this.openPanel("inventory");
    if (just.has("KeyP") && this.phase === "playing" && !this.driving) this.togglePhoto();
    if (just.has("Digit1")) this.switchWeapon("knife");
    if (just.has("Digit2")) this.switchWeapon("pistol");
    if (just.has("Digit3")) this.switchWeapon("shotgun");
    if (just.has("Digit4")) this.switchWeapon("rifle");
    if (this.phase === "playing") {
      if (this.input.wheel) this.cycleWeapon(this.input.wheel > 0 ? 1 : -1);
      if (pad?.nextWeapon) this.cycleWeapon(1);
      if (pad?.prevWeapon) this.cycleWeapon(-1);
      if (just.has("KeyQ")) this.consume("auto");
      if (just.has("KeyH")) this.consume("meds");
    }
    if (!this.isActive()) return;

    // ── Look ──
    const look = this.input.consumeLook(this.settings.sens, this.settings.invertY);
    const adsScale = this.ads ? 0.55 : 1;
    if (!this.driving) {
      this.camYaw -= look.x * adsScale + (pad ? pad.lookX * dt * adsScale : 0);
      this.camPitch += look.y * adsScale + (pad ? pad.lookY * dt * adsScale : 0);
    }
    this.camPitch = Math.max(PITCH_MIN, Math.min(PITCH_MAX, this.camPitch));
    if (this.phase === "build" && this.input.wheel) {
      this.camPitch = Math.max(PITCH_MIN, Math.min(PITCH_MAX, this.camPitch + this.input.wheel * 0.06));
    }
    this.fwd.set(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw));
    this.right.set(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw));

    // ── Movement ──
    if (this.driving) this.updateDrive(dt, pad);
    else this.updateWalk(dt, pad);
    if (this.phase === "build") this.updateBuild();

    this.cool = Math.max(0, this.cool - dt);
    this.invuln = Math.max(0, this.invuln - dt);
    this.medCool = Math.max(0, this.medCool - dt);
    this.recoil = Math.max(0, this.recoil - dt * 3);
    if (this.recoilPitch > 0) {
      const back = this.recoilPitch * (1 - Math.exp(-dt * 7));
      this.recoilPitch -= back;
      this.camPitch = Math.min(PITCH_MAX, this.camPitch + back);
    }
    this.bannerT = Math.max(0, this.bannerT - dt);
    if (this.bannerT <= 0) this.banner = "";
    this.shake = Math.max(0, this.shake - dt * 2.5);
    this.hitT = Math.max(0, this.hitT - dt);
    this.killT = Math.max(0, this.killT - dt);
    this.dmgT = Math.max(0, this.dmgT - dt);

    // ── Actions ──
    if (this.phase === "playing") {
      this.ads = !this.driving && (this.input.adsHeld || this.input.touchAim || !!pad?.aim);
      if ((just.has("KeyE") || pad?.interact) && this.interact) this.interact.run();
      const fire = this.input.fireHeld || this.input.fireClick || this.input.touchFire || !!pad?.fire;
      if (!this.driving && fire) this.shoot();
      if (just.has("KeyR") || pad?.reload) this.startReload();
    }
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) this.finishReload();
    }

    this.updateZombies(dt);
    this.updateSurvivors(dt);
    this.updateTurrets(dt);
    this.updateSpits(dt);
    this.updateTime(dt);
    if (!this.isActive()) return;
    this.updateNeeds(dt);

    this.simAcc += dt;
    if (this.simAcc >= 0.5) {
      this.colonyTick(this.simAcc / DAY_LEN);
      this.simAcc = 0;
    }
    this.eventAcc -= dt;
    if (this.eventAcc <= 0 && this.phase === "playing" && !this.raidActive) {
      this.eventAcc = 80 + this.rng() * 60;
      this.maybeEvent();
    }
    this.spawnAcc -= dt;
    if (this.spawnAcc <= 0) {
      this.spawnAcc = this.isNight() ? 3 : 5;
      this.spawnAmbient();
    }
    this.checkObjectives();
    this.updateBroadcast(dt);
    this.interact = this.findInteract();

    // Player rig
    this.player.position.set(this.px, this.py, this.pz);
    faceYaw(this.player, this.bodyYaw);
    this.player.visible = !this.driving;
    this.flashT = Math.max(0, this.flashT - dt);
    this.updateFx(dt);
  }

  private togglePhoto(): void {
    this.photo = !this.photo;
    if (this.photo) {
      this.photoYaw = this.camYaw + Math.PI;
      this.photoPitch = 0.2;
      this.photoDist = 4;
      this.ads = false;
    }
    this.audio.ui();
  }

  /** Photo mode: time is frozen; look orbits the camera, scroll zooms. */
  private photoInput(): void {
    const just = this.input.just;
    if (just.has("KeyP") || just.has("Escape")) {
      this.togglePhoto();
      return;
    }
    if (just.has("Enter")) this.photoSaveReq = true;
    const look = this.input.consumeLook(this.settings.sens, this.settings.invertY);
    this.photoYaw -= look.x;
    this.photoPitch = Math.max(-0.2, Math.min(1.3, this.photoPitch + look.y));
    if (this.input.wheel) this.photoDist = Math.max(1.4, Math.min(14, this.photoDist * (this.input.wheel > 0 ? 1.12 : 0.89)));
  }

  private savePhoto(): void {
    this.canvas.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `kindling-day${this.day}-${Date.now()}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }, "image/png");
    this.toast("Photo saved", "good");
  }

  private isNight(): boolean {
    return this.tod < NIGHT_END || this.tod > NIGHT_START;
  }

  // ───────────────────────────── Player ─────────────────────────────

  private updateWalk(dt: number, pad: PadState | null): void {
    let mx = 0;
    let mz = 0;
    const k = this.input.keys;
    if (k.has("KeyW") || k.has("ArrowUp")) mz += 1;
    if (k.has("KeyS") || k.has("ArrowDown")) mz -= 1;
    if (k.has("KeyD") || k.has("ArrowRight")) mx += 1;
    if (k.has("KeyA") || k.has("ArrowLeft")) mx -= 1;
    mx += this.input.touchMX;
    mz += this.input.touchMY;
    if (pad) {
      mx += pad.mx;
      mz += pad.my;
    }
    const mag = Math.hypot(mx, mz);
    if (mag > 1) {
      mx /= mag;
      mz /= mag;
    }
    const moving = mag > 0.1;
    const wantSprint = (k.has("ShiftLeft") || k.has("ShiftRight") || this.input.touchSprint || !!pad?.sprint) && moving;
    const sprint = wantSprint && !this.ads && this.stamina > 3 && this.phase === "playing";
    if (sprint) this.stamina = Math.max(0, this.stamina - 20 * dt);
    else this.stamina = Math.min(100, this.stamina + (moving ? 12 : 20) * dt);
    // Backpedalling is slower; sprint works in any direction.
    const back = mz < -0.1 ? 0.7 : 1;
    let spd = (sprint ? SPRINT : WALK) * back * (this.grounded ? 1 : 0.85);
    if (this.ads) spd *= 0.55;
    if (this.hunger < 10 || this.thirst < 10) spd *= 0.8;
    const depth = WATER_LEVEL - this.groundY(this.px, this.pz);
    if (depth > 0.3) spd *= sprint ? 0.5 : 0.62;
    // A few frames of acceleration: responsive, but with weight (less control in the air).
    const accel = 1 - Math.exp(-dt * (this.grounded ? 16 : 4));
    this.walkVX += ((this.fwd.x * mz + this.right.x * mx) * spd - this.walkVX) * accel;
    this.walkVZ += ((this.fwd.z * mz + this.right.z * mx) * spd - this.walkVZ) * accel;
    const vx = this.walkVX + this.knockX;
    const vz = this.walkVZ + this.knockZ;
    this.knockX *= Math.exp(-dt * 8);
    this.knockZ *= Math.exp(-dt * 8);
    this.speed = Math.hypot(vx, vz);
    this.pvx = vx;
    this.pvz = vz;
    this.sprinting = sprint;
    const turn = Math.atan2(Math.sin(this.camYaw - this.bodyYaw), Math.cos(this.camYaw - this.bodyYaw));
    this.bodyYaw += turn * Math.min(1, dt * 12);
    if (this.speed > 0.4) this.bob += dt * (sprint ? 12 : 8);
    this.audio.footsteps(dt, this.speed > 0.5 && this.grounded, sprint, this.surfaceAt(this.px, this.pz));
    this.stepDustT -= dt;
    if (sprint && this.grounded && this.stepDustT <= 0 && this.weather === 0) {
      this.stepDustT = 0.3;
      this.fx.dust(this.px - this.fwd.x * 0.3, this.pz - this.fwd.z * 0.3, 0.28);
    }
    if (sprint) this.makeNoise(this.px, this.pz, 12);
    this.vy -= 22 * dt;
    if ((this.input.jumpBuf > 0 || this.input.just.has("Space") || pad?.jump) && this.grounded && this.stamina > 8) {
      this.vy = 7;
      this.grounded = false;
      this.input.jumpBuf = 0;
      this.stamina -= 8;
    }
    const c = this.collide(this.px + vx * dt, this.pz + vz * dt, PLAYER_R, "player");
    this.px = c.x;
    this.pz = c.z;
    const gy = this.groundY(this.px, this.pz);
    let nextY = this.py + this.vy * dt;
    // Stay glued to the ground walking downhill instead of skipping off every slope.
    if (this.grounded && this.vy <= 0 && nextY > gy && nextY - gy < 0.5) nextY = gy;
    if (nextY <= gy) {
      this.py = gy;
      this.vy = 0;
      this.grounded = true;
    } else {
      this.py = nextY;
      this.grounded = false;
    }
  }

  private updateDrive(dt: number, pad: PadState | null): void {
    const v = this.driving!;
    const k = this.input.keys;
    let steer = 0;
    if (k.has("KeyA") || k.has("ArrowLeft")) steer += 1;
    if (k.has("KeyD") || k.has("ArrowRight")) steer -= 1;
    steer -= this.input.touchMX;
    if (pad) steer -= pad.mx;
    steer = Math.max(-1, Math.min(1, steer));
    let thr = 0;
    if (k.has("KeyW") || k.has("ArrowUp")) thr += 1;
    if (k.has("KeyS") || k.has("ArrowDown")) thr -= 1;
    thr += this.input.touchMY;
    if (pad) thr += pad.my;
    thr = Math.max(-1, Math.min(1, thr));
    if (this.res.fuel <= 0) thr = 0;
    const top = v.kind === "sedan" ? 22 : 18;
    this.driveSpd += (thr * 16 - this.driveSpd * 1.9) * dt;
    this.driveSpd = Math.max(-8, Math.min(top, this.driveSpd));
    const abs = Math.abs(this.driveSpd);
    if (abs > 0.4) this.driveYaw += steer * 1.7 * Math.min(1, abs / 6) * (this.driveSpd >= 0 ? 1 : -1) * dt;
    const fx = -Math.sin(this.driveYaw);
    const fz = -Math.cos(this.driveYaw);
    const tx = this.px + fx * this.driveSpd * dt;
    const tz = this.pz + fz * this.driveSpd * dt;
    const c = this.collide(tx, tz, 1.15, "vehicle");
    if ((c.blocked || c.hit) && abs > 7) {
      v.hp -= abs * 0.6;
      this.shake = Math.max(this.shake, 0.3);
      this.audio.thud(0, 1);
      if (c.hit) this.damageBuild(c.hit, abs * 2);
      this.driveSpd *= -0.3;
    }
    this.px = c.x;
    this.pz = c.z;
    this.bodyYaw = this.driveYaw;
    const diff = Math.atan2(Math.sin(this.driveYaw - this.camYaw), Math.cos(this.driveYaw - this.camYaw));
    this.camYaw += diff * Math.min(1, dt * 3);
    this.speed = abs;
    if (abs > 1) this.res.fuel = Math.max(0, this.res.fuel - dt * 0.06 * (abs / 10));
    this.audio.setEngine(Math.min(1, abs / top));
    this.seatVehicle(v.mesh, this.px, this.pz, this.driveYaw);
    this.py = v.mesh.position.y;

    // Run the dead down.
    if (abs > 4) {
      for (const z of this.zombies) {
        if (!z.alive || z.dying > 0) continue;
        const dx = z.x - this.px;
        const dz = z.z - this.pz;
        if (dx * dx + dz * dz < (1.6 + ZDEFS[z.kind].r) ** 2) {
          const dmg = abs * (v.kind === "truck" ? 9 : 7);
          this.damageZombie(z, dmg, this.px, this.pz, false);
          z.x += fx * 2;
          z.z += fz * 2;
          v.hp -= z.kind === "brute" ? 8 : 1.5;
          this.driveSpd *= z.kind === "brute" ? 0.4 : 0.9;
          this.audio.thud(0, 0.8);
          this.shake = Math.max(this.shake, 0.15);
        }
      }
    }
    if (v.hp <= 0) {
      v.hp = 0;
      this.toast(`The ${v.kind} is wrecked`, "bad");
      this.exitVehicle();
      return;
    }
    if (this.input.just.has("KeyF") || this.input.just.has("KeyE")) this.exitVehicle();
  }

  private exitVehicle(): void {
    const v = this.driving;
    if (!v) return;
    this.driving = null;
    this.driveSpd = 0;
    this.audio.setEngine(0);
    // Step out the driver's side.
    const lx = -Math.cos(this.driveYaw);
    const lz = Math.sin(this.driveYaw);
    const c = this.collide(this.px + lx * 2, this.pz + lz * 2, PLAYER_R, "player");
    this.px = c.x;
    this.pz = c.z;
    this.camYaw = this.driveYaw;
    this.toast("On foot", "info");
  }

  private updateNeeds(dt: number): void {
    const n = DIFFICULTY[this.difficulty].needs;
    this.hunger = Math.max(0, this.hunger - dt * 0.3 * n);
    this.thirst = Math.max(0, this.thirst - dt * 0.36 * n);
    if (this.hunger <= 0) this.health -= dt * 0.6;
    if (this.thirst <= 0) this.health -= dt * 0.8;
    const how = this.input.coarse ? "open the Pack" : "press Q";
    if (this.hunger < 25 && !this.warnedHunger) {
      this.warnedHunger = true;
      this.toast(`You're hungry — ${how} to eat`, "bad");
    } else if (this.hunger > 40) this.warnedHunger = false;
    if (this.thirst < 25 && !this.warnedThirst) {
      this.warnedThirst = true;
      this.toast(`You're thirsty — ${how} to drink`, "bad");
    } else if (this.thirst > 40) this.warnedThirst = false;
    if (this.hunger > 55 && this.thirst > 55 && this.health < 100) this.health = Math.min(100, this.health + dt * 0.35);
    const clinic = this.builds.find((b) => b.kind === "clinic");
    if (clinic && Math.hypot(clinic.x - this.px, clinic.z - this.pz) < 6 && this.health < 100) {
      this.health = Math.min(100, this.health + dt * 2.2);
    }
    if (this.health <= 0) this.die("You fell");
  }

  private die(reason: string): void {
    if (this.phase === "dead") return;
    this.deathReason = reason;
    this.health = Math.max(0, this.health);
    if (this.driving) this.exitVehicle();
    this.playerRig.die(this.lastHitX, this.lastHitZ);
    this.setPhase("dead");
    this.audio.death();
    this.audio.setEngine(0);
  }

  private consume(what: ConsumeKind): void {
    let kind = what;
    if (kind === "auto") {
      if (this.health < 45 && this.res.meds >= 1 && this.hunger > 30 && this.thirst > 30) kind = "meds";
      else kind = this.thirst < this.hunger ? "water" : "food";
    }
    if (kind === "food") {
      if (this.hunger > 92) return this.toast("Not hungry", "info");
      if (this.res.food < 1) return this.toast("No food in the stores", "bad");
      this.res.food -= 1;
      this.hunger = Math.min(100, this.hunger + 30);
      this.toast("Ate  ·  −1 food", "info");
    } else if (kind === "water") {
      if (this.thirst > 92) return this.toast("Not thirsty", "info");
      if (this.res.water < 1) return this.toast("No water in the stores", "bad");
      this.res.water -= 1;
      this.thirst = Math.min(100, this.thirst + 35);
      this.toast("Drank  ·  −1 water", "info");
    } else if (kind === "meds") {
      if (this.health > 95) return this.toast("You're not hurt", "info");
      if (this.res.meds < 1) return this.toast("No medicine", "bad");
      if (this.medCool > 0) return;
      this.res.meds -= 1;
      this.health = Math.min(100, this.health + 40);
      this.medCool = 1.2;
      this.toast("Patched up  ·  −1 meds", "good");
    }
    this.audio.pickup();
  }

  // ───────────────────────────── Weapons ─────────────────────────────

  private switchWeapon(w: WeaponId): void {
    if (!this.owned.includes(w) || w === this.weapon) return;
    this.weapon = w;
    this.reloadT = 0;
    this.cool = Math.max(this.cool, 0.25);
    this.playerRig.setWeapon(w);
    this.lastWep = w;
    this.audio.ui();
  }

  private cycleWeapon(dir: number): void {
    const list = WEAPON_ORDER.filter((w) => this.owned.includes(w));
    const i = list.indexOf(this.weapon);
    const next = list[(i + dir + list.length) % list.length];
    if (next) this.switchWeapon(next);
  }

  private startReload(): void {
    const w = WEAPONS[this.weapon];
    if (w.melee || this.reloadT > 0 || this.mag[this.weapon] >= w.mag) return;
    if (this.res.ammo < 1) {
      this.toast("No ammunition in the stores", "bad");
      this.audio.dry();
      return;
    }
    this.reloadT = w.reload;
    this.audio.reload(w.reload);
  }

  private finishReload(): void {
    const w = WEAPONS[this.weapon];
    const need = w.mag - this.mag[this.weapon];
    const take = Math.min(need, Math.floor(this.res.ammo));
    this.mag[this.weapon] += take;
    this.res.ammo -= take;
  }

  private aimRay(): THREE.Ray {
    this.ray.setFromCamera(CROSSHAIR_NDC, this.camera);
    return this.ray.ray;
  }

  private shoot(): void {
    const w = WEAPONS[this.weapon];
    if (this.cool > 0 || this.reloadT > 0) return;
    if (!w.melee && this.mag[this.weapon] <= 0) {
      if (this.res.ammo >= 1) this.startReload();
      else {
        this.audio.dry();
        this.cool = 0.35;
        if (this.input.fireClick || this.input.touchFire) this.toast("Out of ammo — switch to the knife (1)", "bad");
      }
      return;
    }
    this.cool = 60 / w.rpm;
    this.flashT = w.melee ? 0 : 0.05;
    if (w.melee) this.meleeT = 0;
    else {
      this.kickT = 1;
      this.aimHoldT = 0.9;
    }
    this.shake = Math.max(this.shake, w.kick * 0.6);
    if (w.melee) {
      this.audio.melee();
      this.meleeSwing();
      return;
    }
    this.mag[this.weapon]--;
    this.stats.shots++;
    this.audio.shot(this.weapon as "pistol" | "shotgun" | "rifle");
    this.makeNoise(this.px, this.pz, w.noise);
    const ray = this.aimRay();
    const moving = Math.min(1, this.speed / WALK);
    const base = this.ads ? w.adsSpread : w.spread;
    const spread = base + this.recoil * 0.03 + moving * (this.ads ? 0.008 : 0.025);
    this.recoil = Math.min(1.5, this.recoil + w.kick);
    // Camera recoil: the aim kicks up and mostly settles back.
    const kick = w.kick * (this.ads ? 0.05 : 0.08);
    this.camPitch = Math.max(PITCH_MIN, this.camPitch - kick);
    this.recoilPitch += kick * 0.8;
    this.camYaw += (this.rng() - 0.5) * w.kick * 0.03;
    const camToPlayer = this.tmp2.set(this.px, this.py + 1.4, this.pz).sub(ray.origin).dot(ray.direction);
    const muzzle =
      this.playerRig.muzzleWorld(new THREE.Vector3()) ??
      new THREE.Vector3(this.px, this.py + 1.45, this.pz).addScaledVector(this.fwd, 0.6).addScaledVector(this.right, 0.25);
    let anyHit = false;
    let killed = false;
    let headshot = false;
    const hitDmg = new Map<Zombie, number>();
    const big = this.weapon === "shotgun" ? 1.6 : this.weapon === "rifle" ? 1.1 : 0.8;
    this.fx.muzzle(muzzle.x, muzzle.y, muzzle.z, ray.direction.x, ray.direction.y, ray.direction.z, big);
    for (let p = 0; p < w.pellets; p++) {
      const dir = ray.direction.clone();
      if (spread > 0) {
        const a = this.rng() * Math.PI * 2;
        const r = Math.sqrt(this.rng()) * spread;
        const up = new THREE.Vector3(0, 1, 0);
        const side = new THREE.Vector3().crossVectors(dir, up).normalize();
        const realUp = new THREE.Vector3().crossVectors(side, dir).normalize();
        dir.addScaledVector(side, Math.cos(a) * r).addScaledVector(realUp, Math.sin(a) * r).normalize();
      }
      // Bullets stop at walls, structures and the ground.
      const wall = this.traceShot(ray.origin, dir, Math.max(0, camToPlayer - 0.2), camToPlayer + w.range);
      let best: Zombie | null = null;
      let bestT = Infinity;
      let bestPy = 0;
      for (const z of this.zombies) {
        if (!z.alive || z.dying > 0) continue;
        const def = ZDEFS[z.kind];
        const t = this.tmp.set(z.x, z.y + def.h * 0.55, z.z).sub(ray.origin).dot(dir);
        if (t < camToPlayer - 0.3) continue;
        if (wall && t > wall.t + def.r) continue;
        const px = ray.origin.x + dir.x * t;
        const py = ray.origin.y + dir.y * t;
        const pz = ray.origin.z + dir.z * t;
        const distFromPlayer = Math.hypot(z.x - this.px, z.z - this.pz);
        if (distFromPlayer > w.range) continue;
        const hr = def.r * 1.35 + 0.08;
        if ((px - z.x) ** 2 + (pz - z.z) ** 2 > hr * hr) continue;
        if (py < z.y - 0.1 || py > z.y + def.h + 0.25) continue;
        if (t < bestT) {
          bestT = t;
          best = z;
          bestPy = py;
        }
      }
      if (!best) {
        // Point-blank: anything right in front of the barrel takes the shot.
        let bd = 2.6;
        for (const z of this.zombies) {
          if (!z.alive || z.dying > 0) continue;
          const dx = z.x - this.px;
          const dz = z.z - this.pz;
          const d = Math.hypot(dx, dz);
          if (d < bd && (dx * this.fwd.x + dz * this.fwd.z) / Math.max(0.01, d) > 0.55) {
            bd = d;
            best = z;
          }
        }
      }
      const end = new THREE.Vector3();
      if (best) {
        const def = ZDEFS[best.kind];
        const dist = Math.hypot(best.x - this.px, best.z - this.pz);
        const f = dist < w.range * 0.35 ? 1 : 1 - (1 - w.falloff) * ((dist - w.range * 0.35) / (w.range * 0.65));
        // Head zone: the top sixth of the body (crawlers are low and have no clean head shot).
        const head = best.kind !== "crawler" && bestPy > best.y + def.h * 0.83;
        const hm = head ? (best.kind === "armored" ? 1.25 : 2.2) : 1;
        if (head) headshot = true;
        hitDmg.set(best, (hitDmg.get(best) ?? 0) + w.dmg * f * hm);
        end.set(best.x, best.y + def.h * (head ? 0.9 : 0.55), best.z);
        anyHit = true;
      } else if (wall) {
        end.copy(wall.p);
        this.fx.impact(wall.p.x, wall.p.y, wall.p.z, wall.n.x, wall.n.y, wall.n.z, wall.metal);
      } else {
        end.copy(ray.origin).addScaledVector(dir, camToPlayer + w.range);
      }
      if (p < 3) this.tracer(muzzle, end);
    }
    for (const [z, dmg] of hitDmg) {
      if (this.damageZombie(z, dmg, this.px, this.pz, true)) killed = true;
      if (this.weapon === "shotgun") {
        const dx = z.x - this.px;
        const dz = z.z - this.pz;
        const d = Math.max(0.5, Math.hypot(dx, dz));
        z.x += (dx / d) * 0.6;
        z.z += (dz / d) * 0.6;
      }
    }
    if (killed && (headshot || [...hitDmg.keys()].some((z) => z.kind === "brute"))) this.hitStop = this.settings.reduceMotion ? 0 : 0.06;
    if (anyHit) {
      this.hitT = headshot ? 0.2 : 0.12;
      this.audio.hit(killed, headshot);
    }
  }

  private meleeSwing(): void {
    const w = WEAPONS.knife;
    const bf = this.tmp2.set(-Math.sin(this.bodyYaw), 0, -Math.cos(this.bodyYaw));
    let best: Zombie | null = null;
    let bd = w.range + 0.5;
    for (const z of this.zombies) {
      if (!z.alive || z.dying > 0) continue;
      const dx = z.x - this.px;
      const dz = z.z - this.pz;
      const d = Math.hypot(dx, dz);
      const reach = w.range + ZDEFS[z.kind].r;
      if (d > reach) continue;
      if ((dx * bf.x + dz * bf.z) / Math.max(0.01, d) < 0.45) continue;
      if (d < bd) {
        bd = d;
        best = z;
      }
    }
    if (best) {
      const killed = this.damageZombie(best, w.dmg, this.px, this.pz, true);
      this.hitT = 0.12;
      this.audio.hit(killed);
      const d = Math.max(0.3, bd);
      best.x += ((best.x - this.px) / d) * 0.4;
      best.z += ((best.z - this.pz) / d) * 0.4;
    }
  }

  /** Returns true if the zombie died. */
  private damageZombie(z: Zombie, dmg: number, fromX: number, fromZ: number, byPlayer: boolean): boolean {
    if (!z.alive || z.dying > 0) return false;
    const def = ZDEFS[z.kind];
    if (def.frontArmor < 1) {
      const fx = -Math.sin(z.yaw);
      const fz = -Math.cos(z.yaw);
      const dx = fromX - z.x;
      const dz = fromZ - z.z;
      const d = Math.max(0.01, Math.hypot(dx, dz));
      if ((fx * dx + fz * dz) / d > 0.3) {
        dmg *= def.frontArmor;
        if (byPlayer) this.audio.armor();
      }
    }
    z.hp -= dmg;
    z.flinch = 0.18;
    z.rig.hit(fromX, fromZ, Math.min(1, 0.25 + dmg / 45));
    if (byPlayer) {
      z.alert = Math.max(z.alert, 10);
      z.raid = z.raid && Math.hypot(z.x - this.px, z.z - this.pz) > 30;
    }
    this.spray(z.x, z.y + def.h * 0.6, z.z, dmg > 40 ? 7 : 4, fromX, fromZ);
    if (z.hp <= 0) {
      this.killZ(z, byPlayer, fromX, fromZ);
      return true;
    }
    return false;
  }

  private killZ(z: Zombie, byPlayer: boolean, fromX = z.x + 1, fromZ = z.z): void {
    z.dying = 9;
    z.rig.die(fromX, fromZ);
    z.hp = 0;
    this.stats.kills++;
    if (byPlayer) this.killT = 0.25;
    const loot: Cost = {};
    const mult = DIFFICULTY[this.difficulty].loot;
    for (const s of ZDEFS[z.kind].salvage) {
      if (this.rng() < s.chance * mult) {
        loot[s.res] = (loot[s.res] ?? 0) + s.min + Math.floor(this.rng() * (s.max - s.min + 1));
      }
    }
    if (Object.keys(loot).length && Math.hypot(z.x - this.px, z.z - this.pz) < 60) {
      addRes(this.res, loot);
      this.toast(`${ZDEFS[z.kind].name}  ·  ${gainText(loot)}`, "loot");
    }
  }

  /** A sound the dead can hear: they come to where it was made, not to where you are now. */
  private makeNoise(x: number, z: number, radius: number): void {
    const r2 = radius * radius;
    for (const zm of this.zombies) {
      if (!zm.alive || zm.dying > 0) continue;
      if ((zm.x - x) ** 2 + (zm.z - z) ** 2 < r2) {
        zm.alert = Math.max(zm.alert, 8);
        zm.lastX = x + (this.rng() - 0.5) * 4;
        zm.lastZ = z + (this.rng() - 0.5) * 4;
      }
    }
  }

  /** Sight: range shrinks at night and in rain, a 150° cone unless already alert, walls block it. */
  private canSee(z: Zombie, dp: number, night: boolean): boolean {
    if (this.phase === "dead" || this.phase === "title") return false;
    const wf = this.weather === 2 ? 0.6 : this.weather === 1 ? 0.8 : 1;
    let range = (night ? 20 : 34) * wf;
    if (night && Math.hypot(this.px - HEARTH_POS.x, this.pz - HEARTH_POS.z) < 9) range += 12;
    if (this.flashT > 0) range += 25;
    if (dp > range) return false;
    if (dp > 3.5 && z.alert <= 0) {
      const fx = -Math.sin(z.yaw);
      const fz = -Math.cos(z.yaw);
      if ((fx * (this.px - z.x) + fz * (this.pz - z.z)) / dp < 0.26) return false;
    }
    return !this.world.grid.segmentBlocked(z.x, z.z, this.px, this.pz, this.py + 1.4);
  }

  // ───────────────────────────── Zombies ─────────────────────────────

  private acquireZombie(kind: ZombieKind): Zombie | null {
    let z = this.zombies.find((q) => !q.alive && q.kind === kind);
    // A body that has nearly sunk away can get back up as someone new.
    if (!z) z = this.zombies.find((q) => q.alive && q.dying > 0 && q.dying < 3 && q.kind === kind);
    if (z) {
      z.alive = false;
      z.dying = 0;
    }
    if (!z && this.zombies.length < MAX_ZOMBIES) {
      z = makeZombie(kind);
      this.scene.add(z.group);
      this.zombies.push(z);
    }
    if (!z) {
      let idx = this.zombies.findIndex((q) => !q.alive);
      if (idx < 0) {
        // Pool full: recycle the oldest corpse.
        let bd = Infinity;
        this.zombies.forEach((q, i) => {
          if (q.dying > 0 && q.dying < bd) {
            bd = q.dying;
            idx = i;
          }
        });
      }
      if (idx < 0) return null;
      disposeGroup(this.zombies[idx]!.group);
      z = makeZombie(kind);
      this.scene.add(z.group);
      this.zombies[idx] = z;
    }
    return z;
  }

  private spawnZombie(kind: ZombieKind, x: number, z: number, raid: boolean): Zombie | null {
    const c = this.collide(x, z, ZDEFS[kind].r, "zombie");
    const zm = this.acquireZombie(kind);
    if (!zm) return null;
    const hp = ZDEFS[kind].hp * (1 + (this.day - 1) * 0.07) * DIFFICULTY[this.difficulty].zombieHp;
    Object.assign(zm, {
      hp,
      maxHp: hp,
      x: c.x,
      z: c.z,
      y: 0,
      alive: true,
      raid,
      alert: 0,
      flinch: 0,
      dying: 0,
      spit: 2 + this.rng() * 2,
      slow: 0,
      atk: 0.6,
      scream: 2,
    });
    zm.group.visible = true;
    zm.group.rotation.set(0, 0, 0);
    zm.rig.revive();
    zm.anim = 0;
    zm.y = this.groundY(zm.x, zm.z);
    zm.group.position.set(zm.x, zm.y, zm.z);
    return zm;
  }

  private kindPool(raid: boolean): ZombieKind[] {
    const d = this.day;
    const k: ZombieKind[] = ["walker", "walker", "walker"];
    if (!raid || d >= 2) k.push("runner");
    if (d >= 2) k.push("runner", "crawler");
    if (d >= 3) k.push("screamer", "walker");
    if (d >= 4) k.push("spitter");
    if (d >= 5) k.push("brute", "armored");
    if (d >= 7) k.push("brute", "armored", "spitter");
    if (raid && d >= 3) k.push("runner");
    return k;
  }

  private liveCount(raid?: boolean): number {
    let n = 0;
    for (const z of this.zombies) if (z.alive && z.dying <= 0 && (raid === undefined || z.raid === raid)) n++;
    return n;
  }

  private spawnAmbient(): void {
    const homeD = Math.hypot(this.px - HEARTH_POS.x, this.pz - HEARTH_POS.z);
    const loc = nearestPlace(this.px, this.pz);
    const night = this.isNight();
    let want = homeD < HOME_RADIUS ? (night ? 3 : 1) : 4 + Math.min(10, this.day) + loc.danger * 2 + (night ? 5 : 0);
    if (this.broadcastActive) want += 3;
    const cap = MAX_ZOMBIES - this.liveCount(true) - this.raidQueue.length - 2;
    want = Math.min(want, cap);
    const live = this.liveCount(false);
    let n = Math.min(3, want - live);
    const pool = this.kindPool(false);
    let tries = 0;
    while (n > 0 && tries++ < 12) {
      const ang = this.rng() * Math.PI * 2;
      const dist = 32 + this.rng() * 34;
      let x = this.px + Math.cos(ang) * dist;
      let z = this.pz + Math.sin(ang) * dist;
      if (loc.danger >= 3 && this.rng() > 0.45) {
        x = loc.x + (this.rng() - 0.5) * 40;
        z = loc.z + (this.rng() - 0.5) * 40;
        if (Math.hypot(x - this.px, z - this.pz) < 22) continue;
      }
      if (Math.hypot(x - HEARTH_POS.x, z - HEARTH_POS.z) < HOME_RADIUS + 8) continue;
      if (Math.abs(x) > MAP - 4 || Math.abs(z) > MAP - 4) continue;
      this.spawnZombie(pool[Math.floor(this.rng() * pool.length)]!, x, z, false);
      n--;
    }
  }

  private planRaid(): void {
    const diff = DIFFICULTY[this.difficulty];
    let count = Math.round((3 + this.day * 2.3) * diff.raid * this.raidBonus * (this.broadcastActive ? 1.5 : 1));
    count = Math.max(3, Math.min(30, count));
    const dirs = [
      { n: "north", a: -Math.PI / 2 },
      { n: "east", a: 0 },
      { n: "south", a: Math.PI / 2 },
      { n: "west", a: Math.PI },
    ];
    const first = dirs[Math.floor(this.rng() * 4)]!;
    const second = this.day >= 4 ? dirs[(dirs.indexOf(first) + 1 + Math.floor(this.rng() * 3)) % 4]! : null;
    const pool = this.kindPool(true);
    this.raidQueue = [];
    for (let i = 0; i < count; i++) {
      const d = second && i % 2 === 1 ? second : first;
      // Screen-up is −z: "north" means −z.
      const a = d.a + (this.rng() - 0.5) * 0.5;
      const r = 78 + this.rng() * 14;
      let kind = pool[Math.floor(this.rng() * pool.length)]!;
      if (i === 0 && this.day >= 5) kind = "brute";
      this.raidQueue.push({ kind, x: HEARTH_POS.x + Math.cos(a) * r, z: HEARTH_POS.z + Math.sin(a) * r });
    }
    this.raidWarn = second ? `from the ${first.n} and ${second.n}` : `from the ${first.n}`;
  }

  private updateZombies(dt: number): void {
    const night = this.isNight();
    const wf = this.weather === 2 ? 0.65 : this.weather === 1 ? 0.82 : 1;
    const aggroR = (night ? 40 : 24) * wf;
    const diff = DIFFICULTY[this.difficulty];
    const hx = this.hearth?.x ?? HEARTH_POS.x;
    const hz = this.hearth?.z ?? HEARTH_POS.z;
    const live = this.zombies;
    this.flowT -= dt;
    if (this.flowT <= 0 && (this.flowDirty || this.raidActive)) {
      this.flowT = this.raidActive ? 2.5 : 0.5;
      this.flowDirty = false;
      this.flow.build(
        hx,
        hz,
        this.world.colliders,
        this.builds
          .filter((b) => b.kind !== "hearth")
          .map((b) => ({ box: b.box, hp: b.hp, passable: !!BUILDINGS[b.kind].passable, spikes: b.kind === "spikes" })),
      );
    }
    for (const z of live) {
      if (!z.alive) continue;
      if (z.dying > 0) {
        const before = z.dying;
        z.dying -= dt;
        z.vx = z.vz = 0;
        if (before > 8.2 && z.dying <= 8.2) this.fx.dust(z.x, z.z, z.kind === "brute" ? 1.6 : 0.9);
        if (z.dying <= 0) {
          z.alive = false;
          z.group.visible = false;
          z.rig.revive();
        }
        continue;
      }
      const ox = z.x;
      const oz = z.z;
      const def = ZDEFS[z.kind];
      z.alert = Math.max(0, z.alert - dt);
      z.flinch = Math.max(0, z.flinch - dt);
      z.slow = Math.max(0, z.slow - dt);
      const dxp = this.px - z.x;
      const dzp = this.pz - z.z;
      const dp = Math.hypot(dxp, dzp);
      if (!z.raid && dp > 135) {
        z.alive = false;
        z.group.visible = false;
        continue;
      }

      // Perception, a few times a second.
      z.senseT -= dt;
      if (z.senseT <= 0) {
        z.senseT = 0.2 + this.rng() * 0.15;
        z.sees = dp < aggroR * 1.6 && this.canSee(z, dp, night);
        if (z.sees) {
          z.alert = Math.max(z.alert, 7);
          z.lastX = this.px;
          z.lastZ = this.pz;
        }
      }
      // Pick a target.
      let tx = z.x;
      let tz = z.z;
      let mode: "player" | "survivor" | "hearth" | "wander" | "search" = "wander";
      let victim: Survivor | null = null;
      // Raiders march on the hearth and only break off for a player who gets close.
      const seesPlayer = z.sees && (!z.raid || dp < 16);
      const lastD = Math.hypot(z.lastX - z.x, z.lastZ - z.z);
      if (seesPlayer && this.phase !== "dead") {
        mode = "player";
        tx = this.px;
        tz = this.pz;
      } else if (z.alert > 0 && !z.raid && lastD > 1.5) {
        // Heard something or lost sight: go to where it was.
        mode = "search";
        tx = z.lastX;
        tz = z.lastZ;
      } else if (z.raid || dp < 60) {
        let best = z.raid ? 14 : 9;
        for (const s of this.survivors) {
          if (s.recruitable || s.away) continue;
          const d = Math.hypot(s.x - z.x, s.z - z.z);
          if (d < best) {
            best = d;
            victim = s;
          }
        }
        if (victim) {
          mode = "survivor";
          tx = victim.x;
          tz = victim.z;
        } else if (z.raid) {
          mode = "hearth";
          tx = hx;
          tz = hz;
        }
      }

      let dx = tx - z.x;
      let dz = tz - z.z;
      const d = Math.max(0.001, Math.hypot(dx, dz));
      dx /= d;
      dz /= d;
      // Raiders follow the flow field round the palisade to the nearest gap (or weakest wall).
      if (mode === "hearth" && d > 3 && this.flow.dir(z.x, z.z, this.flowV)) {
        dx = this.flowV.x;
        dz = this.flowV.z;
      }
      if (mode === "search" && d < 2) z.alert = Math.max(0, z.alert - dt * 2);
      let moveSpd = def.spd * (night ? 1.12 : 1);
      if (z.slow > 0) moveSpd *= 0.45;
      if (z.flinch > 0) moveSpd *= 0.25;
      const reach = def.r + (mode === "hearth" ? 1.2 : 0.95);

      if (mode !== "wander") {
        if (mode === "search") moveSpd *= 0.75;
        // Spitters keep their distance and lob acid.
        if (z.kind === "spitter" && d < 16) {
          z.spit -= dt;
          if (d < 10) moveSpd = 0;
          if (z.spit <= 0 && d > 3) {
            z.spit = 2.8;
            this.launchSpit(z, tx, tz, def.dmg * diff.zombieDmg);
          }
        }
        if (z.kind === "screamer" && dp < 24) {
          z.scream -= dt;
          if (z.scream <= 0) {
            z.scream = 7;
            this.audio.growl(this.panOf(z.x, z.z), 1.4, this.at(z.x, z.z, 1.6), "screamer", this.occluded(z.x, z.z));
            this.makeNoise(z.x, z.z, 40);
            this.spawnAcc = Math.min(this.spawnAcc, 0.3);
            this.toast("A screamer calls the dead", "bad");
          }
        }
        if (d > reach) {
          // Separation from neighbours
          let sx = 0;
          let sz = 0;
          for (const o of live) {
            if (o === z || !o.alive || o.dying > 0) continue;
            const ox = z.x - o.x;
            const oz = z.z - o.z;
            const od2 = ox * ox + oz * oz;
            const min = def.r + ZDEFS[o.kind].r + 0.15;
            if (od2 < min * min && od2 > 1e-6) {
              const od = Math.sqrt(od2);
              sx += (ox / od) * (min - od);
              sz += (oz / od) * (min - od);
            }
          }
          let mx = dx;
          let mz = dz;
          if (z.detour) {
            mx += -dz * z.detour * 1.4;
            mz += dx * z.detour * 1.4;
            const m = Math.hypot(mx, mz);
            mx /= m;
            mz /= m;
            z.detourT -= dt;
            if (z.detourT <= 0) z.detour = 0;
          }
          const nx = z.x + mx * moveSpd * dt + sx * 0.5;
          const nz = z.z + mz * moveSpd * dt + sz * 0.5;
          const c = this.collide(nx, nz, def.r, "zombie");
          const progressed = Math.hypot(c.x - z.x, c.z - z.z);
          z.x = c.x;
          z.z = c.z;
          if (c.hit) {
            // Something we built is in the way: tear at it.
            z.atk -= dt;
            if (z.atk <= 0) {
              z.atk = 1.1;
              const sd = def.dmg * def.siege * diff.zombieDmg * 0.9;
              this.damageBuild(c.hit, sd);
              this.debris(z.x + dx * 0.6, z.z + dz * 0.6, 2);
              if (Math.hypot(z.x - this.px, z.z - this.pz) < 50) this.audio.thud(this.panOf(z.x, z.z), 0.7, this.at(z.x, z.z, 1), this.occluded(z.x, z.z));
            }
          } else if (c.blocked && progressed < moveSpd * dt * 0.3 && !z.detour) {
            z.detour = this.rng() > 0.5 ? 1 : -1;
            z.detourT = 1.2 + this.rng();
          }
        } else {
          z.atk -= dt;
          // Wind up the swing so the blow lands with the animation.
          if (z.atk <= (z.kind === "brute" ? 0.5 : 0.28) && z.anim === 0) {
            z.anim = 1;
            z.rig.attack();
          }
          if (z.atk <= 0) {
            z.anim = 0;
            z.atk = z.kind === "runner" ? 0.8 : 1.1;
            const dmg = def.dmg * diff.zombieDmg;
            if (mode === "player") this.hurtPlayer(dmg, z);
            else if (mode === "survivor" && victim) this.hurtSurvivor(victim, dmg);
            else if (mode === "hearth" && this.hearth) {
              this.damageBuild(this.hearth, dmg * def.siege * 0.8);
              this.debris(hx, hz, 2);
            }
          }
        }
        const ty = Math.atan2(-dx, -dz);
        z.yaw += Math.atan2(Math.sin(ty - z.yaw), Math.cos(ty - z.yaw)) * Math.min(1, dt * 8);
      } else {
        z.screamT += dt;
        const wx = Math.sin(z.screamT * 0.3 + z.maxHp) * 0.5;
        const wz = Math.cos(z.screamT * 0.21 + z.maxHp) * 0.3;
        const c = this.collide(z.x + wx * dt, z.z + wz * dt, def.r, "zombie");
        z.x = c.x;
        z.z = c.z;
        if (Math.hypot(wx, wz) > 0.05) {
          const ty = Math.atan2(-wx, -wz);
          z.yaw += Math.atan2(Math.sin(ty - z.yaw), Math.cos(ty - z.yaw)) * Math.min(1, dt * 2);
        }
      }
      z.vx = (z.x - ox) / dt;
      z.vz = (z.z - oz) / dt;

      // Spike beds
      for (const b of this.builds) {
        if (b.kind !== "spikes") continue;
        if (Math.abs(z.x - b.x) < 1.3 && Math.abs(z.z - b.z) < 1.3) {
          z.slow = 0.4;
          z.hp -= 16 * dt;
          b.hp -= 1.5 * dt;
          if (b.hp <= 0) {
            this.removeBuild(b, true);
            break;
          }
          if (z.hp <= 0) {
            this.killZ(z, false, b.x, b.z);
            break;
          }
        }
      }

      z.growl -= dt;
      if (z.growl <= 0) {
        z.growl = 4 + this.rng() * 8;
        if (dp < 40) this.audio.growl(this.panOf(z.x, z.z), 0.9, this.at(z.x, z.z, 1.5), z.kind, this.occluded(z.x, z.z));
      }
      z.y = this.groundY(z.x, z.z);
      z.group.position.set(z.x, z.y, z.z);
      faceYaw(z.group, z.yaw);
    }
  }

  private hurtPlayer(d: number, from: Zombie | null, fromX?: number, fromZ?: number): void {
    if (this.invuln > 0 || this.phase === "dead") return;
    const sx = from ? from.x : (fromX ?? this.px);
    const sz = from ? from.z : (fromZ ?? this.pz);
    if (this.driving) {
      this.driving.hp -= d * 0.6;
      d *= 0.25;
    }
    this.health -= d;
    this.invuln = 0.45;
    this.lastHitX = sx;
    this.lastHitZ = sz;
    if (!this.driving) this.playerRig.hit(sx, sz, 0.55);
    this.shake = Math.max(this.shake, 0.35);
    // Angle of the attacker relative to where the camera faces.
    const ang = Math.atan2(sx - this.px, sz - this.pz);
    const camA = Math.atan2(this.fwd.x, this.fwd.z);
    this.dmgDir = ang - camA;
    this.dmgT = 1;
    this.audio.hurt(this.panOf(sx, sz) * 0.6);
    if (from && from.kind === "brute" && !this.driving) {
      const dx = this.px - from.x;
      const dz = this.pz - from.z;
      const dd = Math.max(0.3, Math.hypot(dx, dz));
      this.knockX = (dx / dd) * 9;
      this.knockZ = (dz / dd) * 9;
      this.shake = 0.6;
    }
    if (this.health <= 0) this.die("You fell");
  }

  private hurtSurvivor(s: Survivor, d: number): void {
    s.hp -= d;
    s.morale = Math.max(0, s.morale - 2);
    this.spray(s.x, this.groundY(s.x, s.z) + 1.2, s.z, 3);
    if (s.hp <= 0) this.loseSurvivor(s, `${s.name} was dragged down`);
  }

  private loseSurvivor(s: Survivor, msg: string): void {
    const i = this.survivors.indexOf(s);
    if (i < 0) return;
    this.survivors.splice(i, 1);
    disposeGroup(s.group);
    this.stats.lost++;
    this.lostThisNight = true;
    for (const o of this.survivors) if (!o.recruitable) o.morale = Math.max(0, o.morale - 15);
    if (msg) this.toast(msg, "bad");
  }

  private launchSpit(z: Zombie, tx: number, tz: number, dmg: number): void {
    const s = this.spits.find((q) => !q.live);
    if (!s) return;
    const dx = tx - z.x;
    const dz = tz - z.z;
    const d = Math.max(1, Math.hypot(dx, dz));
    const flight = d / 12;
    s.live = true;
    s.dmg = dmg;
    s.mesh.visible = true;
    s.mesh.position.set(z.x, z.y + 1.5, z.z);
    s.vx = dx / flight;
    s.vz = dz / flight;
    s.vy = (6 * flight * flight - 0.5) / flight;
    this.audio.spit(this.panOf(z.x, z.z), this.at(z.x, z.z, 1.5));
  }

  private updateSpits(dt: number): void {
    for (const s of this.spits) {
      if (!s.live) continue;
      s.vy -= 12 * dt;
      const p = s.mesh.position;
      p.x += s.vx * dt;
      p.y += s.vy * dt;
      p.z += s.vz * dt;
      this.fx.acid(p.x, p.y, p.z, false);
      let done = p.y <= this.groundY(p.x, p.z) + 0.05;
      if (!done && Math.hypot(p.x - this.px, p.z - this.pz) < 0.9 && p.y < this.py + 2) {
        this.hurtPlayer(s.dmg, null, p.x - s.vx, p.z - s.vz);
        done = true;
      }
      if (!done) {
        for (const sv of this.survivors) {
          if (sv.recruitable || sv.away) continue;
          if (Math.hypot(p.x - sv.x, p.z - sv.z) < 0.8 && p.y < 2) {
            this.hurtSurvivor(sv, s.dmg);
            done = true;
            break;
          }
        }
      }
      if (!done) {
        const b = this.structureAt(p.x, p.z);
        if (b && p.y < BUILDINGS[b.kind].h) {
          this.damageBuild(b, s.dmg);
          done = true;
        }
      }
      if (done) {
        s.live = false;
        s.mesh.visible = false;
        this.fx.acid(p.x, Math.max(this.groundY(p.x, p.z), p.y), p.z, true);
      }
    }
  }

  // ───────────────────────────── Survivors ─────────────────────────────

  private placeSurvivors(): void {
    for (const s of this.survivors) {
      s.group.visible = !s.away;
      s.group.position.set(s.x, this.groundY(s.x, s.z), s.z);
      faceYaw(s.group, s.yaw);
      const u = s.group.userData as SurvivorAnim;
      u.vx = u.vz = 0;
    }
  }

  /** A survivor's body; the rig rides on its root's userData. */
  private survivorRig(id: number, skin?: number, top?: number, bottom?: number): THREE.Group {
    const h = (n: number) => {
      const x = Math.sin(id * 12.9898 + n * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    const skins = [0xd8b4a0, 0xc09884, 0x9c7864, 0x6e4e3c, 0xd0a894];
    const tops = [0x6a7e92, 0x8e5e50, 0x7a8c5e, 0xa08a66, 0x56708a, 0xa84a38, 0x7a7a66];
    const bottoms = [0x3e4a62, 0x5a5040, 0x404040, 0x6a6250];
    const hairs = [0x1a1410, 0x3a2414, 0x6a4a2a, 0xa08050, 0x8a8a88];
    const rig = new Character("survivor", {
      skin: skin ?? skins[Math.floor(h(1) * skins.length)]!,
      top: top ?? tops[Math.floor(h(2) * tops.length)]!,
      bottom: bottom ?? bottoms[Math.floor(h(3) * bottoms.length)]!,
      hair: hairs[Math.floor(h(4) * hairs.length)]!,
      seed: id,
    });
    rig.root.userData = { rig, vx: 0, vz: 0, work: false, aimT: 0 } satisfies SurvivorAnim;
    this.scene.add(rig.root);
    return rig.root;
  }

  private jobSpot(s: Survivor, idx: number): { x: number; z: number } {
    const hx = HEARTH_POS.x;
    const hz = HEARTH_POS.z;
    const ring = (r: number, off: number) => ({
      x: hx + Math.cos(off) * r,
      z: hz + Math.sin(off) * r,
    });
    switch (s.job) {
      case "farm": {
        const plots = this.builds.filter((b) => b.kind === "farm" || b.kind === "greenhouse");
        const p = plots[idx % Math.max(1, plots.length)];
        return p ? { x: p.x + 1.4, z: p.z + 1.4 } : ring(4, s.id);
      }
      case "guard": {
        const towers = this.builds.filter((b) => b.kind === "tower");
        const t = towers[idx % Math.max(1, towers.length)];
        if (t) return { x: t.x, z: t.z + 1.8 };
        return ring(11, this.time * 0.05 + s.id * 2.1);
      }
      case "build": {
        const b = this.builds.filter((q) => q.hp < q.maxHp).sort((a, c) => a.hp / a.maxHp - c.hp / c.maxHp)[0];
        return b ? { x: b.x + 1, z: b.z + 1 } : ring(5, s.id);
      }
      case "cook": {
        const k = this.builds.find((b) => b.kind === "kitchen");
        return k ? { x: k.x, z: k.z + 2 } : ring(3, s.id);
      }
      case "heal": {
        const c = this.builds.find((b) => b.kind === "clinic");
        return c ? { x: c.x, z: c.z + 2 } : ring(2.6, s.id);
      }
      case "sleep": {
        const beds = this.builds.filter((b) => b.kind === "bed");
        const b = beds[idx % Math.max(1, beds.length)];
        return b ? { x: b.x, z: b.z } : ring(3, s.id);
      }
      default:
        return ring(3.2, s.id * 1.7);
    }
  }

  private updateSurvivors(dt: number): void {
    const counts = new Map<string, number>();
    for (const s of this.survivors) {
      if (s.away) {
        s.group.visible = false;
        continue;
      }
      s.group.visible = true;
      let tx = s.x;
      let tz = s.z;
      if (s.recruitable) {
        s.anim += dt;
        tx = s.x;
        tz = s.z;
        s.yaw = Math.atan2(-(this.px - s.x), -(this.pz - s.z));
      } else {
        const n = counts.get(s.job) ?? 0;
        counts.set(s.job, n + 1);
        const spot = this.jobSpot(s, n);
        tx = spot.x;
        tz = spot.z;
        // Guards off a tower close in on anything threatening the homestead.
        if (s.job === "guard" && !this.builds.some((b) => b.kind === "tower" && Math.hypot(b.x - s.x, b.z - s.z) < 3)) {
          let threat: Zombie | null = null;
          let td = 30;
          for (const z of this.zombies) {
            if (!z.alive || z.dying > 0) continue;
            const dh = Math.hypot(z.x - HEARTH_POS.x, z.z - HEARTH_POS.z);
            if (dh < td) {
              td = dh;
              threat = z;
            }
          }
          if (threat) {
            const dx = threat.x - s.x;
            const dz = threat.z - s.z;
            const d = Math.hypot(dx, dz);
            if (d > 9) {
              tx = s.x + (dx / d) * (d - 8);
              tz = s.z + (dz / d) * (d - 8);
            } else {
              tx = s.x;
              tz = s.z;
            }
          }
        }
        // Non-guards flee to the hearth when the dead are close.
        if (s.job !== "guard") {
          for (const z of this.zombies) {
            if (!z.alive || z.dying > 0) continue;
            if (Math.hypot(z.x - s.x, z.z - s.z) < 7) {
              tx = HEARTH_POS.x + Math.cos(s.id) * 2;
              tz = HEARTH_POS.z - 4 + Math.sin(s.id);
              break;
            }
          }
        }
      }
      const dx = tx - s.x;
      const dz = tz - s.z;
      const d = Math.hypot(dx, dz);
      const ua = s.group.userData as SurvivorAnim;
      ua.vx = ua.vz = 0;
      if (d > 0.4) {
        const spd = d > 6 ? 3.6 : 2.2;
        ua.vx = (dx / d) * spd;
        ua.vz = (dz / d) * spd;
        s.x += ua.vx * dt;
        s.z += ua.vz * dt;
        const ty = Math.atan2(-dx, -dz);
        s.yaw += Math.atan2(Math.sin(ty - s.yaw), Math.cos(ty - s.yaw)) * Math.min(1, dt * 9);
      }
      ua.work = !s.recruitable && d <= 0.4 && (s.job === "farm" || s.job === "cook" || s.job === "heal" || s.job === "build");
      ua.aimT = Math.max(0, ua.aimT - dt);
      s.group.position.set(s.x, this.groundY(s.x, s.z), s.z);
      faceYaw(s.group, s.yaw);

      if (!s.recruitable && s.job === "guard" && s.hp > 10) {
        s.atk -= dt;
        if (s.atk <= 0) {
          const tower = this.builds.find((b) => b.kind === "tower" && Math.hypot(b.x - s.x, b.z - s.z) < 3);
          const range = tower ? 20 : 14;
          let best: Zombie | null = null;
          let bd = range;
          for (const z of this.zombies) {
            if (!z.alive || z.dying > 0) continue;
            const zd = Math.hypot(z.x - s.x, z.z - s.z);
            if (zd < bd) {
              bd = zd;
              best = z;
            }
          }
          if (best && this.res.ammo >= 0.5) {
            s.atk = 0.8;
            this.res.ammo -= 0.5;
            const dmg = (9 + s.combat * 2.2) * (tower ? 1.5 : 1) * (0.6 + s.morale / 250);
            this.damageZombie(best, dmg, s.x, s.z, false);
            this.tracer(new THREE.Vector3(s.x, this.groundY(s.x, s.z) + (tower ? 5.4 : 1.4), s.z), new THREE.Vector3(best.x, best.y + 1.1, best.z));
            s.yaw = Math.atan2(-(best.x - s.x), -(best.z - s.z));
            (s.group.userData as SurvivorAnim).aimT = 1.4;
            if (Math.hypot(s.x - this.px, s.z - this.pz) < 90) this.audio.shot("pistol", this.at(s.x, s.z, 1.4), this.occluded(s.x, s.z));
          } else s.atk = 0.3;
        }
      }
    }
  }

  private updateTurrets(dt: number): void {
    const tuned = this.upgrades.has("sentries");
    for (const b of this.builds) {
      if (b.kind !== "turret") continue;
      if (this.power <= 0 || this.res.ammo < 0.3) continue;
      b.grow -= dt;
      if (b.grow > 0) continue;
      let best: Zombie | null = null;
      let bd = 24;
      for (const z of this.zombies) {
        if (!z.alive || z.dying > 0) continue;
        const d = Math.hypot(z.x - b.x, z.z - b.z);
        if (d < bd) {
          bd = d;
          best = z;
        }
      }
      if (!best) {
        b.grow = 0.2;
        continue;
      }
      b.grow = 0.32;
      this.res.ammo -= tuned ? 0.2 : 0.3;
      this.damageZombie(best, tuned ? 22 : 14, b.x, b.z, false);
      const gun = b.group.getObjectByName("gun");
      if (gun) b.group.rotation.y = Math.atan2(-(best.x - b.x), -(best.z - b.z));
      this.tracer(new THREE.Vector3(b.x, b.group.position.y + 1.0, b.z), new THREE.Vector3(best.x, best.y + 1.1, best.z));
      if (Math.hypot(b.x - this.px, b.z - this.pz) < 90) this.audio.shot("rifle", this.at(b.x, b.z, 1.1), this.occluded(b.x, b.z));
    }
  }

  private colonyTick(dtDay: number): void {
    const r = tickColony(dtDay, {
      survivors: this.survivors,
      builds: this.builds,
      res: this.res,
      isNight: this.isNight(),
      weather: this.weather,
      upgrades: this.upgrades,
      needs: DIFFICULTY[this.difficulty].needs,
      rng: this.rng,
    });
    this.power = r.power;
    for (const m of r.log) this.toast(m, m.includes("bleeding") || m.includes("did not") ? "bad" : "loot");
    for (const s of r.dead) {
      const told = r.log.some((m) => m.startsWith(s.name));
      this.loseSurvivor(s, told ? "" : `${s.name} died`);
    }
    for (const sr of r.scavReturns) {
      sr.s.x = HEARTH_POS.x + 2;
      sr.s.z = HEARTH_POS.z + 3;
    }
    // Farm crops visual
    for (const b of this.builds) {
      if (b.kind !== "farm" && b.kind !== "greenhouse") continue;
      const crop = b.group.getObjectByName("crop");
      if (crop) crop.scale.y = 0.25 + b.grow * 1.1;
    }
  }

  // ───────────────────────────── Time & raids ─────────────────────────────

  private updateTime(dt: number): void {
    const prev = this.tod;
    this.tod += dt / DAY_LEN;
    const crossed = (t: number) => prev < t && this.tod >= t;
    if (crossed(DUSK)) {
      this.planRaid();
      this.letterboxT = 4;
      this.showBanner("The herd is coming", this.raidWarn, 4);
      this.toast(`Dusk. ${this.raidQueue.length} of the dead are coming ${this.raidWarn}.`, "bad");
      this.audio.horn();
    }
    if (crossed(NIGHT_START)) {
      this.raidActive = true;
      this.raidSpawnT = 0;
      this.lostThisNight = false;
    }
    if (this.tod >= 1) {
      this.tod -= 1;
      this.day++;
    }
    if (prev < NIGHT_END && this.tod >= NIGHT_END && prev < this.tod) this.dawn();

    // Release the raid in waves.
    if (this.raidQueue.length) {
      this.raidSpawnT -= dt;
      if (this.raidActive && this.raidSpawnT <= 0) {
        this.raidSpawnT = 1.6;
        for (let i = 0; i < 2 && this.raidQueue.length; i++) {
          const q = this.raidQueue.shift()!;
          if (this.liveCount() >= MAX_ZOMBIES) this.cullFarAmbient();
          this.spawnZombie(q.kind, q.x, q.z, true);
        }
      }
    }
    if (this.raidActive && !this.raidQueue.length && this.liveCount(true) === 0 && !this.isNight()) {
      this.raidActive = false;
    }
  }

  private cullFarAmbient(): void {
    let far: Zombie | null = null;
    let fd = 0;
    for (const z of this.zombies) {
      if (!z.alive || z.raid) continue;
      const d = Math.hypot(z.x - this.px, z.z - this.pz);
      if (d > fd) {
        fd = d;
        far = z;
      }
    }
    if (far) {
      far.alive = false;
      far.group.visible = false;
    }
  }

  private dawn(): void {
    const held = !!this.hearth && this.phase !== "dead";
    if (!held) return;
    this.stats.nights++;
    this.raidBonus = 1;
    this.raidQueue = [];
    // Leftover raiders scatter at first light.
    for (const z of this.zombies) if (z.alive && z.raid) z.raid = false;
    this.raidActive = false;
    for (const s of this.survivors) if (!s.recruitable) s.morale = Math.min(100, s.morale + (this.lostThisNight ? 0 : 8));
    this.weather = this.rng() > 0.65 ? (this.rng() > 0.55 ? 1 : 2) : 0;
    const w = this.weather === 2 ? "A storm rolls in." : this.weather === 1 ? "Rain on the roofs." : "Clear skies.";
    this.letterboxT = 3.5;
    this.showBanner(`Day ${this.day}`, this.lostThisNight ? "The fire held. Not everyone did." : "The fire held", 4);
    this.toast(`Dawn. ${w}`, "info");
    this.audio.dawn();
    // Restock some caches far from the player.
    let restocked = 0;
    for (const l of this.world.loots) {
      if (!l.taken || l.special) continue;
      if (Math.hypot(l.x - this.px, l.z - this.pz) < 60) continue;
      if (this.rng() < 0.35) {
        l.taken = false;
        l.mesh.visible = true;
        restocked++;
      }
    }
    if (restocked) this.toast(`${restocked} caches look worth another visit`, "info");
    // Wanderers turn up every couple of days.
    this.recruitTimer++;
    const waiting = this.survivors.filter((s) => s.recruitable).length;
    if (this.recruitTimer >= 2 && waiting < 2) {
      this.recruitTimer = 0;
      const spots = LOCATIONS.filter((l) => l.id !== "home" && l.danger <= 3);
      const loc = spots[Math.floor(this.rng() * spots.length)]!;
      const g = this.survivorRig(this.nextId);
      const s = makeSurvivor(this.nextId++, this.rng, loc.x, loc.z + 10, g, true, new Set(this.survivors.map((q) => q.name)));
      this.survivors.push(s);
      this.toast(`Smoke over ${loc.name}. Someone is alive out there.`, "good");
    }
    // Low morale: someone may leave.
    for (const s of [...this.survivors]) {
      if (s.recruitable || s.morale > 15) continue;
      if (this.rng() < 0.4) this.loseSurvivor(s, `${s.name} left in the night. Morale was too low.`);
    }
    this.saveGame(false);
  }

  // ───────────────────────────── Events ─────────────────────────────

  private maybeEvent(): void {
    const home = this.survivors.filter((s) => !s.recruitable && !s.away);
    const id = pickEvent(
      this.rng,
      {
        day: this.day,
        survivors: home.length,
        freeBeds: this.builds.filter((b) => b.kind === "bed").length - home.length,
        radioMarked: this.radioMarked,
        dropActive: this.world.loots.some((l) => l.special === "drop" && !l.taken),
        res: this.res,
      },
      this.lastEvent,
    );
    if (!id) return;
    this.lastEvent = id;
    this.eventId = id;
    this.pre = this.phase;
    this.setPhase("event");
    this.audio.event();
  }

  private resolveEvent(choice: number): void {
    const id = this.eventId;
    if (!id) return;
    const ev = EVENTS[id];
    const ch = ev.choices[choice];
    if (!ch) return;
    if (ch.cost && !canAfford(this.res, ch.cost)) {
      this.toast(`Can't afford: ${costText(ch.cost)}`, "bad");
      return;
    }
    if (ch.cost) pay(this.res, ch.cost);
    const home = this.survivors.filter((s) => !s.recruitable && !s.away);
    if (id === "horde") {
      if (choice === 0) {
        this.raidBonus = 1.5;
        for (const s of home) s.morale = Math.min(100, s.morale + 8);
        this.toast("Tonight will be heavy. Your people stand taller.", "info");
      } else {
        this.raidBonus = 0.6;
        this.toast("The bait is laid. Fewer will come.", "good");
      }
    } else if (id === "merchant") {
      if (choice === 0) {
        addRes(this.res, { meds: 5 });
        this.toast("Traded  ·  +5 meds", "good");
      } else if (choice === 1) {
        addRes(this.res, { ammo: 24 });
        this.toast("Traded  ·  +24 ammo", "good");
      } else this.toast("The van rattles away", "info");
    } else if (id === "lost") {
      if (choice === 0) {
        const g = this.survivorRig(this.nextId);
        const s = makeSurvivor(this.nextId++, this.rng, HEARTH_POS.x + 3, HEARTH_POS.z + 4, g, false, new Set(this.survivors.map((q) => q.name)));
        this.survivors.push(s);
        this.stats.recruited++;
        this.toast(`${s.name} takes a bunk  ·  ${s.role}, ${s.trait.toLowerCase()}`, "good");
      } else this.toast("You send them down the road", "info");
    } else if (id === "dispute") {
      const a = home[Math.floor(this.rng() * home.length)];
      const b = home.find((s) => s !== a);
      if (a && b) {
        if (choice === 0) {
          a.morale = Math.min(100, a.morale + 10);
          b.morale = Math.max(0, b.morale - 10);
          this.toast(`${a.name} is pleased. ${b.name} sulks.`, "info");
        } else {
          a.morale = Math.min(100, a.morale + 5);
          b.morale = Math.min(100, b.morale + 5);
          this.toast(`${a.name} and ${b.name} shake on it`, "good");
        }
      }
    } else if (id === "sick") {
      const s = home[Math.floor(this.rng() * home.length)];
      if (s) {
        if (choice === 0) {
          s.hp = Math.min(100, s.hp + 25);
          this.toast(`${s.name} sleeps it off`, "good");
        } else {
          this.hurtSurvivor(s, 30);
          s.morale = Math.max(0, s.morale - 10);
          if (this.survivors.includes(s)) this.toast(`${s.name} burns with fever`, "bad");
        }
      }
    } else if (id === "raiders") {
      if (choice === 0) this.toast("Tithe paid. Engines fade.", "info");
      else {
        const pool = this.kindPool(true);
        for (let i = 0; i < 5 + Math.floor(this.day / 2); i++) {
          const a = (this.rng() - 0.5) * 0.8;
          this.spawnZombie(pool[Math.floor(this.rng() * pool.length)]!, HEARTH_POS.x + Math.cos(a) * 70, HEARTH_POS.z + Math.sin(a) * 70, true);
        }
        this.raidActive = true;
        this.toast("The Iron Dogs drove the dead to your fence. From the east.", "bad");
        this.audio.horn();
      }
    } else if (id === "radio") {
      if (choice === 0) {
        this.radioMarked = true;
        const cp = LOCATIONS.find((l) => l.id === "checkpoint")!;
        this.world.spawnCrate(cp.x - 4, cp.z + 2, "military cache", "cache");
        this.toast("A cache waits at the Checkpoint. It's on your map.", "good");
      } else this.toast("Silence is a kind of safety", "info");
    } else if (id === "drop") {
      if (choice === 0) {
        const spots = LOCATIONS.filter((l) => l.danger >= 3);
        const loc = spots[Math.floor(this.rng() * spots.length)]!;
        const x = loc.x + (this.rng() - 0.5) * 20;
        const z = loc.z + 14;
        this.world.spawnCrate(x, z, "supply drop", "drop");
        const pool = this.kindPool(false);
        for (let i = 0; i < 5; i++) this.spawnZombie(pool[Math.floor(this.rng() * pool.length)]!, x + (this.rng() - 0.5) * 16, z + (this.rng() - 0.5) * 16, false);
        this.toast(`The crate came down near ${loc.name}. So did the dead.`, "good");
      } else this.toast("You let it rot", "info");
    }
    this.eventId = "";
    this.closePanel();
  }

  // ───────────────────────────── Interaction ─────────────────────────────

  private findInteract(): Interact {
    if (this.phase !== "playing") return null;
    if (this.driving) return { label: `Leave the ${this.driving.kind}`, key: "F", run: () => this.exitVehicle() };
    let best: Interact = null;
    let bd = Infinity;
    const consider = (d: number, max: number, it: Interact) => {
      if (d < max && d < bd) {
        bd = d;
        best = it;
      }
    };
    for (const l of this.world.loots) {
      if (l.taken) continue;
      consider(Math.hypot(l.x - this.px, l.z - this.pz), 2.4, { label: `Scavenge ${l.label}`, key: "E", run: () => this.lootCrate(l) });
    }
    for (const s of this.survivors) {
      if (!s.recruitable) continue;
      consider(Math.hypot(s.x - this.px, s.z - this.pz), 2.6, {
        label: this.res.food >= 4 ? `Recruit ${s.name} (${s.role})  ·  4 food` : `${s.name} wants a meal first  ·  4 food`,
        key: "E",
        run: () => this.recruit(s),
      });
    }
    for (const v of this.vehicles) {
      const d = Math.hypot(v.mesh.position.x - this.px, v.mesh.position.z - this.pz);
      if (v.hp <= 0) {
        consider(d, 3.2, { label: `Repair the ${v.kind}  ·  6 metal`, key: "E", run: () => this.repairVehicle(v) });
      } else {
        consider(d, 3.2, {
          label: this.res.fuel > 0 ? `Drive the ${v.kind}` : `Drive the ${v.kind} (no fuel)`,
          key: "E",
          run: () => this.enterVehicle(v),
        });
      }
    }
    for (const b of this.builds) {
      const d = Math.max(0, Math.hypot(b.x - this.px, b.z - this.pz) - Math.max(b.box.maxx - b.box.minx, b.box.maxz - b.box.minz) / 2);
      if (b.kind === "radio") {
        const label = this.broadcastActive
          ? `Broadcasting  ·  ${Math.floor(this.broadcastProgress * 100)}%`
          : this.power > 0
            ? "Start the broadcast"
            : "The mast needs a fuelled generator";
        consider(d, 2.2, { label, key: "E", run: () => this.startBroadcast() });
        continue;
      }
      if (b.kind === "hearth") {
        consider(d, 1.6, { label: this.raidActive ? "The hearth  ·  hold the line" : "Sit by the fire  ·  save", key: "E", run: () => this.saveGame(true) });
      }
      if (b.kind === "workshop") {
        consider(d, 1.8, { label: "Workshop  ·  craft & upgrade", key: "E", run: () => this.openPanel("settle") });
      }
      if (b.hp < b.maxHp - 1 && b.kind !== "hearth") {
        const cost = Math.max(1, Math.ceil((b.maxHp - b.hp) / 15));
        consider(d - 0.01, 1.8, {
          label: `Repair ${BUILDINGS[b.kind].name.toLowerCase()} ${Math.ceil(b.hp)}/${b.maxHp}  ·  ${cost} wood`,
          key: "E",
          run: () => this.repair(b),
        });
      }
      if (b.kind === "hearth" && b.hp < b.maxHp - 1) {
        const cost = Math.max(1, Math.ceil((b.maxHp - b.hp) / 25));
        consider(d - 0.01, 1.6, { label: `Feed the fire ${Math.ceil(b.hp)}/${b.maxHp}  ·  ${cost} wood`, key: "E", run: () => this.repair(b) });
      }
    }
    return best;
  }

  private lootCrate(l: LootSpot): void {
    l.taken = true;
    l.mesh.visible = false;
    const mult = DIFFICULTY[this.difficulty].loot;
    const gain = lootTable(l.label, this.rng, mult);
    addRes(this.res, gain);
    this.stats.scavenged++;
    this.toast(`${l.label}  ·  ${gainText(gain) || "empty"}`, "loot");
    this.audio.pickup();
    const lab = l.label.toLowerCase();
    if ((lab.includes("shop") || lab.includes("diner")) && !this.owned.includes("shotgun")) {
      this.owned.push("shotgun");
      this.mag.shotgun = 6;
      this.toast("Found the Breacher — a shotgun. Press 3.", "good");
    }
    if ((lab.includes("ammo") || lab.includes("armory") || lab.includes("cache")) && !this.owned.includes("rifle")) {
      this.owned.push("rifle");
      this.mag.rifle = 24;
      this.toast("Found the Carbine — a rifle. Press 4.", "good");
    }
    if (l.special) {
      this.world.removeCrate(l);
    }
  }

  private recruit(s: Survivor): void {
    if (this.res.food < 4) {
      this.toast(`${s.name} wants a meal first  ·  4 food`, "bad");
      return;
    }
    this.res.food -= 4;
    s.recruitable = false;
    s.x = HEARTH_POS.x + 2;
    s.z = HEARTH_POS.z + 3;
    this.stats.recruited++;
    this.toast(`${s.name} heads for the farm. ${s.trait}.`, "good");
    this.audio.pickup();
  }

  private repair(b: Structure): void {
    const per = b.kind === "hearth" ? 25 : 15;
    const need = Math.ceil((b.maxHp - b.hp) / per);
    const pay2 = Math.min(need, Math.floor(this.res.wood));
    if (pay2 <= 0) {
      this.toast("Need wood", "bad");
      return;
    }
    this.res.wood -= pay2;
    b.hp = Math.min(b.maxHp, b.hp + pay2 * per);
    this.audio.build();
    this.debris(b.x, b.z, 3);
    this.toast(`Repaired  ·  −${pay2} wood`, "info");
  }

  private enterVehicle(v: Vehicle): void {
    this.driving = v;
    this.driveYaw = v.mesh.rotation.y;
    this.driveSpd = 0;
    this.px = v.mesh.position.x;
    this.pz = v.mesh.position.z;
    this.reloadT = 0;
    this.toast(this.res.fuel > 0 ? `WASD to drive  ·  run them down  ·  F to get out` : "No fuel in the stores", this.res.fuel > 0 ? "info" : "bad");
  }

  private repairVehicle(v: Vehicle): void {
    if (this.res.metal < 6) {
      this.toast("Need 6 metal", "bad");
      return;
    }
    this.res.metal -= 6;
    v.hp = 100;
    this.toast(`The ${v.kind} coughs back to life`, "good");
    this.audio.build();
  }

  private craft(id: string): void {
    if (!this.has("workshop")) return this.toast("Build a workshop first", "bad");
    const r = RECIPES.find((q) => q.id === id);
    if (!r) return;
    if (!canAfford(this.res, r.cost)) return this.toast(`Need ${costText(r.cost)}`, "bad");
    pay(this.res, r.cost);
    addRes(this.res, r.gain);
    this.toast(`${r.name}  ·  ${gainText(r.gain)}`, "good");
    this.audio.build();
  }

  private buyUpgrade(id: Upgrade): void {
    if (!this.has("workshop")) return this.toast("Build a workshop first", "bad");
    if (this.upgrades.has(id)) return;
    const u = UPGRADES[id];
    if (!canAfford(this.res, u.cost)) return this.toast(`Need ${costText(u.cost)}`, "bad");
    pay(this.res, u.cost);
    this.upgrades.add(id);
    for (const b of this.builds) {
      const before = b.maxHp;
      b.maxHp = structMaxHp(b.kind, this.upgrades);
      b.hp += b.maxHp - before;
    }
    this.toast(`${u.name} — done`, "good");
    this.audio.objective();
  }

  private startBroadcast(): void {
    if (this.broadcastActive) {
      this.toast(`Broadcasting  ·  ${Math.floor(this.broadcastProgress * 100)}%${this.power > 0 ? "" : "  ·  no power!"}`, "info");
      return;
    }
    if (this.power <= 0) {
      this.toast(this.has("generator") ? "The generator is out of fuel" : "Build a generator and keep it fuelled", "bad");
      return;
    }
    this.broadcastActive = true;
    this.broadcastPackT = 50;
    this.showBanner("On the air", "Hold until someone answers. The dead will hear it too.", 4.5);
    this.audio.horn();
  }

  private updateBroadcast(dt: number): void {
    if (!this.broadcastActive) return;
    if (!this.has("radio")) {
      this.broadcastActive = false;
      return;
    }
    if (this.power > 0) this.broadcastProgress += dt / DAY_LEN / BROADCAST_LEN;
    this.broadcastPackT -= dt;
    if (this.broadcastPackT <= 0 && !this.isNight()) {
      this.broadcastPackT = 70 + this.rng() * 30;
      const a = this.rng() * Math.PI * 2;
      const pool = this.kindPool(true);
      const n = 3 + Math.floor(this.day / 3);
      for (let i = 0; i < n; i++) {
        this.spawnZombie(pool[Math.floor(this.rng() * pool.length)]!, HEARTH_POS.x + Math.cos(a + i * 0.1) * 75, HEARTH_POS.z + Math.sin(a + i * 0.1) * 75, true);
      }
      this.toast("They heard the signal. More are coming.", "bad");
    }
    if (this.broadcastProgress >= 1) {
      this.broadcastProgress = 1;
      this.broadcastActive = false;
      this.objIndex = OBJECTIVES.length;
      clearSave();
      this.setPhase("won");
      this.audio.victory();
    }
  }

  private checkObjectives(): void {
    for (let guard = 0; guard < 3; guard++) {
      const o = OBJECTIVES[this.objIndex];
      if (!o) return;
      if (!this.objectiveDone(o.id)) return;
      if (o.reward) addRes(this.res, o.reward);
      this.toast(`Done: ${o.title}${o.reward ? "  ·  " + gainText(o.reward) : ""}`, "good");
      this.audio.objective();
      this.objIndex++;
    }
  }

  private objectiveProgress(): number {
    const o = OBJECTIVES[this.objIndex];
    if (!o) return 0;
    if (o.id === "scavenge") return Math.min(o.target ?? 0, this.stats.scavenged);
    if (o.id === "walls") return Math.min(o.target ?? 0, this.builds.filter((b) => b.kind === "wall" || b.kind === "gate").length);
    if (o.id === "rescue") return this.broadcastProgress;
    return 0;
  }

  private objectiveDone(id: (typeof OBJECTIVES)[number]["id"]): boolean {
    switch (id) {
      case "scavenge":
        return this.stats.scavenged >= 3;
      case "walls":
        return this.builds.filter((b) => b.kind === "wall" || b.kind === "gate").length >= 4;
      case "recruit":
        return !this.survivors.some((s) => s.id === this.nellId && s.recruitable);
      case "night":
        return this.stats.nights >= 1;
      case "generator":
        return this.has("generator");
      case "mast":
        return this.has("radio");
      case "broadcast":
        return this.broadcastActive || this.broadcastProgress > 0;
      case "rescue":
        return this.broadcastProgress >= 1;
    }
  }

  private objectiveTarget(): { x: number; z: number } | null {
    const o = OBJECTIVES[this.objIndex];
    if (!o) return null;
    if (o.id === "scavenge") {
      let best: LootSpot | null = null;
      let bd = Infinity;
      for (const l of this.world.loots) {
        if (l.taken) continue;
        const d = Math.hypot(l.x - this.px, l.z - this.pz);
        if (d < bd) {
          bd = d;
          best = l;
        }
      }
      return best ? { x: best.x, z: best.z } : null;
    }
    if (o.id === "recruit") {
      const n = this.survivors.find((s) => s.id === this.nellId);
      return n ? { x: n.x, z: n.z } : null;
    }
    if (o.id === "generator") return { x: 108, z: 98 };
    if (o.id === "broadcast" || o.id === "rescue") {
      const r = this.builds.find((b) => b.kind === "radio");
      return r ? { x: r.x, z: r.z } : null;
    }
    if (o.id === "mast") return { x: 6, z: -172 };
    return { x: HEARTH_POS.x, z: HEARTH_POS.z };
  }

  // ───────────────────────────── Feedback ─────────────────────────────

  private toast(text: string, tone: Toast["tone"]): void {
    const last = this.toasts[this.toasts.length - 1];
    if (last && last.text === text) {
      this.toastExp.set(last.id, this.time + 4);
      return;
    }
    const id = this.toastId++;
    this.toasts = [...this.toasts.slice(-4), { id, text, tone }];
    this.toastExp.set(id, this.time + (tone === "bad" || tone === "good" ? 5 : 4));
  }

  private tickToasts(_dt: number): void {
    if (!this.toasts.length) return;
    const keep = this.toasts.filter((t) => (this.toastExp.get(t.id) ?? 0) > this.time);
    if (keep.length !== this.toasts.length) {
      for (const t of this.toasts) if (!keep.includes(t)) this.toastExp.delete(t.id);
      this.toasts = keep;
    }
  }

  private showBanner(title: string, sub: string, t: number): void {
    this.banner = title;
    this.bannerSub = sub;
    this.bannerT = t;
  }

  private panOf(x: number, z: number): number {
    const dx = x - this.px;
    const dz = z - this.pz;
    const d = Math.max(0.01, Math.hypot(dx, dz));
    return (dx * this.right.x + dz * this.right.z) / d;
  }

  /** Blood from a hit; `fromX/Z` is where the blow came from so the spray carries on through. */
  private spray(x: number, y: number, z: number, n: number, fromX = x - 1, fromZ = z): void {
    const dx = x - fromX;
    const dz = z - fromZ;
    const d = Math.max(1e-3, Math.hypot(dx, dz));
    this.fx.blood(x, y, z, dx / d, dz / d, Math.min(1.6, n / 5));
  }

  private debris(x: number, z: number, n: number): void {
    this.fx.splinters(x, this.groundY(x, z) + 0.7, z, n >= 10);
  }

  private tracer(a: THREE.Vector3, b: THREE.Vector3): void {
    this.fx.tracer(a.x, a.y, a.z, b.x, b.y, b.z);
  }

  private updateFx(dt: number): void {
    for (const b of this.builds) {
      if (b.hitT > 0) {
        b.hitT -= dt;
        const k = Math.max(0, b.hitT) * 0.08;
        b.group.position.x = b.x + (this.rng() - 0.5) * k;
      } else if (b.group.position.x !== b.x) b.group.position.x = b.x;
    }
  }

  private spawnWorldEmitters(): void {
    for (const e of this.worldEmitters) this.fx.removeEmitter(e);
    this.worldEmitters = this.world.fires.map((p) => this.fx.addEmitter("fire", p, 26, 0.62));
  }

  /** Fires, chimneys and exhausts that belong to a structure. */
  private attachEmitters(st: Structure): void {
    const list: Emitter[] = [];
    const gy = st.group.position.y;
    if (st.kind === "hearth") list.push(this.fx.addEmitter("fire", new THREE.Vector3(st.x, gy + 0.12, st.z), 60, 1.15));
    if (st.kind === "kitchen") {
      const def = BUILDINGS.kitchen;
      const c = Math.cos(st.yaw);
      const sn = Math.sin(st.yaw);
      const lx = -def.w * 0.25;
      const lz = -def.d * 0.3;
      list.push(this.fx.addEmitter("chimney", new THREE.Vector3(st.x + lx * c + lz * sn, gy + def.h + 1.1, st.z - lx * sn + lz * c), 3, 0.8));
    }
    if (st.kind === "generator") {
      const def = BUILDINGS.generator;
      const c = Math.cos(st.yaw);
      const sn = Math.sin(st.yaw);
      const lx = def.w * 0.25;
      const lz = -def.d * 0.15;
      list.push(this.fx.addEmitter("exhaust", new THREE.Vector3(st.x + lx * c + lz * sn, gy + 1.6, st.z - lx * sn + lz * c), 5, 0.6));
    }
    if (list.length) this.buildEmitters.set(st, list);
  }

  /**
   * First solid thing a bullet meets along a ray: static colliders, structures or the ground.
   * `t0` skips everything between the camera and the player.
   */
  private traceShot(o: THREE.Vector3, d: THREE.Vector3, t0: number, maxT: number): { t: number; p: THREE.Vector3; n: THREE.Vector3; metal: boolean } | null {
    const ox = o.x + d.x * t0;
    const oy = o.y + d.y * t0;
    const oz = o.z + d.z * t0;
    const span = maxT - t0;
    let bestT = Infinity;
    const n = new THREE.Vector3(0, 1, 0);
    let metal = false;
    const hc = this.world.grid.rayCast(ox, oy, oz, d.x, d.y, d.z, span);
    if (hc) {
      bestT = hc.t;
      n.set(hc.nx, hc.ny, hc.nz);
      metal = this.rng() < 0.25;
    }
    for (const b of this.builds) {
      const def = BUILDINGS[b.kind];
      if (def.passable) continue;
      const box = { ...b.box, miny: b.group.position.y, maxy: b.group.position.y + def.h };
      const h = rayAabb(ox, oy, oz, d.x, d.y, d.z, box, Math.min(span, bestT));
      if (h && h.t < bestT) {
        bestT = h.t;
        n.set(h.nx, h.ny, h.nz);
        metal = b.kind === "turret" || b.kind === "generator" || b.kind === "radio";
      }
    }
    // Ground: march, then refine.
    const step = 0.6;
    let prevT = 0;
    for (let t = 0; t < Math.min(span, bestT); t += step) {
      const x = ox + d.x * t;
      const y = oy + d.y * t;
      const z = oz + d.z * t;
      if (y < this.groundY(x, z)) {
        let lo = prevT;
        let hi = t;
        for (let k = 0; k < 6; k++) {
          const m = (lo + hi) / 2;
          if (oy + d.y * m < this.groundY(ox + d.x * m, oz + d.z * m)) hi = m;
          else lo = m;
        }
        bestT = hi;
        this.terrain.normalAt(ox + d.x * hi, oz + d.z * hi, n);
        metal = false;
        break;
      }
      prevT = t;
    }
    if (!isFinite(bestT)) return null;
    return { t: t0 + bestT, p: new THREE.Vector3(ox + d.x * bestT, oy + d.y * bestT, oz + d.z * bestT), n, metal };
  }

  // ───────────────────────────── Visuals ─────────────────────────────

  private groundY(x: number, z: number): number {
    return this.terrain.heightAt(x, z);
  }

  private at(x: number, z: number, up = 1): { x: number; y: number; z: number } {
    return { x, y: this.groundY(x, z) + up, z };
  }

  /** Is a sound source hidden behind something solid from where the camera is? */
  private occluded(x: number, z: number): boolean {
    const c = this.camera.position;
    return this.world.grid.segmentBlocked(c.x, c.z, x, z, this.groundY(x, z) + 1.8);
  }

  private surfaceAt(x: number, z: number): "grass" | "dirt" | "road" | "wood" | "water" {
    const gy = this.groundY(x, z);
    if (WATER_LEVEL - gy > 0.08) return "water";
    if (roadDist(x, z) < 0.2) return "road";
    if (Math.abs(this.py - gy) > 0.05 && this.py > gy) return "wood";
    const [dirt, forest, mud] = this.terrain.ctrlAt(x, z);
    return dirt + mud + forest * 0.6 > 0.5 ? "dirt" : "grass";
  }

  /** Listener, ambience, music and weather sound, once per frame. */
  private updateAudio(dt: number): void {
    const c = this.camera;
    c.getWorldDirection(this.tmp);
    this.audio.setListener(c.position, this.tmp);
    this.audio.setWeather(this.weather, atmo.wind[2]!);
    if (this.hearth) this.audio.setFire(this.at(this.hearth.x, this.hearth.z, 0.4), Math.max(0.25, this.hearth.hp / this.hearth.maxHp));
    else this.audio.setFire(null, 0);
    const near = this.zombies.filter((z) => z.alive && z.dying <= 0 && (z.sees || z.alert > 0) && Math.hypot(z.x - this.px, z.z - this.pz) < 35).length;
    const threat = Math.min(1, near / 5 + (this.raidActive ? 0.35 : 0) + (this.health < 35 ? 0.2 : 0));
    this.threatK = threat;
    const dusk = this.tod >= DUSK && this.tod < NIGHT_START;
    const tension = this.phase === "title" ? 0 : dusk ? 0.85 : this.isNight() ? 0.5 : this.broadcastActive ? 0.6 : 0;
    this.audio.tick(dt, this.phase === "title" || this.phase === "dead" ? 0 : threat, tension);
    // Town streets ring; open fields don't.
    const place = nearestPlace(this.px, this.pz);
    const inTown = Math.hypot(place.x - this.px, place.z - this.pz) < 35 && (place.kind === "town" || place.kind === "hospital" || place.kind === "industrial");
    this.audio.setSpace(inTown ? 1 : 0);
    // Storms throw lightning; thunder follows at the speed of sound.
    if (this.weather === 2 && this.phase !== "title") {
      this.lightningT -= dt;
      if (this.lightningT <= 0) {
        this.lightningT = 5 + this.rng() * 14;
        this.skySys.lightning();
        this.audio.thunder(300 + this.rng() * 2200);
      }
    }
    this.captionT = Math.max(0, this.captionT - dt);
  }

  private worldCtx(): { terrain: Terrain; gen: TexGen; foliage: 0 | 1 | 2 | 3 } {
    return { terrain: this.terrain, gen: this.texgen, foliage: this.settings.gfx.foliage };
  }

  /** Rest a vehicle on the terrain: height from four contact points, pitch and roll to match. */
  private seatVehicle(g: THREE.Object3D, x: number, z: number, yaw: number): void {
    const L = 1.5;
    const W = 0.85;
    const sx = Math.sin(yaw);
    const cz = Math.cos(yaw);
    const hF = this.groundY(x + sx * L, z + cz * L);
    const hB = this.groundY(x - sx * L, z - cz * L);
    const hR = this.groundY(x + cz * W, z - sx * W);
    const hL = this.groundY(x - cz * W, z + sx * W);
    g.position.set(x, (hF + hB + hR + hL) / 4, z);
    g.rotation.set(-Math.atan2(hF - hB, L * 2), yaw, Math.atan2(hR - hL, W * 2), "YXZ");
  }

  /** Give the few real point lights to the light sources nearest the camera. */
  private updateLightPool(dt: number): void {
    const lights = this.world.lights;
    this.lightPoolT -= dt;
    const night = 1 - this.skySys.state.daylight;
    if (this.lightPoolT <= 0) {
      this.lightPoolT = 0.25;
      const cp = this.camera.position;
      const order = lights
        .map((l, i) => ({ i, d: l.pos.distanceToSquared(cp) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, this.lightPool.length);
      this.lightPool.forEach((pl, k) => {
        const o = order[k];
        pl.userData.src = o && o.d < 90 * 90 ? lights[o.i] : null;
      });
    }
    this.lightPool.forEach((pl, k) => {
      const src = pl.userData.src as (typeof lights)[number] | null;
      if (!src) {
        pl.intensity = 0;
        return;
      }
      const isFire = src.flicker > 0.2;
      const on = isFire ? 1 : THREE.MathUtils.smoothstep(night, 0.25, 0.7);
      pl.position.copy(src.pos);
      pl.color.setHex(src.color);
      pl.distance = src.range;
      const fl = 1 + Math.sin(this.time * 13 + k * 2.1) * src.flicker * 0.4 + Math.sin(this.time * 31 + k) * src.flicker * 0.25;
      pl.intensity = src.intensity * on * fl;
    });
    const lamp = matVC("lampGlow");
    lamp.emissiveIntensity = 0.6 + THREE.MathUtils.smoothstep(night, 0.25, 0.7) * 9;
  }

  private lowHealthK = 0;
  /** Drive sky, light rig and the colour grade from time of day, weather and the player's state. */
  private updateLook(dt: number): void {
    const sk = this.skySys;
    sk.update(this.tod, this.weather, dt, this.time, this.px, this.pz);
    const st = sk.state;
    const p = this.post.params;
    const day = st.daylight;
    const night = 1 - day;
    const golden = Math.max(0, 1 - Math.abs(st.elev - 3) / 9);
    const rain = this.weather === 2 ? 1 : this.weather === 1 ? 0.6 : 0;
    p.exposure = st.exposure;
    p.wb.setRGB(
      1 + golden * 0.07 - night * 0.1 - rain * 0.03,
      1 + golden * 0.01 - night * 0.025,
      1 - golden * 0.1 + night * 0.12 + rain * 0.05,
    );
    // AgX is neutral by design; this look restores the punch a daylight scene should have.
    p.saturation = 1.22 + golden * 0.08 - night * 0.3 - rain * 0.2;
    p.contrast = 1.1 + night * 0.04 - rain * 0.04;
    p.shadowTint.setRGB(0.96, 0.99, 1.05);
    p.highTint.setRGB(1.03 + golden * 0.04, 1.0, 0.96 - golden * 0.05);
    p.lift.setRGB(0.006, 0.008, 0.016).multiplyScalar(0.35 + night * 0.65);
    p.gain.setRGB(1, 1, 1);
    p.vignette = 0.22 + night * 0.12;
    const lightFromSun = st.elev > -3;
    p.sunDir.copy(lightFromSun ? st.sunDir : st.moonDir);
    p.sunColor.copy(lightFromSun ? st.glow : this.tmpColor.setRGB(0.4, 0.48, 0.7));
    p.shafts = (lightFromSun ? 1 : 0.4) * (this.weather === 2 ? 0 : this.weather === 1 ? 0.3 : 1);

    const dead = this.phase === "dead";
    const lowTarget = dead ? 0.85 : THREE.MathUtils.clamp((42 - this.health) / 34, 0, 1);
    this.lowHealthK += (lowTarget - this.lowHealthK) * Math.min(1, dt * 3);
    p.lowHealth = this.lowHealthK;
    p.hurt = Math.max(0, this.dmgT - 0.6) * 2.5 * Math.min(1, this.settings.shake + 0.3);
    if (this.phase === "title") {
      p.dofAmount = 0.32;
      p.focus = this.camera.position.distanceTo(this.tmp.set(0, 1.2, 1.5));
    } else if (dead) {
      p.dofAmount = 0.45;
      p.focus = this.camera.position.distanceTo(this.tmp.set(this.px, this.py + 0.8, this.pz));
    } else {
      p.dofAmount = 0;
      p.focus = this.ads ? 14 : 9;
    }
    this.audio.setNight(this.isNight());
  }
  private tmpColor = new THREE.Color();

  /** Pose every visible body for this frame. */
  private animate(dt: number): void {
    this.animFrame++;
    const cam = this.camera.position;
    const ground = this.groundFn;
    if (this.phase !== "title") {
      this.kickT = Math.max(0, this.kickT - dt * 9);
      this.aimHoldT = Math.max(0, this.aimHoldT - dt);
      if (this.meleeT >= 0) {
        this.meleeT += dt / 0.38;
        if (this.meleeT >= 1) this.meleeT = -1;
      }
      const w = WEAPONS[this.weapon];
      this.playerRig.update({
        dt,
        yaw: this.bodyYaw,
        vx: this.driving ? 0 : this.pvx,
        vz: this.driving ? 0 : this.pvz,
        aimPitch: (this.camPitch - 0.42) * 0.95,
        aiming: this.phase === "playing" && (this.ads || this.aimHoldT > 0) && this.weapon !== "knife",
        sprint: this.sprinting,
        weapon: this.weapon,
        reload: this.reloadT > 0 && !w.melee ? 1 - this.reloadT / w.reload : -1,
        recoil: this.kickT,
        melee: this.meleeT,
        ground,
      });
      this.playerRig.flash(this.flashT > 0);
      const mz = this.playerRig.muzzleWorld(this.muzzleV);
      if (mz) this.muzLight.position.copy(mz);
      this.muzLight.intensity = this.flashT > 0 ? 16 : 0;
    }
    for (let i = 0; i < this.zombies.length; i++) {
      const z = this.zombies[i]!;
      if (!z.alive || !z.group.visible) continue;
      const d2 = (z.x - cam.x) ** 2 + (z.z - cam.z) ** 2;
      const far = d2 > 55 * 55;
      // Distant bodies animate at half rate.
      if (far && (this.animFrame + i) % 2 === 1) continue;
      z.rig.update({
        dt: far ? dt * 2 : dt,
        yaw: z.yaw,
        vx: z.vx,
        vz: z.vz,
        ground: d2 < 45 * 45 ? ground : undefined,
        scream: z.kind === "screamer" && z.scream > 6.2,
      });
    }
    for (const s of this.survivors) {
      if (s.away) continue;
      const u = s.group.userData as SurvivorAnim;
      if (!u.rig) continue;
      const guard = s.job === "guard" && !s.recruitable;
      u.rig.setWeapon(guard ? "pistol" : null);
      u.rig.update({ dt, yaw: s.yaw, vx: u.vx, vz: u.vz, work: u.work, aiming: u.aimT > 0, weapon: guard ? "pistol" : null, aimPitch: 0.05, ground });
    }
  }

  private visuals(dt: number): void {
    setLodCenter(this.camera.position);
    this.updateLook(dt);
    this.animate(dt);
    this.updateLightPool(dt);
    this.updateAudio(dt);
    this.rain.update(dt, this.camera, this.weather, this.time, this.skySys.state.daylight, this.skySys.flashAmount);
    this.world.foliage.update(this.camera, this.pushV.set(this.px, this.py, this.pz));
    const flame = this.hearth?.group.getObjectByName("flame");
    const hearthK = this.hearth ? Math.max(0.25, this.hearth.hp / this.hearth.maxHp) : 0;
    if (flame) {
      const f = 1 + Math.sin(this.time * 13) * 0.08 + Math.sin(this.time * 7.3) * 0.06;
      flame.scale.set(hearthK * f, hearthK * (f + 0.1), hearthK * f);
    }
    this.fireLight.intensity = this.hearth ? (6 + Math.sin(this.time * 11) * 1.2 + Math.sin(this.time * 23.7) * 0.6) * hearthK : 0;
    if (flame) flame.visible = false;
    if (this.hearth) {
      const he = this.buildEmitters.get(this.hearth)?.[0];
      if (he) {
        he.rate = 18 + 52 * hearthK;
        he.scale = 0.55 + 0.6 * hearthK;
      }
    }
    for (const [b, list] of this.buildEmitters) {
      if (b.kind === "generator") for (const e of list) e.on = this.power > 0;
    }
    {
      const night = 1 - this.skySys.state.daylight;
      const L = 0.16 + this.skySys.state.daylight * 0.95;
      this.fx.setLight(L * 1.02, L, L * 0.97);
      if (night > 0.6 && this.weather === 0 && this.phase !== "title") this.fx.fireflies(this.px, this.pz, 0.35 * night);
      const ws = atmo.wind[2]! * 1.6;
      const cp = this.camera.position;
      this.fx.update(dt, this.camera, atmo.wind[0]! * ws, atmo.wind[1]! * ws, (p) => p.distanceToSquared(cp) < 120 * 120);
    }

    if (this.phase === "title") {
      const t = this.titleT;
      this.camera.position.set(Math.sin(t * 0.08) * 16, 7.5, 18 + Math.cos(t * 0.07) * 5);
      this.camera.lookAt(0, 1.2, 1);
      return;
    }
    const build = this.phase === "build";
    const dead = this.phase === "dead";
    const rm = this.settings.reduceMotion;
    // Cinematic bars for dusk, dawn, death and the ending.
    this.letterboxT = Math.max(0, this.letterboxT - dt);
    const lbTarget = dead || this.phase === "won" || this.letterboxT > 0 ? 1 : 0;
    this.letterboxK += (lbTarget - this.letterboxK) * Math.min(1, dt * 2.5);
    this.post.params.letterbox = this.letterboxK;
    if (this.photo) {
      const r = this.photoDist;
      const cp = Math.cos(this.photoPitch);
      this.camPos.set(
        this.px + Math.sin(this.photoYaw) * cp * r,
        this.py + 1.2 + Math.sin(this.photoPitch) * r,
        this.pz + Math.cos(this.photoYaw) * cp * r,
      );
      this.camPos.y = Math.max(this.camPos.y, this.groundY(this.camPos.x, this.camPos.z) + 0.3);
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.px, this.py + 1.1, this.pz);
      this.post.params.dofAmount = 0.5;
      this.post.params.focus = r;
      this.post.params.letterbox = 0;
      this.drawMaps();
      return;
    }
    if (dead) {
      // Slow orbit around the body.
      this.deathCamA += dt * 0.22;
      const r = 4.2;
      this.camPos.set(this.px + Math.cos(this.deathCamA) * r, this.py + 2.3, this.pz + Math.sin(this.deathCamA) * r);
      this.camPos.y = Math.max(this.camPos.y, this.groundY(this.camPos.x, this.camPos.z) + 0.6);
      this.camera.position.lerp(this.camPos, 1 - Math.exp(-dt * 2));
      this.camera.lookAt(this.px, this.py + 0.4, this.pz);
      this.drawMaps();
      return;
    }
    const dist = build ? 17 : this.driving ? 9 : this.ads ? 2.5 : 4.3;
    const height = build ? 12 : this.driving ? 2.6 : this.ads ? 1.5 : 1.55;
    const lookY = build ? 0 : 1.35;
    const shoulder = build ? 0 : this.ads ? 0.72 : 0.82;
    this.tmp.copy(this.fwd).multiplyScalar(-Math.cos(this.camPitch) * dist);
    this.camPos.set(this.px, this.py + height + Math.sin(this.camPitch) * dist * 0.55, this.pz).add(this.tmp);
    this.camPos.x += this.right.x * shoulder;
    this.camPos.z += this.right.z * shoulder;
    // Collision: pull in along the boom when walls, structures or the ground get in the way.
    if (!build) {
      const pv = this.tmp2.set(this.px + this.right.x * shoulder * 0.5, this.py + 1.6, this.pz + this.right.z * shoulder * 0.5);
      const toCam = this.tmp.copy(this.camPos).sub(pv);
      const len = toCam.length();
      toCam.divideScalar(Math.max(1e-4, len));
      let hitT = len;
      const hc = this.world.grid.rayCast(pv.x, pv.y, pv.z, toCam.x, toCam.y, toCam.z, len);
      if (hc) hitT = Math.min(hitT, hc.t);
      for (const b of this.builds) {
        const def = BUILDINGS[b.kind];
        if (def.passable || def.h < 1.5) continue;
        const box = { ...b.box, miny: b.group.position.y, maxy: b.group.position.y + def.h };
        const h = rayAabb(pv.x, pv.y, pv.z, toCam.x, toCam.y, toCam.z, box, hitT);
        if (h) hitT = Math.min(hitT, h.t);
      }
      const target = Math.max(0.6, hitT - 0.3);
      // Snap in fast, ease back out slowly.
      this.camCol += (target - this.camCol) * (target < this.camCol ? 1 : Math.min(1, dt * 2.5));
      this.camCol = Math.min(this.camCol, len);
      this.camPos.copy(pv).addScaledVector(toCam, this.camCol);
    }
    // Head bob while moving on foot.
    if (!rm && !build && !this.driving && this.grounded && this.speed > 0.6) {
      const k = Math.min(1, this.speed / SPRINT) * (this.ads ? 0.3 : 1);
      this.camPos.y += Math.sin(this.bob * 2) * 0.035 * k;
      this.camPos.x += this.right.x * Math.sin(this.bob) * 0.025 * k;
      this.camPos.z += this.right.z * Math.sin(this.bob) * 0.025 * k;
    }
    // Trauma shake: smooth noise on position and roll, scaled by trauma².
    const trauma = Math.min(1, this.shake * 1.6) * this.settings.shake * (rm ? 0.35 : 1);
    const tr2 = trauma * trauma;
    const tt = this.time;
    const n1 = Math.sin(tt * 37.1) * 0.6 + Math.sin(tt * 59.3 + 1.3) * 0.4;
    const n2 = Math.sin(tt * 41.7 + 2.1) * 0.6 + Math.sin(tt * 67.9 + 0.7) * 0.4;
    const n3 = Math.sin(tt * 29.3 + 4.2) * 0.7 + Math.sin(tt * 51.1) * 0.3;
    this.camPos.x += this.right.x * n1 * tr2 * 0.18;
    this.camPos.z += this.right.z * n1 * tr2 * 0.18;
    this.camPos.y += n2 * tr2 * 0.12;
    this.camPos.y = Math.max(this.camPos.y, this.groundY(this.camPos.x, this.camPos.z) + 0.45);
    this.camera.position.lerp(this.camPos, 1 - Math.exp(-dt * (this.ads ? 16 : 10)));
    this.lookAt.set(
      this.px + this.fwd.x * (build ? 6 : 2.4) + this.right.x * shoulder * 0.4,
      this.py + lookY - (this.camPitch - 0.5) * 0.8,
      this.pz + this.fwd.z * (build ? 6 : 2.4) + this.right.z * shoulder * 0.4,
    );
    this.camera.lookAt(this.lookAt);
    if (tr2 > 0.001) {
      this.camera.rotateZ(n3 * tr2 * 0.04);
      this.camera.rotateX(n2 * tr2 * 0.015);
    }
    // FOV: tighter when aiming, wider at a sprint, a punch when hurt.
    const fov =
      this.settings.fov * (this.ads ? 0.78 : 1) +
      (this.sprinting && !this.ads ? 7 : 0) * (rm ? 0.4 : 1) +
      (this.driving ? Math.min(8, this.speed * 0.4) : 0) +
      this.dmgT * 2.5 * (rm ? 0 : 1);
    if (Math.abs(this.camera.fov - fov) > 0.05) {
      this.camera.fov += (fov - this.camera.fov) * Math.min(1, dt * 9);
      this.camera.updateProjectionMatrix();
    }
    this.drawMaps();
  }

  private mapData(): MapData {
    return {
      px: this.px,
      pz: this.pz,
      yaw: this.camYaw,
      builds: this.builds.map((b) => ({
        x: b.x,
        z: b.z,
        w: b.box.maxx - b.box.minx,
        d: b.box.maxz - b.box.minz,
        hp: b.hp / b.maxHp,
        kind: b.kind,
      })),
      zombies: this.zombies
        .filter((z) => z.alive && z.dying <= 0 && (z.raid || Math.hypot(z.x - this.px, z.z - this.pz) < 70))
        .map((z) => ({ x: z.x, z: z.z, raid: z.raid })),
      survivors: this.survivors.filter((s) => !s.away).map((s) => ({ x: s.x, z: s.z, recruit: !!s.recruitable })),
      loots: this.world.loots.filter((l) => !l.taken).map((l) => ({ x: l.x, z: l.z, special: !!l.special })),
      vehicles: this.vehicles.map((v) => ({ x: v.mesh.position.x, z: v.mesh.position.z, wrecked: v.hp <= 0 })),
      objective: this.objectiveTarget(),
      t: this.time,
    };
  }

  private drawMaps(): void {
    if (this.hudAcc % 6 !== 0) return;
    const mini = mapCanvases.mini;
    const big = this.phase === "map" ? mapCanvases.big : null;
    if (!mini && !big) return;
    const data = this.mapData();
    if (mini && mini.isConnected) {
      const ctx = mini.getContext("2d");
      if (ctx) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = Math.round(mini.clientWidth * dpr);
        const h = Math.round(mini.clientHeight * dpr);
        if (mini.width !== w || mini.height !== h) {
          mini.width = w;
          mini.height = h;
        }
        drawMap(ctx, w, h, this.px, this.pz, 1.5 * dpr, data, false);
      }
    }
    if (big && big.isConnected) {
      const ctx = big.getContext("2d");
      if (ctx) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = Math.round(big.clientWidth * dpr);
        const h = Math.round(big.clientHeight * dpr);
        if (big.width !== w || big.height !== h) {
          big.width = w;
          big.height = h;
        }
        drawMap(ctx, w, h, 0, 0, Math.min(w, h) / (MAP * 2 + 10), data, true);
      }
    }
  }

  private perfPatch(): Partial<HudState> {
    if (!this.settings.gfx.perfHud) return {};
    if (this.time - this.perfT < 0.5) return {};
    this.perfT = this.time;
    const info = this.renderer.info.render;
    const sz = this.post.internalSize;
    return {
      perf: {
        fps: Math.round(1000 / Math.max(1, this.post.frameMs)),
        ms: Math.round(this.post.frameMs * 10) / 10,
        scale: Math.round(this.post.scale * 100) / 100,
        draws: info.calls,
        tris: info.triangles,
        res: `${sz.w}×${sz.h}`,
      },
    };
  }

  private clock(): string {
    const h = Math.floor(this.tod * 24);
    const m = Math.floor((this.tod * 24 - h) * 60);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  private aimTarget(): Zombie | null {
    if (this.phase !== "playing" || this.driving) return null;
    const ray = this.aimRay();
    const camToPlayer = this.tmp2.set(this.px, this.py + 1.4, this.pz).sub(ray.origin).dot(ray.direction);
    let best: Zombie | null = null;
    let bt = Infinity;
    for (const z of this.zombies) {
      if (!z.alive || z.dying > 0) continue;
      const def = ZDEFS[z.kind];
      const t = this.tmp.set(z.x, z.y + def.h * 0.55, z.z).sub(ray.origin).dot(ray.direction);
      if (t < camToPlayer || t > 70) continue;
      const px = ray.origin.x + ray.direction.x * t;
      const pz = ray.origin.z + ray.direction.z * t;
      if ((px - z.x) ** 2 + (pz - z.z) ** 2 > (def.r * 1.6) ** 2) continue;
      if (t < bt) {
        bt = t;
        best = z;
      }
    }
    return best;
  }

  private syncHud(): void {
    this.hudAcc++;
    if (this.hudAcc % 4 !== 0 && this.phase === "playing") return;
    if (this.phase === "title" && this.hudAcc % 30 !== 0) return;
    const loc = nearestPlace(this.px, this.pz);
    const live = this.survivors.filter((s) => !s.recruitable);
    const w = WEAPONS[this.weapon];
    const tgt = this.aimTarget();
    const res = {} as Record<ResourceId, number>;
    for (const k of Object.keys(this.res) as ResourceId[]) res[k] = Math.floor(this.res[k]);
    patchHud({
      phase: this.phase,
      day: this.day,
      clock: this.clock(),
      tod: this.tod,
      isNight: this.isNight(),
      weather: this.weather === 2 ? "Storm" : this.weather === 1 ? "Rain" : "Clear",
      place: Math.hypot(this.px - HEARTH_POS.x, this.pz - HEARTH_POS.z) < HOME_RADIUS ? "Hearth Farm" : loc.name,
      placeDanger: Math.hypot(this.px - HEARTH_POS.x, this.pz - HEARTH_POS.z) < HOME_RADIUS ? 1 : loc.danger,
      health: this.health,
      stamina: this.stamina,
      hunger: this.hunger,
      thirst: this.thirst,
      weaponId: this.weapon,
      ammo: this.mag[this.weapon],
      mag: w.mag,
      reloading: this.reloadT > 0 ? 1 - this.reloadT / w.reload : 0,
      owned: [...this.owned],
      ads: this.ads,
      driving: !!this.driving,
      pop: live.length + 1,
      morale: live.reduce((a, s) => a + s.morale, 0) / Math.max(1, live.length),
      res,
      cap: storeCap(this.builds),
      power: this.power,
      beds: this.builds.filter((b) => b.kind === "bed").length,
      hearthHp: this.hearth?.hp ?? 0,
      hearthMax: this.hearth?.maxHp ?? 1,
      damaged: this.builds.filter((b) => b.kind !== "hearth" && b.hp < b.maxHp * 0.5).length,
      raidActive: this.raidActive,
      raidLeft: this.liveCount(true) + this.raidQueue.length,
      raidWarn: this.tod >= DUSK && this.tod < NIGHT_START ? this.raidWarn : "",
      toasts: this.toasts,
      banner: this.banner,
      bannerSub: this.bannerSub,
      interact: this.interact?.label ?? (this.phase === "build" ? this.buildReason : ""),
      interactKey: this.interact?.key ?? "",
      eventId: this.eventId,
      survivors: live.map((s) => ({
        id: s.id,
        name: s.name,
        role: s.role,
        job: s.job,
        hp: s.hp,
        morale: s.morale,
        hunger: s.hunger,
        fatigue: s.fatigue,
        trait: s.trait,
        combat: s.combat,
        farm: s.farm,
        build: s.build,
        medical: s.medical,
        away: s.away,
        awayLeft: s.away ? Math.ceil(s.awayT * DAY_LEN) : 0,
      })),
      objIndex: this.objIndex,
      objProgress: this.objectiveProgress(),
      coarse: this.input.coarse,
      locked: this.input.pointerLocked,
      buildId: this.buildId,
      buildValid: this.buildValid,
      buildReason: this.buildReason,
      seed: this.seed,
      difficulty: this.difficulty,
      stats: { ...this.stats },
      target: tgt
        ? { name: ZDEFS[tgt.kind].name, hp: Math.max(0, tgt.hp), max: tgt.maxHp, armored: ZDEFS[tgt.kind].frontArmor < 1 }
        : null,
      hitT: this.hitT,
      killT: this.killT,
      dmgDir: this.dmgDir,
      dmgT: this.dmgT,
      broadcastActive: this.broadcastActive,
      broadcastProgress: this.broadcastProgress,
      broadcastPowered: this.power > 0,
      upgrades: [...this.upgrades],
      hasWorkshop: this.has("workshop"),
      hasKitchen: this.has("kitchen"),
      deathReason: this.deathReason,
      caption: this.captionT > 0 ? this.captionText : "",
      photo: this.photo,
      ...this.perfPatch(),
    });
  }
}

function overlap(a: Aabb, b: Aabb, m: number): boolean {
  return a.minx < b.maxx - m && a.maxx > b.minx + m && a.minz < b.maxz - m && a.maxz > b.minz + m;
}

/* ─────────────────────────────────────────────────────────────
   Sound engine — ambient track + tiny WebAudio chimes.
   The music file is the one supplied in 背景音乐.mp4, converted
   to public/audio/our-song.m4a.
   ───────────────────────────────────────────────────────────── */

type Listener = (state: SoundState) => void;

export type SoundState = {
  enabled: boolean;
  playing: boolean;
  music: number;
  effects: number;
};

const STORAGE_KEY = "ulu:sound";

const readStored = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<SoundState>;
  } catch {
    return null;
  }
};

export class SoundEngine {
  private ambient: HTMLAudioElement;
  private ctx: AudioContext | null = null;
  private enabled = true;
  private music = 0.55;
  private effects = 0.6;
  private fadeRaf = 0;
  private listeners = new Set<Listener>();

  constructor(src = "/audio/our-song.m4a") {
    const stored = readStored();
    if (stored) {
      if (typeof stored.enabled === "boolean") this.enabled = stored.enabled;
      if (typeof stored.music === "number") this.music = stored.music;
      if (typeof stored.effects === "number") this.effects = stored.effects;
    }

    this.ambient = new Audio();
    this.ambient.src = src;
    this.ambient.loop = true;
    this.ambient.preload = "auto";
    this.ambient.volume = 0;

    this.ambient.addEventListener("play", () => this.emit());
    this.ambient.addEventListener("pause", () => this.emit());
  }

  get state(): SoundState {
    return {
      enabled: this.enabled,
      playing: !this.ambient.paused && !this.ambient.ended,
      music: this.music,
      effects: this.effects,
    };
  }

  onChange(fn: Listener) {
    this.listeners.add(fn);
    fn(this.state);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    const state = this.state;
    this.listeners.forEach((fn) => fn(state));
  }

  private persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ enabled: this.enabled, music: this.music, effects: this.effects })
      );
    } catch {
      /* private mode — sound still works for the session */
    }
  }

  private fadeTo(target: number, duration = 700) {
    cancelAnimationFrame(this.fadeRaf);
    const from = this.ambient.volume;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.ambient.volume = Math.min(1, Math.max(0, from + (target - from) * eased));
      if (progress < 1) {
        this.fadeRaf = requestAnimationFrame(step);
      } else if (target === 0) {
        this.ambient.pause();
      }
    };

    this.fadeRaf = requestAnimationFrame(step);
  }

  async start() {
    if (!this.enabled) return;
    this.ambient.volume = 0;
    try {
      await this.ambient.play();
      this.fadeTo(this.music * 0.82, 1400);
    } catch {
      // Autoplay is blocked until a real gesture. Keep the intent; the next
      // click on any sound control will retry.
    }
    this.emit();
  }

  stop() {
    this.fadeTo(0, 500);
    this.emit();
  }

  toggle() {
    this.enabled = !this.enabled;
    this.persist();
    if (this.enabled) void this.start();
    else this.stop();
    this.emit();
    return this.enabled;
  }

  setMusic(value: number) {
    this.music = Math.min(1, Math.max(0, value));
    this.persist();
    if (this.enabled && !this.ambient.paused) this.ambient.volume = this.music * 0.82;
    this.emit();
  }

  setEffects(value: number) {
    this.effects = Math.min(1, Math.max(0, value));
    this.persist();
    this.emit();
  }

  private ensureContext() {
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  /** A soft, bell-like chime for the magic button. */
  chime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.value = this.effects * 0.16;
    master.connect(ctx.destination);

    const notes = [
      { f: 880, t: 0, d: 1.5, g: 0.5 },
      { f: 1318.5, t: 0.04, d: 1.2, g: 0.3 },
      { f: 1760, t: 0.09, d: 1.0, g: 0.16 },
    ];

    notes.forEach(({ f, t, d, g }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.0001, now + t);
      gain.gain.exponentialRampToValueAtTime(g, now + t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + t + d);
      osc.connect(gain).connect(master);
      osc.start(now + t);
      osc.stop(now + t + d + 0.05);
    });

    const shimmer = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    shimmer.type = "triangle";
    shimmer.frequency.setValueAtTime(2400, now);
    shimmer.frequency.exponentialRampToValueAtTime(3400, now + 0.5);
    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.exponentialRampToValueAtTime(0.05, now + 0.05);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    shimmer.connect(shimmerGain).connect(master);
    shimmer.start(now);
    shimmer.stop(now + 0.8);
  }

  /** A quieter tick for toggles / cards. */
  tick() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.09);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(this.effects * 0.045, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }
}

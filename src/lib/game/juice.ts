"use client";

/**
 * Engine-neutral game-feel helpers based on trauma camera shake,
 * unscaled-time hit-stop deadlines, and optional synthesized Web Audio cues.
 */

export type FeedbackTier = "small" | "medium" | "large";

export class TraumaCameraShake {
  private trauma = 0;
  private phase = 0;
  private readonly decay: number;
  private readonly maxOffset: number;
  private readonly maxRoll: number;

  constructor(decay = 1.45, maxOffset = 0.28, maxRoll = 0.035) {
    this.decay = decay;
    this.maxOffset = maxOffset;
    this.maxRoll = maxRoll;
  }

  public add(amount: number): void {
    this.trauma = Math.min(1, Math.max(0, this.trauma + Math.max(0, amount)));
  }

  public triggerTier(tier: FeedbackTier): void {
    if (tier === "small") this.add(0.18);
    else if (tier === "medium") this.add(0.45);
    else this.add(0.82);
  }

  public reset(): void {
    this.trauma = 0;
  }

  /**
   * Advances trauma in real unscaled seconds (safe during hit-stop freezes).
   * Uses layered incommensurate sines instead of random jitter.
   */
  public step(
    realDt: number,
    strengthScale: number,
  ): { x: number; y: number; roll: number } {
    if (this.trauma <= 0.0001 || strengthScale <= 0) {
      if (this.trauma > 0) {
        this.trauma = Math.max(0, this.trauma - this.decay * realDt);
      }
      return { x: 0, y: 0, roll: 0 };
    }

    this.trauma = Math.max(0, this.trauma - this.decay * realDt);
    const shake = this.trauma * this.trauma * strengthScale;
    this.phase += realDt * 32;

    const nx =
      0.6 * Math.sin(this.phase * 1.7 + 0.4) +
      0.4 * Math.sin(this.phase * 2.9 + 1.3);
    const ny =
      0.6 * Math.sin(this.phase * 2.1 + 2.2) +
      0.4 * Math.sin(this.phase * 3.4 + 0.8);
    const nr =
      0.6 * Math.sin(this.phase * 1.3 + 4.1) +
      0.4 * Math.sin(this.phase * 2.5 + 2.9);

    return {
      x: nx * this.maxOffset * shake,
      y: ny * this.maxOffset * 0.72 * shake,
      roll: nr * this.maxRoll * shake,
    };
  }
}

export class HitStopController {
  private untilMs = 0;
  private slowScale = 0.06;

  /**
   * Extends the active freeze deadline so overlapping hits never restore
   * normal time early.
   */
  public trigger(durationSec: number, slow = 0.06): void {
    if (durationSec <= 0) return;
    const now = performance.now();
    this.untilMs = Math.max(this.untilMs, now + durationSec * 1000);
    this.slowScale = Math.min(this.slowScale, Math.max(0, slow));
  }

  public getTimeScale(): number {
    if (this.untilMs <= 0) return 1;
    if (performance.now() >= this.untilMs) {
      this.untilMs = 0;
      this.slowScale = 0.06;
      return 1;
    }
    return this.slowScale;
  }

  public reset(): void {
    this.untilMs = 0;
    this.slowScale = 0.06;
  }
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

export type GameSfxType = "mech" | "shield" | "forge" | "nitro" | "click";

export function playGameSfx(type: GameSfxType, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === "mech") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.start(now);
    osc.stop(now + 0.25);
  } else if (type === "shield") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.18);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.23);
  } else if (type === "forge") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.34);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.start(now);
    osc.stop(now + 0.38);
  } else if (type === "nitro") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.28);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.start(now);
    osc.stop(now + 0.34);
  } else {
    osc.type = "sine";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.06);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.start(now);
    osc.stop(now + 0.08);
  }
}

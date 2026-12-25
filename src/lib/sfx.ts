import { useSyncExternalStore } from 'react';

/** Small synthesised sound effects (Web Audio, no audio files). Sound can be muted; nothing is stored. */
type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;
let muted = false;
const subs = new Set<() => void>();

function audio(): AudioContext | null {
  try {
    if (!ctx) {
      const C = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.12, slideTo?: number) {
  const c = audio();
  if (!c || muted) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  /** marker placed on the map */
  tap: () => tone(620, 0, 0.07, 'triangle', 0.08),
  correct: () => {
    tone(660, 0, 0.14, 'sine', 0.13);
    tone(880, 0.1, 0.22, 'sine', 0.13);
  },
  near: () => {
    tone(520, 0, 0.12, 'triangle', 0.11);
    tone(520, 0.14, 0.16, 'triangle', 0.11);
  },
  wrong: () => tone(220, 0, 0.28, 'sawtooth', 0.07, 130),
  finish: () => {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22, 'sine', 0.12));
  },
};

export function isMuted(): boolean {
  return muted;
}
export function toggleMuted(): void {
  muted = !muted;
  subs.forEach((f) => f());
  if (!muted) sfx.tap();
}
export function useMuted(): boolean {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => muted,
  );
}

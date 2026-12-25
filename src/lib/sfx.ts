import { useSyncExternalStore } from 'react';

/** Small synthesised sound effects (Web Audio, no audio files). Sound can be muted; nothing is stored. */
type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;
let muted = false;
const subs = new Set<() => void>();
let master: GainNode | null = null;

function audio(): AudioContext | null {
  try {
    if (!ctx) {
      const C = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
      if (!C) return null;
      ctx = new C();
      master = ctx.createGain();
      master.gain.value = 1;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp).connect(ctx.destination);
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
  osc.connect(g).connect(master ?? c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  /** marker placed on the map */
  tap: () => tone(700, 0, 0.09, 'triangle', 0.3),
  /** any button / link press: short bubbly pop */
  click: () => tone(420, 0, 0.11, 'sine', 0.35, 900),
  correct: () => {
    tone(660, 0.08, 0.16, 'sine', 0.4);
    tone(880, 0.18, 0.18, 'sine', 0.4);
    tone(1320, 0.28, 0.3, 'sine', 0.35);
  },
  near: () => {
    tone(520, 0.08, 0.14, 'triangle', 0.35);
    tone(620, 0.24, 0.2, 'triangle', 0.35);
  },
  wrong: () => {
    tone(260, 0.08, 0.32, 'sawtooth', 0.22, 110);
    tone(180, 0.2, 0.3, 'square', 0.12, 90);
  },
  finish: () => {
    [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.3, 'sine', 0.38));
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

/** Unlock audio on the first touch/click and play a pop on every button/link press. */
export function initSfx(): void {
  const hit = (e: Event) => {
    audio();
    const el = (e.target as Element | null)?.closest?.('button, a[href], [role="button"], summary');
    if (!el || (el as HTMLButtonElement).disabled || el.getAttribute('aria-label')?.startsWith('Turn sound')) return;
    sfx.click();
  };
  document.addEventListener('pointerdown', hit, { capture: true, passive: true });
}

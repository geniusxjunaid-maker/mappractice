import { MAP_STATES } from '../data/indiaMap';
import type { Point } from '../types';

function inRing(ring: number[], x: number, y: number): boolean {
  let inside = false;
  const n = ring.length / 2;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = ring[2 * i], yi = ring[2 * i + 1], xj = ring[2 * j], yj = ring[2 * j + 1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** True when the point lies inside the named state (outline minus holes, any island polygon) */
export function pointInState(state: string, p: Point): boolean {
  const s = MAP_STATES[state];
  if (!s) return false;
  return s.polys.some((rings) => {
    let c = 0;
    for (const r of rings) if (inRing(r, p.x, p.y)) c++;
    return c % 2 === 1;
  });
}

function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax, dy = by - ay;
  const l2 = dx * dx + dy * dy;
  const t = l2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/** Distance (map pixels) from a point to the state; 0 when inside */
export function distanceToState(state: string, p: Point): number {
  if (pointInState(state, p)) return 0;
  const s = MAP_STATES[state];
  if (!s) return Infinity;
  let best = Infinity;
  for (const rings of s.polys)
    for (const r of rings)
      for (let i = 0; i < r.length / 2 - 1; i++)
        best = Math.min(best, segDist(p.x, p.y, r[2 * i], r[2 * i + 1], r[2 * i + 2], r[2 * i + 3]));
  return best;
}

export function ringsPath(state: string): string {
  const s = MAP_STATES[state];
  if (!s) return '';
  return s.polys
    .map((rings) =>
      rings
        .map((r) => {
          let d = `M${r[0]} ${r[1]}`;
          for (let i = 1; i < r.length / 2; i++) d += `L${r[2 * i]} ${r[2 * i + 1]}`;
          return d + 'Z';
        })
        .join(''),
    )
    .join('');
}

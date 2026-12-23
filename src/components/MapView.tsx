import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw, Type } from 'lucide-react';
import { MAP_STATES } from '../data/indiaMap';
import { ringsPath } from '../lib/geo';
import { MAP_VIEWBOX, type Point } from '../types';

export interface Zone {
  x: number;
  y: number;
  r: number;
  label?: string;
}

interface MapViewProps {
  /** When true a tap/click (or arrow keys) places the marker */
  interactive?: boolean;
  onPlace?: (p: Point) => void;
  userPoint?: Point;
  /** Colour of the user's marker */
  userState?: 'neutral' | 'correct' | 'wrong' | 'near';
  /** Zones that are drawn on the map (answer reveal, or the question in identify mode) */
  zones?: Zone[];
  /** States to shade (crop / soil questions) */
  regions?: string[];
  /** 'reveal' = green answer zone, 'ask' = pulsing "?" marker shown while the question is open */
  zoneStyle?: 'reveal' | 'ask';
  showLine?: boolean;
  className?: string;
  ariaLabel?: string;
}

const STATE_COLOR: Record<NonNullable<MapViewProps['userState']>, string> = {
  neutral: 'var(--color-primary)',
  correct: 'var(--color-correct)',
  wrong: 'var(--color-incorrect)',
  near: 'var(--color-near)',
};

const STATE_PATHS: Record<string, string> = Object.fromEntries(
  Object.keys(MAP_STATES).map((s) => [s, ringsPath(s)]),
);

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;
const W = MAP_VIEWBOX.width;
const H = MAP_VIEWBOX.height;

/** keep the visible window inside the map (centred when it is larger than the map) */
function clampAxis(start: number, size: number, max: number): number {
  return size >= max ? (max - size) / 2 : Math.min(max - size, Math.max(0, start));
}

interface View {
  zoom: number;
  cx: number; // map coordinates of the window centre
  cy: number;
}

export const MapView: React.FC<MapViewProps> = ({
  interactive = false,
  onPlace,
  userPoint,
  userState = 'neutral',
  zones = [],
  regions = [],
  zoneStyle = 'reveal',
  showLine = false,
  className = '',
  ariaLabel = 'India outline map',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [box, setBox] = useState<{ w: number; h: number }>({ w: W, h: H });
  const [view, setView] = useState<View>({ zoom: 1, cx: W / 2, cy: H / 2 });
  const [dropKey, setDropKey] = useState(0);
  const [names, setNames] = useState(false);
  const [dragging, setDragging] = useState(false);
  const viewRef = useRef(view);
  viewRef.current = view;
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ moved: boolean; pinch: number; start: { x: number; y: number } } | null>(null);

  // measure the frame so the visible window has exactly the frame's aspect ratio (no letterboxing)
  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => setBox({ w: Math.max(1, el.clientWidth), h: Math.max(1, el.clientHeight) });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { zoom } = view;
  const fit = Math.min(box.w / W, box.h / H); // screen px per map unit when fully zoomed out
  const vw = box.w / (fit * zoom);
  const vh = box.h / (fit * zoom);
  const vx = clampAxis(view.cx - vw / 2, vw, W);
  const vy = clampAxis(view.cy - vh / 2, vh, H);

  useEffect(() => {
    setDropKey((k) => k + 1);
  }, [userPoint?.x, userPoint?.y]);

  /** client (screen) px -> map coordinates, using the SVG's own transform */
  const toMap = useCallback((clientX: number, clientY: number): Point | null => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return null;
    const pt = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
    return { x: pt.x, y: pt.y };
  }, []);

  /** map units per screen pixel at the current zoom */
  const unitsPerPx = useCallback((): number => {
    const ctm = svgRef.current?.getScreenCTM();
    return ctm ? 1 / ctm.a : 1;
  }, []);

  const zoomAt = useCallback(
    (factor: number, clientX?: number, clientY?: number) => {
      setView((v) => {
        const z = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.zoom * factor));
        if (z === v.zoom) return v;
        const anchor = clientX === undefined ? { x: v.cx, y: v.cy } : (toMap(clientX, clientY ?? 0) ?? { x: v.cx, y: v.cy });
        // keep the map point under the cursor / fingers fixed
        const k = v.zoom / z;
        return { zoom: z, cx: anchor.x + (v.cx - anchor.x) * k, cy: anchor.y + (v.cy - anchor.y) * k };
      });
    },
    [toMap],
  );

  // mouse wheel / trackpad zoom (needs a non-passive listener to stop the page from scrolling)
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      // fully zoomed out: let the page scroll normally
      if (viewRef.current.zoom <= MIN_ZOOM && e.deltaY > 0) return;
      e.preventDefault();
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), e.clientX, e.clientY);
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      gesture.current = { moved: false, pinch: 0, start: { x: e.clientX, y: e.clientY } };
    } else if (gesture.current) {
      const [a, b] = [...pointers.current.values()];
      gesture.current.pinch = Math.hypot(a.x - b.x, a.y - b.y);
      gesture.current.moved = true;
    }
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const prev = pointers.current.get(e.pointerId);
    const g = gesture.current;
    if (!prev || !g) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (g.pinch > 0 && d > 0) zoomAt(d / g.pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
      g.pinch = d;
      return;
    }
    if (!g.moved && Math.hypot(e.clientX - g.start.x, e.clientY - g.start.y) < 6) return;
    g.moved = true;
    setDragging(true);
    const u = unitsPerPx();
    setView((v) => ({ ...v, cx: v.cx - (e.clientX - prev.x) * u, cy: v.cy - (e.clientY - prev.y) * u }));
  };

  const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const g = gesture.current;
    pointers.current.delete(e.pointerId);
    if (pointers.current.size === 0) {
      setDragging(false);
      if (g && !g.moved && interactive && onPlace && e.type === 'pointerup') {
        const p = toMap(e.clientX, e.clientY);
        if (p) {
          onPlace({
            x: Math.round(Math.min(W - 4, Math.max(4, p.x))),
            y: Math.round(Math.min(H - 4, Math.max(4, p.y))),
          });
        }
      }
      gesture.current = null;
    }
  };

  const handleKey = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (!interactive || !onPlace) return;
    const step = e.shiftKey ? 30 : 10;
    const base = userPoint ?? { x: view.cx, y: view.cy };
    const moves: Record<string, Point> = {
      ArrowLeft: { x: -step, y: 0 },
      ArrowRight: { x: step, y: 0 },
      ArrowUp: { x: 0, y: -step },
      ArrowDown: { x: 0, y: step },
    };
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    onPlace({
      x: Math.min(W - 4, Math.max(4, base.x + m.x)),
      y: Math.min(H - 4, Math.max(4, base.y + m.y)),
    });
  };

  const markerR = 11 / Math.sqrt(zoom);
  const markerColor = STATE_COLOR[userState];
  const firstZone = zones[0];

  return (
    <div
      ref={boxRef}
      className={`relative rounded-2xl border border-outline overflow-hidden ${className}`}
      style={{ background: 'var(--map-sea)' }}
    >
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
        <button type="button" aria-label="Zoom in" disabled={zoom >= MAX_ZOOM} onClick={() => zoomAt(1.6)} className="btn-secondary !min-h-10 !w-10 !p-0 disabled:opacity-40">
          <Plus className="w-4 h-4" />
        </button>
        <button type="button" aria-label="Zoom out" disabled={zoom <= MIN_ZOOM} onClick={() => zoomAt(1 / 1.6)} className="btn-secondary !min-h-10 !w-10 !p-0 disabled:opacity-40">
          <Minus className="w-4 h-4" />
        </button>
        <button type="button" aria-label="Reset zoom" disabled={zoom === 1} onClick={() => setView({ zoom: 1, cx: W / 2, cy: H / 2 })} className="btn-secondary !min-h-10 !w-10 !p-0 disabled:opacity-40">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <span className="chip t-mono">{Math.round(zoom * 100)}%</span>
        <button type="button" aria-pressed={names} onClick={() => setNames((n) => !n)} className={`chip ${names ? 'chip-primary' : ''} inline-flex items-center gap-1`}>
          <Type className="w-3.5 h-3.5" /> State names
        </button>
      </div>
      {zoom > 1 && (
        <span className="chip absolute bottom-3 left-3 z-10 pointer-events-none">Drag to move</span>
      )}

      <svg
        ref={svgRef}
        viewBox={`${vx} ${vy} ${vw} ${vh}`}
        preserveAspectRatio="xMidYMid meet"
        className={`block w-full h-full select-none ${interactive ? 'cursor-crosshair' : 'cursor-grab'} ${dragging ? '!cursor-grabbing' : ''}`}
        style={{ touchAction: zoom > 1 ? 'none' : 'pan-y' }}
        role={interactive ? 'application' : 'img'}
        aria-label={ariaLabel}
        tabIndex={interactive ? 0 : -1}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={handleKey}
      >
              <rect x={-3000} y={-3000} width={7000} height={7000} fill="var(--map-sea)" />
              {Object.keys(MAP_STATES).map((s) => (
                <path
                  key={s}
                  d={STATE_PATHS[s]}
                  fill="var(--map-land)"
                  stroke="var(--map-border)"
                  strokeWidth={0.8}
                  vectorEffect="non-scaling-stroke"
                  strokeLinejoin="round"
                  fillRule="evenodd"
                />
              ))}
              {regions.map((s) => (
                <path
                  key={`r-${s}`}
                  d={STATE_PATHS[s]}
                  fill={zoneStyle === 'reveal' ? 'var(--color-correct)' : 'var(--color-accent)'}
                  fillOpacity={zoneStyle === 'reveal' ? 0.42 : 0.4}
                  stroke={zoneStyle === 'reveal' ? 'var(--color-correct)' : 'var(--color-accent)'}
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                  fillRule="evenodd"
                  className={zoneStyle === 'ask' ? 'pulse-fill' : undefined}
                />
              ))}
              {names &&
                Object.entries(MAP_STATES).map(([s, v]) => (
                  <text
                    key={`t-${s}`}
                    x={v.label[0]}
                    y={v.label[1]}
                    textAnchor="middle"
                    fontSize={8 / Math.sqrt(zoom)}
                    fill="var(--color-on-surface-muted)"
                    pointerEvents="none"
                  >
                    {s.replace('Andaman and Nicobar Islands', 'A&N').replace('Jammu and Kashmir', 'J&K')}
                  </text>
                ))}

              {/* answer / question zones */}
              {zones.map((z, i) => (
                <g key={i}>
                  {zoneStyle === 'reveal' ? (
                    <>
                      <circle
                        cx={z.x}
                        cy={z.y}
                        r={z.r}
                        fill="var(--color-correct)"
                        fillOpacity={0.16}
                        stroke="var(--color-correct)"
                        strokeWidth={2 / Math.sqrt(zoom)}
                        strokeDasharray="8 6"
                      />
                      <circle
                        cx={z.x}
                        cy={z.y}
                        r={markerR * 0.8}
                        fill="var(--color-correct)"
                        stroke="var(--color-surface)"
                        strokeWidth={3 / Math.sqrt(zoom)}
                      />
                    </>
                  ) : (
                    <>
                      <circle
                        cx={z.x}
                        cy={z.y}
                        r={z.r > 30 ? z.r : 30}
                        fill="var(--color-accent)"
                        fillOpacity={z.r > 30 ? 0.22 : 0.18}
                        stroke="var(--color-accent)"
                        strokeWidth={2 / Math.sqrt(zoom)}
                        className="pulse-ring"
                      />
                      <circle
                        cx={z.x}
                        cy={z.y}
                        r={markerR}
                        fill="var(--color-accent)"
                        stroke="var(--color-surface)"
                        strokeWidth={3 / Math.sqrt(zoom)}
                      />
                      {i === 0 && zones.length === 1 && (
                        <text
                          x={z.x}
                          y={z.y + 1}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize={markerR * 1.3}
                          fontWeight={700}
                          fill="var(--color-on-accent)"
                        >
                          ?
                        </text>
                      )}
                    </>
                  )}
                </g>
              ))}

              {showLine && userPoint && firstZone && (
                <line
                  x1={userPoint.x}
                  y1={userPoint.y}
                  x2={firstZone.x}
                  y2={firstZone.y}
                  stroke="var(--color-on-surface)"
                  strokeOpacity={0.7}
                  strokeWidth={2.5 / Math.sqrt(zoom)}
                  strokeDasharray="8 6"
                />
              )}

              {userPoint && (
                <g key={dropKey} className="marker-drop">
                  <circle
                    cx={userPoint.x}
                    cy={userPoint.y}
                    r={markerR * 2.3}
                    fill={markerColor}
                    fillOpacity={0.28}
                  />
                  <circle
                    cx={userPoint.x}
                    cy={userPoint.y}
                    r={markerR}
                    fill={markerColor}
                    stroke="var(--color-surface)"
                    strokeWidth={3 / Math.sqrt(zoom)}
                  />
                </g>
              )}
      </svg>
    </div>
  );
};

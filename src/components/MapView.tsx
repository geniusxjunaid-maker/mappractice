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
const MAX_ZOOM = 3.5;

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
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [box, setBox] = useState({ w: 400, h: 560 });
  const [dropKey, setDropKey] = useState(0);
  const [names, setNames] = useState(false);

  // fit the map into the available box at zoom = 1
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const aspect = MAP_VIEWBOX.width / MAP_VIEWBOX.height;
  const baseW = Math.max(220, Math.min(box.w - 8, (box.h - 8) * aspect));
  const mapW = baseW * zoom;
  const mapH = mapW / aspect;

  const changeZoom = useCallback((next: number) => {
    const sc = scrollRef.current;
    const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(next * 100) / 100));
    if (!sc) {
      setZoom(clamped);
      return;
    }
    // keep the visually centred point stable while zooming
    const fx = (sc.scrollLeft + sc.clientWidth / 2) / Math.max(1, sc.scrollWidth);
    const fy = (sc.scrollTop + sc.clientHeight / 2) / Math.max(1, sc.scrollHeight);
    setZoom(clamped);
    requestAnimationFrame(() => {
      sc.scrollLeft = fx * sc.scrollWidth - sc.clientWidth / 2;
      sc.scrollTop = fy * sc.scrollHeight - sc.clientHeight / 2;
    });
  }, []);

  useEffect(() => {
    // replay the drop animation whenever the marker moves
    setDropKey((k) => k + 1);
  }, [userPoint?.x, userPoint?.y]);

  const toMapPoint = (clientX: number, clientY: number): Point | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = ((clientX - rect.left) / rect.width) * MAP_VIEWBOX.width;
    const y = ((clientY - rect.top) / rect.height) * MAP_VIEWBOX.height;
    return {
      x: Math.round(Math.min(MAP_VIEWBOX.width - 4, Math.max(4, x))),
      y: Math.round(Math.min(MAP_VIEWBOX.height - 4, Math.max(4, y))),
    };
  };

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!interactive || !onPlace) return;
    const p = toMapPoint(e.clientX, e.clientY);
    if (p) onPlace(p);
  };

  const handleKey = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (!interactive || !onPlace) return;
    const step = e.shiftKey ? 30 : 10;
    const base = userPoint ?? { x: MAP_VIEWBOX.width / 2, y: MAP_VIEWBOX.height / 2 };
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
      x: Math.min(MAP_VIEWBOX.width - 4, Math.max(4, base.x + m.x)),
      y: Math.min(MAP_VIEWBOX.height - 4, Math.max(4, base.y + m.y)),
    });
  };

  const markerR = 11 / Math.sqrt(zoom);
  const markerColor = STATE_COLOR[userState];
  const firstZone = zones[0];

  return (
    <div className={`relative rounded-2xl border border-outline bg-surface-card overflow-hidden ${className}`}>
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
        <button
          type="button"
          aria-label="Zoom in"
          disabled={zoom >= MAX_ZOOM}
          onClick={() => changeZoom(zoom + 0.5)}
          className="btn-secondary !min-h-10 !w-10 !p-0 disabled:opacity-40"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          disabled={zoom <= MIN_ZOOM}
          onClick={() => changeZoom(zoom - 0.5)}
          className="btn-secondary !min-h-10 !w-10 !p-0 disabled:opacity-40"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Reset zoom"
          disabled={zoom === 1}
          onClick={() => changeZoom(1)}
          className="btn-secondary !min-h-10 !w-10 !p-0 disabled:opacity-40"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <span className="chip t-mono">{Math.round(zoom * 100)}%</span>
        <button
          type="button"
          aria-pressed={names}
          onClick={() => setNames((n) => !n)}
          className={`chip ${names ? 'chip-primary' : ''} inline-flex items-center gap-1`}
        >
          <Type className="w-3.5 h-3.5" /> State names
        </button>
      </div>

      <div ref={wrapRef} className="w-full h-full">
        <div ref={scrollRef} className="w-full h-full overflow-auto overscroll-contain">
          <div className="relative mx-auto" style={{ width: mapW, height: mapH }}>
            <svg
              ref={svgRef}
              viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
              className={`absolute inset-0 w-full h-full ${interactive ? 'cursor-crosshair' : ''}`}
              style={{ touchAction: 'pan-x pan-y pinch-zoom' }}
              role={interactive ? 'application' : 'img'}
              aria-label={ariaLabel}
              tabIndex={interactive ? 0 : -1}
              onClick={handleClick}
              onKeyDown={handleKey}
            >
              <rect width={MAP_VIEWBOX.width} height={MAP_VIEWBOX.height} fill="var(--map-sea)" />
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
        </div>
      </div>
    </div>
  );
};

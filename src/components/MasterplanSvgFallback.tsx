import React, { useEffect, useRef, useState } from 'react';
import {
  GREY_WATER_POLYGON,
  HIGHWAY_18M_POLYGON,
  INTERNAL_ROADS,
  MSEB_POLYGON,
  OPEN_SPACE_POLYGON,
  PlotStatus,
} from '../data/layoutData';
import { LivePlot } from '../hooks/useTownshipData';
import type { CameraAction } from './Masterplan3D';

interface MasterplanSvgFallbackProps {
  plots: LivePlot[];
  selectedPlotNumber: number | null;
  onSelectPlot: (plot: LivePlot) => void;
  showStatusColors: boolean;
  statusFilter: 'all' | PlotStatus;
  is3D: boolean;
  isDark: boolean;
  cameraAction: CameraAction | null;
  onZoomChange: (zoomPct: number) => void;
  onAzimuthChange: (deg: number) => void;
}

const STATUS_STYLE: Record<PlotStatus, { fill: string; stroke: string }> = {
  available: { fill: '#059669', stroke: '#34d399' },
  booked: { fill: '#d97706', stroke: '#fcd34d' },
  sold: { fill: '#dc2626', stroke: '#fca5a5' },
};

function pointsToSvg(points: [number, number][]): string {
  return points.map(([x, z]) => `${x.toFixed(2)},${z.toFixed(2)}`).join(' ');
}

export function MasterplanSvgFallback({
  plots,
  selectedPlotNumber,
  onSelectPlot,
  showStatusColors,
  statusFilter,
  is3D,
  isDark,
  cameraAction,
  onZoomChange,
  onAzimuthChange,
}: MasterplanSvgFallbackProps) {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [hoveredPlot, setHoveredPlot] = useState<number | null>(null);

  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const startPtrRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  useEffect(() => {
    onZoomChange(Math.round(scale * 100));
  }, [scale, onZoomChange]);

  useEffect(() => {
    onAzimuthChange(Math.round(rotation));
  }, [rotation, onAzimuthChange]);

  useEffect(() => {
    if (!cameraAction) return;
    if (cameraAction.type === 'zoomIn') {
      setScale((s) => Math.min(2.6, Number((s * 1.25).toFixed(2))));
    } else if (cameraAction.type === 'zoomOut') {
      setScale((s) => Math.max(0.65, Number((s * 0.8).toFixed(2))));
    } else if (cameraAction.type === 'reset') {
      setScale(1);
      setPan({ x: 0, y: 0 });
      setRotation(0);
    } else if (cameraAction.type === 'resetNorth') {
      setRotation(0);
    } else if (cameraAction.type === 'focusPlot' && cameraAction.plotNumber != null) {
      const target = plots.find((p) => p.plotNumber === cameraAction.plotNumber);
      if (target) {
        setScale(1.85);
        setPan({ x: -target.centroid[0] * 3.2, y: -target.centroid[1] * 2.6 });
      }
    }
  }, [cameraAction, plots]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    movedRef.current = false;
    startPtrRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - startPtrRef.current.x;
    const dy = e.clientY - startPtrRef.current.y;
    if (Math.hypot(dx, dy) > 4) movedRef.current = true;
    setPan({ x: startPtrRef.current.panX + dx, y: startPtrRef.current.panY + dy });
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const factor = e.deltaY < 0 ? 1.12 : 0.9;
    setScale((s) => Math.min(2.6, Math.max(0.65, Number((s * factor).toFixed(3)))));
  };

  const bgClass = isDark ? 'bg-[#04070f]' : 'bg-slate-200';
  const roadFill = isDark ? '#161e2e' : '#334155';
  const highwayFill = isDark ? '#0f1522' : '#1e293b';
  const parkFill = isDark ? '#0c4a26' : '#15803d';

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing ${bgClass}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
      style={{ perspective: '1400px' }}
      aria-label="Interactive Plot Masterplan"
    >
      <div
        className="h-full w-full flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale}) rotateX(${
            is3D ? 36 : 0
          }deg) rotateZ(${rotation + (is3D ? -10 : 0)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <svg
          viewBox="-92 -128 176 240"
          className="h-full w-full max-h-full max-w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Township base slab */}
          <rect
            x="-86"
            y="-124"
            width="162"
            height="232"
            rx="4"
            fill={isDark ? '#0a111a' : '#cbd5e1'}
            stroke={isDark ? '#1e293b' : '#94a3b8'}
            strokeWidth="0.6"
          />

          {/* 18.00m Approach Highway */}
          <polygon
            points={pointsToSvg(HIGHWAY_18M_POLYGON)}
            fill={highwayFill}
            stroke="#334155"
            strokeWidth="0.4"
          />
          <line
            x1="-61.5"
            y1="-114"
            x2="-59.5"
            y2="88"
            stroke="#fbbf24"
            strokeWidth="0.45"
            strokeDasharray="3 2.5"
            opacity="0.7"
          />
          <text
            x="-61"
            y="-18"
            fill="#fbbf24"
            fontSize="3.1"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
            textAnchor="middle"
            transform="rotate(-90 -61 -18)"
          >
            18.00M WIDE APPROACH ROAD
          </text>

          {/* 5 Internal 9.00m Wide Roads */}
          {INTERNAL_ROADS.map((road, idx) => (
            <polygon
              key={idx}
              points={pointsToSvg(road.points)}
              fill={roadFill}
              stroke="#1e293b"
              strokeWidth="0.3"
            />
          ))}

          {/* Central Open Space Park */}
          <polygon
            points={pointsToSvg(OPEN_SPACE_POLYGON.points)}
            fill={parkFill}
            stroke="#34d399"
            strokeWidth="0.55"
          />
          <circle
            cx={OPEN_SPACE_POLYGON.centroid[0] + 1}
            cy={OPEN_SPACE_POLYGON.centroid[1] + 1}
            r="11"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.2"
            opacity="0.65"
          />
          <circle
            cx={OPEN_SPACE_POLYGON.centroid[0] + 1}
            cy={OPEN_SPACE_POLYGON.centroid[1] + 1}
            r="4.2"
            fill="#9a4822"
            stroke="#fbbf24"
            strokeWidth="0.5"
          />
          <text
            x={OPEN_SPACE_POLYGON.centroid[0] + 1}
            y={OPEN_SPACE_POLYGON.centroid[1] - 12.5}
            fill="#4ade80"
            fontSize="2.7"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
            textAnchor="middle"
          >
            OPEN SPACE · 1,682.89 Sq.m
          </text>

          {/* MSEB & Grey Water */}
          <polygon
            points={pointsToSvg(MSEB_POLYGON.points)}
            fill="#7f1d1d"
            stroke="#fda4af"
            strokeWidth="0.4"
          />
          <text
            x={MSEB_POLYGON.centroid[0]}
            y={MSEB_POLYGON.centroid[1] + 0.8}
            fill="#fecdd3"
            fontSize="1.6"
            fontWeight="700"
            textAnchor="middle"
          >
            MSEB
          </text>

          <polygon
            points={pointsToSvg(GREY_WATER_POLYGON.points)}
            fill="#1e3a5f"
            stroke="#93c5fd"
            strokeWidth="0.4"
          />
          <text
            x={GREY_WATER_POLYGON.centroid[0]}
            y={GREY_WATER_POLYGON.centroid[1] + 0.8}
            fill="#bfdbfe"
            fontSize="1.35"
            fontWeight="700"
            textAnchor="middle"
          >
            GW
          </text>

          {/* All 59 Exact AutoCAD Plots */}
          {plots.map((plot) => {
            const isSelected = plot.plotNumber === selectedPlotNumber;
            const isHovered = plot.plotNumber === hoveredPlot;
            const matchesFilter = statusFilter === 'all' || plot.status === statusFilter;
            const st = STATUS_STYLE[plot.status];

            const fill = isSelected
              ? '#10b981'
              : showStatusColors
              ? st.fill
              : plot.status === 'available'
              ? '#0c3822'
              : '#291d16';

            const stroke = isSelected || isHovered ? '#ffffff' : showStatusColors ? st.stroke : '#d97706';

            return (
              <g
                key={plot.id}
                className="cursor-pointer"
                opacity={matchesFilter ? 1 : 0.22}
                onMouseEnter={() => setHoveredPlot(plot.plotNumber)}
                onMouseLeave={() => setHoveredPlot((prev) => (prev === plot.plotNumber ? null : prev))}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!movedRef.current) onSelectPlot(plot);
                }}
              >
                <polygon
                  points={pointsToSvg(plot.points)}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isSelected || isHovered ? '0.9' : '0.45'}
                />
                <text
                  x={plot.centroid[0]}
                  y={plot.centroid[1] - 0.5}
                  fill="#ffffff"
                  stroke="#020617"
                  strokeWidth="0.65"
                  paintOrder="stroke"
                  fontSize={plot.widthM > 18 ? '4.2' : '3.3'}
                  fontWeight="700"
                  fontFamily="Space Grotesk, sans-serif"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {plot.plotNumber}
                </text>
                <text
                  x={plot.centroid[0]}
                  y={plot.centroid[1] + 3.2}
                  fill="#e2e8f0"
                  stroke="#020617"
                  strokeWidth="0.45"
                  paintOrder="stroke"
                  fontSize="1.75"
                  fontWeight="700"
                  fontFamily="Manrope, sans-serif"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {plot.netAreaSqM.toFixed(0)} m²
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import type { AudienceAuthenticity, SentimentBreakdown, TrendSeriesPoint } from '../data/analyticsData';

interface PerformanceLineChartProps {
  data: TrendSeriesPoint[];
}

export function PerformanceLineChart({ data }: PerformanceLineChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [visibleSeries, setVisibleSeries] = useState<{
    reach: boolean;
    engagement: boolean;
    conversions: boolean;
  }>({
    reach: true,
    engagement: true,
    conversions: true,
  });

  const width = 620;
  const height = 235;
  const padLeft = 42;
  const padRight = 24;
  const padTop = 18;
  const padBottom = 34;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const yTicks = [0, 10, 20, 30, 40];

  const getX = (index: number) =>
    padLeft + (index / Math.max(1, data.length - 1)) * chartW;
  const getY = (val: number) =>
    padTop + chartH - (Math.min(40, Math.max(0, val)) / 40) * chartH;

  const makePath = (getter: (pt: TrendSeriesPoint) => number) =>
    data
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(getter(pt)).toFixed(1)}`)
      .join(' ');

  const seriesMeta = [
    {
      key: 'reach' as const,
      label: 'Reach Index',
      color: '#BDD7FF',
      strokeWidth: 2.2,
      getter: (pt: TrendSeriesPoint) => pt.reach,
    },
    {
      key: 'engagement' as const,
      label: 'Engagement',
      color: '#2F80ED',
      strokeWidth: 2.3,
      getter: (pt: TrendSeriesPoint) => pt.engagement,
    },
    {
      key: 'conversions' as const,
      label: 'Growth Velocity',
      color: '#004AAD',
      strokeWidth: 2.4,
      getter: (pt: TrendSeriesPoint) => pt.conversions,
    },
  ];

  const toggleSeries = (key: 'reach' | 'engagement' | 'conversions') => {
    setVisibleSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!next.reach && !next.engagement && !next.conversions) return prev;
      return next;
    });
  };

  const activePoint = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          {seriesMeta.map((s) => {
            const active = visibleSeries[s.key];
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => toggleSeries(s.key)}
                className={`inline-flex items-center gap-2 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] rounded px-1 py-0.5 ${
                  active ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: s.color }}
                />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
        {activePoint ? (
          <div className="text-xs font-medium text-slate-700 tabular-nums">
            {activePoint.month}: Reach {activePoint.reach} · Eng {activePoint.engagement} · Growth {activePoint.conversions}
          </div>
        ) : (
          <div className="text-xs text-slate-400">Hover titik bulan untuk detail</div>
        )}
      </div>

      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          role="img"
          aria-label="Grafik tren performa Januari hingga Juli"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {/* Y-axis gridlines & labels */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke={tick === 0 ? '#6B7280' : '#D1D5DB'}
                  strokeWidth={tick === 0 ? 1.2 : 1}
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-600 text-[12px] tabular-nums font-medium"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Hover vertical guide */}
          {hoveredIdx !== null && (
            <line
              x1={getX(hoveredIdx)}
              y1={padTop}
              x2={getX(hoveredIdx)}
              y2={padTop + chartH}
              stroke="#1677FF"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              opacity="0.55"
            />
          )}

          {/* Lines & Points */}
          {seriesMeta.map((s) => {
            if (!visibleSeries[s.key]) return null;
            return (
              <g key={s.key}>
                <path
                  d={makePath(s.getter)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={s.strokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {data.map((pt, idx) => {
                  const cx = getX(idx);
                  const cy = getY(s.getter(pt));
                  const isHovered = hoveredIdx === idx;
                  return (
                    <circle
                      key={`${s.key}-${pt.month}`}
                      cx={cx}
                      cy={cy}
                      r={isHovered ? 5 : 3.2}
                      fill={s.color}
                      stroke={isHovered ? '#FFFFFF' : 'none'}
                      strokeWidth={isHovered ? 1.5 : 0}
                      className="transition-all duration-150"
                    />
                  );
                })}
              </g>
            );
          })}

          {/* X-axis month labels & interactive hover hitboxes */}
          {data.map((pt, idx) => {
            const x = getX(idx);
            const colW = chartW / data.length;
            return (
              <g key={pt.month}>
                <text
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  className={`text-[12px] font-medium transition-colors ${
                    hoveredIdx === idx ? 'fill-[#1677FF] font-semibold' : 'fill-slate-600'
                  }`}
                >
                  {pt.month}
                </text>
                <rect
                  x={x - colW / 2}
                  y={padTop - 8}
                  width={colW}
                  height={chartH + 28}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

interface SentimentDonutChartProps {
  sentiment: SentimentBreakdown;
  compact?: boolean;
}

export function SentimentDonutChart({ sentiment, compact = false }: SentimentDonutChartProps) {
  const [hoveredKey, setHoveredKey] = useState<'positif' | 'netral' | 'negatif' | null>(null);

  const segments = useMemo(
    () => [
      {
        key: 'positif' as const,
        code: 'Q1',
        label: 'Positif',
        percent: sentiment.positif,
        color: '#BDD7FF',
      },
      {
        key: 'netral' as const,
        code: 'Q2',
        label: 'Netral',
        percent: sentiment.netral,
        color: '#6BA4FF',
      },
      {
        key: 'negatif' as const,
        code: 'Q3',
        label: 'Negatif',
        percent: sentiment.negatif,
        color: '#2F7CF6',
      },
    ],
    [sentiment]
  );

  const size = 188;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 58;
  const strokeWidth = 30;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;
  const arcs = segments.map((seg) => {
    const startPercent = cumulativePercent;
    cumulativePercent += seg.percent;
    const dash = (seg.percent / 100) * circumference;
    const gap = circumference - dash;
    // Start at 12 o'clock (-90deg)
    const rotation = -90 + (startPercent / 100) * 360;
    const midAngleDeg = -90 + ((startPercent + seg.percent / 2) / 100) * 360;
    const midAngleRad = (midAngleDeg * Math.PI) / 180;
    const labelRadius = radius + 34;
    const lx = cx + Math.cos(midAngleRad) * labelRadius;
    const ly = cy + Math.sin(midAngleRad) * labelRadius;
    return { ...seg, dash, gap, rotation, lx, ly };
  });

  const activeSeg = segments.find((s) => s.key === hoveredKey) || segments[0];
  const activeCount = Math.round((activeSeg.percent / 100) * sentiment.totalComments);

  return (
    <div className="flex flex-col h-full justify-between">
      <h3 className={`font-semibold text-[#111827] ${compact ? 'text-[15px]' : 'text-[17px]'}`}>
        Analisis Sentimen
      </h3>

      <div className="flex items-center justify-between gap-4 my-auto py-2">
        {/* Legend */}
        <div className="flex flex-col gap-3.5 shrink-0">
          {segments.map((seg) => {
            const isActive = hoveredKey === seg.key;
            return (
              <button
                key={seg.key}
                type="button"
                onMouseEnter={() => setHoveredKey(seg.key)}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => setHoveredKey((prev) => (prev === seg.key ? null : seg.key))}
                className={`flex items-center gap-3 text-left transition-opacity cursor-pointer focus:outline-none ${
                  hoveredKey && !isActive ? 'opacity-55' : 'opacity-100'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full shrink-0"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="text-[14px] font-medium text-slate-700">{seg.label}</span>
              </button>
            );
          })}
        </div>

        {/* Donut SVG */}
        <div className="relative flex-1 flex items-center justify-center min-w-[190px]">
          <svg
            viewBox="-24 -12 236 212"
            className={`${compact ? 'w-[190px]' : 'w-[220px]'} h-auto overflow-visible`}
            role="img"
            aria-label="Diagram donat analisis sentimen"
          >
            {arcs.map((arc) => {
              const isHovered = hoveredKey === arc.key;
              return (
                <g key={arc.key}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    stroke={arc.color}
                    strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                    strokeDasharray={`${arc.dash} ${arc.gap}`}
                    transform={`rotate(${arc.rotation} ${cx} ${cy})`}
                    className="transition-all duration-200 cursor-pointer"
                    onMouseEnter={() => setHoveredKey(arc.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                  />
                  <text
                    x={arc.lx}
                    y={arc.ly - 4}
                    textAnchor="middle"
                    className="fill-slate-600 text-[10.5px] font-medium pointer-events-none"
                  >
                    {arc.code}
                  </text>
                  <text
                    x={arc.lx}
                    y={arc.ly + 9}
                    textAnchor="middle"
                    className="fill-slate-700 text-[10.5px] font-semibold tabular-nums pointer-events-none"
                  >
                    {arc.percent.toFixed(1)}%
                  </text>
                </g>
              );
            })}

            {/* Center interactive readout */}
            <text
              x={cx}
              y={cy - 3}
              textAnchor="middle"
              className="fill-[#111827] text-[13px] font-bold tabular-nums"
            >
              {activeSeg.percent.toFixed(1)}%
            </text>
            <text
              x={cx}
              y={cy + 12}
              textAnchor="middle"
              className="fill-slate-500 text-[9.5px] font-medium tabular-nums"
            >
              {activeCount.toLocaleString('id-ID')}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

interface FakeAudiencePieChartProps {
  audience: AudienceAuthenticity;
}

export function FakeAudiencePieChart({ audience }: FakeAudiencePieChartProps) {
  const [hovered, setHovered] = useState<'real' | 'fake' | null>(null);

  const size = 160;
  const cx = size / 2;
  const cy = size / 2;
  const r = 60;

  // Fake slice spans from -90 deg clockwise by fakePercent
  const fakeAngle = (audience.fakePercent / 100) * 360;
  const startRad = (-90 * Math.PI) / 180;
  const endRad = ((-90 + fakeAngle) * Math.PI) / 180;

  const x1 = cx + r * Math.cos(startRad);
  const y1 = cy + r * Math.sin(startRad);
  const x2 = cx + r * Math.cos(endRad);
  const y2 = cy + r * Math.sin(endRad);

  const largeArcFake = fakeAngle > 180 ? 1 : 0;
  const largeArcReal = 360 - fakeAngle > 180 ? 1 : 0;

  // Slight exploded offset for Akun Palsu slice matching prototype
  const midFakeRad = ((-90 + fakeAngle / 2) * Math.PI) / 180;
  const offsetDist = hovered === 'fake' ? 9 : 5;
  const dx = Math.cos(midFakeRad) * offsetDist;
  const dy = Math.sin(midFakeRad) * offsetDist;

  const fakePath = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcFake} 1 ${x2} ${y2} Z`;
  const realPath = `M ${cx} ${cy} L ${x2} ${y2} A ${r} ${r} 0 ${largeArcReal} 1 ${x1} ${y1} Z`;

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[18px] font-bold text-[#111827] tracking-tight">
          Deteksi Audiens Palsu
        </h3>
      </div>

      <div className="flex flex-col items-center justify-center my-2">
        <svg
          viewBox="0 0 160 155"
          className="w-[155px] h-auto overflow-visible"
          role="img"
          aria-label="Diagram pai deteksi audiens palsu"
        >
          <path
            d={realPath}
            fill="#9472E8"
            className="transition-transform duration-200 cursor-pointer"
            style={{
              transform: hovered === 'real' ? 'scale(1.03)' : 'scale(1)',
              transformOrigin: `${cx}px ${cy}px`,
            }}
            onMouseEnter={() => setHovered('real')}
            onMouseLeave={() => setHovered(null)}
          />
          <path
            d={fakePath}
            fill="#F7A9A8"
            transform={`translate(${dx}, ${dy})`}
            className="transition-transform duration-200 cursor-pointer"
            onMouseEnter={() => setHovered('fake')}
            onMouseLeave={() => setHovered(null)}
          />
        </svg>

        <div className="text-xs font-medium text-slate-600 tabular-nums h-4 mt-1">
          {hovered === 'fake'
            ? `Akun Palsu: ${audience.fakePercent}% (${audience.fakeCount})`
            : hovered === 'real'
              ? `Akun Asli: ${audience.realPercent}% (${audience.realCount})`
              : `${audience.realPercent}% Asli · ${audience.fakePercent}% Palsu`}
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 pt-1">
        <button
          type="button"
          onMouseEnter={() => setHovered('real')}
          onMouseLeave={() => setHovered(null)}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer"
        >
          <span className="w-3.5 h-3.5 rounded-full bg-[#9472E8]" />
          <span>Akun Asli</span>
        </button>
        <button
          type="button"
          onMouseEnter={() => setHovered('fake')}
          onMouseLeave={() => setHovered(null)}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer"
        >
          <span className="w-3.5 h-3.5 rounded-full bg-[#F7A9A8]" />
          <span>Akun Palsu</span>
        </button>
      </div>
    </div>
  );
}

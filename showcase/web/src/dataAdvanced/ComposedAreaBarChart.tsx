import React, { useEffect, useMemo, useState } from 'react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  buildSmoothLinePath,
  computeComposedSeriesMax,
  formatArNumber,
  type ComposedPoint,
} from './dataAdvancedModel';

type TimeframeId = 'week' | 'month' | 'year';

const DATASETS: Record<TimeframeId, ComposedPoint[]> = {
  week: [
    { label: 'سبت', revenue: 18, expenses: 9, net: 9 },
    { label: 'أحد', revenue: 24, expenses: 12, net: 12 },
    { label: 'إثن', revenue: 21, expenses: 14, net: 7 },
    { label: 'ثلا', revenue: 32, expenses: 15, net: 17 },
    { label: 'أرب', revenue: 29, expenses: 13, net: 16 },
    { label: 'خمي', revenue: 38, expenses: 19, net: 19 },
    { label: 'جمع', revenue: 34, expenses: 16, net: 18 },
  ],
  month: [
    { label: 'أ1', revenue: 92, expenses: 52, net: 40 },
    { label: 'أ2', revenue: 118, expenses: 61, net: 57 },
    { label: 'أ3', revenue: 105, expenses: 58, net: 47 },
    { label: 'أ4', revenue: 142, expenses: 68, net: 74 },
  ],
  year: [
    { label: 'ق1', revenue: 320, expenses: 190, net: 130 },
    { label: 'ق2', revenue: 410, expenses: 215, net: 195 },
    { label: 'ق3', revenue: 475, expenses: 240, net: 235 },
    { label: 'ق4', revenue: 540, expenses: 265, net: 275 },
  ],
};

export interface ComposedAreaBarChartProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function ComposedAreaBarChart({ mode = 'card', lab }: ComposedAreaBarChartProps) {
  const isLab = mode === 'lab';
  const showTrendDefault = lab?.showTrendLine !== false;
  const barRadius = Number(lab?.barRadius ?? 6);
  const labTimeframe = String(lab?.timeframe ?? 'week') as TimeframeId;

  const [timeframe, setTimeframe] = useState<TimeframeId>(labTimeframe);
  const [visible, setVisible] = useState({
    revenue: true,
    expenses: true,
    net: showTrendDefault,
  });
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  useEffect(() => {
    if (labTimeframe === 'week' || labTimeframe === 'month' || labTimeframe === 'year') {
      setTimeframe(labTimeframe);
    }
  }, [labTimeframe]);

  useEffect(() => {
    setVisible((prev) => ({ ...prev, net: showTrendDefault }));
  }, [showTrendDefault]);

  const data = DATASETS[timeframe];
  const maxVal = useMemo(() => computeComposedSeriesMax(data, visible), [data, visible]);

  const W = 380;
  const H = isLab ? 196 : 132;
  const padX = 28;
  const padTop = 18;
  const padBot = 24;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBot;
  const slotW = innerW / Math.max(1, data.length);
  const barW = Math.min(28, slotW * 0.42);

  const coords = data.map((d, i) => {
    const cx = padX + slotW * i + slotW / 2;
    const revY = padTop + innerH - (d.revenue / maxVal) * innerH;
    const expY = padTop + innerH - (d.expenses / maxVal) * innerH;
    const netY = padTop + innerH - (d.net / maxVal) * innerH;
    return { ...d, cx, revY, expY, netY };
  });

  const revAreaLine = buildSmoothLinePath(
    coords.map((c) => ({ x: c.cx, y: c.revY })),
    true,
  );
  const revArea =
    coords.length > 1
      ? `${revAreaLine} L ${coords[coords.length - 1].cx.toFixed(1)} ${(H - padBot).toFixed(1)} L ${coords[0].cx.toFixed(1)} ${(H - padBot).toFixed(1)} Z`
      : '';
  const netLine = buildSmoothLinePath(
    coords.map((c) => ({ x: c.cx, y: c.netY })),
    true,
  );

  const active = hoverIdx !== null && coords[hoverIdx] ? coords[hoverIdx] : coords[coords.length - 1];

  return (
    <div
      className={`d4-shell d4-composed${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="d4-composed-root"
    >
      <div className="d4-composed__top">
        <div className="d4-seg-group" role="tablist" aria-label="الفترة الزمنية للمخطط">
          {([
            ['week', 'أسبوع'],
            ['month', 'شهر'],
            ['year', 'سنة'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={timeframe === id}
              className={`d4-seg-btn${timeframe === id ? ' is-active' : ''}`}
              onClick={() => setTimeframe(id)}
              data-testid={`d4-tf-${id}`}
            >
              {label}
            </button>
          ))}
        </div>

        <span className="d4-muted d4-tabular" data-testid="d4-composed-readout">
          {active?.label}: {formatArNumber(active?.revenue ?? 0)} ألف
        </span>
      </div>

      <div className="d4-svg-wrap" onMouseLeave={() => setHoverIdx(null)}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="d4-chart-svg"
          role="img"
          aria-label="مخطط مركب يجمع بين المساحات المتدرجة والأعمدة"
        >
          <defs>
            <linearGradient id="d4-composed-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--kayan-lime)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--kayan-lime)" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {[0.33, 0.66, 1].map((t) => {
            const y = padTop + innerH * (1 - t);
            return (
              <line key={t} x1={padX} x2={W - padX} y1={y} y2={y} className="d4-grid-line" />
            );
          })}

          {visible.revenue && revArea && <path d={revArea} fill="url(#d4-composed-grad)" />}

          {visible.expenses &&
            coords.map((c) => (
              <rect
                key={`bar-${c.label}`}
                x={c.cx - barW / 2}
                y={c.expY}
                width={barW}
                height={Math.max(2, H - padBot - c.expY)}
                rx={barRadius}
                className={`d4-bar-ink${active?.label === c.label ? ' is-active' : ''}`}
              />
            ))}

          {visible.revenue && <path d={revAreaLine} className="d4-line-lime-stroke" fill="none" />}
          {visible.net && <path d={netLine} className="d4-line-primary" fill="none" strokeDasharray="4 3" />}

          {coords.map((c, idx) => (
            <g key={`lbl-${c.label}`}>
              <text x={c.cx} y={H - 6} textAnchor="middle" className="d4-axis-label">
                {c.label}
              </text>
              <rect
                x={c.cx - slotW / 2}
                y={padTop}
                width={slotW}
                height={innerH + 8}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(idx)}
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="d4-legend-row" role="group" aria-label="إظهار وإخفاء السلاسل">
        {(
          [
            ['revenue', 'الإيرادات', 'lime'],
            ['expenses', 'المصروفات', 'ink'],
            ['net', 'صافي التدفق', 'dash'],
          ] as const
        ).map(([key, label, swatch]) => (
          <button
            key={key}
            type="button"
            className={`d4-legend-btn${visible[key] ? ' is-active' : ''}`}
            aria-pressed={visible[key]}
            onClick={() => setVisible((prev) => ({ ...prev, [key]: !prev[key] }))}
            data-testid={`d4-legend-${key}`}
          >
            <span className={`d4-swatch is-${swatch}`} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

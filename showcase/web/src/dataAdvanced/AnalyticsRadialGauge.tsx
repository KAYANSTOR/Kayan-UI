import React, { useMemo, useState } from 'react';
import { Activity, Gauge } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  buildSmoothLinePath,
  computeGaugeArc,
  formatArNumber,
  sliceDataZoomWindow,
  type AnalyticsPoint,
} from './dataAdvancedModel';

const ANALYTICS_SERIES: AnalyticsPoint[] = [
  { label: 'ينا', revenue: 42, expenses: 28, orders: 120 },
  { label: 'فبر', revenue: 51, expenses: 30, orders: 148 },
  { label: 'مار', revenue: 48, expenses: 32, orders: 136 },
  { label: 'أبر', revenue: 64, expenses: 35, orders: 184 },
  { label: 'ماي', revenue: 72, expenses: 39, orders: 210 },
  { label: 'يون', revenue: 68, expenses: 36, orders: 198 },
  { label: 'يول', revenue: 81, expenses: 42, orders: 245 },
  { label: 'أغس', revenue: 79, expenses: 40, orders: 238 },
  { label: 'سبت', revenue: 88, expenses: 44, orders: 266 },
  { label: 'أكت', revenue: 94, expenses: 47, orders: 291 },
  { label: 'نوف', revenue: 91, expenses: 45, orders: 279 },
  { label: 'ديس', revenue: 108, expenses: 51, orders: 324 },
];

export interface AnalyticsRadialGaugeProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function AnalyticsRadialGauge({ mode = 'card', lab }: AnalyticsRadialGaugeProps) {
  const isLab = mode === 'lab';
  const metricView = String(lab?.metricView ?? 'both');
  const smooth = String(lab?.smoothing ?? 'smooth') === 'smooth';
  const gaugeTarget = Number(lab?.gaugeTarget ?? 84);

  const [zoomStart, setZoomStart] = useState(isLab ? 0 : 28);
  const [zoomEnd, setZoomEnd] = useState(100);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const windowData = useMemo(
    () => sliceDataZoomWindow(ANALYTICS_SERIES, zoomStart, zoomEnd, 3),
    [zoomStart, zoomEnd],
  );

  const chartW = 360;
  const chartH = isLab ? 176 : 122;
  const padX = 24;
  const padY = 18;
  const maxVal = useMemo(() => {
    const m = Math.max(...windowData.items.map((p) => Math.max(p.revenue, p.expenses)), 20);
    return Math.ceil(m / 20) * 20;
  }, [windowData.items]);

  const mapped = useMemo(() => {
    const innerW = chartW - padX * 2;
    const innerH = chartH - padY * 2;
    const stepX = windowData.items.length > 1 ? innerW / (windowData.items.length - 1) : innerW;
    return windowData.items.map((pt, i) => {
      const x = padX + i * stepX;
      const ry = padY + innerH - (pt.revenue / maxVal) * innerH;
      const ey = padY + innerH - (pt.expenses / maxVal) * innerH;
      return { ...pt, x, ry, ey };
    });
  }, [windowData.items, maxVal, chartW, chartH]);

  const revenueLine = buildSmoothLinePath(
    mapped.map((m) => ({ x: m.x, y: m.ry })),
    smooth,
  );
  const expenseLine = buildSmoothLinePath(
    mapped.map((m) => ({ x: m.x, y: m.ey })),
    smooth,
  );
  const areaPath =
    mapped.length > 1
      ? `${revenueLine} L ${mapped[mapped.length - 1].x.toFixed(1)} ${(chartH - padY).toFixed(1)} L ${mapped[0].x.toFixed(1)} ${(chartH - padY).toFixed(1)} Z`
      : '';

  const activePoint =
    hoverIdx !== null && mapped[hoverIdx] ? mapped[hoverIdx] : mapped[mapped.length - 1];

  const gaugeValue = useMemo(() => {
    if (!activePoint) return gaugeTarget;
    const ratio = Math.min(99, Math.max(18, Math.round((activePoint.revenue / 115) * 100)));
    return hoverIdx !== null ? ratio : gaugeTarget;
  }, [activePoint, hoverIdx, gaugeTarget]);

  const gauge = useMemo(() => computeGaugeArc(gaugeValue, 0, 100, 50, 240), [gaugeValue]);
  const showAnalytics = metricView === 'both' || metricView === 'analytics';
  const showGauge = metricView === 'both' || metricView === 'gauge';

  return (
    <div
      className={`d4-shell d4-analytics${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="d4-analytics-root"
    >
      <div className={`d4-analytics__grid${!showAnalytics || !showGauge ? ' is-single' : ''}`}>
        {showAnalytics && (
          <div className="d4-panel">
            <div className="d4-panel__head">
              <div className="d4-panel__title">
                <Activity size={14} aria-hidden="true" />
                <strong>تحليل الإيرادات والمصروفات</strong>
              </div>
              <span className="d4-tabular d4-muted">
                {activePoint?.label}: {formatArNumber(activePoint?.revenue ?? 0)} ألف ر.س
              </span>
            </div>

            <div className="d4-svg-wrap" onMouseLeave={() => setHoverIdx(null)}>
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="d4-chart-svg"
                role="img"
                aria-label="مخطط تحليلي متعدد السلاسل للإيرادات والمصروفات"
              >
                <defs>
                  <linearGradient id="d4-rev-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--kayan-lime)" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="var(--kayan-lime)" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[0.25, 0.5, 0.75, 1].map((t) => {
                  const y = padY + (chartH - padY * 2) * (1 - t);
                  return (
                    <line
                      key={t}
                      x1={padX}
                      x2={chartW - padX}
                      y1={y}
                      y2={y}
                      className="d4-grid-line"
                    />
                  );
                })}

                {areaPath && <path d={areaPath} fill="url(#d4-rev-grad)" />}
                <path d={revenueLine} className="d4-line-primary" fill="none" />
                <path d={expenseLine} className="d4-line-muted" fill="none" />

                {activePoint && (
                  <line
                    x1={activePoint.x}
                    x2={activePoint.x}
                    y1={padY}
                    y2={chartH - padY}
                    className="d4-crosshair"
                  />
                )}

                {mapped.map((pt, idx) => {
                  const isActive = activePoint?.label === pt.label;
                  return (
                    <g key={pt.label}>
                      <circle
                        cx={pt.x}
                        cy={pt.ry}
                        r={isActive ? 5 : 2.6}
                        className={`d4-dot-primary${isActive ? ' is-active' : ''}`}
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.ey}
                        r={isActive ? 4 : 2.2}
                        className="d4-dot-muted"
                      />
                      <text
                        x={pt.x}
                        y={chartH - 3}
                        textAnchor="middle"
                        className="d4-axis-label"
                      >
                        {pt.label}
                      </text>
                      <rect
                        x={pt.x - 16}
                        y={padY}
                        width={32}
                        height={chartH - padY}
                        fill="transparent"
                        className="d4-hit-target"
                        tabIndex={isLab ? 0 : -1}
                        aria-label={`${pt.label}: الإيرادات ${pt.revenue} ألف، المصروفات ${pt.expenses} ألف`}
                        onMouseEnter={() => setHoverIdx(idx)}
                        onFocus={() => setHoverIdx(idx)}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {isLab && (
              <div className="d4-zoom-bar" aria-label="التحكم في نطاق DataZoom الزمني">
                <label className="d4-zoom-label">
                  <span>بداية النطاق</span>
                  <input
                    type="range"
                    min={0}
                    max={70}
                    value={zoomStart}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setZoomStart(Math.min(v, zoomEnd - 20));
                    }}
                    data-testid="d4-zoom-start"
                  />
                </label>
                <label className="d4-zoom-label">
                  <span>نهاية النطاق</span>
                  <input
                    type="range"
                    min={30}
                    max={100}
                    value={zoomEnd}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setZoomEnd(Math.max(v, zoomStart + 20));
                    }}
                    data-testid="d4-zoom-end"
                  />
                </label>
                <span className="d4-muted d4-tabular" data-testid="d4-zoom-range">
                  {windowData.items[0]?.label} — {windowData.items[windowData.items.length - 1]?.label}
                </span>
              </div>
            )}
          </div>
        )}

        {showGauge && (
          <div className="d4-panel d4-gauge-panel">
            <div className="d4-panel__head">
              <div className="d4-panel__title">
                <Gauge size={14} aria-hidden="true" />
                <strong>مقياس الكفاءة</strong>
              </div>
            </div>

            <div className="d4-gauge-wrap">
              <svg viewBox="0 0 140 116" className="d4-gauge-svg" role="img" aria-label={`نسبة الكفاءة ${gauge.value}%`}>
                <g transform="translate(70, 74) rotate(-210)">
                  <circle
                    r={50}
                    fill="none"
                    className="d4-gauge-track"
                    strokeWidth={11}
                    strokeLinecap="round"
                    strokeDasharray={`${gauge.arcLength} ${gauge.circumference}`}
                  />
                  <circle
                    r={50}
                    fill="none"
                    className="d4-gauge-arc"
                    strokeWidth={11}
                    strokeLinecap="round"
                    strokeDasharray={`${gauge.arcLength} ${gauge.circumference}`}
                    strokeDashoffset={gauge.dashOffset}
                  />
                </g>
                <text x="70" y="72" textAnchor="middle" className="d4-gauge-value d4-tabular">
                  {Math.round(gauge.value)}%
                </text>
                <text x="70" y="92" textAnchor="middle" className="d4-gauge-sub">
                  {gauge.value >= 80 ? 'أداء متفوّق' : gauge.value >= 60 ? 'مستقر' : 'يحتاج متابعة'}
                </text>
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

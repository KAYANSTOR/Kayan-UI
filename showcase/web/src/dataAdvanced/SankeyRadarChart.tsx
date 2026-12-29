import React, { useMemo, useState } from 'react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  buildSankeyRibbonPath,
  computeRadarPolygonPoints,
  type RadarAxis,
} from './dataAdvancedModel';

interface SankeyLink {
  id: string;
  from: string;
  to: string;
  value: number;
  labelAr: string;
  path: string;
  tone: 'lime' | 'ink' | 'slate';
}

const RADAR_AXES: RadarAxis[] = [
  { label: 'السرعة', current: 86, target: 94 },
  { label: 'الوصولية', current: 91, target: 96 },
  { label: 'RTL', current: 95, target: 98 },
  { label: 'التحويل', current: 74, target: 88 },
  { label: 'الاستقرار', current: 92, target: 95 },
  { label: 'التفاعل', current: 82, target: 90 },
];

export interface SankeyRadarChartProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function SankeyRadarChart({ mode = 'card', lab }: SankeyRadarChartProps) {
  const isLab = mode === 'lab';
  const chartView = String(lab?.chartView ?? 'split');
  const radarFilled = String(lab?.radarScale ?? 'filled') === 'filled';

  const [activeLinkId, setActiveLinkId] = useState<string>('l1');
  const [showTarget, setShowTarget] = useState(true);

  const links = useMemo<SankeyLink[]>(() => [
    {
      id: 'l1',
      from: 'زيارات المتجر',
      to: 'تصفّح المنتجات',
      value: 68,
      labelAr: 'زيارات المتجر ← تصفّح المنتجات (68%)',
      path: buildSankeyRibbonPath(22, 18, 86, 134, 14, 72),
      tone: 'lime',
    },
    {
      id: 'l2',
      from: 'زيارات المتجر',
      to: 'بحث مباشر',
      value: 32,
      labelAr: 'زيارات المتجر ← بحث مباشر (32%)',
      path: buildSankeyRibbonPath(22, 86, 118, 134, 82, 118),
      tone: 'slate',
    },
    {
      id: 'l3',
      from: 'تصفّح المنتجات',
      to: 'إتمام الطلب',
      value: 44,
      labelAr: 'تصفّح المنتجات ← إتمام الطلب (44%)',
      path: buildSankeyRibbonPath(146, 14, 52, 258, 18, 62),
      tone: 'ink',
    },
    {
      id: 'l4',
      from: 'بحث مباشر',
      to: 'إتمام الطلب',
      value: 21,
      labelAr: 'بحث مباشر ← إتمام الطلب (21%)',
      path: buildSankeyRibbonPath(146, 82, 108, 258, 62, 84),
      tone: 'lime',
    },
    {
      id: 'l5',
      from: 'تصفّح المنتجات',
      to: 'حفظ للمتابعة',
      value: 24,
      labelAr: 'تصفّح المنتجات ← حفظ للمتابعة (24%)',
      path: buildSankeyRibbonPath(146, 52, 72, 258, 92, 116),
      tone: 'slate',
    },
  ], []);

  const activeLink = links.find((l) => l.id === activeLinkId) ?? links[0];

  const cx = 86;
  const cy = 72;
  const radius = 50;
  const gridLevels = [0.33, 0.66, 1];
  const currentPoly = computeRadarPolygonPoints(
    RADAR_AXES.map((a) => a.current),
    cx,
    cy,
    radius,
  );
  const targetPoly = computeRadarPolygonPoints(
    RADAR_AXES.map((a) => a.target),
    cx,
    cy,
    radius,
  );

  const showSankey = chartView === 'split' || chartView === 'sankey';
  const showRadar = chartView === 'split' || chartView === 'radar';

  return (
    <div
      className={`d4-shell d4-sankey-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="d4-sankey-root"
    >
      <div className={`d4-sankey-grid${!showSankey || !showRadar ? ' is-single' : ''}`}>
        {showSankey && (
          <div className="d4-panel">
            <div className="d4-panel__head">
              <strong>مسار التحويل (Sankey)</strong>
              <span className="d4-muted d4-tabular">{activeLink.value}%</span>
            </div>
            <svg
              viewBox="0 0 280 132"
              className="d4-sankey-svg"
              role="img"
              aria-label="مخطط تدفق سانكي لمسار تحويل الزوار"
            >
              {links.map((lk) => {
                const isActive = lk.id === activeLink.id;
                return (
                  <path
                    key={lk.id}
                    d={lk.path}
                    className={`d4-ribbon is-${lk.tone}${isActive ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveLinkId(lk.id)}
                    onClick={() => setActiveLinkId(lk.id)}
                  />
                );
              })}

              {/* Nodes */}
              <rect x="8" y="18" width="14" height="100" rx="5" className="d4-node-ink" />
              <rect x="134" y="14" width="12" height="58" rx="4" className="d4-node-ink" />
              <rect x="134" y="82" width="12" height="36" rx="4" className="d4-node-slate" />
              <rect x="258" y="18" width="14" height="66" rx="5" className="d4-node-lime" />
              <rect x="258" y="92" width="14" height="24" rx="5" className="d4-node-slate" />

              <text x="15" y="128" textAnchor="middle" className="d4-axis-label">الزوار</text>
              <text x="140" y="128" textAnchor="middle" className="d4-axis-label">التصفّح</text>
              <text x="260" y="128" textAnchor="middle" className="d4-axis-label">التحويل</text>
            </svg>
            <p className="d4-caption" data-testid="d4-sankey-caption">
              {activeLink.labelAr}
            </p>
          </div>
        )}

        {showRadar && (
          <div className="d4-panel d4-radar-panel">
            <div className="d4-panel__head">
              <strong>رادار الأبعاد</strong>
              <button
                type="button"
                className={`d4-legend-btn${showTarget ? ' is-active' : ''}`}
                aria-pressed={showTarget}
                onClick={() => setShowTarget((v) => !v)}
              >
                <span className="d4-swatch is-dash" aria-hidden="true" />
                <span>الهدف</span>
              </button>
            </div>
            <svg
              viewBox="0 0 172 144"
              className="d4-radar-svg"
              role="img"
              aria-label="مخطط راداري متعدد الأبعاد لمقارنة الأداء الحالي بالهدف"
            >
              {gridLevels.map((lvl) => (
                <polygon
                  key={lvl}
                  points={computeRadarPolygonPoints(
                    RADAR_AXES.map(() => lvl * 100),
                    cx,
                    cy,
                    radius,
                  )}
                  className="d4-radar-ring"
                  fill="none"
                />
              ))}
              {RADAR_AXES.map((axis, idx) => {
                const angle = (Math.PI * 2 * idx) / RADAR_AXES.length - Math.PI / 2;
                const x = cx + Math.cos(angle) * radius;
                const y = cy + Math.sin(angle) * radius;
                const lx = cx + Math.cos(angle) * (radius + 17);
                const ly = cy + Math.sin(angle) * (radius + 14);
                return (
                  <g key={axis.label}>
                    <line x1={cx} y1={cy} x2={x} y2={y} className="d4-radar-axis" />
                    <text x={lx} y={ly + 3} textAnchor="middle" className="d4-radar-label">
                      {axis.label}
                    </text>
                  </g>
                );
              })}

              {showTarget && (
                <polygon points={targetPoly} className="d4-radar-target" />
              )}
              <polygon
                points={currentPoly}
                className={`d4-radar-current${radarFilled ? ' is-filled' : ''}`}
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

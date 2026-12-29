import React, { useMemo, useState } from 'react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  buildSmoothLinePath,
  computeBrushStats,
  computeHeatmapLevel,
  formatArNumber,
} from './dataAdvancedModel';

const DAYS_AR = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
const HOURS = ['08', '10', '12', '14', '16', '18', '20', '22'];

const HEATMAP_MATRIX: number[][] = [
  [18, 34, 62, 74, 58, 41, 29, 14],
  [26, 48, 86, 92, 77, 65, 38, 19],
  [22, 54, 79, 88, 72, 59, 44, 24],
  [31, 61, 95, 98, 84, 69, 48, 21],
  [28, 52, 82, 91, 79, 63, 40, 26],
  [19, 41, 68, 76, 85, 90, 74, 49],
  [12, 24, 46, 52, 64, 71, 58, 32],
];

const SPARK_SERIES = [22, 28, 26, 35, 42, 38, 47, 54, 49, 61, 68, 65, 76, 84];

export interface HeatmapBrushSparklinesProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function HeatmapBrushSparklines({ mode = 'card', lab }: HeatmapBrushSparklinesProps) {
  const isLab = mode === 'lab';
  const palette = String(lab?.palette ?? 'lime');
  const showGridValues = Boolean(lab?.showGridValues);

  const [activeCell, setActiveCell] = useState<{ d: number; h: number }>({ d: 3, h: 3 });
  const [brushEnd, setBrushEnd] = useState<number>(SPARK_SERIES.length - 1);
  const [brushStart, setBrushStart] = useState<number>(isLab ? 2 : 5);

  const maxHeat = 100;
  const visibleDays = isLab ? 7 : 5;
  const stats = useMemo(
    () => computeBrushStats(SPARK_SERIES, brushStart, brushEnd),
    [brushStart, brushEnd],
  );

  const sparkW = 300;
  const sparkH = 44;
  const sparkPoints = SPARK_SERIES.map((v, i) => ({
    x: (i / (SPARK_SERIES.length - 1)) * (sparkW - 12) + 6,
    y: sparkH - 6 - (v / 95) * (sparkH - 12),
  }));
  const sparkPath = buildSmoothLinePath(sparkPoints, true);

  return (
    <div
      className={`d4-shell d4-heatmap-shell is-palette-${palette}${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="d4-heatmap-root"
    >
      <div className="d4-panel__head">
        <strong>خريطة كثافة النشاط</strong>
        <span className="d4-muted d4-tabular" data-testid="d4-heatmap-readout">
          {DAYS_AR[activeCell.d]} {HOURS[activeCell.h]}:00 · {HEATMAP_MATRIX[activeCell.d][activeCell.h]} عملية
        </span>
      </div>

      <div className="d4-heat-grid" role="grid" aria-label="خريطة حرارية للنشاط حسب الأيام والساعات">
        {HEATMAP_MATRIX.slice(0, visibleDays).map((row, dIdx) => (
          <div className="d4-heat-row" role="row" key={DAYS_AR[dIdx]}>
            <span className="d4-heat-day">{DAYS_AR[dIdx].slice(0, isLab ? 8 : 5)}</span>
            <div className="d4-heat-cells">
              {row.map((val, hIdx) => {
                const lvl = computeHeatmapLevel(val, maxHeat);
                const isSelected = activeCell.d === dIdx && activeCell.h === hIdx;
                return (
                  <button
                    key={HOURS[hIdx]}
                    type="button"
                    className={`d4-heat-cell lvl-${lvl}${isSelected ? ' is-selected' : ''}`}
                    aria-label={`${DAYS_AR[dIdx]} الساعة ${HOURS[hIdx]}:00، ${val} عملية`}
                    onMouseEnter={() => setActiveCell({ d: dIdx, h: hIdx })}
                    onClick={() => setActiveCell({ d: dIdx, h: hIdx })}
                  >
                    {showGridValues && isLab ? val : null}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="d4-brush-card">
        <div className="d4-brush-head">
          <span>مخطط مصغّر بنطاق تفاعلي</span>
          <strong className={`d4-tabular ${stats.deltaPct >= 0 ? 'd4-pos' : 'd4-neg'}`} dir="ltr">
            {stats.deltaPct >= 0 ? '+' : ''}
            {formatArNumber(stats.deltaPct)}%
          </strong>
        </div>

        <svg viewBox={`0 0 ${sparkW} ${sparkH}`} className="d4-spark-svg" role="img" aria-label="مخطط مصغر لتغير النشاط">
          <rect
            x={sparkPoints[stats.startIdx]?.x ?? 0}
            y={0}
            width={Math.max(
              6,
              (sparkPoints[stats.endIdx]?.x ?? sparkW) - (sparkPoints[stats.startIdx]?.x ?? 0),
            )}
            height={sparkH}
            rx={6}
            className="d4-brush-window"
          />
          <path d={sparkPath} className="d4-spark-line" fill="none" />
        </svg>

        {isLab && (
          <div className="d4-zoom-bar">
            <label className="d4-zoom-label">
              <span>من اليوم</span>
              <input
                type="range"
                min={0}
                max={SPARK_SERIES.length - 3}
                value={brushStart}
                onChange={(e) => setBrushStart(Math.min(Number(e.target.value), brushEnd - 2))}
              />
            </label>
            <label className="d4-zoom-label">
              <span>إلى اليوم</span>
              <input
                type="range"
                min={2}
                max={SPARK_SERIES.length - 1}
                value={brushEnd}
                onChange={(e) => setBrushEnd(Math.max(Number(e.target.value), brushStart + 2))}
              />
            </label>
            <span className="d4-muted d4-tabular">المتوسط: {formatArNumber(stats.avg)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

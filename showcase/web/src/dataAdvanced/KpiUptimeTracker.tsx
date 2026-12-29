import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  buildSmoothLinePath,
  formatArNumber,
  summarizeUptimeDays,
  type UptimeDayEntry,
} from './dataAdvancedModel';

const KPI_CARDS = [
  {
    id: 'mrr',
    label: 'صافي التحصيل الشهري',
    value: '148,920',
    unit: 'ر.س',
    delta: '+14.8%',
    positive: true,
    series: [34, 41, 39, 52, 58, 61, 74],
  },
  {
    id: 'active',
    label: 'الحسابات النشطة',
    value: '1,284',
    unit: 'حساب',
    delta: '+6.2%',
    positive: true,
    series: [52, 56, 55, 62, 66, 70, 72],
  },
  {
    id: 'overdue',
    label: 'معدل التأخير',
    value: '3.4',
    unit: '%',
    delta: '-1.1%',
    positive: false,
    series: [62, 58, 55, 49, 44, 38, 34],
  },
];

function buildUptimeDays(count: number): UptimeDayEntry[] {
  const days: UptimeDayEntry[] = [];
  for (let i = 1; i <= count; i++) {
    const isMaint = i === 11;
    const isDegraded = i === 23 || i === 7;
    days.push({
      dayIndex: i,
      dateLabel: `${i} ديسمبر`,
      uptimePct: isMaint ? 99.1 : isDegraded ? 98.4 : 100,
      latencyMs: isMaint ? 195 : isDegraded ? 248 : 92 + ((i * 13) % 38),
      status: isMaint ? 'maintenance' : isDegraded ? 'degraded' : 'operational',
      noteAr: isMaint
        ? 'صيانة مجدولة لمدة 12 دقيقة'
        : isDegraded
          ? 'تباطؤ مؤقت في مزامنة الإشعارات'
          : 'تشغيل طبيعي بكامل السعة',
    });
  }
  return days;
}

export interface KpiUptimeTrackerProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function KpiUptimeTracker({ mode = 'card', lab }: KpiUptimeTrackerProps) {
  const isLab = mode === 'lab';
  const sparkStyle = String(lab?.sparkStyle ?? 'area');
  const requestedDays = Number(lab?.uptimeDays ?? 30);
  const visibleCount = isLab ? Math.min(45, Math.max(14, requestedDays)) : 16;

  const uptimeDays = useMemo(() => buildUptimeDays(visibleCount), [visibleCount]);
  const summary = useMemo(() => summarizeUptimeDays(uptimeDays), [uptimeDays]);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(visibleCount - 1);

  const selectedDay = uptimeDays[Math.min(selectedDayIdx, uptimeDays.length - 1)] ?? uptimeDays[0];
  const shownKpis = isLab ? KPI_CARDS : KPI_CARDS.slice(0, 2);

  return (
    <div
      className={`d4-shell d4-kpi-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="d4-kpi-root"
    >
      <div className={`d4-kpi-grid${isLab ? ' is-3col' : ' is-2col'}`}>
        {shownKpis.map((kpi) => {
          const pts = kpi.series.map((v, i) => ({
            x: (i / (kpi.series.length - 1)) * 78 + 3,
            y: 28 - (v / 80) * 24,
          }));
          const linePath = buildSmoothLinePath(pts, true);
          return (
            <div className="d4-kpi-card" key={kpi.id}>
              <div className="d4-kpi-card__head">
                <span className="d4-muted">{kpi.label}</span>
                <span
                  className={`d4-delta ${kpi.positive ? 'is-up' : 'is-down'} d4-tabular`}
                  dir="ltr"
                >
                  {kpi.positive ? (
                    <ArrowUpRight size={12} aria-hidden="true" />
                  ) : (
                    <ArrowDownRight size={12} aria-hidden="true" />
                  )}
                  {kpi.delta}
                </span>
              </div>

              <div className="d4-kpi-card__body">
                <div className="d4-kpi-num d4-tabular">
                  <strong>{kpi.value}</strong>
                  <small>{kpi.unit}</small>
                </div>

                <svg viewBox="0 0 84 32" className="d4-mini-spark" aria-hidden="true">
                  {sparkStyle === 'bar' ? (
                    kpi.series.map((v, i) => (
                      <rect
                        key={i}
                        x={i * 11 + 4}
                        y={30 - (v / 80) * 26}
                        width={7}
                        height={Math.max(3, (v / 80) * 26)}
                        rx={2}
                        className={i === kpi.series.length - 1 ? 'd4-node-lime' : 'd4-bar-ink'}
                      />
                    ))
                  ) : (
                    <path d={linePath} className="d4-mini-spark-line" fill="none" />
                  )}
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      <div className="d4-uptime-panel">
        <div className="d4-panel__head">
          <div className="d4-panel__title">
            <CheckCircle2 size={14} aria-hidden="true" />
            <strong>متابعة الجاهزية اليومية</strong>
          </div>
          <span className="d4-tabular d4-uptime-pct">{formatArNumber(summary.avgUptimePct)}%</span>
        </div>

        <div className="d4-uptime-bars" role="group" aria-label="سجل جاهزية الخدمة لكل يوم">
          {uptimeDays.map((day, idx) => {
            const isSelected = selectedDay?.dayIndex === day.dayIndex;
            return (
              <button
                key={day.dayIndex}
                type="button"
                className={`d4-uptime-bar is-${day.status}${isSelected ? ' is-selected' : ''}`}
                aria-label={`${day.dateLabel}: ${day.uptimePct}% — ${day.noteAr}`}
                onMouseEnter={() => setSelectedDayIdx(idx)}
                onClick={() => setSelectedDayIdx(idx)}
                data-testid={`d4-uptime-day-${day.dayIndex}`}
              />
            );
          })}
        </div>

        {selectedDay && (
          <div className="d4-uptime-readout" role="status" data-testid="d4-uptime-readout">
            <span>
              <strong>{selectedDay.dateLabel}:</strong> {selectedDay.noteAr}
            </span>
            <span className="d4-tabular d4-muted">
              <Clock size={12} aria-hidden="true" /> {selectedDay.latencyMs}ms · {selectedDay.uptimePct}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

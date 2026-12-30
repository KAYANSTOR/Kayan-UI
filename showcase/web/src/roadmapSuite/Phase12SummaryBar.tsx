import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { GallerySectionId } from '../registry/webRegistry';
import { ROADMAP_CATEGORY_STATS } from './roadmapRegistry';
import { WAVE2_BATCH_COUNTS, WAVE2_ENTRIES } from '../wave2Suite/wave2Registry';
import { WAVE3_BATCH_COUNTS, WAVE3_ENTRIES } from '../wave3Suite/wave3Registry';

export interface Phase12SummaryBarProps {
  totalLive: number;
  onSelectSection: (section: GallerySectionId) => void;
}

/**
 * Library Overview Strip:
 * Displays accurate computed counts across all 10 completed roadmap categories (57),
 * Wave 2 Batches 1–3 (14), and Wave 3 Batch 1 (6) with direct quick-filter chips.
 */
export function Phase12SummaryBar({ totalLive, onSelectSection }: Phase12SummaryBarProps) {
  const wave2Count = WAVE2_ENTRIES.length;
  const wave3Count = WAVE3_ENTRIES.length;
  const totalAdvanced =
    ROADMAP_CATEGORY_STATS.reduce((sum, item) => sum + item.count, 0) + wave2Count + wave3Count;

  return (
    <section
      className="rm-summary-bar"
      aria-label="ملخص مراحل خارطة الطريق والموجتين الثانية والثالثة"
      data-testid="phase12-summary-bar"
      dir="rtl"
    >
      <div className="rm-summary-top">
        <span className="rm-summary-badge">
          <CheckCircle2 size={14} aria-hidden="true" />
          <strong>المراحل (12/12) + الموجة 2 (3 دفعات) + الموجة 3 · دفعة 1</strong>
        </span>
        <span className="rm-muted rm-tabular">
          {totalAdvanced} مكوّن متقدّم · {totalLive} عنصر حي إجماليًا
        </span>
      </div>

      <div className="rm-summary-chips" role="list" aria-label="تصنيفات الخطة والموجات">
        <button
          type="button"
          className="rm-summary-chip is-wave2"
          onClick={() => onSelectSection('components')}
        >
          <span>موجة 3 · دفعة 1</span>
          <b className="rm-tabular">{WAVE3_BATCH_COUNTS.batch1}</b>
        </button>
        <button
          type="button"
          className="rm-summary-chip is-wave2"
          onClick={() => onSelectSection('tabs-cards')}
        >
          <span>موجة 2 · دفعة 1</span>
          <b className="rm-tabular">{WAVE2_BATCH_COUNTS.batch1}</b>
        </button>
        <button
          type="button"
          className="rm-summary-chip is-wave2"
          onClick={() => onSelectSection('components')}
        >
          <span>موجة 2 · دفعة 2</span>
          <b className="rm-tabular">{WAVE2_BATCH_COUNTS.batch2}</b>
        </button>
        <button
          type="button"
          className="rm-summary-chip is-wave2"
          onClick={() => onSelectSection('motion')}
        >
          <span>موجة 2 · دفعة 3</span>
          <b className="rm-tabular">{WAVE2_BATCH_COUNTS.batch3}</b>
        </button>
        {ROADMAP_CATEGORY_STATS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="rm-summary-chip"
            onClick={() => onSelectSection(cat.section)}
          >
            <span>{cat.labelAr}</span>
            <b className="rm-tabular">{cat.count}</b>
          </button>
        ))}
      </div>
    </section>
  );
}

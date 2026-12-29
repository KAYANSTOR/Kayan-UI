import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { GallerySectionId } from '../registry/webRegistry';
import { ROADMAP_CATEGORY_STATS } from './roadmapRegistry';

export interface Phase12SummaryBarProps {
  totalLive: number;
  onSelectSection: (section: GallerySectionId) => void;
}

/**
 * Phase 12 Library Overview Strip:
 * Displays accurate computed counts across all 10 roadmap categories (57 components)
 * with direct quick-filter chips.
 */
export function Phase12SummaryBar({ totalLive, onSelectSection }: Phase12SummaryBarProps) {
  const totalRoadmap = ROADMAP_CATEGORY_STATS.reduce((sum, item) => sum + item.count, 0);

  return (
    <section
      className="rm-summary-bar"
      aria-label="ملخص مراحل خارطة الطريق المكتملة"
      data-testid="phase12-summary-bar"
      dir="rtl"
    >
      <div className="rm-summary-top">
        <span className="rm-summary-badge">
          <CheckCircle2 size={14} aria-hidden="true" />
          <strong>اكتملت جميع المراحل (12 / 12)</strong>
        </span>
        <span className="rm-muted rm-tabular">
          {totalRoadmap} مكوّن متقدّم · {totalLive} عنصر حي إجماليًا
        </span>
      </div>

      <div className="rm-summary-chips" role="list" aria-label="تصنيفات الخطة العشرة">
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

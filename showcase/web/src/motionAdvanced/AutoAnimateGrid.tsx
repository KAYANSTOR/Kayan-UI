import React, { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { ArrowUpDown, LayoutGrid, List, Plus, RotateCcw, X } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  filterAndSortAutoItems,
  insertNextAutoItem,
  removeAutoItemById,
  type AutoAnimateCardItem,
  type AutoItemCategory,
  type AutoItemSort,
} from './motionAdvancedModel';

const INITIAL_ITEMS: AutoAnimateCardItem[] = [
  {
    id: 'aa-1',
    titleAr: 'انتقال نابضي للبطاقات',
    subtitleAr: 'إعادة تموضع ناعمة دون اهتزاز',
    category: 'layout',
    categoryLabelAr: 'تخطيط',
    priority: 5,
    createdOrder: 1,
  },
  {
    id: 'aa-2',
    titleAr: 'استجابة لمس فورية',
    subtitleAr: 'ضغط مرن متوافق مع RTL',
    category: 'interaction',
    categoryLabelAr: 'تفاعل',
    priority: 4,
    createdOrder: 2,
  },
  {
    id: 'aa-3',
    titleAr: 'تدرّج إضاءة الحواف',
    subtitleAr: 'مؤثرات خفيفة على وحدة الرسوميات',
    category: 'effects',
    categoryLabelAr: 'مؤثرات',
    priority: 3,
    createdOrder: 3,
  },
  {
    id: 'aa-4',
    titleAr: 'قائمة فرز تفاعلية',
    subtitleAr: 'تبديل فوري بين الشبكة والقائمة',
    category: 'layout',
    categoryLabelAr: 'تخطيط',
    priority: 2,
    createdOrder: 4,
  },
];

const EXTRA_TEMPLATE_POOL: AutoAnimateCardItem[] = [
  ...INITIAL_ITEMS,
  {
    id: 'aa-5',
    titleAr: 'توسيع ذكي للبطاقة',
    subtitleAr: 'حساب FLIP تلقائي للأبعاد',
    category: 'interaction',
    categoryLabelAr: 'تفاعل',
    priority: 5,
    createdOrder: 5,
  },
  {
    id: 'aa-6',
    titleAr: 'زجاج مضلّع مرن',
    subtitleAr: 'طبقات شفافة متزنة التباين',
    category: 'effects',
    categoryLabelAr: 'مؤثرات',
    priority: 4,
    createdOrder: 6,
  },
];

const FILTER_OPTIONS: Array<{ id: AutoItemCategory; labelAr: string }> = [
  { id: 'all', labelAr: 'الكل' },
  { id: 'interaction', labelAr: 'تفاعل' },
  { id: 'layout', labelAr: 'تخطيط' },
  { id: 'effects', labelAr: 'مؤثرات' },
];

interface AutoAnimateGridProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function AutoAnimateGrid({ mode = 'card', lab, demo }: AutoAnimateGridProps) {
  const systemReduced = useReducedMotion();
  const isReduced = Boolean(systemReduced || demo?.reducedMotion);

  const springSpeed = String(lab?.springSpeed ?? 'smooth') as 'snappy' | 'smooth' | 'gentle';
  const defaultLayoutMode = lab?.layoutMode === 'list' ? 'list' : 'grid';

  const [items, setItems] = useState<AutoAnimateCardItem[]>(INITIAL_ITEMS);
  const [category, setCategory] = useState<AutoItemCategory>('all');
  const [sortMode, setSortMode] = useState<AutoItemSort>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(defaultLayoutMode);
  const [seq, setSeq] = useState(INITIAL_ITEMS.length + 1);

  React.useEffect(() => {
    setViewMode(defaultLayoutMode);
  }, [defaultLayoutMode]);

  const effectiveViewMode = viewMode;

  const visibleItems = useMemo(
    () => filterAndSortAutoItems(items, category, sortMode),
    [items, category, sortMode],
  );

  const springTransition = useMemo(() => {
    if (isReduced) return { duration: 0 };
    if (springSpeed === 'snappy') return { type: 'spring' as const, stiffness: 520, damping: 32 };
    if (springSpeed === 'gentle') return { type: 'spring' as const, stiffness: 220, damping: 26 };
    return { type: 'spring' as const, stiffness: 360, damping: 28 };
  }, [isReduced, springSpeed]);

  const handleAdd = () => {
    setItems((prev) => insertNextAutoItem(prev, EXTRA_TEMPLATE_POOL, seq));
    setSeq((n) => n + 1);
  };

  const handleRemove = (id: string) => {
    setItems((prev) => removeAutoItemById(prev, id));
  };

  const handleCycleSort = () => {
    setSortMode((prev) =>
      prev === 'newest' ? 'alpha' : prev === 'alpha' ? 'priority' : 'newest',
    );
  };

  const handleReset = () => {
    setItems(INITIAL_ITEMS);
    setCategory('all');
    setSortMode('newest');
  };

  const sortLabelAr =
    sortMode === 'newest' ? 'الأحدث' : sortMode === 'alpha' ? 'أبجدي' : 'الأولوية';

  const displayedItems = mode === 'card' ? visibleItems.slice(0, 2) : visibleItems;

  return (
    <MotionConfig reducedMotion={isReduced ? 'always' : 'user'}>
      <div
        className={`m3-widget m3-auto-shell${mode === 'card' ? ' is-card' : ' is-lab'}`}
        dir="rtl"
        data-testid="motion3-auto-grid-root"
      >
        {/* Interactive Control Bar */}
        <div className="m3-auto-toolbar">
          <div className="m3-auto-filters" role="group" aria-label="تصفية عناصر القائمة المتحركة">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`m3-seg-btn${category === opt.id ? ' is-active' : ''}`}
                aria-pressed={category === opt.id}
                onClick={() => setCategory(opt.id)}
                data-testid={`m3-auto-filter-${opt.id}`}
              >
                {opt.labelAr}
              </button>
            ))}
          </div>

          <div className="m3-auto-actions">
            <button
              type="button"
              className="m3-btn m3-btn--primary m3-btn--compact"
              onClick={handleAdd}
              data-testid="m3-auto-add-btn"
            >
              <Plus size={14} aria-hidden="true" />
              <span>إضافة</span>
            </button>

            <button
              type="button"
              className="m3-btn m3-btn--ghost m3-btn--compact"
              onClick={handleCycleSort}
              aria-label={`تغيير الترتيب الحالي (${sortLabelAr})`}
              data-testid="m3-auto-sort-btn"
            >
              <ArrowUpDown size={13} aria-hidden="true" />
              <span>{sortLabelAr}</span>
            </button>

            {mode === 'lab' && (
              <button
                type="button"
                className="m3-btn m3-btn--ghost m3-btn--compact"
                onClick={() => setViewMode((v) => (v === 'grid' ? 'list' : 'grid'))}
                aria-label={effectiveViewMode === 'grid' ? 'التبديل لعرض القائمة' : 'التبديل لعرض الشبكة'}
                data-testid="m3-auto-layout-toggle"
              >
                {effectiveViewMode === 'grid' ? (
                  <>
                    <List size={14} aria-hidden="true" />
                    <span>قائمة</span>
                  </>
                ) : (
                  <>
                    <LayoutGrid size={14} aria-hidden="true" />
                    <span>شبكة</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Auto-Animating Collection */}
        {displayedItems.length === 0 ? (
          <div className="m3-auto-empty" role="status" data-testid="m3-auto-empty">
            <p>لا توجد عناصر مطابقة في هذه الفئة حاليًا.</p>
            <button
              type="button"
              className="m3-btn m3-btn--primary m3-btn--compact"
              onClick={handleReset}
              data-testid="m3-auto-reset-btn"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>استعادة العناصر</span>
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className={`m3-auto-items m3-auto-items--${effectiveViewMode}`}
            data-layout-mode={effectiveViewMode}
            data-testid="m3-auto-items"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {displayedItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={isReduced ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={isReduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: -6 }}
                  transition={springTransition}
                  className="m3-auto-card"
                  data-testid={`m3-auto-card-${item.id}`}
                >
                  <div className="m3-auto-card__body">
                    <div className="m3-auto-card__meta">
                      <span>{item.categoryLabelAr}</span>
                      <span aria-hidden="true">·</span>
                      <span className="m3-tabular-readout">أولوية {item.priority}</span>
                    </div>
                    <strong>{item.titleAr}</strong>
                    {mode === 'lab' && <p>{item.subtitleAr}</p>}
                  </div>
                  <button
                    type="button"
                    className="m3-auto-card__remove"
                    aria-label={`حذف ${item.titleAr}`}
                    onClick={() => handleRemove(item.id)}
                    data-testid={`m3-auto-remove-${item.id}`}
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="m3-auto-footer" role="status" aria-live="polite" data-testid="m3-auto-count">
          <span>
            العناصر الظاهرة: <strong className="m3-tabular-readout">{visibleItems.length}</strong> من{' '}
            <span className="m3-tabular-readout">{items.length}</span>
          </span>
          {items.length !== INITIAL_ITEMS.length && (
            <button type="button" className="m3-link-btn" onClick={handleReset}>
              إعادة الضبط
            </button>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}

import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Layers, MessageSquareText, Plus, ShieldCheck } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';

interface GlassTabItem {
  id: 'overview' | 'reviews' | 'audits';
  labelAr: string;
  initialCount: number;
  icon: React.ReactNode;
  summaryAr: string;
  bullets: string[];
}

const TABS: GlassTabItem[] = [
  {
    id: 'overview',
    labelAr: 'المكوّنات النشطة',
    initialCount: 14,
    icon: <Layers size={14} aria-hidden="true" />,
    summaryAr: 'العناصر الجاهزة للاستخدام الفوري مع توثيق كامل للحالات.',
    bullets: ['أزرار وحقول تفاعلية بمعايير WCAG', 'متغيرات ألوان متوافقة مع الوضع الداكن'],
  },
  {
    id: 'reviews',
    labelAr: 'قيد المراجعة',
    initialCount: 5,
    icon: <MessageSquareText size={14} aria-hidden="true" />,
    summaryAr: 'عناصر قيد الفحص البصري وتدقيق استجابة الشاشات الصغيرة.',
    bullets: ['اختبار محاذاة RTL على عرض 360px', 'التحقق من دعم لوحة المفاتيح الكامل'],
  },
  {
    id: 'audits',
    labelAr: 'الاعتماد الأمني',
    initialCount: 9,
    icon: <ShieldCheck size={14} aria-hidden="true" />,
    summaryAr: 'سجلات محقّقة تحفظ حقوق المصدر الأصلي وتتحقق من خلو الروابط.',
    bullets: ['عزل الكود المصدّر بإشعار الملكية', 'تعقيم القيم النصية والروابط'],
  },
];

interface GlassPillTabsProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
}

export function GlassPillTabs({ mode = 'card', lab }: GlassPillTabsProps) {
  const layoutScopeId = useId();
  const prefersReduced = useReducedMotion();

  const variant = String(lab?.variant ?? 'glass') as 'glass' | 'bordered' | 'underlined';
  const showCounts = lab?.showCounts !== false;

  const [activeId, setActiveId] = useState<GlassTabItem['id']>('overview');
  const [counts, setCounts] = useState<Record<GlassTabItem['id'], number>>({
    overview: 14,
    reviews: 5,
    audits: 9,
  });

  const activeIndex = TABS.findIndex((t) => t.id === activeId);
  const activeTab = TABS[activeIndex] ?? TABS[0];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowLeft') nextIdx = (idx + 1) % TABS.length;
    else if (event.key === 'ArrowRight') nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = TABS.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const targetTab = TABS[nextIdx];
      setActiveId(targetTab.id);
      const list = event.currentTarget.closest('[role="tablist"]');
      const buttons = list?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      buttons?.[nextIdx]?.focus();
    }
  };

  const pillTransition = prefersReduced
    ? { duration: 0.01 }
    : { type: 'spring' as const, stiffness: 420, damping: 32 };

  return (
    <div
      className={`c2-widget c2-glass-tabs c2-glass-tabs--${variant}${mode === 'card' ? ' is-card' : ' is-lab'}`}
      dir="rtl"
      data-testid="core2-glass-tabs-root"
    >
      <div
        role="tablist"
        aria-label="تبويبات حالة النظام"
        className={`c2-glass-tabs__track c2-glass-tabs__track--${variant}`}
      >
        {TABS.map((tab, idx) => {
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${layoutScopeId}-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`${layoutScopeId}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              className={`c2-glass-tab${isSelected ? ' is-active' : ''}`}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              data-testid={`glass-tab-${tab.id}`}
            >
              {isSelected && (
                <motion.span
                  layoutId={`c2-pill-${layoutScopeId}`}
                  className={`c2-glass-tab__pill c2-glass-tab__pill--${variant}`}
                  transition={pillTransition}
                  aria-hidden="true"
                />
              )}
              <span className="c2-glass-tab__content">
                {tab.icon}
                <span>{tab.labelAr}</span>
                {showCounts && (
                  <span className="c2-glass-tab__badge" dir="ltr" data-testid={`glass-count-${tab.id}`}>
                    {counts[tab.id]}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${layoutScopeId}-panel-${activeTab.id}`}
        aria-labelledby={`${layoutScopeId}-tab-${activeTab.id}`}
        className="c2-glass-tabs__panel"
        data-testid="glass-tab-panel"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab.id}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.18 }}
            className="c2-glass-tabs__panel-inner"
          >
            <div className="c2-glass-tabs__panel-head">
              <div>
                <strong>{activeTab.labelAr}</strong>
                <p>{activeTab.summaryAr}</p>
              </div>
              <button
                type="button"
                className="c2-btn c2-btn--soft"
                onClick={() =>
                  setCounts((prev) => ({
                    ...prev,
                    [activeTab.id]: prev[activeTab.id] + 1,
                  }))
                }
                data-testid="glass-tab-increment-btn"
              >
                <Plus size={14} aria-hidden="true" />
                <span>إضافة عنصر</span>
              </button>
            </div>

            <ul className="c2-glass-tabs__bullets">
              {activeTab.bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

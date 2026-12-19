import React, { useId, useRef } from 'react';
import type { SizeToken } from './componentSchema';

export type SharedTabVariant = 'underline' | 'pills' | 'segmented';

export interface SharedTabItem {
  id: string;
  labelAr: string;
  badge?: string;
  disabled?: boolean;
  content: React.ReactNode;
}

/**
 * Pure RTL/LTR-aware roving keyboard tab index resolver shared across all tab variants.
 * - RTL: ArrowLeft moves forward (+1), ArrowRight moves backward (-1)
 * - LTR: ArrowRight moves forward (+1), ArrowLeft moves backward (-1)
 * - Home / End jump to first / last enabled tab
 */
export function resolveNextTabIndex(
  tabs: Array<{ disabled?: boolean }>,
  currentIndex: number,
  key: string,
  dir: 'rtl' | 'ltr' = 'rtl',
): number | null {
  const count = tabs.length;
  if (count === 0) return null;

  const findEnabled = (start: number, step: 1 | -1): number | null => {
    for (let i = 0; i < count; i++) {
      const idx = (start + step * i + count) % count;
      if (!tabs[idx]?.disabled) return idx;
    }
    return null;
  };

  if (key === 'Home') {
    return findEnabled(0, 1);
  }
  if (key === 'End') {
    return findEnabled(count - 1, -1);
  }

  const forwardKey = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
  const backwardKey = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';

  if (key === forwardKey) {
    return findEnabled((currentIndex + 1) % count, 1);
  }
  if (key === backwardKey) {
    return findEnabled((currentIndex - 1 + count) % count, -1);
  }
  return null;
}

interface KayanKeyboardTabsProps {
  tabs: SharedTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: SharedTabVariant;
  size?: SizeToken;
  disabled?: boolean;
  labelAr: string;
  testIdPrefix?: string;
  className?: string;
  dir?: 'rtl' | 'ltr';
}

export function KayanKeyboardTabs({
  tabs,
  activeId,
  onChange,
  variant = 'pills',
  size = 'md',
  disabled = false,
  labelAr,
  testIdPrefix = 'p4-tab',
  className = '',
  dir = 'rtl',
}: KayanKeyboardTabsProps) {
  const baseId = useId();
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeId),
  );
  const activeTab = tabs[activeIndex] ?? tabs[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (disabled) return;
    const nextIdx = resolveNextTabIndex(tabs, idx, e.key, dir);
    if (nextIdx === null || nextIdx === idx) return;
    e.preventDefault();
    const target = tabs[nextIdx];
    if (!target) return;
    onChange(target.id);
    btnRefs.current[nextIdx]?.focus();
  };

  return (
    <div
      className={`p4-tabs p4-tabs--${variant} p4-tabs--${size} ${className}`.trim()}
      dir={dir}
      data-tab-variant={variant}
    >
      <div className="p4-tabs__list" role="tablist" aria-label={labelAr}>
        {tabs.map((tab, idx) => {
          const selected = tab.id === activeTab?.id;
          const isDisabled = disabled || Boolean(tab.disabled);
          return (
            <button
              key={tab.id}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              data-testid={`${testIdPrefix}-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected && !isDisabled ? 0 : -1}
              disabled={isDisabled}
              className={`p4-tabs__trigger${selected ? ' is-active' : ''}`}
              onClick={() => {
                if (!isDisabled) onChange(tab.id);
              }}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span>{tab.labelAr}</span>
              {tab.badge && <span className="p4-tabs__badge">{tab.badge}</span>}
            </button>
          );
        })}
      </div>

      {activeTab && (
        <div
          id={`${baseId}-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeTab.id}`}
          tabIndex={0}
          className="p4-tabs__panel"
          data-testid={`${testIdPrefix}-panel`}
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}

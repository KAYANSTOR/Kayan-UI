import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  LayoutGrid,
  Moon,
  Sparkles,
  Sun,
  Wallet,
  X,
} from 'lucide-react';
import {
  buildGalleryHash,
  buildUiMomentsHash,
  type AppRoute,
} from '../routing/router';

export interface KayanBottomTabBarProps {
  route: AppRoute;
  dark: boolean;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onNavigate: (hash: string) => void;
}

/**
 * Kayan UI Floating Bottom Tab Bar
 * Matches the official Kayan UI design sheet:
 * - Rounded crisp white (light) / deep charcoal (dark) floating bar
 * - Active icon framed in Electric Lime (#D0FF00) with Deep Charcoal (#0F1113) ink
 * - Central elevated Deep Charcoal squircle button with twin Electric Lime (#D0FF00) eyes
 */
export function KayanBottomTabBar({
  route,
  dark,
  onToggleTheme,
  onOpenMobileMenu,
  onNavigate,
}: KayanBottomTabBarProps) {
  const [quickOpen, setQuickOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!quickOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setQuickOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [quickOpen]);

  const isGalleryAll = route.view === 'gallery' && route.section === 'all';
  const isMotion = route.view === 'gallery' && route.section === 'motion';
  const isData = route.view === 'gallery' && route.section === 'tabs-cards';

  const jumpToRecent = () => {
    setQuickOpen(false);
    if (!isGalleryAll) {
      onNavigate(buildGalleryHash('all'));
      window.setTimeout(() => {
        document.getElementById('section-recently-added')?.scrollIntoView({ behavior: 'smooth' });
      }, 160);
      return;
    }
    document.getElementById('section-recently-added')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="kayan-dock-wrap" ref={popoverRef} dir="rtl">
      {quickOpen && (
        <div
          className="kayan-dock-sheet"
          role="dialog"
          aria-label="إجراءات كيان السريعة"
          data-testid="kayan-bottom-quick-sheet"
        >
          <div className="kayan-dock-sheet__head">
            <strong>إجراءات سريعة</strong>
            <button
              type="button"
              className="kayan-dock-sheet__close"
              onClick={() => setQuickOpen(false)}
              aria-label="إغلاق القائمة السريعة"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="kayan-dock-sheet__actions">
            <button type="button" className="kayan-dock-sheet__item" onClick={jumpToRecent}>
              <Sparkles size={16} aria-hidden="true" />
              <span>المكوّنات المضافة حديثًا</span>
            </button>
            <button
              type="button"
              className="kayan-dock-sheet__item"
              onClick={() => {
                setQuickOpen(false);
                onNavigate(buildUiMomentsHash());
              }}
            >
              <BarChart3 size={16} aria-hidden="true" />
              <span>معرض UI Moments (325)</span>
            </button>
            <button
              type="button"
              className="kayan-dock-sheet__item"
              onClick={() => {
                setQuickOpen(false);
                onToggleTheme();
              }}
            >
              {dark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              <span>{dark ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن'}</span>
            </button>
          </div>
        </div>
      )}

      <nav
        className="kayan-bottom-bar"
        aria-label="شريط التنقل السفلي"
        data-testid="kayan-bottom-tab-bar"
      >
        <a
          href={buildGalleryHash('all')}
          className={`kayan-bottom-tab${isGalleryAll ? ' is-active' : ''}`}
          aria-current={isGalleryAll ? 'page' : undefined}
        >
          <span className="kayan-bottom-tab__icon">
            <Wallet size={18} strokeWidth={2.1} aria-hidden="true" />
          </span>
          <span className="kayan-bottom-tab__label">المكوّنات</span>
        </a>

        <a
          href={buildGalleryHash('tabs-cards')}
          className={`kayan-bottom-tab${isData ? ' is-active' : ''}`}
          aria-current={isData ? 'page' : undefined}
        >
          <span className="kayan-bottom-tab__icon">
            <BarChart3 size={18} strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="kayan-bottom-tab__label">البيانات</span>
        </a>

        <button
          type="button"
          className={`kayan-bottom-center${quickOpen ? ' is-open' : ''}`}
          onClick={() => setQuickOpen((v) => !v)}
          aria-expanded={quickOpen}
          aria-label="فتح إجراءات كيان السريعة"
          data-testid="kayan-bottom-center-btn"
        >
          <span className="kayan-bottom-eyes" aria-hidden="true">
            <span className="kayan-bottom-eye" />
            <span className="kayan-bottom-eye" />
          </span>
        </button>

        <a
          href={buildGalleryHash('motion')}
          className={`kayan-bottom-tab${isMotion ? ' is-active' : ''}`}
          aria-current={isMotion ? 'page' : undefined}
        >
          <span className="kayan-bottom-tab__icon">
            <Sparkles size={18} strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="kayan-bottom-tab__label">الحركات</span>
        </a>

        <button
          type="button"
          className="kayan-bottom-tab"
          onClick={onOpenMobileMenu}
          aria-label="عرض جميع أقسام المعرض"
        >
          <span className="kayan-bottom-tab__icon">
            <LayoutGrid size={18} strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="kayan-bottom-tab__label">الأقسام</span>
        </button>
      </nav>
    </div>
  );
}

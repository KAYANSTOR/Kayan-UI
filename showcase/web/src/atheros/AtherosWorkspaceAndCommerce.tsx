import React, { useEffect, useMemo, useRef, useState } from 'react';

/* ==========================================================================
   5. Sidebar Astra (Night-Slate Admin Sidebar, Straddling Collapse, ⌘K Search,
      Gliding Active Row & Collapsible Tooltips)
   ========================================================================== */

interface AstraNavItem {
  id: string;
  labelAr: string;
  shortcut: string;
  metricAr: string;
  summaryAr: string;
  iconPath: string;
}

const ASTRA_NAV_ITEMS: AstraNavItem[] = [
  {
    id: 'overview',
    labelAr: 'لوحة القيادة',
    shortcut: 'G D',
    metricAr: '14,820 جلسة نشطة',
    summaryAr: 'ملخص الأداء اليومي ومؤشرات التشغيل الفورية عبر جميع الوحدات.',
    iconPath: 'M3 3h8v8H3V3zm10 0h8v5h-8V3zM3 13h8v8H3v-8zm10-3h8v11h-8V10z',
  },
  {
    id: 'analytics',
    labelAr: 'التحليلات الحية',
    shortcut: 'G A',
    metricAr: '99.94% استقرار',
    summaryAr: 'معدلات التحويل، زمن الاستجابة، وتدفقات الاستخدام خلال آخر 30 يومًا.',
    iconPath: 'M4 19h16M7 15v-5M12 15V7M17 15v-3',
  },
  {
    id: 'projects',
    labelAr: 'المشاريع والأنظمة',
    shortcut: 'G P',
    metricAr: '18 مشروعًا نشطًا',
    summaryAr: 'إدارة إصدارات أنظمة التصميم وفروع التطوير ومراجعات الفريق.',
    iconPath: 'M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z',
  },
  {
    id: 'agents',
    labelAr: 'سير عمل الوكلاء',
    shortcut: 'G W',
    metricAr: '6 مسارات مؤتمتة',
    summaryAr: 'ضبط قواعد السياق ومراقبة المهام المجدولة وتدقيق التنفيذ.',
    iconPath: 'M12 3l2.2 5.2L19.5 10l-5.3 1.8L12 17l-2.2-5.2L4.5 10l5.3-1.8L12 3z',
  },
  {
    id: 'team',
    labelAr: 'الفريق والصلاحيات',
    shortcut: 'G T',
    metricAr: '24 عضوًا',
    summaryAr: 'توزيع الأدوار ومفاتيح الوصول وسجل المصادقة لكل مساحة عمل.',
    iconPath: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87',
  },
  {
    id: 'billing',
    labelAr: 'الفوترة والاستهلاك',
    shortcut: 'G B',
    metricAr: 'خطة المؤسسات',
    summaryAr: 'متابعة حدود الاستخدام الشهرية والفواتير والتقارير المالية.',
    iconPath: 'M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7zm0 4h20',
  },
  {
    id: 'settings',
    labelAr: 'إعدادات النظام',
    shortcut: 'G S',
    metricAr: 'RTL · العربية',
    summaryAr: 'تفضيلات الهوية البصرية، الإشعارات، والتكاملات البرمجية.',
    iconPath: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.4-2.5a7.7 7.7 0 0 0 0-1l2-1.5-2-3.4-2.4 1a7.3 7.3 0 0 0-.9-.5L15.7 4h-7.4l-.4 3.1c-.3.2-.6.3-.9.5l-2.4-1-2 3.4 2 1.5a7.7 7.7 0 0 0 0 1l-2 1.5 2 3.4 2.4-1c.3.2.6.3.9.5l.4 3.1h7.4l.4-3.1c.3-.2.6-.3.9-.5l2.4 1 2-3.4-2-1.5z',
  },
];

export function SidebarAstra() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState<string>('overview');
  const [search, setSearch] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ASTRA_NAV_ITEMS;
    return ASTRA_NAV_ITEMS.filter(
      (item) =>
        item.labelAr.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.shortcut.toLowerCase().includes(q),
    );
  }, [search]);

  const activeIndex = visibleItems.findIndex((i) => i.id === activeId);
  const activeItem =
    ASTRA_NAV_ITEMS.find((i) => i.id === activeId) ?? ASTRA_NAV_ITEMS[0];

  const handleContainerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (collapsed) setCollapsed(false);
      window.setTimeout(() => searchRef.current?.focus(), 60);
    }
  };

  return (
    <div
      className="ath-astra-frame"
      onKeyDown={handleContainerKeyDown}
      data-testid="ath-sidebar-astra"
    >
      <aside
        className={`ath-astra-sidebar${collapsed ? ' is-collapsed' : ''}`}
        aria-label="الشريط الجانبي Astra"
      >
        {/* Straddling Collapse Button on the Inline-End Border */}
        <button
          type="button"
          className="ath-astra-collapse-btn"
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'توسيع الشريط الجانبي Astra' : 'طي الشريط الجانبي Astra'}
          onClick={() => setCollapsed((c) => !c)}
          data-testid="ath-astra-collapse-btn"
        >
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {/* Astra Brand Header */}
        <div className="ath-astra-brand">
          <span className="ath-astra-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z" />
            </svg>
          </span>
          {!collapsed && (
            <div className="ath-astra-brand__text">
              <strong>Astra</strong>
              <span>منصة الإدارة</span>
            </div>
          )}
        </div>

        {/* Live Filtered Search with ⌘K */}
        <div className="ath-astra-search-wrap">
          {collapsed ? (
            <button
              type="button"
              className="ath-astra-search-icon-btn"
              aria-label="فتح البحث (⌘K)"
              onClick={() => {
                setCollapsed(false);
                window.setTimeout(() => searchRef.current?.focus(), 80);
              }}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span className="ath-astra-tooltip" role="tooltip">
                بحث سريع (⌘K)
              </span>
            </button>
          ) : (
            <label className="ath-astra-search">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={searchRef}
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="بحث في الأقسام…"
                aria-label="بحث في قائمة Astra"
              />
              <kbd dir="ltr">⌘K</kbd>
            </label>
          )}
        </div>

        {/* Gliding Active Row Nav List */}
        <nav className="ath-astra-nav" aria-label="روابط Astra">
          {visibleItems.length === 0 ? (
            <p className="ath-astra-empty">لا توجد نتائج</p>
          ) : (
            <div className="ath-astra-list">
              {activeIndex >= 0 && (
                <div
                  className="ath-astra-glide"
                  style={{ transform: `translateY(${activeIndex * 42}px)` }}
                  aria-hidden="true"
                />
              )}
              {visibleItems.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`ath-astra-row${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setActiveId(item.id)}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={item.iconPath} />
                    </svg>
                    {!collapsed && <span className="ath-astra-row__label">{item.labelAr}</span>}
                    {!collapsed && (
                      <span className="ath-astra-row__kbd" dir="ltr">
                        {item.shortcut}
                      </span>
                    )}
                    {collapsed && (
                      <span className="ath-astra-tooltip" role="tooltip">
                        {item.labelAr}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </nav>

        {/* Footer User Profile */}
        <div className="ath-astra-user">
          <span className="ath-astra-avatar" aria-hidden="true">
            ك
          </span>
          {!collapsed && (
            <div className="ath-astra-user__info">
              <strong>فريق كيان</strong>
              <span>مدير النظام</span>
            </div>
          )}
        </div>
      </aside>

      {/* Companion Workspace Canvas reflecting active Astra route */}
      <div className="ath-astra-canvas">
        <div className="ath-astra-canvas__head">
          <span className="emb-meta-text">Astra Workspace · {collapsed ? 'وضع الأيقونات' : 'الوضع الموسّع'}</span>
          <strong className="emb-tabular">{activeItem.metricAr}</strong>
        </div>
        <h3>{activeItem.labelAr}</h3>
        <p>{activeItem.summaryAr}</p>
        <div className="ath-astra-metrics">
          <div>
            <span>زمن التنقل</span>
            <strong className="emb-tabular" dir="ltr">
              120ms
            </strong>
          </div>
          <div>
            <span>اختصار لوحة المفاتيح</span>
            <strong className="emb-tabular" dir="ltr">
              {activeItem.shortcut}
            </strong>
          </div>
          <div>
            <span>الحالة</span>
            <strong>متزامن</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   6. Bento Grid (Asymmetric 12-Col Layout + Skeleton Toggle + Local Theme)
   ========================================================================== */

const BENTO_SERIES: Record<'7d' | '30d' | '90d', number[]> = {
  '7d': [42, 58, 51, 74, 68, 86, 92],
  '30d': [35, 48, 62, 55, 79, 84, 95],
  '90d': [24, 39, 52, 67, 73, 88, 97],
};

const INITIAL_BENTO_TASKS = [
  { id: 't1', label: 'مراجعة تباين الوضع الداكن', done: true },
  { id: 't2', label: 'توثيق رموز التصميم الأساسية', done: true },
  { id: 't3', label: 'اختبار الاستجابة على 390px', done: true },
  { id: 't4', label: 'إطلاق حزمة المكوّنات v2.4', done: false },
];

const BENTO_RELEASES = [
  { version: 'v2.4.0', title: 'شبكة Bento ومتغيرات السمة', date: 'اليوم' },
  { version: 'v2.3.2', title: 'تحسين فيزياء السحب RTL', date: 'قبل يومين' },
  { version: 'v2.3.0', title: 'إضافة مكتبة Embla الكاملة', date: 'الأسبوع الماضي' },
];

export function BentoGridShowcase() {
  const [skeletonMode, setSkeletonMode] = useState(false);
  const [localDark, setLocalDark] = useState(false);
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [tasks, setTasks] = useState(INITIAL_BENTO_TASKS);
  const [releaseIdx, setReleaseIdx] = useState(0);
  const [activeAction, setActiveAction] = useState<string>('نشر');

  const points = BENTO_SERIES[range];
  const completedCount = tasks.filter((t) => t.done).length;
  const pct = Math.round((completedCount / tasks.length) * 100);
  const ringCircumference = 2 * Math.PI * 36;
  const ringOffset = ringCircumference * (1 - pct / 100);

  const polyline = points
    .map((val, idx) => {
      const x = (idx / (points.length - 1)) * 260 + 10;
      const y = 96 - (val / 100) * 76;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const handleTilePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--bx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--by', `${y.toFixed(1)}%`);
  };

  return (
    <div className="emb-stack" data-testid="ath-bento-grid">
      <div className="emb-option-bar">
        <button
          type="button"
          className={`emb-seg-btn${skeletonMode ? ' is-active' : ''}`}
          aria-pressed={skeletonMode}
          onClick={() => setSkeletonMode((s) => !s)}
          data-testid="ath-bento-skeleton-btn"
        >
          {skeletonMode ? 'وضع الهيكل (Skeleton): مفعّل' : 'معاينة وضع الهيكل (Skeleton)'}
        </button>

        <button
          type="button"
          className={`emb-seg-btn${localDark ? ' is-active' : ''}`}
          aria-pressed={localDark}
          onClick={() => setLocalDark((d) => !d)}
        >
          سمة الشبكة: {localDark ? 'داكن محلي' : 'فاتح محلي'}
        </button>
      </div>

      <div className={`ath-bento-board${localDark ? ' is-dark' : ''}`}>
        {/* Cell 1: Wide Throughput Chart (7 cols) */}
        <div
          className="ath-bento-cell ath-bento-cell--span7"
          onPointerMove={handleTilePointerMove}
        >
          {skeletonMode ? (
            <div className="ath-skel-stack">
              <div className="ath-skel-line ath-skel-w40" />
              <div className="ath-skel-block" />
            </div>
          ) : (
            <>
              <div className="ath-bento-head">
                <div>
                  <span className="ath-bento-kicker">أداء البناء والتوزيع</span>
                  <strong className="ath-bento-metric emb-tabular" dir="ltr">
                    {points[points.length - 1]}%
                  </strong>
                </div>
                <div className="ath-bento-tabs" role="group" aria-label="المدة الزمنية">
                  {(['7d', '30d', '90d'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      className={range === r ? 'is-active' : ''}
                      onClick={() => setRange(r)}
                      dir="ltr"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <svg viewBox="0 0 280 108" className="ath-bento-spark" aria-hidden="true">
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polyline}
                />
                {points.map((val, idx) => {
                  const x = (idx / (points.length - 1)) * 260 + 10;
                  const y = 96 - (val / 100) * 76;
                  return <circle key={idx} cx={x} cy={y} r="3.6" fill="currentColor" />;
                })}
              </svg>
            </>
          )}
        </div>

        {/* Cell 2: Tall Progress & Interactive Checklist (5 cols, 2 rows) */}
        <div
          className="ath-bento-cell ath-bento-cell--span5 ath-bento-cell--row2"
          onPointerMove={handleTilePointerMove}
        >
          {skeletonMode ? (
            <div className="ath-skel-stack">
              <div className="ath-skel-circle" />
              <div className="ath-skel-line ath-skel-w80" />
              <div className="ath-skel-line ath-skel-w60" />
              <div className="ath-skel-line ath-skel-w80" />
            </div>
          ) : (
            <>
              <span className="ath-bento-kicker">جاهزية الإطلاق</span>
              <div className="ath-bento-ring-wrap">
                <svg viewBox="0 0 88 88" width="88" height="88" aria-hidden="true">
                  <circle className="ath-ring-bg" cx="44" cy="44" r="36" />
                  <circle
                    className="ath-ring-fg"
                    cx="44"
                    cy="44"
                    r="36"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <strong className="emb-tabular" dir="ltr">
                  {pct}%
                </strong>
              </div>
              <ul className="ath-bento-tasks">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() =>
                          setTasks((cur) =>
                            cur.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)),
                          )
                        }
                      />
                      <span className={task.done ? 'is-done' : ''}>{task.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Cell 3: Compact Metric (3 cols) */}
        <div
          className="ath-bento-cell ath-bento-cell--span3"
          onPointerMove={handleTilePointerMove}
        >
          {skeletonMode ? (
            <div className="ath-skel-stack">
              <div className="ath-skel-line ath-skel-w60" />
              <div className="ath-skel-line ath-skel-w40" />
            </div>
          ) : (
            <>
              <span className="ath-bento-kicker">زمن الاستجابة</span>
              <strong className="ath-bento-metric emb-tabular" dir="ltr">
                18ms
              </strong>
              <p className="ath-bento-sub">توافر 99.98% عبر العقد الإقليمية</p>
            </>
          )}
        </div>

        {/* Cell 4: Stacked Release Cycle (4 cols) */}
        <div
          className="ath-bento-cell ath-bento-cell--span4"
          onPointerMove={handleTilePointerMove}
        >
          {skeletonMode ? (
            <div className="ath-skel-stack">
              <div className="ath-skel-line ath-skel-w60" />
              <div className="ath-skel-block ath-skel-block--sm" />
            </div>
          ) : (
            <>
              <div className="ath-bento-head">
                <span className="ath-bento-kicker">سجل الإصدارات</span>
                <button
                  type="button"
                  className="ath-bento-mini-btn"
                  onClick={() => setReleaseIdx((i) => (i + 1) % BENTO_RELEASES.length)}
                >
                  التالي ↻
                </button>
              </div>
              <div className="ath-bento-release">
                <strong dir="ltr" className="emb-tabular">
                  {BENTO_RELEASES[releaseIdx].version}
                </strong>
                <p>{BENTO_RELEASES[releaseIdx].title}</p>
                <small>{BENTO_RELEASES[releaseIdx].date}</small>
              </div>
            </>
          )}
        </div>

        {/* Cell 5: Token Swatches Strip (6 cols) */}
        <div
          className="ath-bento-cell ath-bento-cell--span6"
          onPointerMove={handleTilePointerMove}
        >
          {skeletonMode ? (
            <div className="ath-skel-stack">
              <div className="ath-skel-line ath-skel-w40" />
              <div className="ath-skel-row">
                <div className="ath-skel-chip" />
                <div className="ath-skel-chip" />
                <div className="ath-skel-chip" />
              </div>
            </div>
          ) : (
            <>
              <span className="ath-bento-kicker">رموز الهوية النشطة</span>
              <div className="ath-bento-tokens" dir="ltr">
                {[
                  { name: 'Sky', hex: '#0ea5e9' },
                  { name: 'Obsidian', hex: '#0f172a' },
                  { name: 'Emerald', hex: '#10b981' },
                  { name: 'Slate', hex: '#64748b' },
                ].map((sw) => (
                  <div key={sw.name} className="ath-bento-swatch">
                    <span style={{ background: sw.hex }} aria-hidden="true" />
                    <small>{sw.name}</small>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Cell 6: Quick Commands (6 cols) */}
        <div
          className="ath-bento-cell ath-bento-cell--span6"
          onPointerMove={handleTilePointerMove}
        >
          {skeletonMode ? (
            <div className="ath-skel-stack">
              <div className="ath-skel-line ath-skel-w40" />
              <div className="ath-skel-row">
                <div className="ath-skel-chip" />
                <div className="ath-skel-chip" />
              </div>
            </div>
          ) : (
            <>
              <div className="ath-bento-head">
                <span className="ath-bento-kicker">إجراءات سريعة</span>
                <span className="ath-bento-sub">المختار: {activeAction}</span>
              </div>
              <div className="ath-bento-actions">
                {['نشر', 'تصدير الرموز', 'فحص التباين', 'نسخ التخطيط'].map((act) => (
                  <button
                    key={act}
                    type="button"
                    className={`ath-bento-cmd${activeAction === act ? ' is-active' : ''}`}
                    onClick={() => setActiveAction(act)}
                  >
                    {act}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   7. Attach AI Agent Context (Searchable @ Context Picker + Token Budget)
   ========================================================================== */

export interface AgentContextItem {
  id: string;
  label: string;
  categoryAr: string;
  kind: 'file' | 'doc' | 'component' | 'data';
  tokens: number;
  previewAr: string;
}

export const AGENT_CONTEXT_POOL: AgentContextItem[] = [
  {
    id: 'ctx-app',
    label: 'App.tsx',
    categoryAr: 'ملفات المشروع',
    kind: 'file',
    tokens: 1840,
    previewAr: 'نقطة التوجيه الرئيسية وربط أقسام المعرض والاستوديو.',
  },
  {
    id: 'ctx-tokens',
    label: 'tokens.css',
    categoryAr: 'ملفات المشروع',
    kind: 'file',
    tokens: 920,
    previewAr: 'متغيرات الألوان الدلالية والظلال وتباين الوضع الفاتح والداكن.',
  },
  {
    id: 'ctx-router',
    label: 'router.ts',
    categoryAr: 'ملفات المشروع',
    kind: 'file',
    tokens: 610,
    previewAr: 'محلل مسارات الهاش وبناء الروابط المباشرة للمكونات.',
  },
  {
    id: 'ctx-guide',
    label: 'دليل نظام التصميم العربي',
    categoryAr: 'المستندات',
    kind: 'doc',
    tokens: 2450,
    previewAr: 'قواعد RTL والطباعة العربية والوصولية وتباين WCAG AA.',
  },
  {
    id: 'ctx-button',
    label: 'KayanButton.tsx',
    categoryAr: 'المكوّنات',
    kind: 'component',
    tokens: 740,
    previewAr: 'مكوّن الزر القياسي بحالات التحميل والتركيز والأيقونات.',
  },
  {
    id: 'ctx-embla',
    label: 'EmblaParallaxCarousel.tsx',
    categoryAr: 'المكوّنات',
    kind: 'component',
    tokens: 1120,
    previewAr: 'فيزياء التمرير المتوازي وربط loopPoints بالمحرك.',
  },
  {
    id: 'ctx-schema',
    label: 'catalog/components.json',
    categoryAr: 'البيانات والمخططات',
    kind: 'data',
    tokens: 3180,
    previewAr: 'السجل الموحّد للـ 60 عنصر ويب وبيانات الاعتماد.',
  },
];

export const AGENT_TOKEN_LIMIT = 16000;

export function computeTokenBudget(
  attached: AgentContextItem[],
  promptText: string,
  limit = AGENT_TOKEN_LIMIT,
) {
  const promptTokens = Math.ceil(promptText.trim().length / 3.5);
  const contextTokens = attached.reduce((sum, item) => sum + item.tokens, 0);
  const total = promptTokens + contextTokens;
  const percent = Math.min(100, Math.round((total / limit) * 100));
  return { promptTokens, contextTokens, total, limit, percent };
}

export function AttachAiAgentContext() {
  const [attachedIds, setAttachedIds] = useState<string[]>(['ctx-app', 'ctx-tokens']);
  const [prompt, setPrompt] = useState(
    'راجع تناسق الألوان بين الوضع الفاتح والداكن وتأكد من سلامة التباين في البطاقات.',
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState('');
  const [mode, setMode] = useState<'deep' | 'fast' | 'review'>('deep');
  const [submittedBundle, setSubmittedBundle] = useState<{
    prompt: string;
    mode: string;
    items: AgentContextItem[];
    tokens: number;
  } | null>(null);

  const attachedItems = useMemo(
    () =>
      attachedIds
        .map((id) => AGENT_CONTEXT_POOL.find((c) => c.id === id))
        .filter((x): x is AgentContextItem => Boolean(x)),
    [attachedIds],
  );

  const budget = useMemo(
    () => computeTokenBudget(attachedItems, prompt),
    [attachedItems, prompt],
  );

  const filteredPool = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return AGENT_CONTEXT_POOL.filter((item) => {
      if (!q) return true;
      return (
        item.label.toLowerCase().includes(q) ||
        item.categoryAr.toLowerCase().includes(q) ||
        item.previewAr.toLowerCase().includes(q)
      );
    });
  }, [pickerQuery]);

  const toggleAttach = (id: string) => {
    setAttachedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handlePromptChange = (val: string) => {
    setPrompt(val);
    if (val.endsWith('@')) {
      setPickerOpen(true);
      setPickerQuery('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() && attachedItems.length === 0) return;
    setSubmittedBundle({
      prompt: prompt.trim(),
      mode: mode === 'deep' ? 'استدلال عميق' : mode === 'fast' ? 'سريع' : 'مراجعة شيفرة',
      items: attachedItems,
      tokens: budget.total,
    });
    setPickerOpen(false);
  };

  return (
    <div className="ath-ctx-shell" data-testid="ath-attach-context">
      <form className="ath-ctx-composer" onSubmit={handleSubmit}>
        {/* Attached Context Chips + Token Budget */}
        <div className="ath-ctx-top">
          <div className="ath-ctx-chips" aria-label="ملفات السياق المرفقة">
            <button
              type="button"
              className={`ath-ctx-add-btn${pickerOpen ? ' is-open' : ''}`}
              aria-expanded={pickerOpen}
              onClick={() => setPickerOpen((o) => !o)}
              data-testid="ath-ctx-open-picker"
            >
              <span>+ إرفاق سياق</span>
              <kbd dir="ltr">@</kbd>
            </button>

            {attachedItems.map((item) => (
              <span key={item.id} className="ath-ctx-chip" title={item.previewAr}>
                <span className="ath-ctx-chip__kind">{item.categoryAr}</span>
                <strong dir="ltr">{item.label}</strong>
                <small className="emb-tabular" dir="ltr">
                  +{(item.tokens / 1000).toFixed(1)}k
                </small>
                <button
                  type="button"
                  aria-label={`إزالة ${item.label}`}
                  onClick={() => toggleAttach(item.id)}
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <div className="ath-ctx-budget" aria-label="ميزانية رموز السياق">
            <div className="ath-ctx-budget__meta">
              <span>حجم السياق</span>
              <strong className="emb-tabular" dir="ltr">
                {budget.total.toLocaleString('en-US')} / {budget.limit.toLocaleString('en-US')}
              </strong>
            </div>
            <div className="ath-ctx-budget__bar" dir="ltr">
              <span style={{ width: `${budget.percent}%` }} />
            </div>
          </div>
        </div>

        {/* Searchable Context Picker Popover */}
        {pickerOpen && (
          <div className="ath-ctx-popover" role="dialog" aria-label="اختيار سياق للوكيل">
            <div className="ath-ctx-popover__search">
              <input
                type="search"
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder="ابحث عن ملف أو مستند أو مكوّن لإرفاقه…"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setPickerOpen(false);
                }}
              />
              <button
                type="button"
                className="emb-seg-btn"
                onClick={() => setPickerOpen(false)}
              >
                إغلاق
              </button>
            </div>
            <div className="ath-ctx-popover__list">
              {filteredPool.map((item) => {
                const attached = attachedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`ath-ctx-option${attached ? ' is-attached' : ''}`}
                    onClick={() => toggleAttach(item.id)}
                  >
                    <div className="ath-ctx-option__main">
                      <strong dir="ltr">{item.label}</strong>
                      <span>{item.previewAr}</span>
                    </div>
                    <div className="ath-ctx-option__meta">
                      <span className="emb-tabular" dir="ltr">
                        {item.tokens} tok
                      </span>
                      <strong>{attached ? 'مرفق ✓' : '+ إرفاق'}</strong>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Editable Prompt Area */}
        <textarea
          className="ath-ctx-textarea"
          rows={3}
          value={prompt}
          onChange={(e) => handlePromptChange(e.target.value)}
          placeholder="اكتب تعليماتك هنا… أو اكتب @ لإرفاق ملف أو مكوّن فورًا"
          aria-label="نص تعليمات الوكيل"
        />

        {/* Composer Bottom Controls */}
        <div className="ath-ctx-footer">
          <div className="emb-option-bar" role="group" aria-label="نمط المعالجة">
            {(
              [
                { id: 'deep', label: 'استدلال عميق' },
                { id: 'fast', label: 'سريع' },
                { id: 'review', label: 'مراجعة شيفرة' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                className={`emb-seg-btn${mode === m.id ? ' is-active' : ''}`}
                aria-pressed={mode === m.id}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button type="submit" className="emb-action-btn" data-testid="ath-ctx-submit">
            تجهيز الحزمة ({attachedItems.length} سياق) ↑
          </button>
        </div>
      </form>

      {submittedBundle && (
        <div className="ath-ctx-preview" role="status" aria-live="polite">
          <div className="ath-ctx-preview__head">
            <strong>
              حزمة السياق الجاهزة · {submittedBundle.mode} ·{' '}
              <span className="emb-tabular" dir="ltr">
                {submittedBundle.tokens.toLocaleString('en-US')} tokens
              </span>
            </strong>
            <button
              type="button"
              className="emb-seg-btn"
              onClick={() => setSubmittedBundle(null)}
            >
              مسح المعاينة
            </button>
          </div>
          <p>{submittedBundle.prompt}</p>
          <div className="emb-card__features">
            {submittedBundle.items.map((it, idx) => (
              <React.Fragment key={it.id}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span dir="ltr">{it.label}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   8. Order Tracker (5-Step Animated Rail + Vector Route Map + Auto Simulator)
   ========================================================================== */

export interface OrderStage {
  id: string;
  titleAr: string;
  locationAr: string;
  timeAr: string;
  detailAr: string;
  mapX: number;
  mapY: number;
}

export const ORDER_STAGES: OrderStage[] = [
  {
    id: 'confirmed',
    titleAr: 'تم تأكيد الطلب',
    locationAr: 'متجر كيان — الرياض',
    timeAr: '09:15 ص',
    detailAr: 'تم استلام الطلب والتحقق من توفر جميع العناصر.',
    mapX: 46,
    mapY: 112,
  },
  {
    id: 'packed',
    titleAr: 'قيد التجهيز والتغليف',
    locationAr: 'مستودع الشمال المركزي',
    timeAr: '11:40 ص',
    detailAr: 'تم فحص الجودة وتغليف الشحنة وإصدار بوليصة الشحن.',
    mapX: 158,
    mapY: 56,
  },
  {
    id: 'carrier',
    titleAr: 'تم التسليم للناقل',
    locationAr: 'مركز الفرز السريع',
    timeAr: '02:05 م',
    detailAr: 'غادرت الشحنة مركز الفرز متجهة إلى نطاق التوزيع.',
    mapX: 292,
    mapY: 98,
  },
  {
    id: 'out-for-delivery',
    titleAr: 'خارج للتوصيل الآن',
    locationAr: 'حي الملقا — على بعد 2.4 كم',
    timeAr: '04:45 م',
    detailAr: 'المندوب في طريقه إليك؛ الوقت المتبقي المتوقع 25 دقيقة.',
    mapX: 422,
    mapY: 50,
  },
  {
    id: 'delivered',
    titleAr: 'تم التسليم بنجاح',
    locationAr: 'العنوان المسجّل — البوابة الرئيسية',
    timeAr: '05:18 م',
    detailAr: 'تم تسليم الشحنة وتأكيد الاستلام برمز التحقق.',
    mapX: 548,
    mapY: 96,
  },
];

export function computeOrderProgress(stageIndex: number, total = ORDER_STAGES.length): number {
  if (total <= 1) return 100;
  const clamped = Math.max(0, Math.min(total - 1, stageIndex));
  return Math.round((clamped / (total - 1)) * 100);
}

export function OrderTrackerTimeline() {
  const [stageIdx, setStageIdx] = useState(3);
  const [autoSim, setAutoSim] = useState(false);
  const [copiedTracking, setCopiedTracking] = useState(false);
  const [leaveAtDoor, setLeaveAtDoor] = useState(false);

  useEffect(() => {
    if (!autoSim) return;
    const id = window.setInterval(() => {
      setStageIdx((cur) => (cur >= ORDER_STAGES.length - 1 ? 0 : cur + 1));
    }, 1700);
    return () => window.clearInterval(id);
  }, [autoSim]);

  const progress = computeOrderProgress(stageIdx);
  const currentStage = ORDER_STAGES[stageIdx] ?? ORDER_STAGES[0];
  const trackingNumber = 'KY-2026-8492';

  const handleCopyTracking = async () => {
    try {
      await navigator.clipboard.writeText(trackingNumber);
    } catch {
      // silent
    }
    setCopiedTracking(true);
    window.setTimeout(() => setCopiedTracking(false), 1600);
  };

  return (
    <div className="ath-order-shell" data-testid="ath-order-tracker">
      {/* Header Summary */}
      <div className="ath-order-head">
        <div>
          <div className="ath-order-meta">
            <span>رقم الشحنة</span>
            <strong className="emb-tabular" dir="ltr">
              #{trackingNumber}
            </strong>
            <span aria-hidden="true">·</span>
            <span>الشحن السريع المضمون</span>
          </div>
          <h3>{currentStage.titleAr}</h3>
          <p>{currentStage.detailAr}</p>
        </div>

        <div className="ath-order-actions">
          <button type="button" className="emb-seg-btn" onClick={handleCopyTracking}>
            {copiedTracking ? 'تم النسخ ✓' : 'نسخ رقم التتبع'}
          </button>
          <button
            type="button"
            className={`emb-seg-btn${autoSim ? ' is-active' : ''}`}
            aria-pressed={autoSim}
            onClick={() => setAutoSim((s) => !s)}
          >
            {autoSim ? 'إيقاف المحاكاة' : 'تقدم تلقائي'}
          </button>
          <button
            type="button"
            className="emb-seg-btn"
            disabled={stageIdx === 0}
            onClick={() => setStageIdx((i) => Math.max(0, i - 1))}
          >
            السابق
          </button>
          <button
            type="button"
            className="emb-action-btn"
            disabled={stageIdx === ORDER_STAGES.length - 1}
            onClick={() => setStageIdx((i) => Math.min(ORDER_STAGES.length - 1, i + 1))}
            data-testid="ath-order-next-btn"
          >
            المرحلة التالية
          </button>
        </div>
      </div>

      {/* Vector Route Map with Gliding Courier Beacon */}
      <div className="ath-order-map" aria-label="خريطة مسار الشحنة">
        <svg viewBox="0 0 600 156" className="ath-order-map__svg" preserveAspectRatio="xMidYMid meet">
          {/* Subtle grid backdrop */}
          <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
            <path d="M0 38 H600 M0 78 H600 M0 118 H600" />
            <path d="M100 0 V156 M200 0 V156 M300 0 V156 M400 0 V156 M500 0 V156" />
          </g>
          {/* Full curved route */}
          <path
            d="M 46 112 Q 102 44, 158 56 T 292 98 T 422 50 T 548 96"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
          {/* Stage Nodes */}
          {ORDER_STAGES.map((st, idx) => {
            const reached = idx <= stageIdx;
            return (
              <g
                key={st.id}
                className="ath-map-node"
                onClick={() => setStageIdx(idx)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={st.mapX}
                  cy={st.mapY}
                  r={idx === stageIdx ? 10 : 6}
                  className={reached ? 'is-reached' : 'is-pending'}
                />
              </g>
            );
          })}
          {/* Animated Courier Marker */}
          <g
            className="ath-courier-pin"
            style={{
              transform: `translate(${currentStage.mapX}px, ${currentStage.mapY}px)`,
            }}
          >
            <circle r="16" className="ath-courier-pin__halo" />
            <circle r="7" className="ath-courier-pin__core" />
          </g>
        </svg>

        <div className="ath-order-map__caption">
          <span>{currentStage.locationAr}</span>
          <span className="emb-tabular" dir="ltr">
            {progress}% · {currentStage.timeAr}
          </span>
        </div>
      </div>

      {/* 5-Step Interactive Progress Rail */}
      <div className="ath-order-rail">
        <div className="ath-order-rail__track" aria-hidden="true">
          <div className="ath-order-rail__fill" style={{ width: `${progress}%` }} />
        </div>
        <ol className="ath-order-steps">
          {ORDER_STAGES.map((st, idx) => {
            const state = idx < stageIdx ? 'done' : idx === stageIdx ? 'current' : 'upcoming';
            return (
              <li key={st.id} className={`ath-order-step is-${state}`}>
                <button
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  aria-current={state === 'current' ? 'step' : undefined}
                >
                  <span className="ath-order-step__dot emb-tabular" aria-hidden="true">
                    {state === 'done' ? '✓' : idx + 1}
                  </span>
                  <strong>{st.titleAr}</strong>
                  <small className="emb-tabular">{st.timeAr}</small>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Delivery Preference Footer */}
      <div className="ath-order-foot">
        <label className="ath-privacy-checkline">
          <input
            type="checkbox"
            checked={leaveAtDoor}
            onChange={(e) => setLeaveAtDoor(e.target.checked)}
          />
          <span>
            {leaveAtDoor
              ? 'تعليمات التوصيل: ترك الشحنة عند الباب مع صورة تأكيد'
              : 'طلب ترك الشحنة عند الباب دون اتصال'}
          </span>
        </label>
        <span className="emb-meta-text emb-tabular">
          التقدم: {stageIdx + 1} / {ORDER_STAGES.length}
        </span>
      </div>
    </div>
  );
}

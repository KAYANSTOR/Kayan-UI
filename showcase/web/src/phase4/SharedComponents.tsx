import React, { useMemo, useState } from 'react';
import {
  KayanAnimatedBorder,
  KayanButton,
  KayanCard,
  KayanField,
  KayanGlass,
  KayanGlow,
  KayanGradient,
  KayanIcon,
  KayanMesh,
  KayanMetricCard,
  KayanSheet,
  KayanStatePanel,
  KayanSwipeConfirm,
  KayanTilt,
  MenuMorph,
  type KayanButtonSize,
  type KayanButtonVariant,
} from '../../../../packages/web/src';
import {
  buildInstanceCssVars,
  type ComponentControlSettings,
  type DividerToken,
  type Phase4ComponentId,
} from './componentSchema';
import { KayanKeyboardTabs, type SharedTabItem, type SharedTabVariant } from './SharedTabs';

export function InstanceDivider({ divider }: { divider: DividerToken }) {
  if (divider === 'none') return null;

  if (divider === 'hairline') {
    return <hr className="p4-divider p4-divider--hairline" data-p4-divider-el="hairline" />;
  }

  if (divider === 'dots') {
    return (
      <div className="p4-divider p4-divider--dots" data-p4-divider-el="dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    );
  }

  const pathD =
    divider === 'wave'
      ? 'M0 10 Q75 2 150 10 T300 10'
      : 'M0 16 L132 4 L168 16 L300 4';

  return (
    <div className="p4-divider p4-divider--svg" data-p4-divider-el={divider} aria-hidden="true">
      <svg viewBox="0 0 300 20" preserveAspectRatio="none" width="100%" height="14">
        <path
          d={pathD}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function EffectWrapper({
  effect,
  children,
}: {
  effect: ComponentControlSettings['effect'];
  children: React.ReactNode;
}) {
  if (effect === 'glass') {
    return <KayanGlass className="p4-effect-host p4-effect-host--glass">{children}</KayanGlass>;
  }
  if (effect === 'glow') {
    return (
      <KayanGlow tone="primary" className="p4-effect-host p4-effect-host--glow">
        {children}
      </KayanGlow>
    );
  }
  if (effect === 'gradient') {
    return <KayanGradient className="p4-effect-host p4-effect-host--gradient">{children}</KayanGradient>;
  }
  if (effect === 'mesh') {
    return <KayanMesh className="p4-effect-host p4-effect-host--mesh">{children}</KayanMesh>;
  }
  if (effect === 'animated-border') {
    return (
      <KayanAnimatedBorder className="p4-effect-host p4-effect-host--animated-border">
        {children}
      </KayanAnimatedBorder>
    );
  }
  if (effect === 'tilt') {
    return (
      <KayanTilt maxTilt={8} className="p4-effect-host p4-effect-host--tilt">
        {children}
      </KayanTilt>
    );
  }
  return <>{children}</>;
}

interface DataRow {
  id: string;
  nameAr: string;
  categoryAr: string;
  status: 'active' | 'review' | 'draft';
  statusAr: string;
  latencyMs: number;
}

const SAMPLE_ROWS: DataRow[] = [
  { id: 'KY-101', nameAr: 'بوابة الدفع الفوري', categoryAr: 'المدفوعات', status: 'active', statusAr: 'نشط', latencyMs: 38 },
  { id: 'KY-102', nameAr: 'محرك الفوترة الذكية', categoryAr: 'المالية', status: 'active', statusAr: 'نشط', latencyMs: 52 },
  { id: 'KY-103', nameAr: 'تنبيهات الشحن اللحظي', categoryAr: 'اللوجستيات', status: 'review', statusAr: 'مراجعة', latencyMs: 74 },
  { id: 'KY-104', nameAr: 'تكامل نقاط الولاء', categoryAr: 'النمو', status: 'draft', statusAr: 'مسودة', latencyMs: 61 },
  { id: 'KY-105', nameAr: 'تدقيق الهوية الرقمية', categoryAr: 'الأمان', status: 'active', statusAr: 'نشط', latencyMs: 44 },
  { id: 'KY-106', nameAr: 'لوحة التقارير اليومية', categoryAr: 'التحليلات', status: 'review', statusAr: 'مراجعة', latencyMs: 89 },
];

export function DataControlsSuite({
  size = 'md',
  disabled = false,
}: {
  size?: ComponentControlSettings['size'];
  disabled?: boolean;
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'review' | 'draft'>('all');
  const [page, setPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [alertVisible, setAlertVisible] = useState(true);
  const [lastActionAr, setLastActionAr] = useState<string | null>(null);

  const pageSize = 3;

  const filtered = useMemo(() => {
    const q = search.trim();
    return SAMPLE_ROWS.filter((row) => {
      if (statusFilter !== 'all' && row.status !== statusFilter) return false;
      if (!q) return true;
      return (
        row.nameAr.includes(q) ||
        row.categoryAr.includes(q) ||
        row.id.toLowerCase().includes(q.toLowerCase())
      );
    });
  }, [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className={`p4-data-suite p4-data-suite--${size}`} aria-disabled={disabled || undefined}>
      {/* Alert Banner */}
      {alertVisible && (
        <div className="p4-alert" role="status">
          <div className="p4-alert__body">
            <KayanIcon name="bell" size={16} />
            <span>
              <strong>تنبيه النظام:</strong> جميع السجلات متزامنة مع كتالوج الواجهة ويمكن ترشيحها بلوحة المفاتيح.
            </span>
          </div>
          <button
            type="button"
            className="p4-alert__close"
            disabled={disabled}
            onClick={() => setAlertVisible(false)}
            aria-label="إغلاق التنبيه"
          >
            إخفاء
          </button>
        </div>
      )}

      {/* Search + Filters + Menu + Sheet triggers */}
      <div className="p4-data-toolbar">
        <div className="p4-data-toolbar__search">
          <KayanField
            type="search"
            label="بحث في الخدمات"
            placeholder="ابحث بالاسم أو الرمز KY…"
            fieldSize={size}
            disabled={disabled}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="p4-filter-chips" role="group" aria-label="تصفية حسب الحالة">
          {(
            [
              { id: 'all', label: 'الكل' },
              { id: 'active', label: 'نشط' },
              { id: 'review', label: 'مراجعة' },
              { id: 'draft', label: 'مسودة' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              disabled={disabled}
              className={`p4-chip-btn${statusFilter === f.id ? ' is-active' : ''}`}
              aria-pressed={statusFilter === f.id}
              onClick={() => {
                setStatusFilter(f.id);
                setPage(1);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="p4-data-toolbar__actions">
          <MenuMorph
            open={menuOpen}
            onOpenChange={(next) => !disabled && setMenuOpen(next)}
            side="right"
            title="إجراءات الجدول"
            label="قائمة"
            items={[
              {
                label: 'إظهار التنبيه',
                onSelect: () => {
                  setAlertVisible(true);
                  setMenuOpen(false);
                },
              },
              {
                label: 'تصدير عرض الجدول',
                onSelect: () => {
                  setLastActionAr('تم تجهيز ملخص الجدول محليًا');
                  setMenuOpen(false);
                },
              },
              {
                label: 'إعادة ضبط البحث',
                onSelect: () => {
                  setSearch('');
                  setStatusFilter('all');
                  setPage(1);
                  setMenuOpen(false);
                },
              },
            ]}
          />
          <KayanButton
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={() => setSheetOpen(true)}
          >
            درج التفاصيل
          </KayanButton>
        </div>
      </div>

      {/* Accessible RTL Data Table */}
      <div className="p4-table-wrap">
        {visibleRows.length === 0 ? (
          <KayanStatePanel
            state="empty"
            title="لا توجد صفوف مطابقة"
            description="جرّب تغيير عبارة البحث أو اختيار حالة أخرى."
          />
        ) : (
          <table className="p4-table">
            <thead>
              <tr>
                <th scope="col">الرمز</th>
                <th scope="col">الخدمة</th>
                <th scope="col">التصنيف</th>
                <th scope="col">الحالة</th>
                <th scope="col">الاستجابة</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => (
                <tr key={row.id}>
                  <td dir="ltr">
                    <code>{row.id}</code>
                  </td>
                  <td>
                    <strong>{row.nameAr}</strong>
                  </td>
                  <td>{row.categoryAr}</td>
                  <td>
                    <span className={`p4-status-badge p4-status-badge--${row.status}`}>
                      {row.statusAr}
                    </span>
                  </td>
                  <td dir="ltr">{row.latencyMs} ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <nav className="p4-pagination" aria-label="ترقيم صفحات الجدول">
        <span className="p4-pagination__meta">
          صفحة {safePage} من {totalPages} ({filtered.length} سجل)
        </span>
        <div className="p4-pagination__controls">
          <KayanButton
            variant="outline"
            size="sm"
            disabled={disabled || safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            السابق
          </KayanButton>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
            <button
              key={pNum}
              type="button"
              disabled={disabled}
              className={`p4-page-num${pNum === safePage ? ' is-active' : ''}`}
              aria-current={pNum === safePage ? 'page' : undefined}
              onClick={() => setPage(pNum)}
            >
              {pNum}
            </button>
          ))}
          <KayanButton
            variant="outline"
            size="sm"
            disabled={disabled || safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            التالي
          </KayanButton>
        </div>
      </nav>

      {/* Swipe Confirmation */}
      <div className="p4-swipe-row">
        <span className="p4-swipe-row__label">تأكيد إجراء حساس (KayanSwipeConfirm):</span>
        <KayanSwipeConfirm
          label="اسحب لاعتماد التحديث"
          confirmLabel="تم اعتماد التحديث"
          disabled={disabled}
          onConfirm={() => setLastActionAr('تم التأكيد بالسحب بنجاح')}
        />
      </div>

      {lastActionAr && (
        <p className="p4-inline-status" role="status" aria-live="polite">
          {lastActionAr}
        </p>
      )}

      <KayanSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="تفاصيل منظومة المكوّنات"
        side="end"
      >
        <p style={{ marginTop: 0, lineHeight: 1.7 }}>
          تجمع هذه الحزمة بين البحث والتصفية والجدول العربي والترقيم والقائمة المتحوّلة والدرج
          والتأكيد بالسحب اعتمادًا على مكوّنات <code>@kayan-ui/web</code> المحلية.
        </p>
        <KayanButton onClick={() => setSheetOpen(false)}>إغلاق الدرج</KayanButton>
      </KayanSheet>
    </div>
  );
}

interface Phase4ComponentRendererProps {
  componentId: Phase4ComponentId;
  settings: ComponentControlSettings;
  instanceTag?: string;
  testId?: string;
}

export function Phase4ComponentRenderer({
  componentId,
  settings,
  instanceTag,
  testId,
}: Phase4ComponentRendererProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [fieldVal, setFieldVal] = useState('design@kayan.sa');
  const [clicks, setClicks] = useState(0);

  const cssVars = buildInstanceCssVars(settings) as unknown as React.CSSProperties;
  const paddingForSize: Record<ComponentControlSettings['size'], 'sm' | 'md' | 'lg'> = {
    sm: 'sm',
    md: 'md',
    lg: 'lg',
  };

  const stateClass = settings.state !== 'default' ? `is-sim-${settings.state}` : '';

  const sharedTabsData: SharedTabItem[] = [
    {
      id: 'overview',
      labelAr: 'نظرة عامة',
      badge: '٠١',
      content: (
        <p className="p4-tab-copy">
          تتشارك جميع أنماط التبويبات نفس منطق لوحة المفاتيح: الأسهم في RTL تتحرّك طبيعيًا بين
          التبويبات مع <code>Home</code> و<code>End</code>.
        </p>
      ),
    },
    {
      id: 'tokens',
      labelAr: 'التوكنز والخصائص',
      badge: '٠٢',
      content: (
        <p className="p4-tab-copy">
          يتبع كل تبويب متغيرات نصف القطر والظل والحد الخاصة بالنسخة المحددة دون المساس بالنسخ
          الأخرى.
        </p>
      ),
    },
    {
      id: 'accessibility',
      labelAr: 'إتاحة الوصول',
      content: (
        <p className="p4-tab-copy">
          ترتيب تركيز موثّق عبر <code>tabIndex</code> متجول، و<code>aria-selected</code> وربط
          مباشر بـ <code>aria-controls</code>.
        </p>
      ),
    },
  ];

  const renderInner = () => {
    if (componentId === 'button') {
      return (
        <div className="p4-center-slot">
          <KayanButton
            variant={settings.variant as KayanButtonVariant}
            size={settings.size as KayanButtonSize}
            loading={settings.state === 'loading'}
            disabled={settings.state === 'disabled'}
            className="p4-styled-button"
            onClick={() => setClicks((c) => c + 1)}
          >
            {clicks > 0 ? `تم التفعيل (${clicks})` : 'اعتماد الإجراء'}
          </KayanButton>
        </div>
      );
    }

    if (componentId === 'field') {
      return (
        <div className="p4-field-slot">
          <KayanField
            label="البريد الإلكتروني للحساب"
            type="email"
            fieldSize={settings.size}
            value={fieldVal}
            onChange={(e) => setFieldVal(e.target.value)}
            disabled={settings.state === 'disabled'}
            hint={
              settings.state === 'default' || settings.state === 'focus'
                ? 'يدعم التحقق الفوري وحالات التركيز والتعطيل.'
                : undefined
            }
            error={
              settings.state === 'error'
                ? 'صيغة البريد الإلكتروني غير مكتملة — يرجى المراجعة.'
                : undefined
            }
            success={
              settings.state === 'success'
                ? 'تم التحقق من البريد الإلكتروني بنجاح.'
                : undefined
            }
          />
        </div>
      );
    }

    if (componentId === 'card-content') {
      return (
        <KayanCard
          variant={settings.variant as 'standard' | 'outlined' | 'elevated' | 'interactive'}
          padding={paddingForSize[settings.size]}
          className="p4-card p4-card--content"
        >
          <div className="p4-card__eyebrow">
            <span>مقال تقني</span>
            <time dateTime="2026-12-19">٤ دقائق قراءة</time>
          </div>
          <h4 className="p4-card__title">بناء واجهات عربية متكيّفة على مصدر بيانات واحد</h4>
          <p className="p4-card__desc">
            تنظيم البطاقات والنصوص والفواصل باستخدام توكنز موحّدة يضمن اتساق التجربة بين المعرض
            والاستوديو.
          </p>
          <InstanceDivider divider={settings.divider} />
          <div className="p4-card__footer">
            <span className="p4-card__meta">فريق تصميم كيان</span>
            <KayanButton size="sm" variant="secondary" disabled={settings.state === 'disabled'}>
              قراءة المزيد
            </KayanButton>
          </div>
        </KayanCard>
      );
    }

    if (componentId === 'card-product') {
      return (
        <KayanCard
          variant={settings.variant as 'standard' | 'outlined' | 'elevated' | 'interactive'}
          padding={paddingForSize[settings.size]}
          className="p4-card p4-card--product"
        >
          <div className="p4-product-banner">
            <span className="p4-product-badge">متوفر الآن</span>
            <KayanIcon name="store" size={26} />
          </div>
          <div className="p4-card__eyebrow">
            <span>حزمة واجهة المؤسسات</span>
            <strong className="p4-price" dir="ltr">
              490 SAR
            </strong>
          </div>
          <h4 className="p4-card__title">منظومة كيان للتجارة السريعة</h4>
          <p className="p4-card__desc">
            تشمل بطاقات المنتجات، التبويبات الموحّدة، وسلة الدفع المتوافقة مع RTL.
          </p>
          <InstanceDivider divider={settings.divider} />
          <div className="p4-card__footer">
            <span className="p4-card__meta">تقييم ٤.٩ (١٢٨ مراجعة)</span>
            <KayanButton size="sm" variant="primary" disabled={settings.state === 'disabled'}>
              أضف للسلة
            </KayanButton>
          </div>
        </KayanCard>
      );
    }

    if (componentId === 'card-feature') {
      return (
        <KayanCard
          variant={settings.variant as 'standard' | 'outlined' | 'elevated' | 'interactive'}
          padding={paddingForSize[settings.size]}
          className="p4-card p4-card--feature"
        >
          <div className="p4-feature-icon" aria-hidden="true">
            <KayanIcon name="spark" size={20} />
          </div>
          <h4 className="p4-card__title">عزل كامل لخصائص كل نسخة</h4>
          <p className="p4-card__desc">
            خصّص نصف القطر والظل والفاصل والمؤثر لكل نسخة مستقلّة واحفظها كنمط مسمّى.
          </p>
          <InstanceDivider divider={settings.divider} />
          <ul className="p4-feature-list">
            <li>
              <KayanIcon name="check" size={14} />
              <span>لا يغيّر إعدادات النسخ الأخرى</span>
            </li>
            <li>
              <KayanIcon name="check" size={14} />
              <span>يخفي الضوابط غير المدعومة تلقائيًا</span>
            </li>
          </ul>
        </KayanCard>
      );
    }

    if (componentId === 'card-comparison') {
      return (
        <KayanCard
          variant={settings.variant as 'standard' | 'outlined' | 'elevated'}
          padding={paddingForSize[settings.size]}
          className="p4-card p4-card--comparison"
        >
          <div className="p4-card__eyebrow">
            <span>مقارنة الخطط</span>
            <span className="p4-product-badge">موصى بها</span>
          </div>
          <div className="p4-comparison-cols">
            <div className="p4-comparison-plan">
              <strong>الأساسية</strong>
              <span className="p4-price" dir="ltr">
                0 SAR
              </span>
              <ul>
                <li>مكوّنات الويب الأساسية</li>
                <li>تبديل فاتح / داكن</li>
              </ul>
            </div>
            <div className="p4-comparison-plan is-featured">
              <strong>الاحترافية</strong>
              <span className="p4-price" dir="ltr">
                290 SAR
              </span>
              <ul>
                <li>حفظ أنماط وسمات متعددة</li>
                <li>مؤثرات زجاجية وفواصل SVG</li>
              </ul>
            </div>
          </div>
          <InstanceDivider divider={settings.divider} />
          <div className="p4-card__footer">
            <span className="p4-card__meta">ترقية فورية دون فقدان المسودات</span>
            <KayanButton size="sm" variant="primary">
              اختيار الخطة
            </KayanButton>
          </div>
        </KayanCard>
      );
    }

    if (componentId === 'card-metric') {
      const trend = (settings.variant as 'positive' | 'neutral' | 'negative') || 'positive';
      const changeMap = {
        positive: '+18.4% مقارنة بالشهر الماضي',
        neutral: 'ثابت عند المعدل المستهدف',
        negative: '-3.1% عن الأسبوع السابق',
      };
      return (
        <div className="p4-metric-slot">
          <KayanMetricCard
            label="معدل إنجاز الطلبات"
            value="98.6%"
            change={changeMap[trend]}
            trend={trend}
            icon={<KayanIcon name="chart" size={18} />}
          />
        </div>
      );
    }

    if (componentId === 'tabs') {
      return (
        <KayanKeyboardTabs
          tabs={sharedTabsData}
          activeId={activeTab}
          onChange={setActiveTab}
          variant={(settings.variant as SharedTabVariant) || 'pills'}
          size={settings.size}
          disabled={settings.state === 'disabled'}
          labelAr="تبويبات المعاينة الموحّدة"
          testIdPrefix={instanceTag ? `tabs-${instanceTag}` : 'tabs-demo'}
        />
      );
    }

    return <DataControlsSuite size={settings.size} disabled={settings.state === 'disabled'} />;
  };

  return (
    <div
      className={`p4-instance-frame p4-size-${settings.size} ${stateClass}`.trim()}
      style={cssVars}
      data-testid={testId}
      data-p4-component={componentId}
      data-p4-variant={settings.variant}
      data-p4-size={settings.size}
      data-p4-state={settings.state}
      data-p4-radius={settings.radius}
      data-p4-border={settings.border}
      data-p4-shadow={settings.shadow}
      data-p4-effect={settings.effect}
      data-p4-divider={settings.divider}
    >
      <EffectWrapper effect={settings.effect}>{renderInner()}</EffectWrapper>
    </div>
  );
}

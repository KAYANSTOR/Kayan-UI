import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Columns2,
  Copy,
  Layers,
  Minus,
  PanelBottomOpen,
  Play,
  Plus,
  Receipt,
  RotateCcw,
  Send,
  Sparkles,
  Target,
  Terminal,
  Undo2,
  X,
} from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import {
  clampSplitRatio,
  computeRingMetrics,
  computeSplitAmounts,
  computeToastTransform,
  nextSnapPoint,
  snapHeightPct,
  stepTerminalIndex,
  type SheetSnap,
} from './wave3Helpers';

export interface Wave3PreviewProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
}

/* -------------------------------------------------------------------------- */
/* 1. Tremor KPI Ring Gauge Card (github.com/tremorlabs/tremor)               */
/* -------------------------------------------------------------------------- */
export function TremorKpiRingGaugeCard({ mode = 'card' }: Wave3PreviewProps) {
  const isLab = mode === 'lab';
  const [achieved, setAchieved] = useState(38400);
  const [target, setTarget] = useState(50000);

  const metrics = useMemo(() => computeRingMetrics(achieved, target, 38), [achieved, target]);

  return (
    <div
      className={`rm-shell w2-shell w3-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave3-tremor-kpi-ring-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Target size={14} aria-hidden="true" />
          <strong>هدف التحصيل الشهري</strong>
        </span>
        <span
          className={`w3-badge rm-tabular${metrics.isExceeded ? ' is-lime' : ''}`}
          data-testid="w3-ring-pct"
        >
          {metrics.pct}%
        </span>
      </div>

      <div className="w3-ring-layout">
        <div className="w3-ring-box">
          <svg viewBox="0 0 96 96" className="w3-ring-svg" role="img" aria-label={`نسبة الإنجاز ${metrics.pct}%`}>
            <circle cx="48" cy="48" r="38" className="w3-ring-track" />
            <circle
              cx="48"
              cy="48"
              r="38"
              className="w3-ring-progress"
              strokeDasharray={metrics.circumference}
              strokeDashoffset={metrics.dashOffset}
            />
          </svg>
          <div className="w3-ring-center rm-tabular">
            <strong>{metrics.clampedPct}%</strong>
            <small>{metrics.isExceeded ? 'مكتمل' : 'جاري'}</small>
          </div>
        </div>

        <div className="w3-ring-stats">
          <div className="w3-stat-line">
            <span>المحصّل</span>
            <strong className="rm-tabular">{achieved.toLocaleString('en-US')} ر.س</strong>
          </div>
          <div className="w3-stat-line">
            <span>المستهدف</span>
            <strong className="rm-tabular">{target.toLocaleString('en-US')} ر.س</strong>
          </div>
          <div className="w3-stat-line">
            <span>المتبقي</span>
            <strong className="rm-tabular w3-accent-num">
              {metrics.remaining.toLocaleString('en-US')} ر.س
            </strong>
          </div>
        </div>
      </div>

      <div className="w3-row-actions">
        <button
          type="button"
          className="rm-pill is-active"
          data-testid="w3-ring-add-btn"
          onClick={() => setAchieved((v) => v + 5000)}
        >
          +5,000 تحصيل
        </button>
        <button
          type="button"
          className="rm-pill"
          onClick={() => setTarget((t) => Math.max(20000, t - 5000))}
          aria-label="خفض الهدف"
        >
          <Minus size={11} aria-hidden="true" /> هدف
        </button>
        <button
          type="button"
          className="rm-pill"
          onClick={() => setTarget((t) => t + 5000)}
          aria-label="رفع الهدف"
        >
          <Plus size={11} aria-hidden="true" /> هدف
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Magic UI Animated Terminal Card (github.com/magicuidesign/magicui)      */
/* -------------------------------------------------------------------------- */
const TERM_LINES = [
  { tag: 'CMD', text: 'kayan sync --ledger=main --vat=15%' },
  { tag: 'OK', text: 'تمت مطابقة 42 فاتورة عميل ومورّد بنجاح' },
  { tag: 'SIGN', text: 'توليد توقيع ZATCA / QR للدفعة #2026-48' },
  { tag: 'OK', text: 'تحديث النسخة الاحتياطية المشفّرة (1.8 ثانية)' },
  { tag: 'DONE', text: 'الجاهزية: 100% — جميع الأرصدة متوازنة' },
] as const;

export function MagicBentoTerminalCard({ mode = 'card' }: Wave3PreviewProps) {
  const isLab = mode === 'lab';
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (visibleCount >= TERM_LINES.length) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleCount((c) => stepTerminalIndex(c, TERM_LINES.length));
    }, 520);
    return () => window.clearTimeout(timer);
  }, [playing, visibleCount]);

  const replay = () => {
    setVisibleCount(1);
    setPlaying(true);
  };

  const copyLog = () => {
    const text = TERM_LINES.slice(0, visibleCount)
      .map((l) => `[${l.tag}] ${l.text}`)
      .join('\n');
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      className={`rm-shell w2-shell w3-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave3-magicui-terminal-log-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Terminal size={14} aria-hidden="true" />
          <strong>طرفية المزامنة التلقائية</strong>
        </span>
        <div className="rm-pills">
          <button
            type="button"
            className={`rm-pill${playing ? ' is-active' : ''}`}
            data-testid="w3-term-replay-btn"
            onClick={replay}
          >
            {playing ? <Play size={11} aria-hidden="true" /> : <RotateCcw size={11} aria-hidden="true" />}
            <span>{playing ? 'يعمل...' : 'تشغيل'}</span>
          </button>
          <button type="button" className="rm-icon-btn" onClick={copyLog} aria-label="نسخ السجل">
            {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="w3-term-screen" role="log" aria-live="polite" data-testid="w3-term-log">
        <div className="w3-term-dots" aria-hidden="true">
          <span className="is-lime" />
          <span />
          <span />
          <small dir="ltr">kayan-cli v3.1</small>
        </div>
        <div className="w3-term-lines">
          {TERM_LINES.slice(0, isLab ? visibleCount : Math.min(visibleCount, 4)).map((line, idx) => (
            <div
              key={line.text}
              className={`w3-term-line${line.tag === 'DONE' ? ' is-done' : ''}${line.tag === 'CMD' ? ' is-cmd' : ''}`}
              dir={line.tag === 'CMD' ? 'ltr' : 'rtl'}
            >
              <span className="w3-term-tag">{idx === 0 ? '$' : line.tag}</span>
              <span>{line.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Resizable Split Ledger Pane (bvaughn/react-resizable-panels)            */
/* -------------------------------------------------------------------------- */
export function ReactResplitComparisonPanel({ mode = 'card' }: Wave3PreviewProps) {
  const isLab = mode === 'lab';
  const [ratio, setRatio] = useState(62);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const amounts = useMemo(() => computeSplitAmounts(80000, ratio), [ratio]);

  const updateFromPointer = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // In RTL, right edge corresponds to income start
    const pctFromRight = ((rect.right - clientX) / Math.max(1, rect.width)) * 100;
    setRatio(clampSplitRatio(pctFromRight));
  };

  return (
    <div
      className={`rm-shell w2-shell w3-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave3-resizable-split-pane-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Columns2 size={14} aria-hidden="true" />
          <strong>مقارنة الإيراد والمصروف بالسحب</strong>
        </span>
        <div className="rm-pills" role="group" aria-label="نسب جاهزة">
          {[70, 50, 30].map((preset) => (
            <button
              key={preset}
              type="button"
              className={`rm-pill rm-tabular${ratio === preset ? ' is-active' : ''}`}
              data-testid={`w3-split-preset-${preset}`}
              onClick={() => setRatio(preset)}
            >
              {preset}%
            </button>
          ))}
        </div>
      </div>

      <div
        ref={trackRef}
        className="w3-split-box"
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromPointer(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
      >
        <div className="w3-split-pane is-income" style={{ flexBasis: `${ratio}%` }}>
          <small>الإيرادات</small>
          <strong className="rm-tabular" data-testid="w3-split-income">
            {amounts.income.toLocaleString('en-US')} ر.س
          </strong>
          <span className="rm-tabular">{ratio}%</span>
        </div>

        <button
          type="button"
          className="w3-split-handle"
          aria-label="اسحب لتعديل نسبة المقارنة"
          aria-valuemin={22}
          aria-valuemax={78}
          aria-valuenow={ratio}
          role="separator"
          aria-orientation="vertical"
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setRatio((r) => clampSplitRatio(r + 5));
            if (e.key === 'ArrowRight') setRatio((r) => clampSplitRatio(r - 5));
          }}
        >
          <span aria-hidden="true" />
        </button>

        <div className="w3-split-pane is-expense" style={{ flexBasis: `${100 - ratio}%` }}>
          <small>المصروفات</small>
          <strong className="rm-tabular">{amounts.expense.toLocaleString('en-US')} ر.س</strong>
          <span className="rm-tabular">{100 - ratio}%</span>
        </div>
      </div>

      <div className="w3-split-foot rm-tabular">
        <span>الصافي المتوقّع</span>
        <strong className={amounts.net >= 0 ? 'w2-pos-text' : 'w2-neg-text'}>
          {amounts.net >= 0 ? '+' : ''}
          {amounts.net.toLocaleString('en-US')} ر.س
        </strong>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Vaul Bottom Action Sheet (github.com/emilkowalski/vaul)                 */
/* -------------------------------------------------------------------------- */
export function VaulBottomActionSheet({ mode = 'card' }: Wave3PreviewProps) {
  const isLab = mode === 'lab';
  const [snap, setSnap] = useState<SheetSnap>('half');
  const [lastAction, setLastAction] = useState('اختر إجراءً سريعًا');

  const heightPct = snapHeightPct(snap);

  return (
    <div
      className={`rm-shell w2-shell w3-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave3-vaul-bottom-sheet-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <PanelBottomOpen size={14} aria-hidden="true" />
          <strong>ورقة سفلية بنقاط تثبيت Vaul</strong>
        </span>
        <div className="rm-pills" role="group" aria-label="حالة الورقة">
          {([
            ['closed', 'مغلق'],
            ['half', 'نصف'],
            ['full', 'مفتوح'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              data-testid={`w3-snap-${id}`}
              className={`rm-pill${snap === id ? ' is-active' : ''}`}
              onClick={() => setSnap(id)}
              aria-pressed={snap === id}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="w3-phone-stage" data-snap={snap}>
        <div className="w3-phone-bg">
          <div className="w3-phone-kpis">
            <small>ملخص الديون</small>
            <strong className="rm-tabular">18,420 ر.س</strong>
          </div>
          <span className="w3-phone-note">{lastAction}</span>
          {snap === 'closed' && (
            <button
              type="button"
              className="rm-pill is-active"
              onClick={() => setSnap('half')}
            >
              فتح الإجراءات
            </button>
          )}
        </div>

        {snap !== 'closed' && (
          <button
            type="button"
            className="w3-sheet-backdrop"
            aria-label="إغلاق الورقة السفلية"
            onClick={() => setSnap('closed')}
          />
        )}

        <div
          className={`w3-sheet-drawer${snap === 'closed' ? ' is-closed' : ''}`}
          style={{ height: `${heightPct}%` }}
          role="dialog"
          aria-hidden={snap === 'closed'}
          aria-label="إجراءات كيان السريعة"
        >
          <button
            type="button"
            className="w3-sheet-handle"
            aria-label="تبديل ارتفاع الورقة"
            onClick={() => setSnap((cur) => (cur === 'full' ? nextSnapPoint(cur, -1) : nextSnapPoint(cur, 1)))}
          >
            <span />
          </button>

          <div className="w3-sheet-grid">
            <button
              type="button"
              className="w3-sheet-act"
              onClick={() => setLastAction('تم فتح نموذج إضافة دين')}
            >
              <Plus size={13} aria-hidden="true" />
              <span>إضافة دين</span>
            </button>
            <button
              type="button"
              className="w3-sheet-act"
              onClick={() => setLastAction('تم تجهيز سند قبض جديد')}
            >
              <Receipt size={13} aria-hidden="true" />
              <span>سند قبض</span>
            </button>
            <button
              type="button"
              className="w3-sheet-act"
              onClick={() => setLastAction('أُرسل تذكير واتساب للعميل')}
            >
              <Send size={13} aria-hidden="true" />
              <span>تذكير سداد</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Sonner Stacked Toast Deck (github.com/emilkowalski/sonner)              */
/* -------------------------------------------------------------------------- */
interface ToastEvent {
  id: string;
  tone: 'ok' | 'warn' | 'info';
  title: string;
  meta: string;
}

const INITIAL_TOASTS: ToastEvent[] = [
  { id: 't-1', tone: 'ok', title: 'تم سداد فاتورة النخبة', meta: '+2,450 ر.س · الآن' },
  { id: 't-2', tone: 'warn', title: 'استحقاق مورد خلال 24 ساعة', meta: '940 ر.س · شركة المدار' },
  { id: 't-3', tone: 'info', title: 'اكتمل النسخ الاحتياطي', meta: 'مشفّر سحابيًا · قبل 5 د' },
];

export function SonnerStackedToastDeck({ mode = 'card' }: Wave3PreviewProps) {
  const isLab = mode === 'lab';
  const [toasts, setToasts] = useState<ToastEvent[]>(INITIAL_TOASTS);
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState<ToastEvent | null>(null);

  const dismiss = (id: string) => {
    const target = toasts.find((t) => t.id === id) ?? null;
    setDismissed(target);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const restore = () => {
    if (dismissed) {
      setToasts((prev) => [dismissed, ...prev]);
      setDismissed(null);
    } else {
      setToasts(INITIAL_TOASTS);
    }
  };

  return (
    <div
      className={`rm-shell w2-shell w3-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave3-sonner-toast-deck-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Layers size={14} aria-hidden="true" />
          <strong>مكدّس إشعارات Sonner</strong>
        </span>
        <div className="rm-pills">
          <button
            type="button"
            data-testid="w3-toast-expand-btn"
            className={`rm-pill${expanded ? ' is-active' : ''}`}
            onClick={() => setExpanded((e) => !e)}
            aria-pressed={expanded}
          >
            {expanded ? 'طيّ' : 'توسيع'}
          </button>
          <button
            type="button"
            className="rm-icon-btn"
            onClick={restore}
            aria-label="استعادة الإشعارات"
          >
            <Undo2 size={12} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className={`w3-toast-stage${expanded ? ' is-expanded' : ''}`}
        data-testid="w3-toast-stage"
      >
        {toasts.length === 0 ? (
          <div className="w3-toast-empty">
            <span>لا توجد إشعارات نشطة</span>
            <button type="button" className="rm-pill is-active" onClick={restore}>
              إعادة العرض
            </button>
          </div>
        ) : (
          toasts.map((item, idx) => {
            const tf = computeToastTransform(idx, expanded, 3);
            const Icon =
              item.tone === 'ok' ? CheckCircle2 : item.tone === 'warn' ? AlertTriangle : Bell;
            return (
              <div
                key={item.id}
                className={`w3-toast-card is-${item.tone}`}
                style={{
                  transform: `translateY(${tf.translateY}px) scale(${tf.scale})`,
                  opacity: tf.opacity,
                  zIndex: tf.zIndex,
                }}
                role="status"
              >
                <span className="w3-toast-icon" aria-hidden="true">
                  <Icon size={14} />
                </span>
                <span className="w3-toast-body">
                  <strong>{item.title}</strong>
                  <small className="rm-tabular">{item.meta}</small>
                </span>
                <button
                  type="button"
                  className="w3-toast-close"
                  onClick={() => dismiss(item.id)}
                  aria-label={`إخفاء ${item.title}`}
                >
                  <X size={11} aria-hidden="true" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Cult UI Ambient Mesh Banner (https://www.cult-ui.com)                   */
/* -------------------------------------------------------------------------- */
const MESH_PALETTES = [
  { id: 'lime', label: 'ليموني' },
  { id: 'midnight', label: 'ليلي' },
  { id: 'emerald', label: 'زمردي' },
] as const;

export function CultShaderGradientBanner({ mode = 'card' }: Wave3PreviewProps) {
  const isLab = mode === 'lab';
  const [palette, setPalette] = useState<'lime' | 'midnight' | 'emerald'>('lime');
  const [intensity, setIntensity] = useState(72);

  return (
    <div
      className={`rm-shell w2-shell w3-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave3-cult-ambient-banner-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Sparkles size={14} aria-hidden="true" />
          <strong>خلفية متدرجة حيّة Mesh</strong>
        </span>
        <div className="rm-pills" role="group" aria-label="ثيم التدرج">
          {MESH_PALETTES.map((p) => (
            <button
              key={p.id}
              type="button"
              data-testid={`w3-mesh-${p.id}`}
              className={`rm-pill${palette === p.id ? ' is-active' : ''}`}
              onClick={() => setPalette(p.id)}
              aria-pressed={palette === p.id}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`w3-mesh-card is-${palette}`}
        style={{ '--w3-mesh-alpha': (intensity / 100).toFixed(2) } as React.CSSProperties}
      >
        <div className="w3-mesh-glass">
          <span className="w3-mesh-kicker">محفظة كيان برو</span>
          <strong className="rm-tabular">142,800 ر.س</strong>
          <small>توازن تلقائي للديون والتدفق النقدي</small>
        </div>
      </div>

      <label className="w2b-slider-row">
        <span>الكثافة</span>
        <input
          type="range"
          min={25}
          max={100}
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          aria-label="كثافة الإضاءة المتدرجة"
        />
      </label>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import {
  CalendarRange,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Palette,
  Plus,
  SlidersHorizontal,
  Tag,
  X,
} from 'lucide-react';
import {
  CURRENCIES,
  addUniqueTag,
  computeContrastRatio,
  formatGregorianShort,
  formatHijriShort,
  hslToHex,
  normalizeHex6,
  parseCurrencyDigits,
  type CurrencyCode,
} from './wave2Helpers';
import type { Wave2PreviewProps } from './Wave2Batch1';

/* -------------------------------------------------------------------------- */
/* 1. Origin Smart Tag & Currency Input (inspired by https://coss.com/ui)     */
/* -------------------------------------------------------------------------- */
const PRESET_TAGS = ['عملاء', 'موردون', 'ضريبة', 'عاجل'] as const;

export function OriginSmartTagCurrencyInput({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [currency, setCurrency] = useState<CurrencyCode>('SAR');
  const [rawAmount, setRawAmount] = useState('4250.50');
  const [tags, setTags] = useState<string[]>(['عملاء', 'ضريبة']);
  const [draft, setDraft] = useState('');

  const numericAmount = useMemo(() => parseCurrencyDigits(rawAmount), [rawAmount]);
  const currencyMeta = CURRENCIES[currency];
  const formattedTotal = useMemo(
    () =>
      new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(numericAmount),
    [numericAmount],
  );

  const commitTag = (value: string) => {
    setTags((prev) => addUniqueTag(prev, value, isLab ? 6 : 4));
    setDraft('');
  };

  const removeTag = (label: string) => {
    setTags((prev) => prev.filter((item) => item !== label));
  };

  return (
    <div
      className={`rm-shell w2-shell w2b-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-origin-smart-tag-currency-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Tag size={14} aria-hidden="true" />
          <strong>مبلغ متعدد العملات والوسوم</strong>
        </span>
        <span className="rm-muted rm-tabular">{tags.length} وسوم</span>
      </div>

      <div className="w2b-currency-group">
        <select
          className="w2b-currency-select"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          aria-label="اختيار العملة"
        >
          {(['SAR', 'AED', 'USD'] as const).map((code) => (
            <option key={code} value={code}>
              {code} · {CURRENCIES[code].symbolAr}
            </option>
          ))}
        </select>
        <input
          type="text"
          inputMode="decimal"
          className="w2b-currency-input rm-tabular"
          value={rawAmount}
          onChange={(e) => setRawAmount(e.target.value)}
          aria-label="قيمة المبلغ"
          data-testid="w2b-currency-input"
          placeholder="0.00"
          dir="ltr"
        />
        <span className="w2b-currency-badge rm-tabular">
          {formattedTotal} {currencyMeta.symbolAr}
        </span>
      </div>

      <div className="w2b-tag-box" role="group" aria-label="وسوم القيد">
        {tags.map((tag) => (
          <span key={tag} className="w2b-tag-pill">
            <span>{tag}</span>
            <button
              type="button"
              className="w2b-tag-remove"
              onClick={() => removeTag(tag)}
              aria-label={`إزالة الوسم ${tag}`}
            >
              <X size={10} aria-hidden="true" />
            </button>
          </span>
        ))}
        <div className="w2b-tag-entry">
          <input
            type="text"
            className="w2b-tag-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && draft.trim()) {
                e.preventDefault();
                commitTag(draft);
              } else if (e.key === 'Backspace' && !draft && tags.length > 0) {
                setTags((prev) => prev.slice(0, -1));
              }
            }}
            placeholder="أضف وسمًا..."
            aria-label="إضافة وسم جديد"
            data-testid="w2b-tag-input"
          />
          <button
            type="button"
            className="rm-icon-btn"
            data-testid="w2b-tag-add-btn"
            onClick={() => commitTag(draft)}
            aria-label="إضافة الوسم"
            disabled={!draft.trim()}
          >
            <Plus size={12} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="w2b-preset-row" aria-label="وسوم مقترحة">
        {PRESET_TAGS.map((preset) => {
          const exists = tags.includes(preset);
          return (
            <button
              key={preset}
              type="button"
              className={`rm-pill${exists ? ' is-active' : ''}`}
              onClick={() => (exists ? removeTag(preset) : commitTag(preset))}
              aria-pressed={exists}
            >
              {exists ? '✓ ' : '+ '}
              {preset}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Base UI Headless Accordion Menu (https://github.com/mui/base-ui)        */
/* -------------------------------------------------------------------------- */
interface AccordionSection {
  id: string;
  title: string;
  summary: string;
  toggleLabel: string;
}

const ACCORDION_ITEMS: AccordionSection[] = [
  {
    id: 'alerts',
    title: 'تنبيهات السداد التلقائية',
    summary: 'إرسال إشعار للعميل قبل موعد الاستحقاق بـ 48 ساعة.',
    toggleLabel: 'تفعيل التذكير المسبق',
  },
  {
    id: 'tax',
    title: 'إعدادات الضريبة والفوترة',
    summary: 'احتساب ضريبة القيمة المضافة 15% تلقائيًا في الكشوفات.',
    toggleLabel: 'تضمين الضريبة في الإجمالي',
  },
  {
    id: 'privacy',
    title: 'الخصوصية وإخفاء الأرصدة',
    summary: 'إخفاء المبالغ الإجمالية عند فتح التطبيق في الأماكن العامة.',
    toggleLabel: 'تمويه الأرصدة تلقائيًا',
  },
];

export function BaseUiHeadlessAccordionMenu({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [multi, setMulti] = useState(false);
  const [openIds, setOpenIds] = useState<string[]>(['alerts']);
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    alerts: true,
    tax: true,
    privacy: false,
  });

  const visibleItems = isLab ? ACCORDION_ITEMS : ACCORDION_ITEMS.slice(0, 2);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (multi) {
        return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  return (
    <div
      className={`rm-shell w2-shell w2b-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-baseui-headless-accordion-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <SlidersHorizontal size={14} aria-hidden="true" />
          <strong>قائمة أكورديون وصولية</strong>
        </span>
        <button
          type="button"
          className={`rm-pill${multi ? ' is-active' : ''}`}
          onClick={() => {
            setMulti((m) => !m);
            setOpenIds((prev) => (prev.length > 1 ? [prev[0]] : prev));
          }}
          aria-pressed={multi}
        >
          {multi ? 'فتح متعدد' : 'فتح منفرد'}
        </button>
      </div>

      <div className="w2b-acc-list">
        {visibleItems.map((item) => {
          const isOpen = openIds.includes(item.id);
          const panelId = `w2b-acc-panel-${mode}-${item.id}`;
          const btnId = `w2b-acc-btn-${mode}-${item.id}`;
          const isOn = Boolean(toggles[item.id]);
          return (
            <div key={item.id} className={`w2b-acc-item${isOpen ? ' is-open' : ''}`}>
              <button
                id={btnId}
                type="button"
                className="w2b-acc-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleOpen(item.id)}
              >
                <span className="w2b-acc-title">
                  <strong>{item.title}</strong>
                  <span className={`w2b-acc-dot${isOn ? ' is-on' : ''}`} aria-hidden="true" />
                </span>
                <ChevronDown size={14} className="w2b-acc-chev" aria-hidden="true" />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="w2b-acc-panel-wrap"
              >
                <div className="w2b-acc-panel">
                  <p className="w2b-acc-desc">{item.summary}</p>
                  <div className="w2b-acc-row">
                    <span>{item.toggleLabel}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isOn}
                      className={`w2b-switch${isOn ? ' is-on' : ''}`}
                      onClick={() =>
                        setToggles((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                    >
                      <span className="w2b-switch-thumb" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. React Aria Hijri & Gregorian Calendar Range (adobe/react-spectrum)      */
/* -------------------------------------------------------------------------- */
const BASE_END_DATE = new Date(2026, 11, 29);

function shiftDate(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function ReactAriaHijriCalendarRange({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [spanDays, setSpanDays] = useState<number>(6);
  const [endOffset, setEndOffset] = useState<number>(0);

  const endDate = useMemo(() => shiftDate(BASE_END_DATE, endOffset), [endOffset]);
  const startDate = useMemo(() => shiftDate(endDate, -spanDays), [endDate, spanDays]);

  const totalDays = spanDays + 1;
  const presets = [
    { label: 'اليوم', span: 0 },
    { label: '7 أيام', span: 6 },
    { label: '30 يومًا', span: 29 },
  ];

  return (
    <div
      className={`rm-shell w2-shell w2b-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-react-aria-hijri-range-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <CalendarRange size={14} aria-hidden="true" />
          <strong>نطاق التاريخ الهجري والميلادي</strong>
        </span>
        <span className="w2b-range-badge rm-tabular">{totalDays} يوم</span>
      </div>

      <div className="rm-pills" role="group" aria-label="اختصارات النطاق الزمني">
        {presets.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className={`rm-pill${spanDays === preset.span ? ' is-active' : ''}`}
            onClick={() => setSpanDays(preset.span)}
            aria-pressed={spanDays === preset.span}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="w2b-date-grid">
        <div className="w2b-date-box">
          <span className="w2b-date-label">من</span>
          <strong className="w2b-date-hijri">{formatHijriShort(startDate)}</strong>
          <small className="rm-muted">{formatGregorianShort(startDate)}</small>
        </div>
        <div className="w2b-date-box is-end">
          <span className="w2b-date-label">إلى</span>
          <strong className="w2b-date-hijri">{formatHijriShort(endDate)}</strong>
          <small className="rm-muted">{formatGregorianShort(endDate)}</small>
        </div>
      </div>

      <div className="w2b-date-nav">
        <button
          type="button"
          className="rm-pill"
          onClick={() => setEndOffset((prev) => prev - (spanDays === 0 ? 1 : 7))}
          aria-label="الفترة السابقة"
        >
          <ChevronRight size={13} aria-hidden="true" />
          <span>السابق</span>
        </button>
        <button
          type="button"
          className="rm-pill"
          onClick={() => setEndOffset(0)}
          disabled={endOffset === 0}
        >
          العودة لليوم
        </button>
        <button
          type="button"
          className="rm-pill"
          onClick={() => setEndOffset((prev) => prev + (spanDays === 0 ? 1 : 7))}
          aria-label="الفترة التالية"
        >
          <span>التالي</span>
          <ChevronLeft size={13} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Dice Color Palette & WCAG Contrast Picker (https://diceui.com)          */
/* -------------------------------------------------------------------------- */
const KAYAN_SWATCHES = ['#D0FF00', '#0F1113', '#ECF9D6', '#7A8089', '#1E3A8A'] as const;

export function DiceColorPaletteAndSwatchPicker({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [hue, setHue] = useState(71);
  const [light, setLight] = useState(50);
  const [hexInput, setHexInput] = useState('#D0FF00');
  const [copied, setCopied] = useState(false);

  const activeHex = useMemo(() => normalizeHex6(hexInput) ?? hslToHex(hue, 100, light), [hexInput, hue, light]);
  const contrastOnWhite = useMemo(() => computeContrastRatio(activeHex, '#FFFFFF'), [activeHex]);
  const contrastOnDark = useMemo(() => computeContrastRatio(activeHex, '#0F1113'), [activeHex]);

  const ratioLabel = (ratio: number) => {
    if (ratio >= 7) return 'AAA';
    if (ratio >= 4.5) return 'AA';
    if (ratio >= 3) return 'AA كبير';
    return 'ضعيف';
  };

  const applySwatch = (hex: string) => {
    setHexInput(hex);
  };

  const updateFromSliders = (nextHue: number, nextLight: number) => {
    setHue(nextHue);
    setLight(nextLight);
    setHexInput(hslToHex(nextHue, 96, nextLight));
  };

  const copyHex = () => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(activeHex).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      className={`rm-shell w2-shell w2b-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-dice-color-contrast-picker-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Palette size={14} aria-hidden="true" />
          <strong>منتقي الألوان وتباين WCAG</strong>
        </span>
        <button
          type="button"
          className={`rm-pill${copied ? ' is-active' : ''}`}
          onClick={copyHex}
          data-testid="w2b-copy-hex-btn"
        >
          {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
          <span dir={copied ? undefined : 'ltr'}>{copied ? 'تم النسخ' : activeHex}</span>
        </button>
      </div>

      <div className="w2b-color-top">
        <div
          className="w2b-color-preview"
          style={{
            backgroundColor: activeHex,
            color: contrastOnDark >= contrastOnWhite ? '#0F1113' : '#FFFFFF',
          }}
          data-testid="w2b-color-preview"
        >
          <span>Aa</span>
          <small className="rm-tabular">{activeHex}</small>
        </div>
        <div className="w2b-color-controls">
          <input
            type="text"
            className="rm-input rm-tabular"
            dir="ltr"
            value={hexInput}
            onChange={(e) => setHexInput(e.target.value)}
            aria-label="رمز اللون HEX"
            placeholder="#D0FF00"
          />
          <label className="w2b-slider-row">
            <span>الدرجة</span>
            <input
              type="range"
              min={0}
              max={360}
              value={hue}
              onChange={(e) => updateFromSliders(Number(e.target.value), light)}
              aria-label="درجة اللون"
            />
          </label>
          <label className="w2b-slider-row">
            <span>السطوع</span>
            <input
              type="range"
              min={12}
              max={88}
              value={light}
              onChange={(e) => updateFromSliders(hue, Number(e.target.value))}
              aria-label="سطوع اللون"
            />
          </label>
        </div>
      </div>

      <div className="w2b-swatch-strip" role="group" aria-label="ألوان كيان الرسمية">
        {KAYAN_SWATCHES.map((swatch) => (
          <button
            key={swatch}
            type="button"
            className={`w2b-swatch-btn${activeHex === swatch ? ' is-active' : ''}`}
            style={{ backgroundColor: swatch }}
            onClick={() => applySwatch(swatch)}
            aria-label={`اختيار اللون ${swatch}`}
            aria-pressed={activeHex === swatch}
            data-testid={`w2b-swatch-${swatch.slice(1)}`}
          />
        ))}
        <div className="w2b-contrast-pair rm-tabular" data-testid="w2b-contrast-readout">
          <span className={`w2b-contrast-chip ${contrastOnDark >= 4.5 ? 'is-pass' : 'is-warn'}`}>
            داكن {contrastOnDark}:1 · {ratioLabel(contrastOnDark)}
          </span>
          <span className={`w2b-contrast-chip ${contrastOnWhite >= 4.5 ? 'is-pass' : 'is-warn'}`}>
            أبيض {contrastOnWhite}:1 · {ratioLabel(contrastOnWhite)}
          </span>
        </div>
      </div>
    </div>
  );
}

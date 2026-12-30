import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Filter,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Wand2,
  Zap,
} from 'lucide-react';
import {
  applyCompoundFilters,
  type CompoundFilterRule,
  type FilterCombinator,
  type FilterField,
  type FilterOp,
  type LedgerEntryRow,
} from './wave2Helpers';
import type { Wave2PreviewProps } from './Wave2Batch1';

/* -------------------------------------------------------------------------- */
/* 1. Animate UI Motion Controls (inspired by https://animate-ui.com)         */
/* -------------------------------------------------------------------------- */
const PERIODS = [
  { id: 'day', label: 'يومي' },
  { id: 'week', label: 'أسبوعي' },
  { id: 'month', label: 'شهري' },
] as const;

export function AnimateUiMotionControls({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [autoSync, setAutoSync] = useState(true);
  const [progress, setProgress] = useState(65);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(128);
  const [periodIdx, setPeriodIdx] = useState(1);

  const adjustProgress = (delta: number) => {
    setProgress((prev) => Math.max(5, Math.min(100, prev + delta)));
  };

  const toggleLike = () => {
    setLiked((prev) => {
      const next = !prev;
      setLikeCount((c) => (next ? c + 1 : c - 1));
      return next;
    });
  };

  return (
    <div
      className={`rm-shell w2-shell w2b-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-animate-ui-controls-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Zap size={14} aria-hidden="true" />
          <strong>عناصر تحكم بحركة نابضة</strong>
        </span>
        <span className="rm-muted rm-tabular">{progress}%</span>
      </div>

      <div className="w2b-seg-track" role="tablist" aria-label="دورة العرض">
        <span
          className="w2b-seg-thumb"
          style={{ transform: `translateX(-${periodIdx * 100}%)` }}
          aria-hidden="true"
        />
        {PERIODS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={periodIdx === idx}
            className={`w2b-seg-btn${periodIdx === idx ? ' is-active' : ''}`}
            onClick={() => setPeriodIdx(idx)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="w2b-liquid-wrap">
        <div className="w2b-liquid-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <span className="w2b-liquid-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="rm-pills">
          <button type="button" className="rm-icon-btn" onClick={() => adjustProgress(-15)} aria-label="تقليل التقدم">
            <Minus size={12} aria-hidden="true" />
          </button>
          <button type="button" className="rm-icon-btn" onClick={() => adjustProgress(15)} aria-label="زيادة التقدم">
            <Plus size={12} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="w2b-motion-footer">
        <button
          type="button"
          role="switch"
          aria-checked={autoSync}
          data-testid="w2b-spring-switch"
          className={`w2b-switch-pill${autoSync ? ' is-on' : ''}`}
          onClick={() => setAutoSync((v) => !v)}
        >
          <span className="w2b-switch-track">
            <span className="w2b-switch-thumb" />
          </span>
          <span>مزامنة تلقائية</span>
        </button>

        <button
          type="button"
          data-testid="w2b-like-btn"
          className={`w2b-like-btn${liked ? ' is-liked' : ''}`}
          onClick={toggleLike}
          aria-pressed={liked}
        >
          <Heart size={13} fill={liked ? 'currentColor' : 'none'} aria-hidden="true" />
          <span className="rm-tabular">{likeCount}</span>
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Kokonut AI Prompt & Action Card (github.com/kokonut-labs/kokonutui)     */
/* -------------------------------------------------------------------------- */
const PROMPT_CHIPS = [
  { id: 'summary', label: 'تلخيص الديون', prompt: 'لخّص أرصدة العملاء المتأخرة هذا الأسبوع.' },
  { id: 'remind', label: 'رسالة تذكير', prompt: 'اكتب رسالة سداد لطيفة لفاتورة #480.' },
  { id: 'expense', label: 'ضبط المصروفات', prompt: 'ما أبرز بند مصروفات يمكن ترشيده؟' },
] as const;

const CANNED_OUTPUTS: Record<string, Record<'brief' | 'formal', string>> = {
  summary: {
    brief: 'إجمالي المتأخرات 4,850 ر.س لدى عميلين؛ يُنصح بجدولة تذكير لمؤسسة النخبة أولًا.',
    formal: 'ملخص التحصيل: بلغ رصيد الفواتير المستحقة 4,850 ر.س (موزعًا على حسابين)، وتُوصى الإدارة بالمتابعة قبل نهاية الأسبوع.',
  },
  remind: {
    brief: 'مرحبًا، تذكير ودي بموعد استحقاق الفاتورة #480 بمبلغ 1,450 ر.س. شاكرين تعاونكم.',
    formal: 'السلام عليكم، نود تذكيركم الكريم باستحقاق الفاتورة رقم #480 والبالغة 1,450 ر.س. نسعد بتواصلكم عند أي استفسار.',
  },
  expense: {
    brief: 'بنود التشغيل والسحابة تمثل 25% من المصروفات؛ دمج الاشتراكين يوفر نحو 320 ر.س شهريًا.',
    formal: 'التحليل المالي: سجل بند التشغيل 1,850 ر.س خلال الفترة، وتظهر فرصة توفير تقديرية بنسبة 17% عبر المراجعة السنوية.',
  },
};

export function KokonutAiPromptActionCard({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [selectedKey, setSelectedKey] = useState<'summary' | 'remind' | 'expense'>('summary');
  const [tone, setTone] = useState<'brief' | 'formal'>('brief');
  const [prompt, setPrompt] = useState<string>(PROMPT_CHIPS[0].prompt);
  const [output, setOutput] = useState<string>(CANNED_OUTPUTS.summary.brief);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const runPrompt = (key = selectedKey, nextTone = tone) => {
    setGenerating(true);
    window.setTimeout(() => {
      setOutput(CANNED_OUTPUTS[key]?.[nextTone] ?? CANNED_OUTPUTS.summary.brief);
      setGenerating(false);
    }, 280);
  };

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(output).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      className={`rm-shell w2-shell w2b-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-kokonut-ai-prompt-card-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Wand2 size={14} aria-hidden="true" />
          <strong>مسودة الأوامر السريعة</strong>
        </span>
        <div className="rm-pills" role="group" aria-label="أسلوب الصياغة">
          <button
            type="button"
            className={`rm-pill${tone === 'brief' ? ' is-active' : ''}`}
            onClick={() => {
              setTone('brief');
              runPrompt(selectedKey, 'brief');
            }}
          >
            مختصر
          </button>
          <button
            type="button"
            className={`rm-pill${tone === 'formal' ? ' is-active' : ''}`}
            onClick={() => {
              setTone('formal');
              runPrompt(selectedKey, 'formal');
            }}
          >
            رسمي
          </button>
        </div>
      </div>

      <div className="w2b-preset-row">
        {PROMPT_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className={`rm-pill${selectedKey === chip.id ? ' is-active' : ''}`}
            onClick={() => {
              setSelectedKey(chip.id);
              setPrompt(chip.prompt);
              runPrompt(chip.id, tone);
            }}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div className="w2b-prompt-box">
        <input
          type="text"
          className="rm-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          aria-label="نص الطلب"
        />
        <button
          type="button"
          className="rm-pill is-active"
          onClick={() => runPrompt(selectedKey, tone)}
          disabled={generating}
        >
          {generating ? '...' : 'تنفيذ'}
        </button>
      </div>

      <div className={`w2b-output-card${generating ? ' is-busy' : ''}`} aria-live="polite">
        <p>{output}</p>
        <button type="button" className="rm-icon-btn" onClick={handleCopy} aria-label="نسخ المخرج">
          {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ReUI Compound Filter Builder (https://reui.io)                          */
/* -------------------------------------------------------------------------- */
const LEDGER_ROWS: LedgerEntryRow[] = [
  { id: 'r1', party: 'مؤسسة النخبة', status: 'معلّق', type: 'تحصيل', amount: 3250 },
  { id: 'r2', party: 'شركة المدار', status: 'مكتمل', type: 'تحصيل', amount: 1850 },
  { id: 'r3', party: 'مزوّد السحابة', status: 'متأخر', type: 'مصروف', amount: 940 },
  { id: 'r4', party: 'مكتبة البيان', status: 'مكتمل', type: 'مصروف', amount: 420 },
  { id: 'r5', party: 'دار الريادة', status: 'متأخر', type: 'تحصيل', amount: 1600 },
];

export function ReUiCompoundFilterBuilder({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [combinator, setCombinator] = useState<FilterCombinator>('AND');
  const [rules, setRules] = useState<CompoundFilterRule[]>([
    { id: 'rule-1', field: 'type', op: 'equals', value: 'تحصيل' },
    { id: 'rule-2', field: 'amount', op: 'gte', value: '1800' },
  ]);

  const matched = useMemo(
    () => applyCompoundFilters(LEDGER_ROWS, rules, combinator),
    [rules, combinator],
  );

  const updateRule = (id: string, patch: Partial<CompoundFilterRule>) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const addRule = () => {
    if (rules.length >= 3) return;
    setRules((prev) => [
      ...prev,
      { id: `rule-${Date.now()}`, field: 'status', op: 'equals', value: 'متأخر' },
    ]);
  };

  const resetRules = () => {
    setRules([{ id: 'rule-1', field: 'type', op: 'equals', value: '' }]);
  };

  return (
    <div
      className={`rm-shell w2-shell w2b-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-reui-compound-filter-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Filter size={14} aria-hidden="true" />
          <strong>مُنشئ الفلاتر المركّبة</strong>
        </span>
        <div className="rm-pills">
          <button
            type="button"
            data-testid="w2b-comb-btn"
            className={`rm-pill${combinator === 'OR' ? ' is-active' : ''}`}
            onClick={() => setCombinator((c) => (c === 'AND' ? 'OR' : 'AND'))}
          >
            {combinator === 'AND' ? 'الشرط: و (AND)' : 'الشرط: أو (OR)'}
          </button>
          <span className="w2b-count-pill rm-tabular" data-testid="w2b-filter-count">
            {matched.length}/{LEDGER_ROWS.length}
          </span>
        </div>
      </div>

      <div className="w2b-rules-list">
        {rules.slice(0, isLab ? 3 : 2).map((rule) => (
          <div key={rule.id} className="w2b-rule-row">
            <select
              className="w2b-rule-select"
              value={rule.field}
              aria-label="حقل الفلتر"
              onChange={(e) => {
                const nextField = e.target.value as FilterField;
                const nextOp: FilterOp = nextField === 'amount' ? 'gte' : 'contains';
                updateRule(rule.id, { field: nextField, op: nextOp });
              }}
            >
              <option value="party">الجهة</option>
              <option value="type">النوع</option>
              <option value="status">الحالة</option>
              <option value="amount">المبلغ</option>
            </select>
            <select
              className="w2b-rule-select"
              value={rule.op}
              aria-label="عامل المقارنة"
              onChange={(e) => updateRule(rule.id, { op: e.target.value as FilterOp })}
            >
              <option value="equals">يساوي</option>
              <option value="contains">يحتوي</option>
              <option value="gte">≥</option>
              <option value="lte">≤</option>
            </select>
            <input
              type="text"
              className="w2b-rule-input"
              value={rule.value}
              aria-label="قيمة الشرط"
              onChange={(e) => updateRule(rule.id, { value: e.target.value })}
              placeholder="قيمة..."
            />
          </div>
        ))}
      </div>

      {matched.length === 0 ? (
        <div className="w2b-empty-row">
          <span>لا توجد قيود مطابقة للشروط.</span>
          <button type="button" className="rm-pill" onClick={resetRules}>
            <RotateCcw size={11} aria-hidden="true" /> إعادة
          </button>
        </div>
      ) : (
        <div className="w2b-ledger-mini">
          {matched.slice(0, isLab ? 4 : 2).map((row) => (
            <div key={row.id} className="w2b-ledger-row">
              <span className="w2b-ledger-party">{row.party}</span>
              <span className={`w2b-ledger-status${row.status === 'متأخر' ? ' is-late' : ''}`}>
                {row.status}
              </span>
              <strong className="rm-tabular">{row.amount.toLocaleString('en-US')} ر.س</strong>
            </div>
          ))}
        </div>
      )}

      {isLab && (
        <div className="rm-pills">
          <button type="button" className="rm-pill" onClick={addRule} disabled={rules.length >= 3}>
            <Plus size={12} aria-hidden="true" /> إضافة شرط
          </button>
          <button type="button" className="rm-pill" onClick={resetRules}>
            <RotateCcw size={12} aria-hidden="true" /> مسح الكل
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. 21st.dev Spotlight Bento Card (https://21st.dev)                        */
/* -------------------------------------------------------------------------- */
const SPARK_DAYS = [
  { label: 'س', val: 42 },
  { label: 'ح', val: 66 },
  { label: 'ن', val: 58 },
  { label: 'ث', val: 84 },
  { label: 'ر', val: 72 },
  { label: 'خ', val: 95 },
] as const;

export function TwentyFirstSpotlightBentoCard({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [spot, setSpot] = useState({ x: 75, y: 25 });
  const [activeDay, setActiveDay] = useState(5);
  const [copied, setCopied] = useState(false);

  const focused = SPARK_DAYS[activeDay];

  const copySnippet = () => {
    const code = `<TwentyFirstSpotlightBentoCard mode="lab" />`;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      className={`rm-shell w2-shell w2b-shell w2b-bento${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-21st-spotlight-bento-root"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100),
          y: Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100),
        });
      }}
      style={
        {
          '--w2b-bx': `${spot.x}%`,
          '--w2b-by': `${spot.y}%`,
        } as React.CSSProperties
      }
    >
      <div className="rm-head">
        <span className="rm-title">
          <Sparkles size={14} aria-hidden="true" />
          <strong>بطاقة Spotlight Bento</strong>
        </span>
        <button type="button" className={`rm-pill${copied ? ' is-active' : ''}`} onClick={copySnippet}>
          {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
          <span>{copied ? 'تم النسخ' : 'نسخ JSX'}</span>
        </button>
      </div>

      <div className="w2b-bento-grid">
        <div className="w2b-bento-hero">
          <small className="rm-muted">معدل التحصيل الأسبوعي</small>
          <strong className="w2b-bento-kpi rm-tabular">{focused.val}%</strong>
          <span className="w2b-bento-tag">أداء مرتفع</span>
        </div>

        <div className="w2b-bento-sparks" role="group" aria-label="أداء أيام الأسبوع">
          {SPARK_DAYS.map((day, idx) => (
            <button
              key={day.label}
              type="button"
              className={`w2b-spark-col${idx === activeDay ? ' is-active' : ''}`}
              onClick={() => setActiveDay(idx)}
              aria-label={`اليوم ${day.label}: ${day.val}%`}
              aria-pressed={idx === activeDay}
            >
              <span className="w2b-spark-bar" style={{ height: `${day.val}%` }} />
              <small>{day.label}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

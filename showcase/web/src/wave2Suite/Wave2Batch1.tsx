import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Eraser,
  Lock,
  LockOpen,
  QrCode,
  Receipt,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  Sun,
  TrendingUp,
  Undo2,
  Wallet,
  XCircle,
} from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import {
  CURRENCIES,
  computeCandlestickStats,
  computeTimelineProgress,
  formatBalanceTokens,
  generateDeterministicQrMatrix,
  summarizeToolExpenses,
  type CandlePoint,
  type CurrencyCode,
} from './wave2Helpers';

export interface Wave2PreviewProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
}

/* -------------------------------------------------------------------------- */
/* 1. NumberFlow Balance Ticker (inspired by barvian/number-flow)             */
/* -------------------------------------------------------------------------- */
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function NumberFlowBalanceTicker({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [balanceSar, setBalanceSar] = useState(48250.75);
  const [lastDelta, setLastDelta] = useState(2450);
  const [currency, setCurrency] = useState<CurrencyCode>('SAR');

  const { tokens } = useMemo(
    () => formatBalanceTokens(balanceSar, currency),
    [balanceSar, currency],
  );
  const meta = CURRENCIES[currency];

  const applyDelta = (deltaSar: number) => {
    setBalanceSar((prev) => Math.max(0, Math.round((prev + deltaSar) * 100) / 100));
    setLastDelta(deltaSar);
  };

  return (
    <div
      className={`rm-shell w2-shell w2-numberflow${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-number-flow-ticker-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Wallet size={14} aria-hidden="true" />
          <strong>صافي الرصيد المتاح</strong>
        </span>
        <div className="rm-pills" role="group" aria-label="اختيار العملة">
          {(['SAR', 'AED', 'USD'] as const).map((code) => (
            <button
              key={code}
              type="button"
              className={`rm-pill${currency === code ? ' is-active' : ''}`}
              onClick={() => setCurrency(code)}
              aria-pressed={currency === code}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="w2-nf-stage">
        <div className="w2-nf-readout" dir="ltr" aria-live="polite" data-testid="w2-nf-value">
          <span className="w2-nf-currency">{meta.symbolAr}</span>
          <span className="w2-nf-digits">
            {tokens.map((tok) =>
              tok.isDigit ? (
                <span key={tok.key} className="w2-nf-col" aria-hidden="true">
                  <span
                    className="w2-nf-track"
                    style={{ transform: `translateY(-${tok.digit * 10}%)` }}
                  >
                    {DIGITS.map((d) => (
                      <span key={d} className="w2-nf-cell">
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
              ) : (
                <span key={tok.key} className="w2-nf-sep">
                  {tok.char}
                </span>
              ),
            )}
          </span>
          <span className="sr-only">
            {balanceSar.toFixed(2)} {meta.code}
          </span>
        </div>

        <div className="w2-nf-meta">
          <span className={`w2-nf-delta ${lastDelta >= 0 ? 'is-pos' : 'is-neg'}`}>
            {lastDelta >= 0 ? (
              <ArrowUpRight size={13} aria-hidden="true" />
            ) : (
              <ArrowDownLeft size={13} aria-hidden="true" />
            )}
            <span className="rm-tabular">
              {lastDelta >= 0 ? '+' : ''}
              {lastDelta.toLocaleString('en-US')} ر.س آخر حركة
            </span>
          </span>
          <span className="rm-muted">تحديث فيزيائي فوري للأرقام</span>
        </div>
      </div>

      <div className="w2-nf-actions" role="group" aria-label="تحديث الرصيد">
        <button
          type="button"
          className="rm-pill is-active"
          data-testid="w2-nf-add-btn"
          onClick={() => applyDelta(2450)}
        >
          +2,450 تحصيل
        </button>
        <button type="button" className="rm-pill" onClick={() => applyDelta(500)}>
          +500 إيداع
        </button>
        <button type="button" className="rm-pill" onClick={() => applyDelta(-350)}>
          −350 مصروف
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Financial Candlestick & Cashflow Chart (TradingView Lightweight Charts) */
/* -------------------------------------------------------------------------- */
const CANDLE_SERIES: Record<'day' | 'week' | 'month', CandlePoint[]> = {
  day: [
    { label: '09:00', open: 142, high: 149, low: 139, close: 147, volume: 42 },
    { label: '11:00', open: 147, high: 152, low: 143, close: 145, volume: 58 },
    { label: '13:00', open: 145, high: 158, low: 144, close: 156, volume: 74 },
    { label: '15:00', open: 156, high: 162, low: 153, close: 160, volume: 66 },
    { label: '17:00', open: 160, high: 165, low: 154, close: 157, volume: 52 },
    { label: '19:00', open: 157, high: 169, low: 156, close: 168, volume: 88 },
    { label: '21:00', open: 168, high: 174, low: 164, close: 172, volume: 95 },
  ],
  week: [
    { label: 'السبت', open: 118, high: 128, low: 114, close: 125, volume: 50 },
    { label: 'الأحد', open: 125, high: 136, low: 122, close: 133, volume: 68 },
    { label: 'الإثنين', open: 133, high: 139, low: 126, close: 129, volume: 62 },
    { label: 'الثلاثاء', open: 129, high: 146, low: 128, close: 144, volume: 84 },
    { label: 'الأربعاء', open: 144, high: 154, low: 140, close: 151, volume: 91 },
    { label: 'الخميس', open: 151, high: 159, low: 147, close: 156, volume: 79 },
    { label: 'الجمعة', open: 156, high: 168, low: 152, close: 165, volume: 96 },
  ],
  month: [
    { label: 'أسبوع 1', open: 96, high: 114, low: 92, close: 110, volume: 61 },
    { label: 'أسبوع 2', open: 110, high: 124, low: 106, close: 121, volume: 75 },
    { label: 'أسبوع 3', open: 121, high: 132, low: 116, close: 119, volume: 68 },
    { label: 'أسبوع 4', open: 119, high: 148, low: 118, close: 144, volume: 94 },
    { label: 'أسبوع 5', open: 144, high: 162, low: 139, close: 159, volume: 88 },
    { label: 'أسبوع 6', open: 159, high: 176, low: 154, close: 174, volume: 99 },
  ],
};

export function FinancialCandlestickChart({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [range, setRange] = useState<'day' | 'week' | 'month'>('week');
  const [view, setView] = useState<'candles' | 'area'>('candles');
  const [activeIdx, setActiveIdx] = useState<number>(4);

  const candles = CANDLE_SERIES[range];
  const stats = useMemo(() => computeCandlestickStats(candles), [candles]);
  const safeIdx = Math.min(activeIdx, candles.length - 1);
  const focused = candles[safeIdx];

  const width = 300;
  const height = isLab ? 168 : 130;
  const padX = 16;
  const padTop = 12;
  const chartH = height - 30;
  const span = Math.max(1, stats.maxPrice - stats.minPrice);

  const yOf = (price: number) => padTop + (1 - (price - stats.minPrice) / span) * (chartH - padTop);
  const stepX = (width - padX * 2) / Math.max(1, candles.length);

  const maPath = stats.maPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${(padX + stepX * (idx + 0.5)).toFixed(1)} ${yOf(p).toFixed(1)}`)
    .join(' ');

  const areaPath =
    candles
      .map(
        (c, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${(padX + stepX * (idx + 0.5)).toFixed(1)} ${yOf(c.close).toFixed(1)}`,
      )
      .join(' ') +
    ` L ${(padX + stepX * (candles.length - 0.5)).toFixed(1)} ${chartH} L ${(padX + stepX * 0.5).toFixed(1)} ${chartH} Z`;

  return (
    <div
      className={`rm-shell w2-shell w2-tv-chart${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-financial-candlestick-chart-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <TrendingUp size={14} aria-hidden="true" />
          <strong>التدفق النقدي والشموع</strong>
        </span>
        <div className="rm-pills" role="group" aria-label="النطاق الزمني">
          {([
            ['day', 'يوم'],
            ['week', 'أسبوع'],
            ['month', 'شهر'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`rm-pill${range === id ? ' is-active' : ''}`}
              onClick={() => {
                setRange(id);
                setActiveIdx(CANDLE_SERIES[id].length - 1);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="w2-tv-ohlc rm-tabular">
        <span>
          <strong>{focused.label}</strong> · إغلاق {focused.close} ألف
        </span>
        <span className={stats.changePct >= 0 ? 'w2-pos-text' : 'w2-neg-text'}>
          {stats.changePct >= 0 ? '+' : ''}
          {stats.changePct}%
        </span>
        <button
          type="button"
          className="rm-pill"
          data-testid="w2-tv-mode-btn"
          onClick={() => setView((v) => (v === 'candles' ? 'area' : 'candles'))}
        >
          {view === 'candles' ? 'تدفق نقدي' : 'شموع OHLC'}
        </button>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w2-tv-svg"
        role="img"
        aria-label="مخطط الشموع المالية والتدفق النقدي"
      >
        <defs>
          <linearGradient id="w2LimeArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d0ff00" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#d0ff00" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1={padX}
            y1={padTop + ratio * (chartH - padTop)}
            x2={width - padX}
            y2={padTop + ratio * (chartH - padTop)}
            className="w2-tv-gridline"
          />
        ))}

        {view === 'area' ? (
          <>
            <path d={areaPath} fill="url(#w2LimeArea)" />
            <path d={maPath} className="w2-tv-ma-line" />
          </>
        ) : (
          <>
            {candles.map((c, idx) => {
              const cx = padX + stepX * (idx + 0.5);
              const isUp = c.close >= c.open;
              const topY = yOf(Math.max(c.open, c.close));
              const botY = yOf(Math.min(c.open, c.close));
              const bodyH = Math.max(4, botY - topY);
              const volH = (c.volume / stats.maxVolume) * 18;
              const isSelected = idx === safeIdx;
              return (
                <g
                  key={c.label}
                  className="w2-tv-candle-group"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                >
                  {isSelected && (
                    <line
                      x1={cx}
                      y1={padTop}
                      x2={cx}
                      y2={chartH}
                      className="w2-tv-crosshair"
                    />
                  )}
                  <rect
                    x={cx - 5}
                    y={height - volH - 2}
                    width={10}
                    height={volH}
                    rx={2}
                    className={`w2-tv-vol ${isUp ? 'is-up' : 'is-down'}`}
                  />
                  <line
                    x1={cx}
                    y1={yOf(c.high)}
                    x2={cx}
                    y2={yOf(c.low)}
                    className={`w2-tv-wick ${isUp ? 'is-up' : 'is-down'}`}
                  />
                  <rect
                    x={cx - 6}
                    y={topY}
                    width={12}
                    height={bodyH}
                    rx={2.5}
                    className={`w2-tv-body ${isUp ? 'is-up' : 'is-down'}${isSelected ? ' is-selected' : ''}`}
                  />
                </g>
              );
            })}
            <path d={maPath} className="w2-tv-ma-line" />
          </>
        )}
      </svg>

      <div className="w2-tv-footer rm-tabular">
        <span>أعلى: {focused.high}</span>
        <span>أدنى: {focused.low}</span>
        <span>الحجم: {focused.volume} عملية</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Aceternity Spotlight Timeline (inspired by ui.aceternity.com)           */
/* -------------------------------------------------------------------------- */
const TIMELINE_STEPS = [
  {
    id: 't1',
    phase: '01',
    title: 'تأسيس سجل الديون',
    detail: 'تصنيف العملاء والموردين وربط الأرصدة الافتتاحية.',
    metric: '100% توثيق',
  },
  {
    id: 't2',
    phase: '02',
    title: 'إشعارات السداد الذكية',
    detail: 'تذكير تلقائي قبل موعد الاستحقاق مع رابط دفع سريع.',
    metric: 'تحصيل أسرع 2.4×',
  },
  {
    id: 't3',
    phase: '03',
    title: 'مطابقة التدفق النقدي',
    detail: 'تسوية لحظية بين الفواتير المدفوعة والرصيد الفعلي.',
    metric: 'دقة 99.8%',
  },
  {
    id: 't4',
    phase: '04',
    title: 'التقارير الختامية',
    detail: 'تصدير PDF وملخص ضريبي متوافق بضغطة زر.',
    metric: 'جاهز للمراجعة',
  },
];

export function SpotlightScrollTimeline({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [activeIdx, setActiveIdx] = useState(1);
  const [spot, setSpot] = useState({ x: 50, y: 40 });
  const progress = computeTimelineProgress(activeIdx, TIMELINE_STEPS.length);

  return (
    <div
      className={`rm-shell w2-shell w2-timeline${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-aceternity-spotlight-timeline-root"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100),
          y: Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100),
        });
      }}
      style={
        {
          '--w2-spot-x': `${spot.x}%`,
          '--w2-spot-y': `${spot.y}%`,
        } as React.CSSProperties
      }
    >
      <div className="rm-head">
        <span className="rm-title">
          <Sparkles size={14} aria-hidden="true" />
          <strong>الخط الزمني بإضاءة Spotlight</strong>
        </span>
        <span className="rm-muted rm-tabular">{progress}% مكتمل</span>
      </div>

      <div className="w2-tl-wrap">
        <div className="w2-tl-rail" aria-hidden="true">
          <div className="w2-tl-beam" style={{ height: `${Math.max(12, progress)}%` }} />
        </div>

        <div className="w2-tl-list">
          {TIMELINE_STEPS.slice(0, isLab ? 4 : 3).map((step, idx) => {
            const reached = idx <= activeIdx;
            const current = idx === activeIdx;
            return (
              <button
                key={step.id}
                type="button"
                className={`w2-tl-item${current ? ' is-current' : ''}${reached ? ' is-reached' : ''}`}
                onClick={() => setActiveIdx(idx)}
                aria-pressed={current}
              >
                <span className="w2-tl-dot" aria-hidden="true">
                  {reached ? <Check size={10} /> : step.phase}
                </span>
                <span className="w2-tl-body">
                  <strong>{step.title}</strong>
                  <small>{step.detail}</small>
                </span>
                <span className="w2-tl-metric rm-tabular">{step.metric}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Ark UI / Origin UI Signature Pad & Invoice QR Code                      */
/* -------------------------------------------------------------------------- */
export function SignatureAndQrInvoicePad({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [tab, setTab] = useState<'sign' | 'qr'>('sign');
  const [ink, setInk] = useState<'#0F1113' | '#1D4ED8' | '#047857'>('#0F1113');
  const [strokes, setStrokes] = useState<Array<Array<{ x: number; y: number }>>>([
    [
      { x: 42, y: 66 },
      { x: 64, y: 40 },
      { x: 96, y: 62 },
      { x: 132, y: 46 },
      { x: 174, y: 58 },
      { x: 212, y: 42 },
    ],
  ]);
  const drawingRef = useRef(false);
  const [invoiceRef, setInvoiceRef] = useState('INV-2026-480');
  const [amount, setAmount] = useState('1,450');

  const qrMatrix = useMemo(
    () => generateDeterministicQrMatrix(`KAYAN|${invoiceRef}|${amount}`, 21),
    [invoiceRef, amount],
  );

  const getSvgPoint = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 260),
      y: Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100),
    };
  };

  return (
    <div
      className={`rm-shell w2-shell w2-signqr${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-ark-signature-qr-pad-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <QrCode size={14} aria-hidden="true" />
          <strong>التوقيع الرقمي ورمز QR</strong>
        </span>
        <div className="rm-pills" role="tablist" aria-label="وضع الأداة">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'sign'}
            className={`rm-pill${tab === 'sign' ? ' is-active' : ''}`}
            onClick={() => setTab('sign')}
          >
            توقيع
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'qr'}
            data-testid="w2-qr-tab"
            className={`rm-pill${tab === 'qr' ? ' is-active' : ''}`}
            onClick={() => setTab('qr')}
          >
            رمز QR
          </button>
        </div>
      </div>

      {tab === 'sign' ? (
        <div className="w2-sign-panel">
          <svg
            viewBox="0 0 260 100"
            className="w2-sign-canvas"
            role="img"
            aria-label="مساحة التوقيع الإلكتروني بالسحب"
            onPointerDown={(e) => {
              drawingRef.current = true;
              const pt = getSvgPoint(e);
              setStrokes((prev) => [...prev, [pt]]);
            }}
            onPointerMove={(e) => {
              if (!drawingRef.current) return;
              const pt = getSvgPoint(e);
              setStrokes((prev) => {
                if (prev.length === 0) return [[pt]];
                const copy = prev.slice();
                copy[copy.length - 1] = [...copy[copy.length - 1], pt];
                return copy;
              });
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerLeave={() => {
              drawingRef.current = false;
            }}
          >
            <line x1="16" y1="82" x2="244" y2="82" className="w2-sign-baseline" />
            {strokes.map((pts, i) => (
              <polyline
                key={i}
                fill="none"
                stroke={ink}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
              />
            ))}
          </svg>
          <div className="w2-sign-bar">
            <div className="w2-ink-dots" role="group" aria-label="لون الحبر">
              {([
                ['#0F1113', 'فحمي'],
                ['#1D4ED8', 'أزرق'],
                ['#047857', 'أخضر'],
              ] as const).map(([hex, label]) => (
                <button
                  key={hex}
                  type="button"
                  className={`w2-ink-btn${ink === hex ? ' is-active' : ''}`}
                  style={{ backgroundColor: hex }}
                  onClick={() => setInk(hex)}
                  aria-label={`حبر ${label}`}
                />
              ))}
            </div>
            <span className="rm-muted">
              {strokes.length > 0 ? 'موقّع رقميًا' : 'ارسم توقيعك هنا'}
            </span>
            <div className="rm-pills">
              <button
                type="button"
                className="rm-icon-btn"
                onClick={() => setStrokes((prev) => prev.slice(0, -1))}
                aria-label="تراجع"
              >
                <Undo2 size={12} />
              </button>
              <button
                type="button"
                className="rm-icon-btn"
                onClick={() => setStrokes([])}
                aria-label="مسح التوقيع"
              >
                <Eraser size={12} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="w2-qr-panel">
          <div className="w2-qr-box" aria-label={`رمز دفع QR للفاتورة ${invoiceRef}`}>
            <svg viewBox="0 0 21 21" className="w2-qr-svg" shapeRendering="crispEdges">
              <rect x="0" y="0" width="21" height="21" fill="#ffffff" />
              {qrMatrix.map((row, r) =>
                row.map((cell, c) =>
                  cell ? <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0F1113" /> : null,
                ),
              )}
            </svg>
          </div>
          <div className="w2-qr-fields">
            <input
              type="text"
              className="rm-input"
              value={invoiceRef}
              onChange={(e) => setInvoiceRef(e.target.value)}
              aria-label="مرجع الفاتورة"
              placeholder="مرجع الفاتورة"
            />
            <input
              type="text"
              className="rm-input rm-tabular"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-label="مبلغ الفاتورة"
              data-testid="w2-qr-amount-input"
              placeholder="المبلغ بالريال"
            />
            <span className="rm-muted rm-tabular">فاتورة كيان · {amount || '0'} ر.س</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Animated Micro Icons Grid (inspired by pqoqubbw/icons)                  */
/* -------------------------------------------------------------------------- */
const MICRO_ICONS = [
  { id: 'bell', label: 'إشعار', anim: 'w2-anim-ring', Icon: Bell },
  { id: 'lock', label: 'أمان', anim: 'w2-anim-pop', Icon: Lock },
  { id: 'send', label: 'إرسال', anim: 'w2-anim-fly', Icon: Send },
  { id: 'copy', label: 'نسخ', anim: 'w2-anim-pop', Icon: Copy },
  { id: 'card', label: 'بطاقة', anim: 'w2-anim-tilt', Icon: CreditCard },
  { id: 'sun', label: 'إضاءة', anim: 'w2-anim-spin', Icon: Sun },
  { id: 'search', label: 'بحث', anim: 'w2-anim-pulse', Icon: Search },
  { id: 'sync', label: 'مزامنة', anim: 'w2-anim-spin', Icon: RefreshCw },
] as const;

export function AnimatedMicroIconsGrid({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [activeId, setActiveId] = useState<string>('bell');
  const [unlocked, setUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fast, setFast] = useState(false);

  const triggerIcon = (id: string) => {
    setActiveId(id);
    if (id === 'lock') setUnlocked((u) => !u);
    if (id === 'copy') {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    }
  };

  return (
    <div
      className={`rm-shell w2-shell w2-icons${isLab ? ' is-lab' : ' is-card'}${fast ? ' is-fast' : ''}`}
      dir="rtl"
      data-testid="wave2-animated-lucide-icons-root"
    >
      <div className="rm-head">
        <strong>أيقونات كيان المتحركة</strong>
        <button
          type="button"
          className={`rm-pill${fast ? ' is-active' : ''}`}
          onClick={() => setFast((f) => !f)}
        >
          {fast ? 'سرعة: سريعة' : 'سرعة: سلسة'}
        </button>
      </div>

      <div className="w2-icons-grid">
        {MICRO_ICONS.map(({ id, label, anim, Icon }) => {
          const isAct = activeId === id;
          const RenderIcon = id === 'lock' && unlocked ? LockOpen : id === 'copy' && copied ? Check : Icon;
          return (
            <button
              key={id}
              type="button"
              className={`w2-icon-tile ${anim}${isAct ? ' is-active' : ''}`}
              onClick={() => triggerIcon(id)}
              aria-pressed={isAct}
            >
              <span className="w2-icon-glyph" aria-hidden="true">
                <RenderIcon size={17} strokeWidth={2.1} />
              </span>
              <span>{id === 'copy' && copied ? 'تم النسخ' : label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Agent Tool Output Card (inspired by assistant-ui/tool-ui & kokonutui)   */
/* -------------------------------------------------------------------------- */
const EXPENSE_ITEMS = [
  { id: 'e1', label: 'المورّدون والمخزون', amount: 4200 },
  { id: 'e2', label: 'التشغيل والسحابة', amount: 1850 },
  { id: 'e3', label: 'التسويق الرقمي', amount: 1350 },
];

export function AgentToolOutputCard({ mode = 'card' }: Wave2PreviewProps) {
  const isLab = mode === 'lab';
  const [tool, setTool] = useState<'transfer' | 'expenses' | 'reminder'>('transfer');
  const [decision, setDecision] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [reminderOn, setReminderOn] = useState(true);

  const summary = useMemo(() => summarizeToolExpenses(EXPENSE_ITEMS), []);

  return (
    <div
      className={`rm-shell w2-shell w2-toolui${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="wave2-agent-tool-ui-card-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Receipt size={14} aria-hidden="true" />
          <strong>مخرجات أدوات الوكيل</strong>
        </span>
        <div className="rm-pills" role="tablist" aria-label="نوع الأداة">
          {([
            ['transfer', 'تحويل'],
            ['expenses', 'مصروفات'],
            ['reminder', 'تذكير'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tool === id}
              className={`rm-pill${tool === id ? ' is-active' : ''}`}
              onClick={() => setTool(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tool === 'transfer' && (
        <div className="w2-tool-card">
          <div className="w2-tool-row">
            <div>
              <strong>سداد فاتورة شركة النخبة</strong>
              <div className="rm-muted rm-tabular">مرجع #KY-904 · استحقاق اليوم</div>
            </div>
            <strong className="w2-tool-amount rm-tabular">3,250 ر.س</strong>
          </div>

          {decision === 'pending' ? (
            <div className="w2-tool-actions">
              <button
                type="button"
                className="rm-pill is-active"
                data-testid="w2-tool-approve-btn"
                onClick={() => setDecision('approved')}
              >
                <CheckCircle2 size={13} aria-hidden="true" /> اعتماد التحويل
              </button>
              <button
                type="button"
                className="rm-pill"
                onClick={() => setDecision('rejected')}
              >
                <XCircle size={13} aria-hidden="true" /> إلغاء
              </button>
            </div>
          ) : (
            <div className={`w2-tool-status ${decision === 'approved' ? 'is-ok' : 'is-no'}`}>
              <span>
                {decision === 'approved'
                  ? 'تم التنفيذ بنجاح · خُصم 3,250 ر.س'
                  : 'تم إلغاء الطلب قبل التنفيذ'}
              </span>
              <button type="button" className="rm-pill" onClick={() => setDecision('pending')}>
                إعادة
              </button>
            </div>
          )}
        </div>
      )}

      {tool === 'expenses' && (
        <div className="w2-tool-card">
          <div className="w2-tool-row">
            <strong>ملخص مصروفات الشهر</strong>
            <strong className="rm-tabular">{summary.total.toLocaleString('en-US')} ر.س</strong>
          </div>
          <div className="w2-exp-list">
            {summary.rows.map((row) => (
              <div key={row.id} className="w2-exp-row">
                <div className="w2-exp-head">
                  <span>{row.label}</span>
                  <span className="rm-tabular">
                    {row.amount.toLocaleString('en-US')} ر.س · {row.pct}%
                  </span>
                </div>
                <div className="w2-exp-bar">
                  <span style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tool === 'reminder' && (
        <div className="w2-tool-card">
          <div className="w2-tool-row">
            <span className="rm-title">
              <CalendarClock size={15} aria-hidden="true" />
              <strong>تذكير تحصيل أسبوعي</strong>
            </span>
            <button
              type="button"
              className={`rm-pill${reminderOn ? ' is-active' : ''}`}
              onClick={() => setReminderOn((v) => !v)}
              aria-pressed={reminderOn}
            >
              {reminderOn ? 'مفعّل' : 'متوقف'}
            </button>
          </div>
          <div className="rm-muted">
            {reminderOn
              ? 'يُرسل تنبيه واتساب وإشعار داخلي كل أحد الساعة 10:00 صباحًا.'
              : 'التذكير التلقائي متوقف حاليًا — اضغط للتفعيل.'}
          </div>
        </div>
      )}
    </div>
  );
}

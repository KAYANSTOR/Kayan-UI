import React, { useMemo, useRef, useState } from 'react';
import {
  AreaMorph,
  Bot,
  CopyMorph,
  Dashboard,
  DonutMorph,
  DotGrid,
  IconMorph,
  IslandToast,
  LineDots,
  LogoWipe,
  Mascot,
  MenuMorph,
  MorphButton,
  MorphDialog,
  MorphIsland,
  MorphLoader,
  Pet,
  PillTabs,
  ProgressRing,
  RankList,
  SegmentedPicker,
  ShapeMorph,
  SplashChoice,
  SplashDots,
  SplashShapes,
  SpringBars,
  SpringButton,
  SpringCalendar,
  SpringSwitch,
  StatCounter,
  TextReveal,
  WordCycle,
  icons,
} from '../../../../packages/web/src';
import type { BotState } from '../../../../packages/web/src/components/fluid/bot/Bot.tsx';
import type { MorphButtonState } from '../../../../packages/web/src/components/fluid/morph-button/MorphButton.tsx';
import type { Mood } from '../../../../packages/web/src/components/fluid/pet/Pet.tsx';
import { shapes } from '../../../../packages/fluid-motion/src/index.ts';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';

export const FLUID_PREVIEW_IDS = new Set([
  'fluid-shape-morph',
  'fluid-icon-morph',
  'fluid-menu-morph',
  'fluid-morph-dialog',
  'fluid-morph-button',
  'fluid-copy-morph',
  'fluid-morph-loader',
  'fluid-pet',
  'fluid-bot',
  'fluid-mascot',
  'fluid-segmented-picker',
  'fluid-pill-tabs',
  'fluid-spring-switch',
  'fluid-spring-button',
  'fluid-morph-island',
  'fluid-stat-counter',
  'fluid-spring-bars',
  'fluid-area-morph',
  'fluid-spring-calendar',
  'fluid-progress-ring',
  'fluid-rank-list',
  'fluid-dashboard',
  'fluid-line-dots',
  'fluid-donut-morph',
  'fluid-dot-grid',
  'fluid-word-cycle',
  'fluid-text-reveal',
  'fluid-logo-wipe',
  'fluid-island-toast',
  'fluid-splash-choice',
  'fluid-splash-shapes',
  'fluid-splash-dots',
]);

interface FluidPreviewProps {
  id: string;
  mode: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
  demo?: PreviewDemoState;
}

const DASHBOARD_RANGES = [
  {
    id: 'week',
    label: 'أسبوع',
    stats: [
      { label: 'الطلبات', value: 184, previous: 156 },
      { label: 'الإيراد', value: 24560, previous: 21300 },
    ],
    trend: [20, 34, 28, 52, 46],
    bars: [
      { label: 'س', value: 32 },
      { label: 'ح', value: 48 },
      { label: 'ن', value: 72 },
    ],
    goal: { label: 'الهدف', value: 72, max: 100 },
    leaders: [
      { id: 'a', label: 'آنا', value: 610 },
      { id: 'b', label: 'لينا', value: 490 },
    ],
  },
  {
    id: 'month',
    label: 'شهر',
    stats: [
      { label: 'الطلبات', value: 742, previous: 680 },
      { label: 'الإيراد', value: 98400, previous: 86200 },
    ],
    trend: [38, 45, 58, 64, 82],
    bars: [
      { label: 'س', value: 58 },
      { label: 'ح', value: 76 },
      { label: 'ن', value: 92 },
    ],
    goal: { label: 'الهدف', value: 88, max: 100 },
    leaders: [
      { id: 'b', label: 'لينا', value: 1840 },
      { id: 'a', label: 'آنا', value: 1620 },
    ],
  },
];

const UNIFIED_FLUID_PALETTE = ['#0284c7', '#0ea5e9', '#38bdf8', '#0369a1'];
const UNIFIED_FLUID_ACCENT = '#0284c7';

const AREA_SERIES = [
  [20, 34, 28, 52, 46, 70],
  [44, 52, 36, 68, 60, 88],
  [28, 48, 62, 40, 74, 56],
];

const BARS_SERIES = [
  [
    { label: 'السبت', value: 32 },
    { label: 'الأحد', value: 48 },
    { label: 'الإثنين', value: 72 },
    { label: 'الثلاثاء', value: 56 },
  ],
  [
    { label: 'السبت', value: 64 },
    { label: 'الأحد', value: 38 },
    { label: 'الإثنين', value: 86 },
    { label: 'الثلاثاء', value: 74 },
  ],
  [
    { label: 'السبت', value: 45 },
    { label: 'الأحد', value: 82 },
    { label: 'الإثنين', value: 54 },
    { label: 'الثلاثاء', value: 92 },
  ],
];

const LINE_DOTS_SERIES = [
  [24, 38, 31, 56],
  [48, 29, 64, 82],
  [36, 62, 50, 74],
];

const DONUT_SERIES = [
  [
    { label: 'مباشر', value: 420, color: UNIFIED_FLUID_PALETTE[0] },
    { label: 'بحث', value: 260, color: UNIFIED_FLUID_PALETTE[1] },
    { label: 'إحالة', value: 180, color: UNIFIED_FLUID_PALETTE[2] },
  ],
  [
    { label: 'مباشر', value: 280, color: UNIFIED_FLUID_PALETTE[0] },
    { label: 'بحث', value: 440, color: UNIFIED_FLUID_PALETTE[1] },
    { label: 'إحالة', value: 190, color: UNIFIED_FLUID_PALETTE[2] },
  ],
  [
    { label: 'مباشر', value: 340, color: UNIFIED_FLUID_PALETTE[0] },
    { label: 'بحث', value: 220, color: UNIFIED_FLUID_PALETTE[1] },
    { label: 'إحالة', value: 360, color: UNIFIED_FLUID_PALETTE[2] },
  ],
];

const DOT_GRID_SERIES = [
  [2, 4, 1, 5, 3, 4, 5, 2, 1, 4, 3, 5],
  [4, 2, 5, 3, 5, 2, 3, 4, 5, 2, 4, 1],
  [1, 5, 3, 4, 2, 5, 4, 1, 3, 5, 2, 4],
];

const RANK_LIST_SERIES = [
  [
    { id: 'ana', label: 'آنا', value: 610 },
    { id: 'bruno', label: 'برونو', value: 560 },
    { id: 'lina', label: 'لينا', value: 490 },
  ],
  [
    { id: 'lina', label: 'لينا', value: 680 },
    { id: 'ana', label: 'آنا', value: 625 },
    { id: 'bruno', label: 'برونو', value: 540 },
  ],
  [
    { id: 'bruno', label: 'برونو', value: 715 },
    { id: 'lina', label: 'لينا', value: 640 },
    { id: 'ana', label: 'آنا', value: 590 },
  ],
];

const BOT_STATES: BotState[] = ['listening', 'thinking', 'talking', 'done'];
const PET_MOODS: Mood[] = ['curious', 'happy', 'surprised', 'sleepy'];
const MASCOT_MOODS: Mood[] = ['curious', 'happy', 'surprised', 'idle'];
const MORPH_BTN_STATES: MorphButtonState[] = ['idle', 'loading', 'done'];
const SEG_VALUES: Array<'all' | 'active' | 'done'> = ['all', 'active', 'done'];
const PROGRESS_STEPS = [73, 94, 46, 82];
const COUNTER_STEPS = [12480, 14920, 16350];

export function FluidPreview({ id, mode, lab = {}, replayKey = 0, demo }: FluidPreviewProps) {
  const [toggled, setToggled] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [btnState, setBtnState] = useState<MorphButtonState>('idle');
  const [tabVal, setTabVal] = useState('new');
  const [segVal, setSegVal] = useState<'all' | 'active' | 'done'>('all');
  const [rangeId, setRangeId] = useState('week');
  const [date, setDate] = useState<Date | null>(() => new Date());
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toastShown, setToastShown] = useState(true);
  const dialogSource = useRef<HTMLButtonElement>(null);

  const isCard = mode === 'card';
  const cardTick = isCard ? (demo?.tick ?? 0) : 0;
  const cardActive = isCard && Boolean(demo?.active);
  const cardReplayKey = `${replayKey}-${isCard ? (demo?.replayNonce ?? 0) : 0}`;

  const demoCalendarDate = useMemo(() => {
    const base = new Date();
    const targetDays = [8, 15, 23];
    const d = new Date(base.getFullYear(), base.getMonth(), targetDays[cardTick % targetDays.length]);
    return d;
  }, [cardTick]);

  if (id === 'fluid-area-morph') {
    const values =
      mode === 'lab'
        ? lab.dataset === 'steady'
          ? [44, 50, 48, 55, 52, 60]
          : [20, 34, 28, 52, 46, 70]
        : AREA_SERIES[cardTick % AREA_SERIES.length];
    return (
      <AreaMorph
        label="الزيارات"
        values={values}
        max={100}
        labels={['يناير', 'مارس', 'مايو']}
        color={UNIFIED_FLUID_ACCENT}
      />
    );
  }

  if (id === 'fluid-bot') {
    const state =
      mode === 'lab'
        ? ((lab.state as BotState) ?? 'talking')
        : BOT_STATES[cardTick % BOT_STATES.length];
    const still = mode === 'lab' ? Boolean(lab.still) : !cardActive;
    return (
      <div className={isCard ? 'fluid-compact-stage' : 'preview-full-width'}>
        <Bot
          state={state}
          still={still}
          messages={[
            { id: '1', from: 'bot', text: 'مرحبًا، كيف أساعدك اليوم؟' },
            { id: '2', from: 'person', text: 'أرني آخر الطلبات' },
          ]}
          name="مساعد Kayan"
          you="أنت"
          status={{
            idle: 'جاهز',
            listening: 'يستمع…',
            thinking: 'يفكّر…',
            talking: 'يجيب',
            done: 'مكتمل',
          }}
        />
      </div>
    );
  }

  if (id === 'fluid-copy-morph') {
    // In card mode, drive controlled `done` so the morph loops with ZERO clipboard writes.
    const forced =
      mode === 'lab'
        ? Boolean(lab.done)
          ? true
          : undefined
        : cardTick % 2 === 1;
    return (
      <div
        onClick={(e) => {
          if (isCard) e.preventDefault();
        }}
      >
        <CopyMorph
          text="npm i @kayan-ui/fluid-motion"
          label="نسخ الأمر"
          doneLabel="تم النسخ"
          done={forced}
        />
      </div>
    );
  }

  if (id === 'fluid-donut-morph') {
    const parts = isCard ? DONUT_SERIES[cardTick % DONUT_SERIES.length] : DONUT_SERIES[0];
    return <DonutMorph label="الزيارات" parts={parts} />;
  }

  if (id === 'fluid-dot-grid') {
    const rows = typeof lab.rows === 'number' ? lab.rows : 3;
    const values = isCard
      ? DOT_GRID_SERIES[cardTick % DOT_GRID_SERIES.length]
      : DOT_GRID_SERIES[0];
    return (
      <DotGrid
        label="النشاط"
        rows={rows}
        values={values}
        summary="نشاط آخر ١٢ يومًا"
      />
    );
  }

  if (id === 'fluid-icon-morph') {
    const on =
      mode === 'lab' && lab.on !== undefined
        ? Boolean(lab.on)
        : isCard && !userInteracted
          ? cardTick % 2 === 1
          : toggled;
    return (
      <IconMorph
        on={on}
        off={icons.menu}
        onIcon={icons.close}
        label="تبديل القائمة"
        onClick={() => {
          setUserInteracted(true);
          setToggled((v) => !v);
        }}
      />
    );
  }

  if (id === 'fluid-island-toast') {
    const open =
      mode === 'lab' && lab.open !== undefined
        ? Boolean(lab.open)
        : isCard && !userInteracted
          ? cardTick % 2 === 0
          : toastShown;
    return (
      <div className="preview-toast-stage">
        <IslandToast message={open ? 'تم الحفظ بنجاح' : null} />
        {isCard && !demo && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => {
              setUserInteracted(true);
              setToastShown((v) => !v);
            }}
          >
            {open ? 'إخفاء التنبيه' : 'إظهار التنبيه'}
          </button>
        )}
      </div>
    );
  }

  if (id === 'fluid-line-dots') {
    const values = isCard
      ? LINE_DOTS_SERIES[cardTick % LINE_DOTS_SERIES.length]
      : LINE_DOTS_SERIES[0];
    return (
      <LineDots
        label="التسجيلات"
        values={values}
        labels={['يناير', 'فبراير', 'مارس', 'أبريل']}
        max={100}
        color={UNIFIED_FLUID_ACCENT}
      />
    );
  }

  if (id === 'fluid-shape-morph') {
    const play =
      lab.play !== undefined ? Boolean(lab.play) : isCard ? cardActive : true;
    return (
      <div className={isCard ? 'fluid-shape-stage' : 'fluid-shape-stage fluid-shape-stage--lab'}>
        <ShapeMorph logo={shapes.circle} play={play} label="تحوّل الشكل" />
      </div>
    );
  }

  if (id === 'fluid-menu-morph') {
    const side = (lab.side as 'left' | 'right') ?? 'right';
    const effectiveOpen = isCard && !userInteracted ? cardTick % 2 === 1 : menuOpen;
    return (
      <div className={isCard ? 'fluid-menu-card-wrap' : undefined}>
        <MenuMorph
          open={effectiveOpen}
          onOpenChange={(next) => {
            setUserInteracted(true);
            setMenuOpen(next);
          }}
          side={side}
          width={isCard ? 236 : 300}
          title="Kayan"
          items={[
            { label: 'الرئيسية', current: true, onSelect: () => setMenuOpen(false) },
            { label: 'الطلبات', onSelect: () => setMenuOpen(false) },
            { label: 'الإعدادات', onSelect: () => setMenuOpen(false) },
          ]}
          label="القائمة"
        />
      </div>
    );
  }

  if (id === 'fluid-morph-button') {
    const effectiveState: MorphButtonState =
      mode === 'lab' && lab.state
        ? (lab.state as MorphButtonState)
        : isCard && !userInteracted
          ? MORPH_BTN_STATES[cardTick % MORPH_BTN_STATES.length]
          : btnState;
    return (
      <MorphButton
        state={effectiveState}
        labels={{ idle: 'إرسال', loading: 'جارٍ الإرسال', done: 'تم الإرسال' }}
        onClick={() => {
          setUserInteracted(true);
          setBtnState((prev) =>
            prev === 'idle' ? 'loading' : prev === 'loading' ? 'done' : 'idle',
          );
          if (btnState === 'idle') {
            window.setTimeout(() => setBtnState('done'), 900);
          }
        }}
      />
    );
  }

  if (id === 'fluid-morph-dialog') {
    return (
      <>
        <button
          ref={dialogSource}
          type="button"
          className="demo-trigger"
          onClick={() => setDialogOpen(true)}
        >
          فتح الحوار
        </button>
        <MorphDialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          from={dialogSource.current}
        >
          <h3 style={{ marginTop: 0 }}>حوار متحوّل من Kayan</h3>
          <p style={{ color: 'var(--k-color-text-muted)', lineHeight: 1.7 }}>
            ينبثق من موضع زر التشغيل بحركة نابضية ناعمة.
          </p>
          <button
            type="button"
            className="demo-trigger"
            onClick={() => setDialogOpen(false)}
          >
            إغلاق
          </button>
        </MorphDialog>
      </>
    );
  }

  if (id === 'fluid-morph-loader') {
    const done =
      mode === 'lab' && lab.done !== undefined
        ? Boolean(lab.done)
        : isCard && !userInteracted
          ? cardTick % 2 === 1
          : toggled;
    return (
      <div className="preview-stack">
        <MorphLoader done={done} label="جارٍ التحميل" doneLabel="اكتمل التحميل" />
        {isCard && !demo && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => {
              setUserInteracted(true);
              setToggled((v) => !v);
            }}
          >
            {done ? 'إعادة التحميل' : 'إتمام التحميل'}
          </button>
        )}
      </div>
    );
  }

  if (id === 'fluid-mascot') {
    const object = (lab.object as string) ?? 'plant';
    const mood =
      (lab.mood as Mood) ??
      (isCard && !userInteracted
        ? MASCOT_MOODS[cardTick % MASCOT_MOODS.length]
        : toggled
          ? 'happy'
          : 'curious');
    const follow = lab.follow !== undefined ? Boolean(lab.follow) : isCard ? cardActive : true;
    return (
      <div className="preview-stack">
        <Mascot
          object={object}
          mood={mood}
          color={UNIFIED_FLUID_ACCENT}
          follow={follow}
          label="تميمة Kayan"
        />
        {isCard && !demo && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => {
              setUserInteracted(true);
              setToggled((v) => !v);
            }}
          >
            تبديل المزاج
          </button>
        )}
      </div>
    );
  }

  if (id === 'fluid-morph-island') {
    const controlledOpen = isCard && !userInteracted ? cardTick % 2 === 1 : undefined;
    return (
      <MorphIsland
        label="إضافة سريعة"
        closeLabel="إغلاق"
        width={isCard ? 236 : 260}
        height={isCard ? 128 : 150}
        open={controlledOpen}
        onOpenChange={() => setUserInteracted(true)}
      >
        <p style={{ margin: 0 }}>محتوى يتوسّع بحركة نابضية متوازنة.</p>
      </MorphIsland>
    );
  }

  if (id === 'fluid-pet') {
    const mood =
      (lab.mood as Mood) ??
      (isCard && !userInteracted
        ? PET_MOODS[cardTick % PET_MOODS.length]
        : toggled
          ? 'happy'
          : 'curious');
    const follow = lab.follow !== undefined ? Boolean(lab.follow) : isCard ? cardActive : true;
    const still = mode === 'lab' ? Boolean(lab.still) : !cardActive;
    return (
      <div className="preview-stack">
        <Pet
          className="fluid-pet-preview"
          mood={mood}
          follow={follow}
          still={still}
          label="مساعد Kayan"
        />
        {isCard && !demo && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => {
              setUserInteracted(true);
              setToggled((v) => !v);
            }}
          >
            تبديل التعبير
          </button>
        )}
      </div>
    );
  }

  if (id === 'fluid-pill-tabs') {
    const activeTab = isCard && !userInteracted ? (cardTick % 2 === 0 ? 'new' : 'all') : tabVal;
    return (
      <PillTabs
        label="صندوق الوارد"
        value={activeTab}
        onChange={(next) => {
          setUserInteracted(true);
          setTabVal(next);
        }}
        tabs={[
          { value: 'new', label: 'جديد', count: 3 },
          { value: 'all', label: 'الكل' },
        ]}
      />
    );
  }

  if (id === 'fluid-progress-ring') {
    const value =
      typeof lab.value === 'number'
        ? lab.value
        : isCard
          ? PROGRESS_STEPS[cardTick % PROGRESS_STEPS.length]
          : 73;
    const size = typeof lab.size === 'number' ? lab.size : isCard ? 116 : 148;
    return (
      <ProgressRing
        label="الهدف الشهري"
        value={value}
        size={size}
        color={UNIFIED_FLUID_ACCENT}
      />
    );
  }

  if (id === 'fluid-rank-list') {
    const order = (lab.order as 'asc' | 'desc') ?? 'desc';
    const items = isCard
      ? RANK_LIST_SERIES[cardTick % RANK_LIST_SERIES.length]
      : RANK_LIST_SERIES[0];
    return <RankList label="المبيعات هذا الشهر" order={order} items={items} />;
  }

  if (id === 'fluid-segmented-picker') {
    const activeSeg =
      isCard && !userInteracted ? SEG_VALUES[cardTick % SEG_VALUES.length] : segVal;
    return (
      <SegmentedPicker
        label="عرض"
        value={activeSeg}
        onChange={(next) => {
          setUserInteracted(true);
          setSegVal(next);
        }}
        options={[
          { value: 'all', label: 'الكل' },
          { value: 'active', label: 'نشط' },
          { value: 'done', label: 'مكتمل' },
        ]}
      />
    );
  }

  if (id === 'fluid-spring-bars') {
    const data = isCard ? BARS_SERIES[cardTick % BARS_SERIES.length] : BARS_SERIES[0];
    return (
      <SpringBars
        label="الطلبات هذا الأسبوع"
        max={100}
        color={UNIFIED_FLUID_ACCENT}
        data={data}
      />
    );
  }

  if (id === 'fluid-spring-calendar') {
    const activeDate = isCard && !userInteracted ? demoCalendarDate : date;
    return (
      <div className={isCard ? 'fluid-compact-stage' : 'preview-full-width'}>
        <SpringCalendar
          value={activeDate}
          onChange={(next) => {
            setUserInteracted(true);
            setDate(next);
          }}
          locale="ar"
          previousLabel="الشهر السابق"
          nextLabel="الشهر التالي"
        />
      </div>
    );
  }

  if (id === 'fluid-spring-button') {
    const variant = (lab.variant as 'solid' | 'quiet') ?? 'solid';
    const disabled = Boolean(lab.disabled);
    const pressed = isCard && !userInteracted ? cardTick % 2 === 1 : toggled;
    return (
      <SpringButton
        variant={variant}
        disabled={disabled}
        onClick={() => {
          setUserInteracted(true);
          setToggled((v) => !v);
        }}
        pressed={pressed}
      >
        {pressed ? 'تم التفعيل' : 'تفاعل معي'}
      </SpringButton>
    );
  }

  if (id === 'fluid-spring-switch') {
    const checked =
      mode === 'lab' && lab.checked !== undefined
        ? Boolean(lab.checked)
        : isCard && !userInteracted
          ? cardTick % 2 === 1
          : toggled;
    return (
      <SpringSwitch
        label="الإشعارات"
        checked={checked}
        onChange={(next) => {
          setUserInteracted(true);
          setToggled(next);
        }}
      />
    );
  }

  if (id === 'fluid-stat-counter') {
    const value =
      typeof lab.value === 'number'
        ? lab.value
        : isCard
          ? COUNTER_STEPS[cardTick % COUNTER_STEPS.length]
          : 12480;
    return <StatCounter label="عملية مكتملة" value={value} previous={11020} />;
  }

  if (id === 'fluid-text-reveal') {
    const stagger = typeof lab.stagger === 'number' ? lab.stagger : 28;
    return <TextReveal key={cardReplayKey} text="حركة هادئة، أثر واضح" stagger={stagger} />;
  }

  if (id === 'fluid-word-cycle') {
    const play = lab.play !== undefined ? Boolean(lab.play) : isCard ? cardActive : true;
    const loop = lab.loop !== undefined ? Boolean(lab.loop) : isCard ? cardActive : true;
    return <WordCycle words={['مرن.', 'سريع.', 'واضح.']} play={play} loop={loop} />;
  }

  if (id === 'fluid-dashboard') {
    const activeRange =
      isCard && !userInteracted ? (cardTick % 2 === 0 ? 'week' : 'month') : rangeId;
    return (
      <div className={isCard ? 'fluid-compact-stage fluid-compact-stage--dashboard' : 'preview-full-width'}>
        <Dashboard
          title="لوحة Kayan"
          ranges={DASHBOARD_RANGES}
          value={activeRange}
          onChange={(next) => {
            setUserInteracted(true);
            setRangeId(next);
          }}
          colors={UNIFIED_FLUID_PALETTE}
        />
      </div>
    );
  }

  if (id === 'fluid-logo-wipe') {
    const isOrders = isCard && !userInteracted ? cardTick % 2 === 1 : toggled;
    return (
      <LogoWipe logo={shapes.circle} view={isOrders ? 'orders' : 'home'}>
        <button
          type="button"
          className="demo-trigger"
          onClick={() => {
            setUserInteracted(true);
            setToggled((v) => !v);
          }}
        >
          {isOrders ? 'الطلبات (بدّل العرض)' : 'الرئيسية (بدّل العرض)'}
        </button>
      </LogoWipe>
    );
  }

  if (id === 'fluid-splash-choice') {
    const showLiveSplash = isCard ? cardActive : replayKey > 0;
    return (
      <div className={isCard ? 'fluid-compact-stage' : 'preview-full-width'}>
        <SplashChoice
          key={cardReplayKey}
          logo={shapes.circle}
          title="مصمم لـ"
          word="Kayan"
          label="اختر نوع المشروع"
          finished={!showLiveSplash}
          options={[
            { value: 'shops', label: 'المتاجر', word: 'المتاجر', shape: shapes.square },
            { value: 'apps', label: 'التطبيقات', word: 'التطبيقات', shape: shapes.capsule },
          ]}
        />
      </div>
    );
  }

  if (id === 'fluid-splash-shapes') {
    const showLiveSplash = isCard ? cardActive : replayKey > 0;
    return (
      <div className={isCard ? 'fluid-compact-stage' : 'preview-full-width'}>
        <SplashShapes
          key={cardReplayKey}
          logo={shapes.circle}
          title="Kayan"
          words={['يتحرك.', 'يتنفس.']}
          finished={!showLiveSplash}
          action="ابدأ الآن"
        />
      </div>
    );
  }

  if (id === 'fluid-splash-dots') {
    const showLiveSplash = isCard ? cardActive : replayKey > 0;
    return (
      <div className={isCard ? 'fluid-compact-stage' : 'preview-full-width'}>
        <SplashDots
          key={cardReplayKey}
          logo={shapes.circle}
          name="Kayan UI"
          finished={!showLiveSplash}
        />
      </div>
    );
  }

  return null;
}

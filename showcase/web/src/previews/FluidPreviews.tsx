import React, { useRef, useState } from 'react';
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

export function FluidPreview({ id, mode, lab = {}, replayKey = 0 }: FluidPreviewProps) {
  const [toggled, setToggled] = useState(false);
  const [btnState, setBtnState] = useState<MorphButtonState>('idle');
  const [tabVal, setTabVal] = useState('new');
  const [segVal, setSegVal] = useState<'all' | 'active' | 'done'>('all');
  const [rangeId, setRangeId] = useState('week');
  const [date, setDate] = useState<Date | null>(() => new Date());
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toastShown, setToastShown] = useState(true);
  const dialogSource = useRef<HTMLButtonElement>(null);

  if (id === 'fluid-area-morph') {
    const values =
      lab.dataset === 'steady'
        ? [44, 50, 48, 55, 52, 60]
        : [20, 34, 28, 52, 46, 70];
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
    const state = (lab.state as BotState) ?? 'talking';
    const still = Boolean(lab.still);
    return (
      <div className={mode === 'card' ? 'fluid-compact-stage' : 'preview-full-width'}>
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
    const forced = mode === 'lab' && Boolean(lab.done) ? true : undefined;
    return (
      <CopyMorph
        text="npm i @kayan-ui/fluid-motion"
        label="نسخ الأمر"
        doneLabel="تم النسخ"
        done={forced}
      />
    );
  }

  if (id === 'fluid-donut-morph') {
    return (
      <DonutMorph
        label="الزيارات"
        parts={[
          { label: 'مباشر', value: 420, color: UNIFIED_FLUID_PALETTE[0] },
          { label: 'بحث', value: 260, color: UNIFIED_FLUID_PALETTE[1] },
          { label: 'إحالة', value: 180, color: UNIFIED_FLUID_PALETTE[2] },
        ]}
      />
    );
  }

  if (id === 'fluid-dot-grid') {
    const rows = typeof lab.rows === 'number' ? lab.rows : 3;
    return (
      <DotGrid
        label="النشاط"
        rows={rows}
        values={[2, 4, 1, 5, 3, 4, 5, 2, 1, 4, 3, 5]}
        summary="نشاط آخر ١٢ يومًا"
      />
    );
  }

  if (id === 'fluid-icon-morph') {
    const on = mode === 'lab' && lab.on !== undefined ? Boolean(lab.on) : toggled;
    return (
      <IconMorph
        on={on}
        off={icons.menu}
        onIcon={icons.close}
        label="تبديل القائمة"
        onClick={() => setToggled((v) => !v)}
      />
    );
  }

  if (id === 'fluid-island-toast') {
    const open = mode === 'lab' && lab.open !== undefined ? Boolean(lab.open) : toastShown;
    return (
      <div className="preview-toast-stage">
        <IslandToast message={open ? 'تم الحفظ بنجاح' : null} />
        {mode === 'card' && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => setToastShown((v) => !v)}
          >
            {toastShown ? 'إخفاء التنبيه' : 'إظهار التنبيه'}
          </button>
        )}
      </div>
    );
  }

  if (id === 'fluid-line-dots') {
    return (
      <LineDots
        label="التسجيلات"
        values={[24, 38, 31, 56]}
        labels={['يناير', 'فبراير', 'مارس', 'أبريل']}
        max={100}
        color={UNIFIED_FLUID_ACCENT}
      />
    );
  }

  if (id === 'fluid-shape-morph') {
    const play = lab.play !== undefined ? Boolean(lab.play) : true;
    return (
      <div className={mode === 'card' ? 'fluid-shape-stage' : 'fluid-shape-stage fluid-shape-stage--lab'}>
        <ShapeMorph logo={shapes.circle} play={play} label="تحوّل الشكل" />
      </div>
    );
  }

  if (id === 'fluid-menu-morph') {
    const side = (lab.side as 'left' | 'right') ?? 'right';
    return (
      <MenuMorph
        open={menuOpen}
        onOpenChange={setMenuOpen}
        side={side}
        title="Kayan"
        items={[
          { label: 'الرئيسية', current: true, onSelect: () => setMenuOpen(false) },
          { label: 'الطلبات', onSelect: () => setMenuOpen(false) },
          { label: 'الإعدادات', onSelect: () => setMenuOpen(false) },
        ]}
        label="القائمة"
      />
    );
  }

  if (id === 'fluid-morph-button') {
    const effectiveState: MorphButtonState =
      mode === 'lab' && lab.state ? (lab.state as MorphButtonState) : btnState;
    return (
      <MorphButton
        state={effectiveState}
        labels={{ idle: 'إرسال', loading: 'جارٍ الإرسال', done: 'تم الإرسال' }}
        onClick={() => {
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
    const done = mode === 'lab' && lab.done !== undefined ? Boolean(lab.done) : toggled;
    return (
      <div className="preview-stack">
        <MorphLoader done={done} label="جارٍ التحميل" doneLabel="اكتمل التحميل" />
        {mode === 'card' && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => setToggled((v) => !v)}
          >
            {done ? 'إعادة التحميل' : 'إتمام التحميل'}
          </button>
        )}
      </div>
    );
  }

  if (id === 'fluid-mascot') {
    const object = (lab.object as string) ?? 'plant';
    const mood = (lab.mood as Mood) ?? (toggled ? 'happy' : 'curious');
    const follow = lab.follow !== undefined ? Boolean(lab.follow) : true;
    return (
      <div className="preview-stack">
        <Mascot
          object={object}
          mood={mood}
          color={UNIFIED_FLUID_ACCENT}
          follow={follow}
          label="تميمة Kayan"
        />
        {mode === 'card' && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => setToggled((v) => !v)}
          >
            تبديل المزاج
          </button>
        )}
      </div>
    );
  }

  if (id === 'fluid-morph-island') {
    return (
      <MorphIsland label="إضافة سريعة" closeLabel="إغلاق" width={260} height={150}>
        <p style={{ margin: 0 }}>محتوى يتوسّع بحركة نابضية متوازنة.</p>
      </MorphIsland>
    );
  }

  if (id === 'fluid-pet') {
    const mood = (lab.mood as Mood) ?? (toggled ? 'happy' : 'curious');
    const follow = lab.follow !== undefined ? Boolean(lab.follow) : true;
    const still = Boolean(lab.still);
    return (
      <div className="preview-stack">
        <Pet
          className="fluid-pet-preview"
          mood={mood}
          follow={follow}
          still={still}
          label="مساعد Kayan"
        />
        {mode === 'card' && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => setToggled((v) => !v)}
          >
            تبديل التعبير
          </button>
        )}
      </div>
    );
  }

  if (id === 'fluid-pill-tabs') {
    return (
      <PillTabs
        label="صندوق الوارد"
        value={tabVal}
        onChange={setTabVal}
        tabs={[
          { value: 'new', label: 'جديد', count: 3 },
          { value: 'all', label: 'الكل' },
        ]}
      />
    );
  }

  if (id === 'fluid-progress-ring') {
    const value = typeof lab.value === 'number' ? lab.value : 73;
    const size = typeof lab.size === 'number' ? lab.size : mode === 'card' ? 116 : 148;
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
    return (
      <RankList
        label="المبيعات هذا الشهر"
        order={order}
        items={[
          { id: 'ana', label: 'آنا', value: 610 },
          { id: 'bruno', label: 'برونو', value: 560 },
          { id: 'lina', label: 'لينا', value: 490 },
        ]}
      />
    );
  }

  if (id === 'fluid-segmented-picker') {
    return (
      <SegmentedPicker
        label="عرض"
        value={segVal}
        onChange={setSegVal}
        options={[
          { value: 'all', label: 'الكل' },
          { value: 'active', label: 'نشط' },
          { value: 'done', label: 'مكتمل' },
        ]}
      />
    );
  }

  if (id === 'fluid-spring-bars') {
    return (
      <SpringBars
        label="الطلبات هذا الأسبوع"
        max={100}
        color={UNIFIED_FLUID_ACCENT}
        data={[
          { label: 'السبت', value: 32 },
          { label: 'الأحد', value: 48 },
          { label: 'الإثنين', value: 72 },
          { label: 'الثلاثاء', value: 56 },
        ]}
      />
    );
  }

  if (id === 'fluid-spring-calendar') {
    return (
      <div className={mode === 'card' ? 'fluid-compact-stage' : 'preview-full-width'}>
        <SpringCalendar
          value={date}
          onChange={setDate}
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
    return (
      <SpringButton
        variant={variant}
        disabled={disabled}
        onClick={() => setToggled((v) => !v)}
        pressed={toggled}
      >
        {toggled ? 'تم التفعيل' : 'تفاعل معي'}
      </SpringButton>
    );
  }

  if (id === 'fluid-spring-switch') {
    const checked =
      mode === 'lab' && lab.checked !== undefined ? Boolean(lab.checked) : toggled;
    return (
      <SpringSwitch
        label="الإشعارات"
        checked={checked}
        onChange={setToggled}
      />
    );
  }

  if (id === 'fluid-stat-counter') {
    const value = typeof lab.value === 'number' ? lab.value : 12480;
    return <StatCounter label="عملية مكتملة" value={value} previous={11020} />;
  }

  if (id === 'fluid-text-reveal') {
    const stagger = typeof lab.stagger === 'number' ? lab.stagger : 28;
    return <TextReveal key={replayKey} text="حركة هادئة، أثر واضح" stagger={stagger} />;
  }

  if (id === 'fluid-word-cycle') {
    const play = lab.play !== undefined ? Boolean(lab.play) : true;
    const loop = lab.loop !== undefined ? Boolean(lab.loop) : true;
    return <WordCycle words={['مرن.', 'سريع.', 'واضح.']} play={play} loop={loop} />;
  }

  if (id === 'fluid-dashboard') {
    return (
      <div className={mode === 'card' ? 'fluid-compact-stage fluid-compact-stage--dashboard' : 'preview-full-width'}>
        <Dashboard
          title="لوحة Kayan"
          ranges={DASHBOARD_RANGES}
          value={rangeId}
          onChange={setRangeId}
          colors={UNIFIED_FLUID_PALETTE}
        />
      </div>
    );
  }

  if (id === 'fluid-logo-wipe') {
    return (
      <LogoWipe logo={shapes.circle} view={toggled ? 'orders' : 'home'}>
        <button
          type="button"
          className="demo-trigger"
          onClick={() => setToggled((v) => !v)}
        >
          {toggled ? 'الطلبات (بدّل العرض)' : 'الرئيسية (بدّل العرض)'}
        </button>
      </LogoWipe>
    );
  }

  if (id === 'fluid-splash-choice') {
    return (
      <div className={mode === 'card' ? 'fluid-compact-stage' : 'preview-full-width'}>
        <SplashChoice
          key={replayKey}
          logo={shapes.circle}
          title="مصمم لـ"
          word="Kayan"
          label="اختر نوع المشروع"
          finished={mode === 'card' || replayKey === 0}
          options={[
            { value: 'shops', label: 'المتاجر', word: 'المتاجر', shape: shapes.square },
            { value: 'apps', label: 'التطبيقات', word: 'التطبيقات', shape: shapes.capsule },
          ]}
        />
      </div>
    );
  }

  if (id === 'fluid-splash-shapes') {
    return (
      <div className={mode === 'card' ? 'fluid-compact-stage' : 'preview-full-width'}>
        <SplashShapes
          key={replayKey}
          logo={shapes.circle}
          title="Kayan"
          words={['يتحرك.', 'يتنفس.']}
          finished={mode === 'card' || replayKey === 0}
          action="ابدأ الآن"
        />
      </div>
    );
  }

  if (id === 'fluid-splash-dots') {
    return (
      <div className={mode === 'card' ? 'fluid-compact-stage' : 'preview-full-width'}>
        <SplashDots
          key={replayKey}
          logo={shapes.circle}
          name="Kayan UI"
          finished={mode === 'card' || replayKey === 0}
        />
      </div>
    );
  }

  return null;
}

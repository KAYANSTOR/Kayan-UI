import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { KayanButton } from '@kayan-ui/web';
import {
  GooeyToaster,
  gooeyToast,
  animationPresets,
  type AnimationPresetName,
} from '@kayan-ui/web/goey-toast';
import {
  DefaultIcon,
  ErrorIcon,
  InfoIcon,
  SpinnerIcon,
  SuccessIcon,
  WarningIcon,
} from '@kayan-ui/web/goey-toast/icons';
import { GooeyToast } from '../../../../packages/web/src/goey-toast/components/GooeyToast';
import {
  useBuilder,
  fireBuilderToast,
  generateCode,
  toasterProps,
  type Builder,
  type Position,
  type ToastType,
} from './goeyToastBuilder';
import './goeyToastPreview.css';

/* ------------------------------------------------------------------ */
/* Shared hooks & helpers                                              */
/* ------------------------------------------------------------------ */

function useGalleryTheme(): 'light' | 'dark' {
  const read = () =>
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-kayan-mode') === 'dark'
      ? ('dark' as const)
      : ('light' as const);
  const [theme, setTheme] = useState<'light' | 'dark'>(read);
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-kayan-mode'],
    });
    return () => observer.disconnect();
  }, []);
  return theme;
}

function useScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => setScale(Math.min(1, node.clientWidth / 374));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, scale };
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const failAfter = (ms: number) =>
  new Promise<void>((_, reject) => setTimeout(() => reject(new Error('Failed')), ms));

const DEMO_DEFAULTS = { spring: true, bounce: 0.4 } as const;

/* ------------------------------------------------------------------ */
/* Card Preview (Gallery Card)                                         */
/* ------------------------------------------------------------------ */

const CARD_STATES: Record<
  ToastType,
  { title: string; description: string; label: string }
> = {
  success: {
    title: 'تم حفظ التغييرات',
    description: 'تم حفظ التغييرات ومزامنتها بنجاح.',
    label: 'نجاح',
  },
  error: {
    title: 'انقطع الاتصال',
    description: 'تعذّر الوصول إلى الخادم. تحقّق من الاتصال وحاول مجدداً.',
    label: 'خطأ',
  },
  warning: {
    title: 'مساحة التخزين أوشكت على الامتلاء',
    description: 'استخدمت 95% من المساحة المتاحة.',
    label: 'تحذير',
  },
  info: {
    title: 'تحديث جديد متاح',
    description: 'الإصدار 2.4 جاهز للتثبيت مع تحسينات الأداء.',
    label: 'معلومات',
  },
  default: {
    title: 'تم استلام إشعار جديد',
    description: 'إشعار قياسي بهوية Goey Toast السائلة.',
    label: 'افتراضي',
  },
};

function CardPreview({ replayKey }: { replayKey: number }) {
  const theme = useGalleryTheme();
  const { ref, scale } = useScale();
  const [type, setType] = useState<ToastType>('success');
  const [revision, setRevision] = useState(0);

  return (
    <div className="kayan-goey-preview" ref={ref}>
      <div className="kayan-goey-card-stage">
        <div
          className="kayan-goey-card-toast"
          style={{ zoom: scale }}
          data-gooey-elevated=""
        >
          <GooeyToast
            key={`${replayKey}-${type}-${revision}`}
            title={CARD_STATES[type].title}
            description={CARD_STATES[type].description}
            type={type}
            phase={type}
            showProgress={false}
            showTimestamp={false}
            fillColor={theme === 'dark' ? '#17150f' : '#ffffff'}
          />
        </div>
      </div>
      <div className="kayan-goey-actions">
        {(Object.keys(CARD_STATES) as ToastType[]).map((value) => (
          <KayanButton
            key={value}
            size="sm"
            variant={value === type ? 'primary' : 'outline'}
            onClick={() => {
              setType(value);
              setRevision((n) => n + 1);
            }}
          >
            {CARD_STATES[value].label}
          </KayanButton>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lab Controls                                                        */
/* ------------------------------------------------------------------ */

function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className="kayan-goey-switch"
      data-on={on}
      onClick={() => onChange(!on)}
    >
      <span className="kayan-goey-switch-knob" />
    </button>
  );
}

function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="kayan-goey-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          className="kayan-goey-seg-btn"
          data-active={value === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Row({
  label,
  children,
  htmlFor,
}: {
  label: string;
  children: ReactNode;
  htmlFor?: string;
}) {
  return (
    <div className="kayan-goey-row">
      {htmlFor ? (
        <label className="kayan-goey-label" htmlFor={htmlFor}>
          {label}
        </label>
      ) : (
        <span className="kayan-goey-label">{label}</span>
      )}
      {children}
    </div>
  );
}

function Slider({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
  disabled,
}: {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="kayan-goey-slider" data-disabled={disabled || undefined}>
      <div className="kayan-goey-slider-head">
        <label className="kayan-goey-label" htmlFor={id}>
          {label}
        </label>
        <span>{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Upstream Examples (100% ported from anl331/goey-toast Playground)   */
/* ------------------------------------------------------------------ */

const TYPES: {
  type: ToastType;
  label: string;
  Icon: typeof SuccessIcon;
  color: string;
}[] = [
  { type: 'success', label: 'نجاح', Icon: SuccessIcon, color: 'gooey-titleSuccess' },
  { type: 'error', label: 'خطأ', Icon: ErrorIcon, color: 'gooey-titleError' },
  { type: 'warning', label: 'تحذير', Icon: WarningIcon, color: 'gooey-titleWarning' },
  { type: 'info', label: 'معلومات', Icon: InfoIcon, color: 'gooey-titleInfo' },
  { type: 'default', label: 'افتراضي', Icon: DefaultIcon, color: 'gooey-titleDefault' },
];

const POSITIONS: Position[] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

const PRESETS: AnimationPresetName[] = ['smooth', 'bouncy', 'subtle', 'snappy'];

const UPLOAD_SNIPPET = `<GooeyToaster />

const id = gooeyToast.promise(upload.done, {
  loading: 'Uploading report.pdf',
  success: 'Upload complete',
  error: 'Upload failed',
  description: {
    success: 'report.pdf · 2.4 MB uploaded and processed.',
  },
})

upload.onProgress((fraction) => {
  gooeyToast.update(id, { progress: fraction }) // 0–1
})`;

function uploadProgress() {
  let done = () => {};
  const upload = new Promise<void>((resolve) => {
    done = resolve;
  });
  const id = gooeyToast.promise(upload, {
    ...DEMO_DEFAULTS,
    loading: 'Uploading report.pdf',
    success: 'Upload complete',
    error: 'Upload failed',
    description: { success: 'report.pdf · 2.4 MB uploaded and processed.' },
  });
  let p = 0;
  const tick = setInterval(() => {
    p = Math.min(1, p + 0.07 + Math.random() * 0.09);
    gooeyToast.update(id, { progress: p });
    if (p >= 1) {
      clearInterval(tick);
      setTimeout(done, 350);
    }
  }, 320);
}

function updateInPlace() {
  const id = gooeyToast('Uploading...', { ...DEMO_DEFAULTS, icon: <SpinnerIcon size={18} /> });
  setTimeout(() => {
    gooeyToast.update(id, {
      title: 'Upload complete!',
      type: 'success',
      icon: null,
      description: 'Your file has been uploaded and processed.',
    });
  }, 2000);
}

function customBody() {
  gooeyToast.success('Deployment complete', {
    ...DEMO_DEFAULTS,
    description: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 280 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
          <span style={{ opacity: 0.6 }}>Environment</span>
          <span style={{ fontWeight: 600 }}>Production</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
          <span style={{ opacity: 0.6 }}>Branch</span>
          <span style={{ fontWeight: 600 }}>main @ 3f8a2c1</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
          <span style={{ opacity: 0.6 }}>Duration</span>
          <span style={{ fontWeight: 600 }}>2m 14s</span>
        </div>
        <div style={{ height: 1, background: 'currentColor', opacity: 0.12 }} />
        <div style={{ fontSize: 11, opacity: 0.6 }}>https://my-app.vercel.app</div>
      </div>
    ),
  });
}

type Example = { id: string; label: string; dot?: boolean; run: () => void };

const P = { spring: DEMO_DEFAULTS.spring, bounce: DEMO_DEFAULTS.bounce };
const noop = () => {};

const PRESET_EXAMPLES: Example[] = [
  {
    id: 'message',
    label: 'رسالة (Message)',
    run: () =>
      gooeyToast.message({
        ...P,
        from: 'Maya Chen',
        text: 'Can we push the review to 3:30?',
        time: '2m',
        onReply: noop,
        onMarkRead: noop,
      }),
  },
  {
    id: 'call',
    label: 'مكالمة (Call)',
    run: () =>
      gooeyToast.call({
        ...P,
        title: 'Design sync',
        people: [
          { name: 'Ana Ruiz' },
          { name: 'Leo Park' },
          { name: 'Sam Rivera' },
          { name: 'Kim Lee' },
        ],
        live: new Date(Date.now() - 4 * 60_000),
        duration: 10_000,
        onJoin: noop,
        onDecline: noop,
      }),
  },
  {
    id: 'share',
    label: 'ملف مشترك (Share)',
    run: () =>
      gooeyToast.share({
        ...P,
        from: 'Ana Ruiz',
        note: 'Notes are on page 3.',
        file: { name: 'Q3 report.pdf', size: '2.4 MB', meta: '12 pages' },
        onOpen: noop,
      }),
  },
  {
    id: 'payment',
    label: 'دفعة مالية (Payment)',
    run: () =>
      gooeyToast.payment({
        ...P,
        amount: 1240,
        currency: 'USD',
        from: 'Northwind Studio',
        receipt: { id: 'INV-2041', method: 'Visa ••4242' },
      }),
  },
  {
    id: 'appUpdate',
    label: 'تحديث (Update)',
    run: () =>
      gooeyToast.appUpdate({
        ...P,
        version: '2.4',
        notes: ['Faster sync', 'Dark mode', '12 bug fixes'],
        detail: '18 MB',
        onRestart: noop,
        onLater: noop,
      }),
  },
  {
    id: 'achievement',
    label: 'إنجاز (Streak)',
    run: () =>
      gooeyToast.achievement({
        ...P,
        title: '7-day streak',
        text: 'You wrote every day this week.',
        badge: 7,
        days: [true, true, true, true, true, true, true],
        best: 12,
      }),
  },
  {
    id: 'steps',
    label: 'قائمة خطوات (Steps)',
    run: () =>
      gooeyToast.steps({
        ...P,
        title: 'Set up workspace',
        steps: [
          { label: 'Create your account', done: true },
          { label: 'Invite your team', done: true },
          { label: 'Connect a calendar' },
          { label: 'Send your first update' },
        ],
        onStart: noop,
      }),
  },
  {
    id: 'permission',
    label: 'صلاحية (Permission)',
    run: () =>
      gooeyToast.permission({
        ...P,
        title: 'Turn on notifications',
        text: 'Get a ping when someone mentions you.',
        duration: 10_000,
        onAllow: noop,
        onDeny: noop,
      }),
  },
  {
    id: 'connection',
    label: 'اتصال (Offline → Online)',
    run: () => {
      const id = gooeyToast.connection({ retryIn: 3 });
      setTimeout(() => gooeyToast.connection.online(id, { synced: 3 }), 3600);
    },
  },
];

const MORE_EXAMPLES: Example[] = [
  { id: 'default', label: 'افتراضي (Default)', run: () => gooeyToast('Notification received', DEMO_DEFAULTS) },
  { id: 'warning', label: 'تحذير (Warning)', run: () => gooeyToast.warning('Storage is almost full', DEMO_DEFAULTS) },
  { id: 'info', label: 'معلومات (Info)', run: () => gooeyToast.info('New update available', DEMO_DEFAULTS) },
  {
    id: 'error-desc',
    label: 'خطأ + وصف',
    run: () =>
      gooeyToast.error('Connection lost', {
        ...DEMO_DEFAULTS,
        description: 'Unable to reach the server. Check your internet connection and try again.',
      }),
  },
  {
    id: 'action-pill',
    label: 'إجراء + شارة نجاح',
    run: () =>
      gooeyToast.info('Share link ready', {
        ...DEMO_DEFAULTS,
        description: 'Your share link has been generated and is ready to copy.',
        action: {
          label: 'Copy to Clipboard',
          onClick: () => navigator.clipboard?.writeText('https://example.com/share/abc123'),
          successLabel: 'Copied!',
        },
      }),
  },
  {
    id: 'success-no-spring',
    label: 'نجاح (بدون نابض)',
    run: () => gooeyToast.success('Changes Saved', { ...DEMO_DEFAULTS, spring: false }),
  },
  {
    id: 'error-no-spring',
    label: 'خطأ + وصف (بدون نابض)',
    run: () =>
      gooeyToast.error('Connection lost', {
        ...DEMO_DEFAULTS,
        spring: false,
        description: 'Unable to reach the server. Check your internet connection and try again.',
      }),
  },
  {
    id: 'action-no-spring',
    label: 'إجراء (بدون نابض)',
    run: () =>
      gooeyToast.info('Share link ready', {
        ...DEMO_DEFAULTS,
        spring: false,
        description: 'Your share link has been generated and is ready to copy.',
        action: {
          label: 'Copy to Clipboard',
          onClick: () => navigator.clipboard?.writeText('https://example.com/share/abc123'),
          successLabel: 'Copied!',
        },
      }),
  },
  {
    id: 'promise-err-pill',
    label: 'وعد + خطأ (مضغوط)',
    run: () =>
      gooeyToast.promise(failAfter(2000), {
        ...DEMO_DEFAULTS,
        loading: 'Saving...',
        success: 'Changes Saved',
        error: 'Something went wrong',
      }),
  },
  {
    id: 'promise-err-exp',
    label: 'وعد + خطأ (موسّع)',
    run: () =>
      gooeyToast.promise(failAfter(2000), {
        ...DEMO_DEFAULTS,
        loading: 'Uploading file...',
        success: 'Upload complete',
        error: 'Upload failed',
        description: {
          error: "You've used 95% of your available storage. Please upgrade and plan to continue.",
        },
        action: {
          error: {
            label: 'Action Button',
            onClick: () => gooeyToast.info('Retrying...', DEMO_DEFAULTS),
          },
        },
      }),
  },
  {
    id: 'promise-ok-exp',
    label: 'وعد + نجاح (موسّع)',
    run: () =>
      gooeyToast.promise(sleep(2000), {
        ...DEMO_DEFAULTS,
        loading: 'Processing...',
        success: 'All done!',
        error: 'Failed',
        description: { success: 'Your data has been processed and saved successfully.' },
      }),
  },
  {
    id: 'progress-bar',
    label: 'شريط التقدم (Progress bar)',
    run: () =>
      gooeyToast.info('Downloading update...', {
        ...DEMO_DEFAULTS,
        description: 'This may take a moment.',
        showProgress: true,
      }),
  },
  {
    id: 'callback',
    label: 'مع رد نداء (onDismiss)',
    run: () =>
      gooeyToast.info('Watch me disappear', {
        ...DEMO_DEFAULTS,
        onDismiss: () => gooeyToast.success('Previous toast dismissed!', DEMO_DEFAULTS),
      }),
  },
];

/* ------------------------------------------------------------------ */
/* Setup & Configuration Panel (100% grounded in upstream README/Docs) */
/* ------------------------------------------------------------------ */

function SetupDocsPanel() {
  return (
    <div className="kayan-goey-docs">
      <div className="kayan-goey-doc-card">
        <h4>1. الاستيراد من Kayan UI أو التثبيت المستقل</h4>
        <p>
          داخل مشاريع كيان يُستورد المكون مباشرة مع ملف الأنماط تلقائياً من <code>@kayan-ui/web/goey-toast</code>، أو في مشروع مستقل عبر حزمة <code>goey-toast</code> (يتطلب <code>react &gt;= 18</code> و<code>motion &gt;= 11.11.12</code> و<code>sonner</code>).
        </p>
        <pre className="kayan-goey-doc-pre">{`// داخل مشاريع Kayan UI (الأنماط مدمجة تلقائياً)
import { GooeyToaster, gooeyToast } from '@kayan-ui/web/goey-toast';

// أو في مشروع مستقل:
// npm install goey-toast motion
// import { GooeyToaster, gooeyToast } from 'goey-toast';
// import 'goey-toast/styles.css';

// عبر shadcn/ui:
// npx shadcn@latest add https://goey-toast.vercel.app/r/goey-toaster.json`}</pre>
      </div>

      <div className="kayan-goey-doc-card">
        <h4>2. إضافة الحاوية وإطلاق الإشعارات (Quick Start)</h4>
        <p>ضع <code>&lt;GooeyToaster /&gt;</code> مرة واحدة في جذر التطبيق ثم استدعِ <code>gooeyToast</code> من أي مكان.</p>
        <pre className="kayan-goey-doc-pre">{`import { GooeyToaster, gooeyToast } from '@kayan-ui/web/goey-toast';

export function App() {
  return (
    <>
      <GooeyToaster position="bottom-right" dir="rtl" theme="system" />
      <button onClick={() => gooeyToast.success('Saved!')}>Save</button>
    </>
  );
}`}</pre>
      </div>

      <div className="kayan-goey-doc-card">
        <h4>3. جميع الدوال والقوالب الجاهزة (API Methods &amp; 9 Presets)</h4>
        <div className="kayan-goey-doc-grid">
          <div className="kayan-goey-doc-item">
            <code>gooeyToast(title, options?)</code>
            <span>إشعار افتراضي محايد</span>
          </div>
          <div className="kayan-goey-doc-item">
            <code>gooeyToast.success / error / warning / info</code>
            <span>الحالات الأربع الملونة بأيقوناتها الأصلية</span>
          </div>
          <div className="kayan-goey-doc-item">
            <code>gooeyToast.promise(promise, data)</code>
            <span>تحميل ⇄ نجاح / خطأ مع دعم <code>progress: 0–1</code></span>
          </div>
          <div className="kayan-goey-doc-item">
            <code>gooeyToast.update(id, opts)</code>
            <span>تحديث العنوان والوصف والنوع والتقدم في المكان</span>
          </div>
          <div className="kayan-goey-doc-item">
            <code>gooeyToast.dismiss(id | &#123; type &#125;)</code>
            <span>إغلاق الكل أو معرّف محدد أو حسب النوع</span>
          </div>
          <div className="kayan-goey-doc-item">
            <code>message / call / share / payment / appUpdate / achievement / steps / permission / connection</code>
            <span>القوالب التسعة التفاعلية المدمجة</span>
          </div>
        </div>
      </div>

      <div className="kayan-goey-doc-card">
        <h4>4. متغيرات CSS والأصوات (Theming &amp; Sound)</h4>
        <p>
          يدعم المكون التخصيص الكامل عبر متغيرات <code>--gooey-*</code> (للوضع الفاتح والداكن وTailwind/shadcn) وتجهيز الملفات الصوتية مسبقاً عبر <code>preloadGooeySounds</code>.
        </p>
        <pre className="kayan-goey-doc-pre">{`import { preloadGooeySounds } from '@kayan-ui/web/goey-toast';

// أصوات مخصصة لكل نوع:
<GooeyToaster
  sound={{ success: '/sounds/ok.mp3', error: '/sounds/err.mp3' }}
  soundVolume={0.4}
/>

// متغيرات CSS المتاحة في :root و .dark:
// --gooey-bg, --gooey-fg, --gooey-border, --gooey-shadow
// --gooey-confetti-1 .. --gooey-confetti-5`}</pre>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Full Interactive Lab (Playground + Setup Tabs)                      */
/* ------------------------------------------------------------------ */

type LabSection = 'playground' | 'setup';
type ControlTab = 'look' | 'motion' | 'behavior';
type ToastTarget = 'preview' | 'page';

const firedBuilders = new WeakSet<Builder>();

function LabPreview({ replayKey }: { replayKey: number }) {
  const theme = useGalleryTheme();
  const { b, set, setB } = useBuilder();
  const [section, setSection] = useState<LabSection>('playground');
  const [tab, setTab] = useState<ControlTab>('look');
  const [example, setExample] = useState('success');
  const [showMore, setShowMore] = useState(false);
  const [toastTarget, setToastTarget] = useState<ToastTarget>('preview');
  const [view, setView] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);
  const [uploadShownFor, setUploadShownFor] = useState<Builder | null>(null);

  const defaultFill = theme === 'dark' ? '#17150f' : '#ffffff';

  useEffect(() => {
    gooeyToast.dismiss();
    return () => {
      gooeyToast.dismiss();
    };
  }, [replayKey]);

  const [initialB] = useState(b);
  const refired = useRef<string | number | null>(null);
  useEffect(() => {
    if (b === initialB || firedBuilders.has(b) || section !== 'playground') return;
    const t = setTimeout(() => {
      if (refired.current != null) gooeyToast.dismiss(refired.current);
      refired.current = fireBuilderToast(b);
    }, 400);
    return () => clearTimeout(t);
  }, [b, initialB, section]);

  const loadAndFire = (patch: Partial<Builder>) => {
    const next = { ...b, ...patch };
    firedBuilders.add(next);
    setB(() => next);
    fireBuilderToast(next);
  };

  const core: Example[] = [
    {
      id: 'success',
      label: 'نجاح (Success)',
      run: () =>
        loadAndFire({
          type: 'success',
          title: 'Changes saved',
          hasDesc: true,
          desc: 'Your changes have been saved and synced successfully.',
          hasAction: false,
        }),
    },
    {
      id: 'error-action',
      label: 'خطأ + إجراء',
      run: () =>
        loadAndFire({
          type: 'error',
          title: 'Payment declined',
          hasDesc: true,
          desc: 'Your card was declined. Update billing to keep your plan.',
          hasAction: true,
          actionLabel: 'Update card',
        }),
    },
    {
      id: 'with-desc',
      label: 'مع وصف (Warning)',
      run: () =>
        loadAndFire({
          type: 'warning',
          title: 'Your session is about to expire',
          hasDesc: true,
          desc: "You've been inactive for 25 minutes. Please save your work or your session will end automatically.",
          hasAction: false,
        }),
    },
    {
      id: 'promise',
      label: 'وعد (Promise)',
      run: () =>
        gooeyToast.promise(sleep(2000), {
          ...DEMO_DEFAULTS,
          loading: 'Saving...',
          success: 'Changes Saved',
          error: 'Something went wrong',
        }),
    },
    {
      id: 'upload-progress',
      label: 'تقدم الرفع السائل (Upload)',
      dot: true,
      run: () => {
        setUploadShownFor(b);
        uploadProgress();
      },
    },
    {
      id: 'stack-3',
      label: 'تكديس 3 إشعارات (Stack)',
      run: () => {
        gooeyToast.success('3 files uploaded', DEMO_DEFAULTS);
        setTimeout(() => gooeyToast.info('Sync started', DEMO_DEFAULTS), 180);
        setTimeout(() => gooeyToast('Backup scheduled', DEMO_DEFAULTS), 360);
      },
    },
    { id: 'update-in-place', label: 'تحديث في المكان', run: updateInPlace },
    { id: 'custom-body', label: 'محتوى مخصص (Custom body)', run: customBody },
  ];

  const ROW = 11;
  const ordered = [...core.slice(0, 2), ...PRESET_EXAMPLES, ...core.slice(2), ...MORE_EXAMPLES];
  const rowExamples = ordered.slice(0, ROW);
  const moreExamples = ordered.slice(ROW);

  const play = (ex: Example) => {
    setExample(ex.id);
    if (view === 'code') setView('preview');
    ex.run();
  };

  const code = uploadShownFor === b ? UPLOAD_SNIPPET : generateCode(b);

  const copyCode = async () => {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="kayan-goey-preview">
      <div className="kayan-goey-mode-bar">
        <div className="kayan-goey-mode-tabs" role="tablist" aria-label="أقسام Goey Toast">
          <button
            type="button"
            role="tab"
            aria-selected={section === 'playground'}
            className="kayan-goey-mode-tab"
            data-active={section === 'playground'}
            onClick={() => setSection('playground')}
          >
            المختبر التفاعلي (Playground)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'setup'}
            className="kayan-goey-mode-tab"
            data-active={section === 'setup'}
            onClick={() => setSection('setup')}
          >
            التثبيت والإعداد والضبط
          </button>
        </div>
        {section === 'playground' && (
          <KayanButton size="sm" variant="outline" onClick={() => gooeyToast.dismiss()}>
            إغلاق الكل
          </KayanButton>
        )}
      </div>

      {section === 'setup' ? (
        <SetupDocsPanel />
      ) : (
        <>
          <div className="kayan-goey-chips" role="group" aria-label="أمثلة وقوالب الإشعارات">
            {rowExamples.map((ex) => (
              <button
                key={ex.id}
                type="button"
                className="kayan-goey-chip"
                data-active={example === ex.id}
                onClick={() => play(ex)}
              >
                {ex.dot && <span className="kayan-goey-chip-dot" />}
                {ex.label}
              </button>
            ))}
            <button
              type="button"
              className="kayan-goey-chip kayan-goey-chip--ghost"
              aria-expanded={showMore}
              onClick={() => setShowMore((v) => !v)}
            >
              {showMore ? 'عرض أقل' : `المزيد من الأمثلة (${moreExamples.length})`}
            </button>
          </div>

          {showMore && (
            <div className="kayan-goey-chips kayan-goey-chips--more" role="group" aria-label="أمثلة إضافية">
              {moreExamples.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  className="kayan-goey-chip kayan-goey-chip--small"
                  data-active={example === ex.id}
                  onClick={() => play(ex)}
                >
                  {ex.dot && <span className="kayan-goey-chip-dot" />}
                  {ex.label}
                </button>
              ))}
            </div>
          )}

          <div className="kayan-goey-workbench">
            <div className="kayan-goey-controls">
              <div className="kayan-goey-tabs" role="tablist" aria-label="خيارات الضبط">
                {(
                  [
                    ['look', 'المظهر'],
                    ['motion', 'الحركة'],
                    ['behavior', 'السلوك'],
                  ] as const
                ).map(([t, label]) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={tab === t}
                    className="kayan-goey-tab"
                    data-active={tab === t}
                    onClick={() => setTab(t)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {tab === 'look' && (
                <div className="kayan-goey-panel" role="tabpanel">
                  <div className="kayan-goey-group">
                    <span className="kayan-goey-heading">النوع (Type)</span>
                    <div
                      className="kayan-goey-type-chips gooey-wrapper"
                      data-theme={theme}
                      data-gooey-elevated={b.elevated || undefined}
                      role="radiogroup"
                      aria-label="النوع"
                    >
                      {TYPES.map(({ type, label, Icon, color }) => (
                        <button
                          key={type}
                          type="button"
                          role="radio"
                          aria-checked={b.type === type}
                          className="kayan-goey-type-chip"
                          data-active={b.type === type}
                          onClick={() => set('type', type)}
                        >
                          <span className={`gooey-iconWrapper ${color}`}>
                            <Icon size={16} />
                          </span>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="kayan-goey-group">
                    <label className="kayan-goey-heading" htmlFor="kayan-goey-title">
                      العنوان (Title)
                    </label>
                    <input
                      id="kayan-goey-title"
                      className="kayan-goey-input"
                      value={b.title}
                      onChange={(e) => set('title', e.target.value)}
                      placeholder="عنوان الإشعار..."
                    />
                  </div>

                  <Row label="الوصف (Description)">
                    <Toggle label="الوصف" on={b.hasDesc} onChange={(v) => set('hasDesc', v)} />
                  </Row>
                  {b.hasDesc && (
                    <textarea
                      className="kayan-goey-input kayan-goey-input--area"
                      aria-label="نص الوصف"
                      value={b.desc}
                      onChange={(e) => set('desc', e.target.value)}
                      placeholder="نص الوصف..."
                    />
                  )}

                  <Row label="زر إجراء (Action)">
                    <Toggle label="زر إجراء" on={b.hasAction} onChange={(v) => set('hasAction', v)} />
                  </Row>
                  {b.hasAction && (
                    <input
                      className="kayan-goey-input"
                      aria-label="نص زر الإجراء"
                      value={b.actionLabel}
                      onChange={(e) => set('actionLabel', e.target.value)}
                      placeholder="نص الزر..."
                    />
                  )}

                  <Row label="نمط بارز (Elevated)">
                    <Toggle label="نمط بارز" on={b.elevated} onChange={(v) => set('elevated', v)} />
                  </Row>

                  <Row label="اللون والإطار (Fill & Border)">
                    <div className="kayan-goey-swatches">
                      <label
                        className="kayan-goey-swatch"
                        title="لون التعبئة"
                        style={{ background: b.fillColor ?? defaultFill }}
                      >
                        <input
                          type="color"
                          aria-label="لون التعبئة"
                          value={b.fillColor ?? defaultFill}
                          onChange={(e) => set('fillColor', e.target.value)}
                        />
                      </label>
                      <button
                        type="button"
                        className="kayan-goey-swatch"
                        aria-pressed={b.hasBorder}
                        aria-label="الإطار"
                        title="تفعيل الإطار"
                        style={
                          b.hasBorder
                            ? {
                                borderColor: b.borderColor,
                                borderWidth: Math.max(1.5, b.borderWidth),
                                borderStyle: 'solid',
                              }
                            : undefined
                        }
                        onClick={() => set('hasBorder', !b.hasBorder)}
                      />
                    </div>
                  </Row>

                  {(b.fillColor || b.hasBorder) && (
                    <div className="kayan-goey-sub-controls">
                      {b.fillColor && (
                        <div className="kayan-goey-row">
                          <span className="kayan-goey-label">Fill: {b.fillColor}</span>
                          <button
                            type="button"
                            className="kayan-goey-link-btn"
                            onClick={() => set('fillColor', null)}
                          >
                            إعادة ضبط
                          </button>
                        </div>
                      )}
                      {b.hasBorder && (
                        <>
                          <div className="kayan-goey-row">
                            <span className="kayan-goey-label">لون الإطار</span>
                            <div className="kayan-goey-swatches">
                              <input
                                type="color"
                                aria-label="لون الإطار"
                                value={b.borderColor}
                                onChange={(e) => set('borderColor', e.target.value)}
                              />
                              <input
                                className="kayan-goey-input kayan-goey-input--hex"
                                aria-label="قيمة hex للون الإطار"
                                value={b.borderColor}
                                onChange={(e) => set('borderColor', e.target.value)}
                              />
                            </div>
                          </div>
                          <Slider
                            id="kayan-goey-bw"
                            label="سُمك الإطار"
                            value={b.borderWidth}
                            display={`${b.borderWidth}px`}
                            min={0.5}
                            max={4}
                            step={0.5}
                            onChange={(v) => set('borderWidth', v)}
                          />
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}

              {tab === 'motion' && (
                <div className="kayan-goey-panel" role="tabpanel">
                  <div className="kayan-goey-group">
                    <span className="kayan-goey-heading">قوالب الحركة (Animation Presets)</span>
                    <div className="kayan-goey-presets">
                      {PRESETS.map((p) => (
                        <button
                          key={p}
                          type="button"
                          className="kayan-goey-preset"
                          aria-pressed={b.preset === p}
                          data-active={b.preset === p}
                          onClick={() => {
                            if (b.preset === p) set('preset', null);
                            else {
                              const cfg = animationPresets[p];
                              setB((prev) => ({
                                ...prev,
                                preset: p,
                                spring: cfg.spring,
                                bounce: cfg.bounce,
                              }));
                            }
                          }}
                        >
                          <span className="kayan-goey-preset-name">
                            {p[0].toUpperCase() + p.slice(1)}
                          </span>
                          <span className="kayan-goey-preset-meta">
                            bounce {animationPresets[p].bounce}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Row label="فيزياء النابض (Spring)">
                    <Toggle
                      label="النابض"
                      on={b.spring}
                      onChange={(v) => setB((prev) => ({ ...prev, spring: v, preset: null }))}
                    />
                  </Row>

                  <Slider
                    id="kayan-goey-bounce"
                    label="الارتداد (Bounce)"
                    value={b.bounce}
                    display={b.spring ? b.bounce.toFixed(2) : 'off'}
                    min={0.05}
                    max={0.8}
                    step={0.05}
                    disabled={!b.spring}
                    onChange={(v) => setB((prev) => ({ ...prev, bounce: v, preset: null }))}
                  />

                  <Slider
                    id="kayan-goey-duration"
                    label="مدة العرض (Display duration)"
                    value={b.displayDuration}
                    display={`${(b.displayDuration / 1000).toFixed(1)}s`}
                    min={1000}
                    max={20000}
                    step={500}
                    onChange={(v) => set('displayDuration', v)}
                  />

                  <div className="kayan-goey-timeline" aria-hidden="true">
                    <span className="kayan-goey-heading">الخط الزمني (Timeline)</span>
                    <div className="kayan-goey-timeline-bar">
                      <span style={{ flexBasis: '12%' }} className="kayan-goey-tl-expand" />
                      <span style={{ flexGrow: 1 }} className="kayan-goey-tl-display" />
                      <span style={{ flexBasis: '18%' }} className="kayan-goey-tl-collapse" />
                    </div>
                    <div className="kayan-goey-timeline-labels">
                      <span>توسّع</span>
                      <span>عرض {(b.displayDuration / 1000).toFixed(1)}s</span>
                      <span>انطواء</span>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'behavior' && (
                <div className="kayan-goey-panel" role="tabpanel">
                  <div className="kayan-goey-group">
                    <span className="kayan-goey-heading">الموضع (Position)</span>
                    <div className="kayan-goey-pos-grid" role="radiogroup" aria-label="الموضع">
                      {POSITIONS.map((p) => (
                        <button
                          key={p}
                          type="button"
                          role="radio"
                          aria-checked={b.position === p}
                          aria-label={p}
                          title={p}
                          className={`kayan-goey-pos kayan-goey-pos--${p}`}
                          data-active={b.position === p}
                          onClick={() => set('position', p)}
                        >
                          <span className="kayan-goey-pos-bar" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <Row label="شريط التقدم (Progress)">
                    <Toggle
                      label="شريط التقدم"
                      on={b.showProgress}
                      onChange={(v) => set('showProgress', v)}
                    />
                  </Row>

                  <Row label="الطابع الزمني (Timestamp)">
                    <Toggle
                      label="الطابع الزمني"
                      on={b.showTimestamp}
                      onChange={(v) => set('showTimestamp', v)}
                    />
                  </Row>

                  <Row label="زر الإغلاق (Close button)">
                    <Segmented
                      label="زر الإغلاق"
                      value={b.closeButton === false ? 'off' : b.closeButton}
                      onChange={(v) => set('closeButton', v === 'off' ? false : v)}
                      options={[
                        { value: 'off', label: 'إيقاف' },
                        { value: 'top-left', label: 'يسار' },
                        { value: 'top-right', label: 'يمين' },
                      ]}
                    />
                  </Row>

                  <Row label="إغلاق بـ Esc">
                    <Toggle
                      label="إغلاق بـ Esc"
                      on={b.closeOnEscape}
                      onChange={(v) => set('closeOnEscape', v)}
                    />
                  </Row>

                  <Row label="سحب للإغلاق (Swipe)">
                    <Toggle
                      label="سحب للإغلاق"
                      on={b.swipeToDismiss}
                      onChange={(v) => set('swipeToDismiss', v)}
                    />
                  </Row>

                  <Row label="الصوت (Sound)">
                    <Segmented
                      label="الصوت"
                      value={b.sound}
                      onChange={(v) => set('sound', v)}
                      options={[
                        { value: 'off', label: 'صامت' },
                        { value: 'tones', label: 'نغمات' },
                        { value: 'file', label: 'ملف' },
                      ]}
                    />
                  </Row>

                  <Row label="الطابور (Queue)">
                    <div className="kayan-goey-queue">
                      <select
                        className="kayan-goey-select"
                        aria-label="الحد الأقصى للطابور"
                        value={Number.isFinite(b.maxQueue) ? String(b.maxQueue) : 'inf'}
                        onChange={(e) =>
                          set('maxQueue', e.target.value === 'inf' ? Infinity : Number(e.target.value))
                        }
                      >
                        <option value="inf">max ∞</option>
                        <option value="1">max 1</option>
                        <option value="3">max 3</option>
                        <option value="5">max 5</option>
                      </select>
                      <select
                        className="kayan-goey-select"
                        aria-label="استراتيجية الفائض"
                        value={b.queueOverflow}
                        onChange={(e) =>
                          set('queueOverflow', e.target.value as Builder['queueOverflow'])
                        }
                      >
                        <option value="drop-oldest">drop oldest</option>
                        <option value="drop-newest">drop newest</option>
                      </select>
                    </div>
                  </Row>

                  <Row label="الاتجاه (Direction)">
                    <Segmented
                      label="الاتجاه"
                      value={b.dir}
                      onChange={(v) => set('dir', v)}
                      options={[
                        { value: 'rtl', label: 'RTL' },
                        { value: 'ltr', label: 'LTR' },
                      ]}
                    />
                  </Row>
                </div>
              )}
            </div>

            <div className="kayan-goey-preview-col">
              <div className="kayan-goey-stage-box">
                <div className="kayan-goey-chrome">
                  <span className="kayan-goey-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="kayan-goey-url">kayan-ui / goey-toast</span>
                  <div className="kayan-goey-chrome-actions">
                    {view === 'code' && (
                      <button type="button" className="kayan-goey-mini-btn" onClick={copyCode}>
                        {copied ? 'تم النسخ' : 'نسخ'}
                      </button>
                    )}
                    <button
                      type="button"
                      className="kayan-goey-mini-btn"
                      aria-pressed={view === 'code'}
                      onClick={() => setView((v) => (v === 'preview' ? 'code' : 'preview'))}
                    >
                      {view === 'code' ? 'معاينة' : 'الكود'}
                    </button>
                  </div>
                </div>

                <div className="kayan-goey-mini-page">
                  <p className="kayan-goey-mini-hint">
                    {toastTarget === 'page'
                      ? 'وضع الصفحة: الإشعارات تظهر في زاوية الشاشة مباشرة'
                      : 'اختر مثالاً أو قالباً من الأعلى أو اضغط «إطلاق الإشعار»'}
                  </p>
                  {toastTarget === 'preview' && (
                    <GooeyToaster key="kayan-goey-preview-toaster" {...toasterProps(b, theme)} />
                  )}
                </div>

                {view === 'code' && (
                  <div className="kayan-goey-mini-code">
                    <pre>
                      <code>{code}</code>
                    </pre>
                  </div>
                )}
              </div>

              <div className="kayan-goey-preview-bar">
                <Segmented
                  label="مكان عرض الإشعارات"
                  value={toastTarget}
                  onChange={setToastTarget}
                  options={[
                    { value: 'preview', label: 'داخل المعاينة' },
                    { value: 'page', label: 'على الصفحة' },
                  ]}
                />
                <KayanButton size="sm" variant="primary" onClick={() => fireBuilderToast(b)}>
                  إطلاق الإشعار
                </KayanButton>
              </div>
            </div>
          </div>

          {toastTarget === 'page' && (
            <GooeyToaster key="kayan-goey-page-toaster" {...toasterProps(b, theme)} />
          )}
        </>
      )}
    </div>
  );
}

export default function GoeyToastPreview({
  mode,
  replayKey = 0,
}: {
  mode: 'card' | 'lab';
  replayKey?: number;
}) {
  return mode === 'lab' ? (
    <LabPreview replayKey={replayKey} />
  ) : (
    <CardPreview replayKey={replayKey} />
  );
}

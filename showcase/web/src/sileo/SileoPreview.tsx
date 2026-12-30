import { useEffect, useId, useRef, useState } from 'react';
import { KayanButton } from '@kayan-ui/web';
import { Toaster, sileo, type SileoPosition, type SileoState } from '@kayan-ui/web/sileo';
import { Sileo } from '../../../../packages/web/src/sileo/sileo';
import { SILEO_POSITIONS } from '../../../../packages/web/src/sileo/types';
import { ArrowUp, FileUp, Plane, Rocket } from 'lucide-react';
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'motion/react';
import './sileoPreview.css';

type PlaygroundAction = 'success' | 'error' | 'warning' | 'info' | 'action' | 'icon' | 'promise';

const states: Record<SileoState, { title: string; description: string; label: string }> = {
  success: { title: 'تم الحفظ بنجاح', description: 'تم حفظ التغييرات ومزامنة البيانات.', label: 'نجاح' },
  error: { title: 'تعذّر إكمال العملية', description: 'نواجه مشكلة في حفظ التغييرات. حاول مرة أخرى بعد قليل.', label: 'خطأ' },
  warning: { title: 'مساحة التخزين أوشكت على الامتلاء', description: 'استخدمت 95٪ من المساحة المتاحة. حدّث خطتك للمتابعة.', label: 'تحذير' },
  info: { title: 'تحديث جديد متاح', description: 'الإصدار 2.0 جاهز. حدّث التطبيق للاستفادة من أحدث الميزات.', label: 'معلومات' },
  action: { title: 'تم رفع الملف', description: 'تم رفع ملفك. هل تريد مشاركته مع فريقك؟', label: 'إجراء' },
  loading: { title: 'جارٍ تنفيذ العملية', description: '', label: 'تحميل' },
};

const positionLabels: Record<SileoPosition, string> = {
  'top-left': 'أعلى اليسار', 'top-center': 'أعلى الوسط', 'top-right': 'أعلى اليمين',
  'bottom-left': 'أسفل اليسار', 'bottom-center': 'أسفل الوسط', 'bottom-right': 'أسفل اليمين',
};

function useGalleryTheme() {
  const read = () => document.documentElement.getAttribute('data-kayan-mode') === 'dark' ? 'dark' as const : 'light' as const;
  const [theme, setTheme] = useState(read);
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-kayan-mode'] });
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

function CardPreview({ replayKey }: { replayKey: number }) {
  const id = useId().replace(/[^\w-]/g, '');
  const theme = useGalleryTheme();
  const { ref, scale } = useScale();
  const [state, setState] = useState<SileoState>('success');
  const [revision, setRevision] = useState(0);
  return (
    <div className="kayan-sileo-preview" ref={ref}>
      <div className="kayan-sileo-card-stage">
        <div className="kayan-sileo-card-toast" style={{ zoom: scale }} data-sileo-viewport="" data-position="top-center" data-theme={theme}>
          <Sileo key={replayKey} id={`kayan-card-${id}`} state={state} title={states[state].title}
            description={states[state].description} position="center" fill={theme === 'dark' ? '#f2f2f2' : '#1a1a1a'}
            autoExpandDelayMs={150} refreshKey={String(revision)}
            button={state === 'action' ? { title: 'مشاركة', onClick: () => { setState('success'); setRevision(n => n + 1); } } : undefined} />
        </div>
      </div>
      <div className="kayan-sileo-actions">
        {(Object.keys(states) as SileoState[]).map(value => <KayanButton key={value} size="sm" variant={value === state ? 'primary' : 'outline'}
          onClick={() => { setState(value); setRevision(n => n + 1); }}>{states[value].label}</KayanButton>)}
      </div>
    </div>
  );
}

const FLIGHT_WAVE = { w: 300, h: 76 } as const;
const FLIGHT_FLOOR = 75;
const FLIGHT_SWING = 48;
const flightRiseAt = (p: number) => (1 - Math.cos(2 * Math.PI * p)) / 2;
const flightYAt = (p: number) => FLIGHT_FLOOR - FLIGHT_SWING * flightRiseAt(p);
const flightXAt = (s: number) => Math.min(Math.max(s, 0), 1) * FLIGHT_WAVE.w;
const FLIGHT_SAMPLES = 160;
const flightCurve = (() => {
  const steps: { x: number; y: number; at: number }[] = [];
  let run = 0;
  let last = { x: flightXAt(0), y: flightYAt(0) };
  steps.push({ ...last, at: 0 });
  for (let i = 1; i <= FLIGHT_SAMPLES; i++) {
    const p = i / FLIGHT_SAMPLES;
    const next = { x: flightXAt(p), y: flightYAt(p) };
    run += Math.hypot(next.x - last.x, next.y - last.y);
    steps.push({ ...next, at: run });
    last = next;
  }
  return { steps, span: run };
})();
const flightWavePath = flightCurve.steps.map((step, i) => `${i === 0 ? 'M' : 'L'} ${step.x.toFixed(2)} ${step.y.toFixed(2)}`).join(' ');
const flightAreaPath = `${flightWavePath} L ${FLIGHT_WAVE.w} ${FLIGHT_FLOOR} L 0 ${FLIGHT_FLOOR} Z`;
function flightSeatAt(value: number) {
  const p = Math.min(Math.max(value, 0), 1);
  const i = p * FLIGHT_SAMPLES;
  const lo = Math.min(Math.floor(i), FLIGHT_SAMPLES - 1);
  const k = i - lo;
  const a = flightCurve.steps[lo];
  const b = flightCurve.steps[lo + 1];
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, at: a.at + (b.at - a.at) * k };
}

function FlightChart() {
  const reduce = useReducedMotion();
  const marker = useRef<SVGGElement>(null);
  const drop = useRef<SVGLineElement>(null);
  const along = useMotionValue(0);
  const edge = useTransform(along, flightXAt);
  const trail = useTransform(along, value => 1 - flightSeatAt(value).at / flightCurve.span);
  useMotionValueEvent(along, 'change', value => {
    const seat = flightSeatAt(value);
    marker.current?.setAttribute('transform', `translate(${seat.x.toFixed(2)} ${seat.y.toFixed(2)})`);
    drop.current?.setAttribute('y2', (FLIGHT_FLOOR - seat.y).toFixed(2));
  });
  useEffect(() => {
    if (reduce) { along.set(.35); return; }
    const animation = animate(along, .35, { duration: 1.1, ease: 'easeOut' });
    return () => animation.stop();
  }, [reduce, along]);
  const parked = `translate(${flightCurve.steps[0].x.toFixed(2)} ${flightCurve.steps[0].y.toFixed(2)})`;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${FLIGHT_WAVE.w} ${FLIGHT_WAVE.h}`} fill="none" className="kayan-sileo-route__map">
      <defs>
        <clipPath id="kayan-sileo-flight-clip"><motion.rect x={0} y={0} height={FLIGHT_WAVE.h} style={{ width: edge }} /></clipPath>
        <linearGradient id="kayan-sileo-flight-ink" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" stopOpacity={.3} /><stop offset="100%" stopColor="#22c55e" stopOpacity={.03} />
        </linearGradient>
      </defs>
      <path d={flightAreaPath} clipPath="url(#kayan-sileo-flight-clip)" fill="url(#kayan-sileo-flight-ink)" />
      <path d={flightWavePath} strokeWidth={2} strokeLinecap="round" strokeDasharray="3.5 6.5" stroke="#22c55e" strokeOpacity={.5} />
      <motion.path d={flightWavePath} pathLength={1} strokeWidth={2} strokeLinecap="round" strokeDasharray="1 1" style={{ strokeDashoffset: trail }} stroke="#22c55e" />
      <g ref={marker} transform={parked}>
        <line ref={drop} x1={0} x2={0} y1={0} y2={0} strokeWidth={1} stroke="#22c55e" strokeOpacity={.35} />
        <circle r={5.4} className="kayan-sileo-route__marker-halo" /><circle r={3.2} fill="#22c55e" />
      </g>
    </svg>
  );
}

function FlightToast() {
  return (
    <div className="kayan-sileo-flight">
      <div className="kayan-sileo-flight__top">
        <span className="kayan-sileo-airline"><Plane size={17} strokeWidth={2.2} /> UNITED</span>
        <span className="kayan-sileo-flight__number">UA13A</span>
      </div>
      <div className="kayan-sileo-route">
        <strong>DEL</strong>
        <FlightChart />
        <strong>SFO</strong>
      </div>
      <div className="kayan-sileo-flight__bottom">
        <div><b>في الموعد</b><span><i>PNR</i> EC2QW4</span></div>
        <span className="kayan-sileo-seat"><Plane size={15} /> 32K</span>
      </div>
    </div>
  );
}

function LabPreview({ replayKey }: { replayKey: number }) {
  const theme = useGalleryTheme();
  const { ref, scale } = useScale();
  const [position, setPosition] = useState<SileoPosition>('top-right');

  useEffect(() => {
    sileo.clear();
    return () => sileo.clear();
  }, [replayKey]);

  const fire = (type: PlaygroundAction) => {
    if (type === 'success') {
      sileo.success({ title: 'تم الحفظ بنجاح', description: 'تم حفظ التغييرات بنجاح في قاعدة البيانات. حدّث الصفحة لرؤية التغييرات.', position });
      return;
    }
    if (type === 'error') {
      sileo.error({ title: 'حدث خطأ ما', description: 'نواجه مشكلة في حفظ التغييرات على الخادم. حاول مرة أخرى بعد قليل.', position });
      return;
    }
    if (type === 'warning') {
      sileo.warning({ title: 'مساحة التخزين أوشكت على الامتلاء', description: 'استخدمت 95٪ من المساحة المتاحة. حدّث خطتك للمتابعة.', position });
      return;
    }
    if (type === 'info') {
      sileo.action({ icon: <ArrowUp size={14} />, title: 'تحديث جديد متاح', description: 'الإصدار 2.0 جاهز. حدّث التطبيق للاستفادة من أحدث الميزات.', position });
      return;
    }
    if (type === 'action') {
      sileo.action({
        title: 'تم رفع الملف', icon: <FileUp size={14} />, description: 'تم رفع ملفك. هل تريد مشاركته مع فريقك؟', position,
        button: { title: 'شارك الآن', onClick: () => sileo.success({ title: 'تم نسخ الرابط', position }) },
      });
      return;
    }
    if (type === 'icon') {
      sileo.success({ title: 'بدأ النشر', icon: <Rocket size={14} />, description: 'يجري نشر تطبيقك على بيئة الإنتاج.', position });
      return;
    }
    sileo.promise(new Promise<void>(resolve => window.setTimeout(resolve, 2500)), {
      loading: { title: 'جارٍ حجز الرحلة' },
      success: {
        title: 'تم تأكيد الحجز', description: <FlightToast />,
        button: { title: 'عرض التفاصيل', onClick: () => sileo.success({ title: 'تم عرض التفاصيل', position }) },
      },
      error: { title: 'تعذّر إتمام الحجز' },
      position,
    });
  };

  const actions: { type: PlaygroundAction; label: string }[] = [
    { type: 'success', label: 'نجاح' }, { type: 'error', label: 'خطأ' }, { type: 'warning', label: 'تحذير' },
    { type: 'info', label: 'معلومات' }, { type: 'action', label: 'إجراء' }, { type: 'icon', label: 'أيقونة' }, { type: 'promise', label: 'وعد' },
  ];

  return (
    <div className="kayan-sileo-preview" ref={ref}>
      <div className="kayan-sileo-lab-stage" style={{ height: 268 * scale }}>
        <div className="kayan-sileo-lab-inner" style={{ zoom: scale }}>
          <Toaster position={position} theme={theme} offset={12} />
        </div>
        <div className="kayan-sileo-lab-hint">اختر الموضع ثم اضغط نوع الإشعار لعرضه مباشرة</div>
      </div>
      <div className="kayan-sileo-position-picker" aria-label="موضع الإشعارات">
        {SILEO_POSITIONS.map(pos => <KayanButton key={pos} size="sm" variant={position === pos ? 'primary' : 'outline'} aria-pressed={position === pos} onClick={() => setPosition(pos)}>{positionLabels[pos]}</KayanButton>)}
      </div>
      <div className="kayan-sileo-divider" />
      <div className="kayan-sileo-actions" aria-label="تجارب الإشعارات">
        {actions.map(action => <KayanButton key={action.type} size="sm" variant="outline" onClick={() => fire(action.type)}>{action.label}</KayanButton>)}
      </div>
    </div>
  );
}

export default function SileoPreview({ mode, replayKey = 0 }: { mode: 'card' | 'lab'; replayKey?: number }) {
  return mode === 'lab' ? <LabPreview replayKey={replayKey} /> : <CardPreview replayKey={replayKey} />;
}

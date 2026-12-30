import { useEffect, useId, useRef, useState } from 'react';
import { KayanButton } from '@kayan-ui/web';
import { Toaster, sileo, type SileoOptions, type SileoPosition, type SileoState } from '@kayan-ui/web/sileo';
import { Sileo } from '../../../../packages/web/src/sileo/sileo';
import { SILEO_POSITIONS } from '../../../../packages/web/src/sileo/types';
import { Rocket } from 'lucide-react';
import './sileoPreview.css';

const examples: Record<SileoState, { title: string; description: string; label: string }> = {
  success: { title: 'تم الحفظ بنجاح', description: 'تم حفظ التغييرات ومزامنة البيانات.', label: 'نجاح' },
  error: { title: 'تعذّر إكمال العملية', description: 'حاول مرة أخرى بعد التحقق من الاتصال.', label: 'خطأ' },
  warning: { title: 'مساحة التخزين أوشكت على الامتلاء', description: 'استخدمت 95٪ من المساحة المتاحة.', label: 'تحذير' },
  info: { title: 'تحديث جديد متاح', description: 'أصبح الإصدار الجديد جاهزًا للتثبيت.', label: 'معلومات' },
  action: { title: 'تم رفع الملف', description: 'يمكنك مشاركة الملف الآن.', label: 'إجراء' },
  loading: { title: 'جارٍ تنفيذ العملية', description: '', label: 'تحميل' },
};
const states = Object.keys(examples) as SileoState[];
const positionLabels = ['أعلى اليسار', 'أعلى الوسط', 'أعلى اليمين', 'أسفل اليسار', 'أسفل الوسط', 'أسفل اليمين'];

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
          <Sileo key={replayKey} id={`kayan-card-${id}`} state={state} title={examples[state].title}
            description={examples[state].description} position="center" fill={theme === 'dark' ? '#f2f2f2' : '#1a1a1a'}
            autoExpandDelayMs={150} refreshKey={String(revision)}
            button={state === 'action' ? { title: 'مشاركة', onClick: () => { setState('success'); setRevision(n => n + 1); } } : undefined} />
        </div>
      </div>
      <div className="kayan-sileo-actions">
        {states.map(value => <KayanButton key={value} size="sm" variant={value === state ? 'primary' : 'outline'}
          onClick={() => { setState(value); setRevision(n => n + 1); }}>{examples[value].label}</KayanButton>)}
      </div>
    </div>
  );
}

function LabPreview({ replayKey }: { replayKey: number }) {
  const theme = useGalleryTheme();
  const { ref, scale } = useScale();
  const [position, setPosition] = useState<SileoPosition>('top-center');
  const [duration, setDuration] = useState(6000);
  const [roundness, setRoundness] = useState(16);
  const [autopilot, setAutopilot] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopPromise = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => () => { sileo.clear(); stopPromise(); }, []);
  const base = (): SileoOptions => ({ position, duration: duration === 0 ? null : duration, roundness, autopilot });
  const fire = (state: SileoState) => {
    stopPromise();
    const opts = { ...base(), type: state, title: examples[state].title, description: examples[state].description };
    if (state === 'action') {
      sileo.action({ ...opts, button: { title: 'مشاركة الآن', onClick: () => sileo.success({ ...base(), title: 'تمت المشاركة' }) } });
    } else sileo.show(opts);
  };
  const promise = (result: 'success' | 'error' | 'action') => {
    stopPromise();
    const opts = base();
    const work = new Promise<void>((resolve, reject) => {
      timer.current = setTimeout(() => {
        timer.current = null;
        if (result === 'error') reject(new Error('demo'));
        else resolve();
      }, 2500);
    });
    sileo.promise(work, {
      position,
      loading: { ...opts, title: 'جارٍ المعالجة' },
      success: { ...opts, title: 'اكتملت العملية', description: examples.success.description },
      error: { ...opts, title: 'فشلت العملية', description: examples.error.description },
      ...(result === 'action' ? { action: { ...opts, title: 'الملف جاهز', button: { title: 'فتح', onClick: () => sileo.info({ ...opts, title: 'تم الفتح' }) } } } : {}),
    }).catch(() => {});
  };
  useEffect(() => { fire('success'); }, [replayKey]);
  return (
    <div className="kayan-sileo-preview" ref={ref}>
      <div className="kayan-sileo-lab-stage" style={{ height: 232 * scale }}>
        <div className="kayan-sileo-lab-inner" style={{ zoom: scale }}>
          <Toaster position={position} theme={theme} offset={0} />
        </div>
      </div>
      <div className="kayan-sileo-actions">
        {states.map(state => <KayanButton key={state} size="sm" variant="outline" onClick={() => fire(state)}>{examples[state].label}</KayanButton>)}
        <KayanButton size="sm" variant="outline" onClick={() => promise('success')}>وعد ناجح</KayanButton>
        <KayanButton size="sm" variant="outline" onClick={() => promise('error')}>وعد فاشل</KayanButton>
        <KayanButton size="sm" variant="outline" onClick={() => promise('action')}>وعد بإجراء</KayanButton>
        <KayanButton size="sm" variant="outline" onClick={() => { stopPromise(); sileo.success({ ...base(), title: 'بدأ النشر', icon: <Rocket size={14} />, description: <div><strong>محتوى مخصص</strong><p>يتم تجهيز الإصدار للإطلاق.</p></div> }); }}>أيقونة ومحتوى مخصص</KayanButton>
        <KayanButton size="sm" variant="ghost" onClick={() => { stopPromise(); sileo.dismiss('sileo-default'); }}>إخفاء</KayanButton>
        <KayanButton size="sm" variant="ghost" onClick={() => { stopPromise(); sileo.clear(); }}>مسح</KayanButton>
      </div>
      <div className="kayan-sileo-settings">
        <label>الموضع <select value={position} onChange={e => setPosition(e.target.value as SileoPosition)}>{SILEO_POSITIONS.map((pos, i) => <option key={pos} value={pos}>{positionLabels[i]}</option>)}</select></label>
        <label>المدة: {duration || 'دائمة'} <input type="range" min={0} max={12000} step={1000} value={duration} onChange={e => setDuration(Number(e.target.value))} /></label>
        <label>الاستدارة: {roundness} <input type="range" min={0} max={24} value={roundness} onChange={e => setRoundness(Number(e.target.value))} /></label>
        <label><input type="checkbox" checked={autopilot} onChange={e => setAutopilot(e.target.checked)} /> توسّع تلقائي</label>
      </div>
    </div>
  );
}

export default function SileoPreview({ mode, replayKey = 0 }: { mode: 'card' | 'lab'; replayKey?: number }) {
  return mode === 'lab' ? <LabPreview replayKey={replayKey} /> : <CardPreview replayKey={replayKey} />;
}

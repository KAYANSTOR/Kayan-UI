import React, { useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { Compass, Layers, Palette, Search, Sparkles, Terminal } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  MorphingDialog,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogDescription,
  MorphingDialogSubtitle,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from '../motionPrimitives/vendor/morphing-dialog';

interface DockItemSpec {
  id: string;
  labelAr: string;
  subtitleAr: string;
  summaryAr: string;
  specsAr: string;
  icon: React.ReactNode;
}

const DOCK_ITEMS: DockItemSpec[] = [
  {
    id: 'explore',
    labelAr: 'استكشاف',
    subtitleAr: 'مكتبة كيان التفاعلية',
    summaryAr: 'استعراض سريع للمكوّنات والحركات الفيزيائية مع بحث عربي فوري وتبديل سلس بين الأوضاع.',
    specsAr: 'RTL أصيل · 60fps · انتقال مشترك',
    icon: <Compass size={18} aria-hidden="true" />,
  },
  {
    id: 'tokens',
    labelAr: 'الألوان',
    subtitleAr: 'توكنز الهوية الموحّدة',
    summaryAr: 'متغيرات لونية دلالية تتكيّف تلقائيًا بين الوضعين الفاتح والداكن دون كسر التباين.',
    specsAr: 'WCAG AA · Light & Dark · CSS Variables',
    icon: <Palette size={18} aria-hidden="true" />,
  },
  {
    id: 'layers',
    labelAr: 'الطبقات',
    subtitleAr: 'حوار متحوّل عبر layoutId',
    summaryAr: 'توسّع سلس من البطاقة المصغّرة إلى النافذة الكاملة مع حصر التركيز واستعادته عند الإغلاق بـ Escape.',
    specsAr: 'MorphingDialog (MIT) · Focus Trap · Portal',
    icon: <Layers size={18} aria-hidden="true" />,
  },
  {
    id: 'motion',
    labelAr: 'الفيزياء',
    subtitleAr: 'مغناطيسية النابض الحيّ',
    summaryAr: 'تكبير تدريجي يعتمد على مسافة المؤشر الفعلية عن مركز كل أيقونة بنابض متوازن قابل للتخصيص.',
    specsAr: 'useSpring · useTransform · Reduced Motion',
    icon: <Sparkles size={18} aria-hidden="true" />,
  },
  {
    id: 'code',
    labelAr: 'الشيفرة',
    subtitleAr: 'نسخ فوري بنقرة واحدة',
    summaryAr: 'مقاطع TypeScript وReact متوافقة مع بنية المشروع مع توثيق صريح لمصدر الاستلهام والترخيص.',
    specsAr: 'React 18 · TypeScript · MIT Attribution',
    icon: <Terminal size={18} aria-hidden="true" />,
  },
];

interface MagneticDockItemProps {
  item: DockItemSpec;
  active: boolean;
  mouseX: MotionValue<number>;
  distancePx: number;
  magnification: number;
  isReduced: boolean;
  onSelect: () => void;
}

function MagneticDockItem({
  item,
  active,
  mouseX,
  distancePx,
  magnification,
  isReduced,
  onSelect,
}: MagneticDockItemProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (val) => {
    if (isReduced || !Number.isFinite(val)) return distancePx + 1;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return distancePx + 1;
    return val - (rect.left + rect.width / 2);
  });

  const scaleTransform = useTransform(
    distance,
    [-distancePx, 0, distancePx],
    [1, isReduced ? 1 : magnification, 1],
  );

  const scale = useSpring(scaleTransform, {
    mass: 0.14,
    stiffness: 240,
    damping: 16,
  });

  return (
    <motion.button
      ref={btnRef}
      type="button"
      className={`m3-dock__item${active ? ' is-active' : ''}`}
      style={{ scale }}
      onClick={onSelect}
      aria-label={item.labelAr}
      aria-pressed={active}
      title={item.labelAr}
      data-testid={`m3-dock-item-${item.id}`}
    >
      <span className="m3-dock__tooltip" aria-hidden="true">
        {item.labelAr}
      </span>
      <span className="m3-dock__icon">{item.icon}</span>
      {active && <span className="m3-dock__active-mark" aria-hidden="true" />}
    </motion.button>
  );
}

interface MagneticDockDialogProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function MagneticDockDialog({ mode = 'card', lab, demo }: MagneticDockDialogProps) {
  const systemReduced = useReducedMotion();
  const isReduced = Boolean(systemReduced || demo?.reducedMotion);
  const mouseX = useMotionValue<number>(Infinity);

  const magnification = Math.max(1.15, Math.min(1.85, Number(lab?.magnification ?? 1.52)));
  const distancePx = Math.max(80, Math.min(200, Number(lab?.distancePx ?? 130)));
  const springPreset = String(lab?.springPreset ?? 'responsive') as
    | 'responsive'
    | 'bouncy'
    | 'calm';

  const [activeId, setActiveId] = useState<string>('layers');
  const activeItem = DOCK_ITEMS.find((item) => item.id === activeId) ?? DOCK_ITEMS[0];

  const dialogTransition = useMemo(() => {
    if (isReduced) return { duration: 0 };
    if (springPreset === 'bouncy') return { type: 'spring' as const, bounce: 0.2, duration: 0.42 };
    if (springPreset === 'calm') return { type: 'spring' as const, bounce: 0.03, duration: 0.36 };
    return { type: 'spring' as const, bounce: 0.06, duration: 0.26 };
  }, [isReduced, springPreset]);

  return (
    <div
      className={`m3-widget m3-dock-stage${mode === 'card' ? ' is-card' : ' is-lab'}`}
      dir="rtl"
      data-testid="motion3-dock-dialog-root"
    >
      {/* Shared-Element Morphing Dialog Card driven by active Dock selection */}
      <MorphingDialog transition={dialogTransition}>
        <MorphingDialogTrigger
          style={{ borderRadius: '14px' }}
          className="m3-morph-trigger"
        >
          <div className="m3-morph-trigger__row" data-testid="m3-morph-trigger-card">
            <span className="m3-morph-trigger__badge" aria-hidden="true">
              {activeItem.icon}
            </span>
            <div className="m3-morph-trigger__copy">
              <MorphingDialogTitle className="m3-morph-title">
                {activeItem.labelAr} — {activeItem.subtitleAr}
              </MorphingDialogTitle>
              <MorphingDialogSubtitle className="m3-morph-sub">
                اضغط لتوسيع البطاقة إلى نافذة تفصيلية بانتقال مشترك
              </MorphingDialogSubtitle>
            </div>
            <span className="m3-morph-trigger__cue" aria-hidden="true">
              <Search size={14} />
            </span>
          </div>
        </MorphingDialogTrigger>

        <MorphingDialogContainer>
          <MorphingDialogContent
            style={{ borderRadius: '20px' }}
            className="m3-morph-dialog-content"
          >
            <div className="m3-morph-dialog__inner" dir="rtl" data-testid="m3-morph-dialog-panel">
              <div className="m3-morph-dialog__head">
                <span className="m3-morph-trigger__badge m3-morph-trigger__badge--lg" aria-hidden="true">
                  {activeItem.icon}
                </span>
                <div>
                  <MorphingDialogTitle className="m3-morph-title m3-morph-title--lg">
                    {activeItem.labelAr} — {activeItem.subtitleAr}
                  </MorphingDialogTitle>
                  <MorphingDialogSubtitle className="m3-morph-sub">
                    {activeItem.specsAr}
                  </MorphingDialogSubtitle>
                </div>
              </div>

              <MorphingDialogDescription
                disableLayoutAnimation
                variants={{
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: 10 },
                }}
              >
                <p className="m3-morph-dialog__body">{activeItem.summaryAr}</p>
                <p className="m3-morph-dialog__hint">
                  اضغط مفتاح Escape أو زر الإغلاق للرجوع فورًا مع استعادة التركيز للبطاقة الأصلية.
                </p>
              </MorphingDialogDescription>

              <MorphingDialogClose className="m3-morph-dialog__close" />
            </div>
          </MorphingDialogContent>
        </MorphingDialogContainer>
      </MorphingDialog>

      {/* Physics-Driven Magnetic Dock */}
      <div
        className="m3-dock"
        role="toolbar"
        aria-label="شريط الأيقونات المغناطيسي"
        onMouseMove={(e) => {
          if (!isReduced) mouseX.set(e.clientX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        data-testid="m3-magnetic-dock"
      >
        {DOCK_ITEMS.map((item) => (
          <MagneticDockItem
            key={item.id}
            item={item}
            active={item.id === activeId}
            mouseX={mouseX}
            distancePx={distancePx}
            magnification={magnification}
            isReduced={isReduced}
            onSelect={() => setActiveId(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

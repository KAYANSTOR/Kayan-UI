import type { Mood } from '../../../../packages/web/src/components/fluid/pet/Pet';

export type AgentVisualState = 'idle' | 'working' | 'waiting' | 'completed' | 'error';

export interface AgentStateDescriptor {
  id: AgentVisualState;
  labelAr: string;
  shortCueAr: string;
  symbol: string;
  petMood: Mood;
  announcementAr: string;
  accentHex: string;
  descriptionAr: string;
}

export const AGENT_STATE_LIST: AgentStateDescriptor[] = [
  {
    id: 'idle',
    labelAr: 'خامل / جاهز',
    shortCueAr: 'جاهز للاستلام',
    symbol: '○',
    petMood: 'idle',
    announcementAr: 'حالة الوكيل: خامل وجاهز لاستلام مهمة تجريبية جديدة.',
    accentHex: '#64748b',
    descriptionAr: 'في وضع الاستعداد دون نشاط جارٍ، مع مظهر هادئ متوافق مع تقليل الحركة.',
  },
  {
    id: 'working',
    labelAr: 'قيد التنفيذ',
    shortCueAr: 'يعمل الآن',
    symbol: '◐',
    petMood: 'curious',
    announcementAr: 'حالة الوكيل: قيد تنفيذ المهمة التجريبية الحالية.',
    accentHex: '#0284c7',
    descriptionAr: 'يعرض إشارة نشاط غير معتمدة على اللون وحده مع تقدم محاكى محليًا.',
  },
  {
    id: 'waiting',
    labelAr: 'بانتظار مراجعة',
    shortCueAr: 'ينتظر قرارًا',
    symbol: '◷',
    petMood: 'sleepy',
    announcementAr: 'حالة الوكيل: متوقف مؤقتًا وبانتظار مراجعة المستخدم.',
    accentHex: '#d97706',
    descriptionAr: 'متوقف عند نقطة قرار واضحة بانتظار موافقة أو إدخال بشري.',
  },
  {
    id: 'completed',
    labelAr: 'مكتمل',
    shortCueAr: 'تم بنجاح',
    symbol: '✓',
    petMood: 'happy',
    announcementAr: 'حالة الوكيل: اكتملت المهمة التجريبية بنجاح.',
    accentHex: '#059669',
    descriptionAr: 'يؤكد إتمام المهمة بعلامة نجاح واضحة وتعبير مبهج وملخص موجز.',
  },
  {
    id: 'error',
    labelAr: 'تعذّر التنفيذ',
    shortCueAr: 'يحتاج إعادة محاولة',
    symbol: '!',
    petMood: 'surprised',
    announcementAr: 'حالة الوكيل: تعذّر إكمال المهمة التجريبية ويمكن إعادة المحاولة.',
    accentHex: '#dc2626',
    descriptionAr: 'يعرض رسالة خطأ مفهومة مع زر إعادة محاولة فوري دون إخفاء السياق.',
  },
];

export const AGENT_STATE_MAP: Record<AgentVisualState, AgentStateDescriptor> =
  AGENT_STATE_LIST.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<AgentVisualState, AgentStateDescriptor>,
  );

export type AgentAvatarKind = 'pet' | 'mascot-sprout' | 'mascot-cup' | 'mascot-spark';

export interface SampleOfficeAgent {
  id: string;
  nameAr: string;
  roleAr: string;
  deskLabelAr: string;
  taskTitleAr: string;
  state: AgentVisualState;
  color: string;
  avatarKind: AgentAvatarKind;
  /** Normalized position inside the single shared office (percentage X/Y) */
  officeSpot: { xPct: number; yPct: number };
  sampleOutputAr: string;
}

export const INITIAL_SHARED_OFFICE_AGENTS: SampleOfficeAgent[] = [
  {
    id: 'agent-sara',
    nameAr: 'سارة · الهوية',
    roleAr: 'منسّقة السمات والألوان',
    deskLabelAr: 'مكتب الألوان',
    taskTitleAr: 'مراجعة تباين الوضع الداكن لبطاقة الطلب',
    state: 'working',
    color: '#0ea5e9',
    avatarKind: 'pet',
    officeSpot: { xPct: 24, yPct: 30 },
    sampleOutputAr: 'بيانات تجريبية: نسبة التباين المقاسة 7.4:1 على السطح الداكن.',
  },
  {
    id: 'agent-tariq',
    nameAr: 'طارق · المكوّنات',
    roleAr: 'مهندس واجهات الويب',
    deskLabelAr: 'منصّة البناء',
    taskTitleAr: 'فحص تنقّل لوحة المفاتيح للتبويبات الموحّدة',
    state: 'completed',
    color: '#10b981',
    avatarKind: 'mascot-sprout',
    officeSpot: { xPct: 76, yPct: 30 },
    sampleOutputAr: 'بيانات تجريبية: جميع مفاتيح الأسهم وHome/End تعمل باتجاه RTL.',
  },
  {
    id: 'agent-layan',
    nameAr: 'ليان · التجربة',
    roleAr: 'مراجعة التدفقات والمحتوى',
    deskLabelAr: 'طاولة المراجعة',
    taskTitleAr: 'اعتماد صياغة رسائل الحالة والخطأ بالعربية',
    state: 'waiting',
    color: '#f59e0b',
    avatarKind: 'mascot-cup',
    officeSpot: { xPct: 24, yPct: 74 },
    sampleOutputAr: 'بيانات تجريبية: بانتظار اختيار الصيغة النهائية لرسالة الإلغاء.',
  },
  {
    id: 'agent-faisal',
    nameAr: 'فيصل · الوصول',
    roleAr: 'مدقّق الوصول وتقليل الحركة',
    deskLabelAr: 'مختبر الجودة',
    taskTitleAr: 'التحقق من البديل الثابت عند تعطيل WebGL',
    state: 'idle',
    color: '#6366f1',
    avatarKind: 'pet',
    officeSpot: { xPct: 76, yPct: 74 },
    sampleOutputAr: 'بيانات تجريبية: جاهز لتشغيل فحص الوصول عند الطلب.',
  },
];

export type FloatingAnchorCorner =
  | 'bottom-start'
  | 'bottom-end'
  | 'top-start'
  | 'top-end';

export interface FloatingAnchorOption {
  id: FloatingAnchorCorner;
  labelAr: string;
}

export const FLOATING_ANCHOR_OPTIONS: FloatingAnchorOption[] = [
  { id: 'bottom-end', labelAr: 'أسفل اليسار' },
  { id: 'bottom-start', labelAr: 'أسفل اليمين' },
  { id: 'top-end', labelAr: 'أعلى اليسار' },
  { id: 'top-start', labelAr: 'أعلى اليمين' },
];

export interface SafeBoundsInput {
  x: number;
  y: number;
  widgetWidth: number;
  widgetHeight: number;
  viewportWidth: number;
  viewportHeight: number;
  /** Height reserved for the sticky top navigation bar so widget never obscures nav */
  topHeaderClearance?: number;
  /** Height reserved at bottom (e.g. mobile virtual keyboard or safe-area inset) */
  bottomKeyboardClearance?: number;
  margin?: number;
}

/**
 * Clamps floating agent widget coordinates inside a safe viewport rectangle
 * so it can never obscure the sticky top navigation bar, off-screen edges,
 * or an open mobile on-screen keyboard.
 */
export function clampFloatingPosition(input: SafeBoundsInput): { x: number; y: number } {
  const margin = input.margin ?? 16;
  const topSafe = (input.topHeaderClearance ?? 88) + margin;
  const bottomSafe = (input.bottomKeyboardClearance ?? 0) + margin;

  const minX = margin;
  const maxX = Math.max(minX, input.viewportWidth - input.widgetWidth - margin);
  const minY = topSafe;
  const maxY = Math.max(minY, input.viewportHeight - input.widgetHeight - bottomSafe);

  return {
    x: Math.round(Math.min(maxX, Math.max(minX, input.x))),
    y: Math.round(Math.min(maxY, Math.max(minY, input.y))),
  };
}

export const AGENTS_SAMPLE_DATA_DISCLAIMER_AR =
  'بيانات تجريبية محلية للعرض فقط — لا يوجد أي اتصال بـ Paperclip أو حسابات مستخدمين أو استدعاءات نماذج ذكاء اصطناعي حقيقية.';

export const AGENTS_USAGE_SNIPPETS = {
  floating: `import { useState } from 'react';
import { Pet } from '@kayan-ui/web';

export function FloatingAgentDemo() {
  const [open, setOpen] = useState(false);
  return (
    <aside dir="rtl" aria-label="وكيل مساعد تجريبي">
      {open ? (
        <div role="dialog" aria-label="لوحة الوكيل التجريبي">
          <p>مراجعة تباين الوضع الداكن</p>
          <Pet mood="curious" label="وكيل سارة" />
          <button type="button" onClick={() => setOpen(false)}>طي</button>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)}>
          فتح الوكيل التجريبي
        </button>
      )}
    </aside>
  );
}`,
  embedded: `import { Pet } from '@kayan-ui/web';

export function EmbeddedAgentCard({ taskTitle, stateLabel }: { taskTitle: string; stateLabel: string }) {
  return (
    <article dir="rtl">
      <p className="agent-task-title">{taskTitle}</p>
      <Pet mood="happy" label="شخصية الوكيل" />
      <p role="status" aria-live="polite">{stateLabel} · بيانات تجريبية</p>
    </article>
  );
}`,
  office: `// مكتب مشترك واحد يعرض جميع الوكلاء معًا (يدعم العرض المقرب على الجوال 390px)
// يمنع تداخل العناوين عبر وضع النقر للكشف (tap-to-reveal) أو التجميع التلقائي`,
};

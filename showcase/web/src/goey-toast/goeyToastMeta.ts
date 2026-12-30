import type { ComponentMetaEntry } from '../catalog/componentMeta';

export const GOEY_TOAST_META: ComponentMetaEntry = {
  titleAr: 'إشعارات Goey Toast السائلة',
  descriptionAr:
    'نظام إشعارات متحوّل (Pill ⇄ Blob) مبني على Sonner وMotion، يضم 5 حالات و9 قوالب إشعارات جاهزة (رسائل، مكالمات، ملفات، مدفوعات، تحديثات، إنجازات، خطوات، صلاحيات، واتصال) مع مختبر ضبط كامل ودعم RTL والسمات والأصوات.',
  exportName: 'GooeyToaster / gooeyToast',
  packageName: '@kayan-ui/web/goey-toast',
  props: [
    {
      name: 'position',
      type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'",
      defaultValue: "'bottom-right'",
      descriptionAr: 'موضع ظهور الإشعارات في الشاشة مع عكس أفقي تلقائي لمواضع اليمين واليسار.',
    },
    {
      name: 'theme',
      type: "'light' | 'dark' | 'system'",
      defaultValue: "'light'",
      descriptionAr: 'سمة الإشعارات مع تحديث فوري عند تغيير سمة النظام.',
    },
    {
      name: 'dir',
      type: "'ltr' | 'rtl'",
      defaultValue: "'ltr'",
      descriptionAr: 'اتجاه التخطيط داخل الإشعارات لدعم العربية (RTL) والإنجليزية (LTR).',
    },
    {
      name: 'preset / spring / bounce',
      type: "'smooth' | 'bouncy' | 'subtle' | 'snappy' / boolean / number",
      defaultValue: 'spring: true, bounce: 0.4',
      descriptionAr: 'قوالب الحركة الجاهزة والتحكم بفيزياء النابض ومقدار الارتداد (0.05 – 0.8).',
    },
    {
      name: 'elevated',
      type: 'boolean',
      defaultValue: 'true',
      descriptionAr: 'تفعيل اللمسة البارزة والظل العميق والأيقونة المجسّمة، أو تمرير false للمظهر المسطّح.',
    },
    {
      name: 'showProgress / showTimestamp',
      type: 'boolean',
      defaultValue: 'true / true',
      descriptionAr: 'إظهار شريط العدّ التنازلي المتوقف عند التحويم والطابع الزمني في الإشعار الموسّع.',
    },
    {
      name: 'closeButton / closeOnEscape / swipeToDismiss',
      type: "boolean | 'top-left' | 'top-right' / boolean / boolean",
      defaultValue: 'false / true / true',
      descriptionAr: 'زر الإغلاق الموضعي، الإغلاق بزر Escape، والسحب للإغلاق على الجوال.',
    },
    {
      name: 'sound / soundVolume',
      type: 'boolean | string | Partial<Record<GooeyToastType, string>> / number',
      defaultValue: 'true / 0.4',
      descriptionAr: 'تشغيل نغمات مدمجة لكل نوع أو ملفات صوتية مخصصة مع التحكم بمستوى الصوت (0–1).',
    },
    {
      name: 'visibleToasts / maxQueue / queueOverflow',
      type: "number / number / 'drop-oldest' | 'drop-newest'",
      defaultValue: "3 / Infinity / 'drop-oldest'",
      descriptionAr: 'عدد الإشعارات الظاهرة معاً وحدّ طابور الانتظار واستراتيجية الفائض.',
    },
    {
      name: 'gooeyToast.promise / update / dismiss',
      type: 'Methods',
      descriptionAr: 'إشعارات الوعود مع تقدم الرفع السائل (progress: 0–1)، التحديث في المكان، والإغلاق بالمعرّف أو النوع.',
    },
    {
      name: 'Notification Presets (9)',
      type: 'message | call | share | connection | appUpdate | permission | payment | achievement | steps',
      descriptionAr: 'قوالب إشعارات تفاعلية جاهزة مدمجة مباشرة في gooeyToast.',
    },
  ],
  supportsReplay: true,
  defaultLab: {},
  codeExample: () => `import { GooeyToaster, gooeyToast } from '@kayan-ui/web/goey-toast';

export function Example() {
  return (
    <>
      <GooeyToaster position="top-left" dir="rtl" theme="system" />
      <button
        onClick={() =>
          gooeyToast.success('تم حفظ التغييرات', {
            description: 'تم حفظ التغييرات ومزامنتها بنجاح.',
            action: {
              label: 'تراجع',
              onClick: () => {},
              successLabel: 'تم التراجع!',
            },
          })
        }
      >
        حفظ
      </button>
    </>
  );
}`,
};

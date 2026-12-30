import type { ComponentMetaEntry } from '../catalog/componentMeta';

export const SILEO_META: ComponentMetaEntry = {
  titleAr: 'إشعارات Sileo المتحوّلة',
  descriptionAr: 'إشعارات سائلة تتحوّل بين النجاح والخطأ والتحذير والمعلومات والإجراء والتحميل، مع توسّع المحتوى والتحكم بالموضع والوعود.',
  exportName: 'Toaster / sileo',
  packageName: '@kayan-ui/web/sileo',
  props: [
    { name: 'type', type: 'SileoState', descriptionAr: 'حالة الإشعار الأصلية من الحالات الست.' },
    { name: 'title / description', type: 'string / ReactNode', descriptionAr: 'العنوان والمحتوى النصي أو المخصص.' },
    { name: 'position', type: 'SileoPosition', defaultValue: 'top-right', descriptionAr: 'أحد المواضع الستة.' },
    { name: 'duration', type: 'number | null', defaultValue: '6000', descriptionAr: 'مدة الظهور بالمللي ثانية؛ null للتثبيت.' },
    { name: 'autopilot', type: 'boolean | { expand?: number; collapse?: number }', descriptionAr: 'توقيت التوسّع والانطواء التلقائي.' },
    { name: 'icon / button', type: 'ReactNode | null / SileoButton', descriptionAr: 'أيقونة مخصصة وإجراء قابل للنقر.' },
    { name: 'fill / roundness / styles', type: 'string / number / SileoStyles', descriptionAr: 'لون السطح واستدارته وفئات تخصيص التفاصيل.' },
    { name: 'theme / offset', type: 'light | dark | system / number | string | object', descriptionAr: 'سمة وموضع حاوية Toaster.' },
  ],
  supportsReplay: true,
  defaultLab: {},
  codeExample: () => `import { Toaster, sileo } from '@kayan-ui/web/sileo';

export function Example() {
  return (
    <>
      <Toaster position="top-center" theme="system" />
      <button onClick={() => sileo.success({
        title: 'تم الحفظ',
        description: 'تم حفظ التغييرات بنجاح.',
        button: { title: 'عرض التفاصيل', onClick: () => sileo.info({ title: 'التفاصيل' }) }
      })}>حفظ</button>
    </>
  );
}`,
};

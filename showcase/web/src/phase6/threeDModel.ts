export type ThreeDSceneId = 'product-viewer' | 'office-scene';
export type ThreeDFinishId = 'titanium' | 'silver' | 'kayan-blue' | 'graphite';
export type ThreeDCameraPresetId = 'iso' | 'front' | 'top' | 'detail';
export type StaticFallbackAngle = 'iso' | 'front' | 'top';

export interface ThreeDSceneDescriptor {
  id: ThreeDSceneId;
  titleAr: string;
  subtitleAr: string;
  referenceIds: string;
  geometrySummaryAr: string;
  partsCount: number;
}

export const THREE_D_SCENES: ThreeDSceneDescriptor[] = [
  {
    id: 'product-viewer',
    titleAr: 'عارض المنتج الدوّار ثلاثي الأبعاد',
    subtitleAr:
      'وحدة Kayan Studio Pod مبنية إجرائيًا من 9 أجزاء متكاملة (هيكل ألومنيوم مشطوف، قرص تحكم، شاشة OLED نسيجية، حلقة صوتية، وظل تماس ناعم).',
    referenceIds: 'G09 / G10 / V04 (مرجع تفاعلي — دون تعديل حامل المنتجات المتحرك في المشروع الآخر)',
    geometrySummaryAr: 'نموذج مركّب 100% بالكود عبر ExtrudeGeometry وLatheGeometry ونسيج CanvasTexture',
    partsCount: 9,
  },
  {
    id: 'office-scene',
    titleAr: 'مشهد المكتب المشترك ثلاثي الأبعاد',
    subtitleAr:
      'نموذج خفيف ومضغوط لمكتب الوكلاء المشترك مع طاولة عمل مركزية، شاشات عرض، ومنحوتة كيان الهندسية على قاعدة عرض — بدون صالة عرض ثقيلة.',
    referenceIds: 'G09 / G10 / G13 / V04 (مشهد مكتبي خفيف مع إضاءة استوديو ثلاثية النقاط)',
    geometrySummaryAr: 'أرضية خشبية إجرائية + مكاتب وشاشات ومنحوتة متعددة الأجزاء مع RoomEnvironment',
    partsCount: 11,
  },
];

export interface ThreeDFinishOption {
  id: ThreeDFinishId;
  labelAr: string;
  swatchHex: string;
  bodyHex: number;
  accentHex: number;
  metalness: number;
  roughness: number;
}

export const THREE_D_FINISHES: ThreeDFinishOption[] = [
  {
    id: 'titanium',
    labelAr: 'تيتانيوم مصقول',
    swatchHex: '#475569',
    bodyHex: 0x475569,
    accentHex: 0x0ea5e9,
    metalness: 0.88,
    roughness: 0.24,
  },
  {
    id: 'silver',
    labelAr: 'ألومنيوم فضي',
    swatchHex: '#cbd5e1',
    bodyHex: 0xcbd5e1,
    accentHex: 0x0284c7,
    metalness: 0.92,
    roughness: 0.18,
  },
  {
    id: 'kayan-blue',
    labelAr: 'أزرق كيان المعدني',
    swatchHex: '#0284c7',
    bodyHex: 0x0369a1,
    accentHex: 0x38bdf8,
    metalness: 0.78,
    roughness: 0.26,
  },
  {
    id: 'graphite',
    labelAr: 'جرافيت مطفي',
    swatchHex: '#1e293b',
    bodyHex: 0x1e293b,
    accentHex: 0x14b8a6,
    metalness: 0.55,
    roughness: 0.42,
  },
];

export interface ThreeDCameraPreset {
  id: ThreeDCameraPresetId;
  labelAr: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const THREE_D_CAMERA_PRESETS: Record<
  ThreeDSceneId,
  Record<ThreeDCameraPresetId, ThreeDCameraPreset>
> = {
  'product-viewer': {
    iso: { id: 'iso', labelAr: 'منظور متساوي', position: [3.2, 2.35, 3.6], target: [0, 0.55, 0] },
    front: { id: 'front', labelAr: 'واجهة أمامية', position: [0, 1.05, 4.4], target: [0, 0.55, 0] },
    top: { id: 'top', labelAr: 'زاوية علوية', position: [0.05, 4.6, 1.3], target: [0, 0.35, 0] },
    detail: { id: 'detail', labelAr: 'تفاصيل القرص', position: [1.85, 1.6, 1.95], target: [0, 0.72, 0] },
  },
  'office-scene': {
    iso: { id: 'iso', labelAr: 'منظور المكتب', position: [5.4, 4.4, 5.6], target: [0, 0.45, 0] },
    front: { id: 'front', labelAr: 'واجهة أمامية', position: [0, 2.4, 6.8], target: [0, 0.5, 0] },
    top: { id: 'top', labelAr: 'مخطط علوي', position: [0.1, 7.6, 1.6], target: [0, 0.2, 0] },
    detail: { id: 'detail', labelAr: 'منصة كيان', position: [2.4, 2.2, 2.6], target: [0, 0.7, 0] },
  },
};

export interface ThreeDRenderModeResult {
  mode: 'webgl' | 'static-fallback';
  reason: 'ready' | 'webgl-unavailable' | 'reduced-motion' | 'context-lost';
  reasonLabelAr: string;
}

export function resolveThreeDRenderMode(params: {
  webglAvailable: boolean;
  simulateNoWebgl: boolean;
  prefersReducedMotion: boolean;
  simulateReducedMotion: boolean;
  contextLost: boolean;
}): ThreeDRenderModeResult {
  if (params.simulateNoWebgl || !params.webglAvailable) {
    return {
      mode: 'static-fallback',
      reason: 'webgl-unavailable',
      reasonLabelAr: 'عرض البديل الثابت تلقائيًا لأن WebGL غير متاح أو مُعطّل للمحاكاة.',
    };
  }
  if (params.contextLost) {
    return {
      mode: 'static-fallback',
      reason: 'context-lost',
      reasonLabelAr: 'تم فقدان سياق WebGL — يجري عرض البديل الثابت الآمن تلقائيًا.',
    };
  }
  if (params.simulateReducedMotion || params.prefersReducedMotion) {
    return {
      mode: 'static-fallback',
      reason: 'reduced-motion',
      reasonLabelAr: 'تقليل الحركة مفعّل — يعرض البديل الثابت متعدد الزوايا دون دوران مستمر.',
    };
  }
  return {
    mode: 'webgl',
    reason: 'ready',
    reasonLabelAr: 'محرّك Three.js (WebGL) يعمل بتحميل كسول عند الطلب فقط.',
  };
}

export interface OrbitStepResult {
  dAzimuth: number;
  dPolar: number;
  zoomFactor: number;
  reset: boolean;
  toggleAutoRotate: boolean;
  handled: boolean;
}

/**
 * Maps accessible keyboard shortcuts to deterministic 3D orbit/zoom actions.
 */
export function resolveKeyboardOrbitAction(key: string): OrbitStepResult {
  const step = Math.PI / 14;
  switch (key) {
    case 'ArrowLeft':
      return { dAzimuth: -step, dPolar: 0, zoomFactor: 1, reset: false, toggleAutoRotate: false, handled: true };
    case 'ArrowRight':
      return { dAzimuth: step, dPolar: 0, zoomFactor: 1, reset: false, toggleAutoRotate: false, handled: true };
    case 'ArrowUp':
      return { dAzimuth: 0, dPolar: -step * 0.7, zoomFactor: 1, reset: false, toggleAutoRotate: false, handled: true };
    case 'ArrowDown':
      return { dAzimuth: 0, dPolar: step * 0.7, zoomFactor: 1, reset: false, toggleAutoRotate: false, handled: true };
    case '+':
    case '=':
      return { dAzimuth: 0, dPolar: 0, zoomFactor: 0.88, reset: false, toggleAutoRotate: false, handled: true };
    case '-':
    case '_':
      return { dAzimuth: 0, dPolar: 0, zoomFactor: 1.14, reset: false, toggleAutoRotate: false, handled: true };
    case 'r':
    case 'R':
      return { dAzimuth: 0, dPolar: 0, zoomFactor: 1, reset: true, toggleAutoRotate: false, handled: true };
    case ' ':
      return { dAzimuth: 0, dPolar: 0, zoomFactor: 1, reset: false, toggleAutoRotate: true, handled: true };
    default:
      return { dAzimuth: 0, dPolar: 0, zoomFactor: 1, reset: false, toggleAutoRotate: false, handled: false };
  }
}

export interface ThreeDRightsRecord {
  category: 'engine' | 'models-art' | 'references';
  titleAr: string;
  assetName: string;
  license: string;
  verificationStatus: 'verified' | 'reference-only';
  notesAr: string;
}

export const THREE_D_RIGHTS_LEDGER: ThreeDRightsRecord[] = [
  {
    category: 'engine',
    titleAr: 'حقوق محرّك العرض ثلاثي الأبعاد',
    assetName: 'three (Three.js + OrbitControls + RoomEnvironment)',
    license: 'MIT License',
    verificationStatus: 'verified',
    notesAr:
      'مثبّت كحزمة ويب فقط ومحمل بشكل كسول (Lazy Chunk) عند فتح قسم ثلاثي الأبعاد دون تحميله في بقية مسارات المعرض.',
  },
  {
    category: 'models-art',
    titleAr: 'حقوق النماذج والأنسجة ثلاثية الأبعاد (منفصلة عن المحرّك)',
    assetName: 'Kayan Studio Pod + Shared Office Diorama (Procedural Geometry & Canvas Textures)',
    license: 'Kayan-UI Original (Procedural Code)',
    verificationStatus: 'verified',
    notesAr:
      'جميع المجسمات والأنسجة مولّدة برمجيًا بنسبة 100% دون أي ملفات .glb أو .hdr خارجية غير مرخّصة أو أصول مدفوعة.',
  },
  {
    category: 'references',
    titleAr: 'المراجع السلوكية والبصرية (دون نسخ أصول محمية)',
    assetName: 'G09 / G10 / G13 / V04',
    license: 'Behavior Reference Only',
    verificationStatus: 'reference-only',
    notesAr:
      'تم الاسترشاد بها لتنظيم العارض الدوّار والمكتب المشترك فقط، مع الإبقاء على حامل المنتجات المتحرك في المشروع الآخر دون أي تعديل وعدم إعادة بناء صالة عرض ثقيلة.',
  },
];

export const THREE_D_USAGE_SNIPPET = `import React, { Suspense } from 'react';

// تحميل كسول يضمن عدم جلب حزمة Three.js في المسارات غير ثلاثية الأبعاد
const LazyThreeDWorkbench = React.lazy(() => import('./phase6/ThreeDWorkbench'));

export function ThreeDRoute() {
  return (
    <Suspense fallback={<p>جارٍ تحميل مشهد ثلاثي الأبعاد عند الطلب…</p>}>
      <LazyThreeDWorkbench />
    </Suspense>
  );
}`;

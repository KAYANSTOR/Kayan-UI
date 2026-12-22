import type { CatalogRecord } from '../catalog/catalogUtils';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';
import type { GalleryMotionProfile } from '../components/galleryMotionModel';
import { MOTION_PRIMITIVES_PREVIEW_IDS } from './MotionPrimitivesPreviews';

export const MOTION_PRIMITIVES_UPSTREAM_REPO = 'https://github.com/ibelick/motion-primitives';
export const MOTION_PRIMITIVES_PINNED_SHA = '120f64f6ca60348e251f929e9c81f11ccbe45eda';
export const MOTION_PRIMITIVES_LICENSE = 'MIT License — Copyright (c) 2024 ibelick';

interface MotionPrimitiveBlueprint {
  id: string;
  nameEn: string;
  titleAr: string;
  descriptionAr: string;
  section: GallerySectionId;
  kind: 'component' | 'effect';
  category: string;
  upstreamPath: string;
  docsUrl: string;
  vendorFile: string;
  motionProfile: GalleryMotionProfile;
  controls: ResolvedWebEntry['meta']['controls'];
  defaultLab: Record<string, string | number | boolean>;
  props: ResolvedWebEntry['meta']['props'];
  codeExample: ResolvedWebEntry['meta']['codeExample'];
  synonymsAr: string[];
}

export const MOTION_PRIMITIVES_BLUEPRINTS: MotionPrimitiveBlueprint[] = [
  {
    id: 'mp-morphing-dialog',
    nameEn: 'MorphingDialog',
    titleAr: 'حوار متحوّل متكامل (Morphing Dialog)',
    descriptionAr:
      'انتقال نابضي سلس بين بطاقة مصغّرة ونافذة تفصيلية عبر معرّف تخطيط مشترك (layoutId) مع حصر التركيز والإغلاق بـ Escape واستعادة التركيز للزر الأصلي — من motion-primitives (MIT).',
    section: 'components',
    kind: 'component',
    category: 'overlays',
    upstreamPath: 'components/core/morphing-dialog.tsx',
    docsUrl: 'https://motion-primitives.com/docs/morphing-dialog',
    vendorFile: 'showcase/web/src/motionPrimitives/vendor/morphing-dialog.tsx',
    motionProfile: { kind: 'static', intervalMs: 0, steps: 1 },
    defaultLab: { feel: 'smooth' },
    controls: [
      {
        kind: 'select',
        key: 'feel',
        labelAr: 'إحساس النابض (transition)',
        options: [
          { value: 'smooth', labelAr: 'أصلي ناعم (bounce 0.05 · 0.25s)' },
          { value: 'bouncy', labelAr: 'نابض حيوي (bounce 0.22 · 0.42s)' },
          { value: 'snappy', labelAr: 'سريع حاسم (bounce 0.02 · 0.18s)' },
        ],
      },
    ],
    props: [
      {
        name: 'transition',
        type: 'Transition',
        defaultValue: "{ type: 'spring', bounce: 0.05, duration: 0.25 }",
        descriptionAr: 'إعداد حركة النابض المشتركة لجميع أجزاء البطاقة والنافذة.',
      },
      {
        name: 'MorphingDialogTrigger',
        type: 'Component',
        descriptionAr: 'بطاقة الفتح القابلة للنقر ولوحة المفاتيح مع ربط تلقائي لاستعادة التركيز.',
      },
      {
        name: 'MorphingDialogContent',
        type: 'Component',
        descriptionAr: 'حاوية الحوار داخل البوابة مع role="dialog" وحصر Tab وإغلاق Escape.',
      },
      {
        name: 'MorphingDialogDescription',
        type: 'Component',
        descriptionAr: 'محتوى تفصيلي يظهر بحركة متدرجة داخل النافذة المفتوحة.',
      },
    ],
    codeExample: (lab) => {
      const feel = String(lab.feel ?? 'smooth');
      const transitionSnippet =
        feel === 'bouncy'
          ? `{ type: 'spring', bounce: 0.22, duration: 0.42 }`
          : feel === 'snappy'
            ? `{ type: 'spring', bounce: 0.02, duration: 0.18 }`
            : `{ type: 'spring', bounce: 0.05, duration: 0.25 }`;
      return `// Upstream: ibelick/motion-primitives@${MOTION_PRIMITIVES_PINNED_SHA.slice(0, 7)} (MIT)
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogDescription,
  MorphingDialogClose,
} from './motionPrimitives/vendor/morphing-dialog';

export function KayanMorphingCard() {
  return (
    <MorphingDialog transition={${transitionSnippet}}>
      <MorphingDialogTrigger style={{ borderRadius: '14px' }}>
        <MorphingDialogTitle>مصباح كيان K-27</MorphingDialogTitle>
        <MorphingDialogSubtitle>تصميم معماري متوازن</MorphingDialogSubtitle>
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent style={{ borderRadius: '24px' }}>
          <MorphingDialogTitle>مصباح كيان K-27</MorphingDialogTitle>
          <MorphingDialogDescription disableLayoutAnimation>
            <p>تفاصيل المنتج مع دعم Escape وحصر واستعادة التركيز.</p>
          </MorphingDialogDescription>
          <MorphingDialogClose />
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}`;
    },
    synonymsAr: ['حوار متحول', 'مودال', 'بطاقة تتوسع', 'morphing dialog', 'motion primitives'],
  },
  {
    id: 'mp-text-morph',
    nameEn: 'TextMorph',
    titleAr: 'تحوّل النص الحرفي (Text Morph)',
    descriptionAr:
      'تحوّل نابضي على مستوى كل حرف عبر layoutId مشترك وAnimatePresence بحيث تنزلق الأحرف المشتركة بسلاسة إلى مواقعها الجديدة — من motion-primitives (MIT).',
    section: 'motion',
    kind: 'component',
    category: 'motion',
    upstreamPath: 'components/core/text-morph.tsx',
    docsUrl: 'https://motion-primitives.com/docs/text-morph',
    vendorFile: 'showcase/web/src/motionPrimitives/vendor/text-morph.tsx',
    motionProfile: { kind: 'state-cycle', intervalMs: 2600, steps: 2 },
    defaultLab: { pair: 'upstream' },
    controls: [
      {
        kind: 'select',
        key: 'pair',
        labelAr: 'زوج العبارات',
        options: [
          { value: 'upstream', labelAr: 'Continue ↔ Confirm (الأصلي)' },
          { value: 'kayan', labelAr: 'Kayan UI ↔ Kayan Pro' },
          { value: 'deploy', labelAr: 'Deploy ↔ Deployed' },
        ],
      },
    ],
    props: [
      {
        name: 'children',
        type: 'string',
        descriptionAr: 'النص المراد تحويل أحرفه المشتركة تلقائيًا عند تغيّره.',
      },
      {
        name: 'as',
        type: 'React.ElementType',
        defaultValue: "'p'",
        descriptionAr: 'الوسم الدلالي المغلّف للنص مثل p أو span أو h2.',
      },
      {
        name: 'transition',
        type: 'Transition',
        defaultValue: "{ type: 'spring', stiffness: 280, damping: 18, mass: 0.3 }",
        descriptionAr: 'معاملات النابض الأصلية لانتقال كل حرف.',
      },
    ],
    codeExample: (lab) => {
      const pairKey = String(lab.pair ?? 'upstream');
      const [first, second] =
        pairKey === 'kayan'
          ? ['Kayan UI', 'Kayan Pro']
          : pairKey === 'deploy'
            ? ['Deploy', 'Deployed']
            : ['Continue', 'Confirm'];
      return `// Upstream: ibelick/motion-primitives@${MOTION_PRIMITIVES_PINNED_SHA.slice(0, 7)} (MIT)
import { useState } from 'react';
import { TextMorph } from './motionPrimitives/vendor/text-morph';

export function MorphingActionButton() {
  const [text, setText] = useState('${first}');
  return (
    <button
      type="button"
      onClick={() => setText((t) => (t === '${first}' ? '${second}' : '${first}'))}
    >
      <TextMorph as="span">{text}</TextMorph>
    </button>
  );
}`;
    },
    synonymsAr: ['تحول النص', 'نص متحرك', 'تبديل الكلمات', 'text morph', 'motion primitives'],
  },
  {
    id: 'mp-spotlight',
    nameEn: 'Spotlight',
    titleAr: 'بقعة الضوء المتتبّعة (Spotlight)',
    descriptionAr:
      'تأثير إضاءة شعاعية تتبع حركة المؤشر أو اللمس أو الأسهم بنابض فيزيائي (useSpring) لإبراز البطاقات والحواف — من motion-primitives (MIT).',
    section: 'shapes-effects',
    kind: 'effect',
    category: 'effects',
    upstreamPath: 'components/core/spotlight.tsx',
    docsUrl: 'https://motion-primitives.com/docs/spotlight',
    vendorFile: 'showcase/web/src/motionPrimitives/vendor/spotlight.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 2200, steps: 4 },
    defaultLab: { variant: 'border', size: 168, bounce: 0.15 },
    controls: [
      {
        kind: 'select',
        key: 'variant',
        labelAr: 'نمط الإضاءة',
        options: [
          { value: 'border', labelAr: 'إطار متوهّج (Spotlight Border)' },
          { value: 'basic', labelAr: 'سطح مباشر (Spotlight Basic)' },
        ],
      },
      {
        kind: 'range',
        key: 'size',
        labelAr: 'قطر البقعة (px)',
        min: 96,
        max: 240,
        step: 12,
        unit: 'px',
      },
      {
        kind: 'range',
        key: 'bounce',
        labelAr: 'ارتداد النابض (bounce)',
        min: 0,
        max: 0.35,
        step: 0.05,
      },
    ],
    props: [
      {
        name: 'size',
        type: 'number',
        defaultValue: '200',
        descriptionAr: 'قطر بقعة الضوء بالبكسل حول نقطة المؤشر.',
      },
      {
        name: 'springOptions',
        type: 'SpringOptions',
        defaultValue: '{ bounce: 0 }',
        descriptionAr: 'إعدادات نابض useSpring لملاحقة الإحداثيات X و Y.',
      },
      {
        name: 'className',
        type: 'string',
        descriptionAr: 'فئة تخصيص التدرج والتمويه اللوني لبقعة الضوء.',
      },
    ],
    codeExample: (lab) => {
      const size = typeof lab.size === 'number' ? lab.size : 168;
      const bounce = typeof lab.bounce === 'number' ? lab.bounce : 0.15;
      return `// Upstream: ibelick/motion-primitives@${MOTION_PRIMITIVES_PINNED_SHA.slice(0, 7)} (MIT)
import { Spotlight } from './motionPrimitives/vendor/spotlight';

export function KayanSpotlightCard() {
  return (
    <div className="mp01-spot-shell mp01-spot-shell--border">
      <Spotlight size={${size}} springOptions={{ bounce: ${bounce}, duration: 0.14 }} />
      <div className="mp01-spot-inner">
        <strong>بقعة ضوء نابضية</strong>
      </div>
    </div>
  );
}`;
    },
    synonymsAr: ['بقعة ضوء', 'إضاءة تتبع المؤشر', 'توهج', 'spotlight', 'motion primitives'],
  },
];

export const MOTION_PRIMITIVES_ENTRIES: ResolvedWebEntry[] = MOTION_PRIMITIVES_BLUEPRINTS.map(
  (bp) => {
    const record: CatalogRecord = {
      id: bp.id,
      name: bp.nameEn,
      kind: bp.kind,
      category: bp.category,
      status: 'review',
      platforms: ['web'],
      states: ['default', 'interactive', 'reduced-motion'],
      variants: ['standard'],
      supports: {
        rtl: true,
        dark: true,
        light: true,
        reduced_motion: true,
        keyboard: true,
      },
      implementations: {
        web: bp.vendorFile,
      },
      provenance: {
        type: 'adapted',
        source_id: `ibelick/motion-primitives@${MOTION_PRIMITIVES_PINNED_SHA.slice(0, 7)}`,
        license: MOTION_PRIMITIVES_LICENSE,
        attribution_required: true,
      },
    };

    const pinnedBlobUrl = `${MOTION_PRIMITIVES_UPSTREAM_REPO}/blob/${MOTION_PRIMITIVES_PINNED_SHA}/${bp.upstreamPath}`;

    return {
      record,
      section: bp.section,
      meta: {
        exportName: bp.nameEn,
        titleAr: bp.titleAr,
        descriptionAr: bp.descriptionAr,
        controls: bp.controls,
        defaultLab: bp.defaultLab,
        props: bp.props,
        codeExample: bp.codeExample,
      },
      previewStatus: 'live',
      componentKey: bp.nameEn,
      canonicalId: null,
      canCopyCode: true,
      dependencies: ['react', 'motion/react', 'clsx', 'lucide-react', '@kayan-ui/tokens (kayan.css)'],
      synonymsAr: bp.synonymsAr,
      sourceRecord: {
        id: `ibelick/motion-primitives@${MOTION_PRIMITIVES_PINNED_SHA.slice(0, 7)}`,
        type: 'adapted',
        repository: pinnedBlobUrl,
        license: MOTION_PRIMITIVES_LICENSE,
        version: MOTION_PRIMITIVES_PINNED_SHA,
        status: 'active',
        notes: `Docs: ${bp.docsUrl} — Upstream: ${bp.upstreamPath}`,
      },
      githubSourceUrl: pinnedBlobUrl,
      normalizedSearchText: normalizeSearchText(
        `${bp.id} ${bp.nameEn} ${bp.titleAr} ${bp.descriptionAr} ${bp.synonymsAr.join(' ')} ibelick motion-primitives`,
      ),
      isTrial: false,
    };
  },
);

export const MOTION_PRIMITIVES_BY_ID = new Map<string, ResolvedWebEntry>(
  MOTION_PRIMITIVES_ENTRIES.map((e) => [e.record.id, e]),
);

export const MOTION_PRIMITIVES_BY_SECTION = new Map<GallerySectionId, ResolvedWebEntry[]>();
for (const entry of MOTION_PRIMITIVES_ENTRIES) {
  const list = MOTION_PRIMITIVES_BY_SECTION.get(entry.section) ?? [];
  list.push(entry);
  MOTION_PRIMITIVES_BY_SECTION.set(entry.section, list);
}

export const MOTION_PRIMITIVES_MOTION_PROFILES: Record<string, GalleryMotionProfile> =
  Object.fromEntries(MOTION_PRIMITIVES_BLUEPRINTS.map((bp) => [bp.id, bp.motionProfile]));

export function hasMotionPrimitivesPreview(id: string): boolean {
  return MOTION_PRIMITIVES_PREVIEW_IDS.has(id);
}

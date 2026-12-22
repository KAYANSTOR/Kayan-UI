import componentsData from '../../../../catalog/components.json';
import taxonomyData from '../../../../catalog/component-taxonomy.json';
import sourcesData from '../../../../catalog/sources.json';

export interface CatalogSupports {
  rtl: boolean;
  dark: boolean;
  light: boolean;
  reduced_motion: boolean;
  keyboard: boolean;
}

export interface CatalogProvenance {
  type: string;
  source_id: string | null;
  license: string;
  attribution_required: boolean;
}

export interface CatalogRecord {
  id: string;
  name: string;
  kind: string;
  category: string;
  platforms: string[];
  status: string;
  states: string[];
  variants: string[];
  supports: CatalogSupports;
  implementations?: {
    web?: string;
    flutter?: string;
  };
  showcase?: string;
  provenance: CatalogProvenance;
}

export interface SourceRecord {
  id: string;
  type: string;
  repository?: string;
  license: string;
  version?: string;
  status: string;
  notes?: string;
}

export type ShowcaseSectionId =
  | 'core'
  | 'motion'
  | 'effects-icons'
  | 'rvios'
  | 'fluid'
  | 'other';

export interface ShowcaseSectionMeta {
  id: ShowcaseSectionId;
  titleAr: string;
  subtitleAr: string;
  order: number;
}

export const SHOWCASE_SECTIONS: ShowcaseSectionMeta[] = [
  {
    id: 'core',
    titleAr: 'المكوّنات الأساسية',
    subtitleAr: 'الأزرار والبطاقات والحقول والتنقّل والنوافذ وتخطيط الواجهة الأساسية في \u2066@kayan-ui/web\u2069.',
    order: 1,
  },
  {
    id: 'motion',
    titleAr: 'الحركة الأساسية',
    subtitleAr: 'حركات الظهور والضغط والتتابع المتوافقة مع تقليل الحركة في نظام كيان.',
    order: 2,
  },
  {
    id: 'effects-icons',
    titleAr: 'التأثيرات البصرية والأيقونات',
    subtitleAr: 'الأسطح الزجاجية والتوهّج والتدرّجات والشبكات والإطارات المتحركة ومجموعة أيقونات كيان.',
    order: 3,
  },
  {
    id: 'rvios',
    titleAr: 'أنماط RVIOS للويب',
    subtitleAr: 'أقسام ومكوّنات تسويقية وتجارية مرجعية مبنية فوق مكوّنات وتوكنز كيان.',
    order: 4,
  },
  {
    id: 'fluid',
    titleAr: 'الحركة السائلة (Fluid Motion)',
    subtitleAr: 'مكوّنات فيزيائية وتحوّلات أشكال ورسوم بيانية متكيّفة من محرك \u2066@kayan-ui/fluid-motion\u2069.',
    order: 5,
  },
  {
    id: 'other',
    titleAr: 'سجلات إضافية من الكتالوج',
    subtitleAr: 'عناصر ويب أضيفت حديثًا إلى الكتالوج المركزي وتظهر تلقائيًا في المعرض.',
    order: 6,
  },
];

const EXTRA_CATEGORY_LABELS_AR: Record<string, string> = {
  metamorph: 'تحوّل الأشكال',
  characters: 'الشخصيات التفاعلية',
  controls: 'عناصر التحكم الحركية',
  data: 'البيانات والرسوم',
  text: 'حركة النصوص',
  transitions: 'الانتقالات والتنبيهات',
  splash: 'شاشات البداية',
  'external-reference': 'مرجع UI Moments',
};

const STATUS_LABELS_AR: Record<string, string> = {
  review: 'قيد المراجعة',
  approved: 'معتمد',
  draft: 'مسوّدة',
  experimental: 'تجريبي',
  deprecated: 'متوقف',
};

const KIND_LABELS_AR: Record<string, string> = {
  component: 'مكوّن',
  effect: 'تأثير',
  pattern: 'نمط',
};

const PROVENANCE_TYPE_LABELS_AR: Record<string, string> = {
  'kayan-original': 'أصلي من كيان',
  adapted: 'مكيّف',
  'external-reference': 'مرجع خارجي',
};

const taxonomyNameMap = new Map<string, string>(
  taxonomyData.categories.map((cat) => [cat.id, cat.name_ar]),
);

const sourceRecordMap = new Map<string, SourceRecord>(
  (sourcesData.sources as SourceRecord[]).map((src) => [src.id, src]),
);

export const ALL_CATALOG_RECORDS: CatalogRecord[] =
  componentsData.components as CatalogRecord[];

export const WEB_CATALOG_RECORDS: CatalogRecord[] = ALL_CATALOG_RECORDS.filter(
  (item) => Array.isArray(item.platforms) && item.platforms.includes('web'),
);

export function getCategoryLabelAr(categoryId: string): string {
  return (
    taxonomyNameMap.get(categoryId) ??
    EXTRA_CATEGORY_LABELS_AR[categoryId] ??
    categoryId
  );
}

export function getStatusLabelAr(status: string): string {
  return STATUS_LABELS_AR[status] ?? status;
}

export function getKindLabelAr(kind: string): string {
  return KIND_LABELS_AR[kind] ?? kind;
}

export function getProvenanceTypeLabelAr(type: string): string {
  return PROVENANCE_TYPE_LABELS_AR[type] ?? type;
}

export function getSourceRecord(sourceId: string | null): SourceRecord | null {
  if (!sourceId) return null;
  return sourceRecordMap.get(sourceId) ?? null;
}

const CORE_COMPONENT_IDS = new Set([
  'button',
  'card',
  'field',
  'state-panel',
  'skeleton',
  'adaptive-navigation',
  'sheet',
  'metric-card',
  'swipe-confirm',
  'adaptive-grid',
]);

export function resolveShowcaseSection(item: CatalogRecord): ShowcaseSectionId {
  if (item.id.startsWith('fluid-')) return 'fluid';
  if (item.id.startsWith('rvios-')) return 'rvios';
  if (CORE_COMPONENT_IDS.has(item.id)) return 'core';
  if (item.category === 'motion') return 'motion';
  if (item.category === 'effects' || item.category === 'media-assets') {
    return 'effects-icons';
  }
  if (
    item.category === 'primitives' ||
    item.category === 'forms' ||
    item.category === 'feedback' ||
    item.category === 'navigation' ||
    item.category === 'overlay' ||
    item.category === 'data-display' ||
    item.category === 'layout'
  ) {
    return 'core';
  }
  return 'other';
}

export interface CatalogFilterState {
  query: string;
  section: ShowcaseSectionId | 'all';
  category: string; // 'all' or category id
  status: string; // 'all' or status value
}

export function extractUniqueCategories(
  records: CatalogRecord[],
): Array<{ id: string; labelAr: string; count: number }> {
  const counts = new Map<string, number>();
  for (const item of records) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([id, count]) => ({
      id,
      labelAr: getCategoryLabelAr(id),
      count,
    }))
    .sort((a, b) => b.count - a.count || a.labelAr.localeCompare(b.labelAr, 'ar'));
}

export function extractUniqueStatuses(
  records: CatalogRecord[],
): Array<{ id: string; labelAr: string; count: number }> {
  const counts = new Map<string, number>();
  for (const item of records) {
    counts.set(item.status, (counts.get(item.status) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([id, count]) => ({
    id,
    labelAr: getStatusLabelAr(id),
    count,
  }));
}

export function filterCatalogRecords(
  records: CatalogRecord[],
  filters: CatalogFilterState,
  extraSearchText?: (id: string) => string,
): CatalogRecord[] {
  const q = filters.query.trim().toLowerCase();
  return records.filter((item) => {
    if (filters.section !== 'all' && resolveShowcaseSection(item) !== filters.section) {
      return false;
    }
    if (filters.category !== 'all' && item.category !== filters.category) {
      return false;
    }
    if (filters.status !== 'all' && item.status !== filters.status) {
      return false;
    }
    if (!q) return true;

    const categoryAr = getCategoryLabelAr(item.category);
    const statusAr = getStatusLabelAr(item.status);
    const kindAr = getKindLabelAr(item.kind);
    const extra = extraSearchText ? extraSearchText(item.id) : '';
    const haystack = [
      item.id,
      item.name,
      item.category,
      categoryAr,
      item.kind,
      kindAr,
      item.status,
      statusAr,
      item.provenance.license,
      item.provenance.source_id ?? '',
      extra,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export interface GroupedCatalogSection {
  meta: ShowcaseSectionMeta;
  items: CatalogRecord[];
}

export function groupCatalogBySection(
  records: CatalogRecord[],
): GroupedCatalogSection[] {
  const buckets = new Map<ShowcaseSectionId, CatalogRecord[]>();
  for (const item of records) {
    const secId = resolveShowcaseSection(item);
    const list = buckets.get(secId) ?? [];
    list.push(item);
    buckets.set(secId, list);
  }

  return SHOWCASE_SECTIONS.map((meta) => ({
    meta,
    items: buckets.get(meta.id) ?? [],
  })).filter((group) => group.items.length > 0);
}

export function getGitHubSourceUrl(item: CatalogRecord): string {
  const webPath = item.implementations?.web ?? 'packages/web';
  return `https://github.com/KAYANSTOR/Kayan-UI/tree/main/${webPath}`;
}

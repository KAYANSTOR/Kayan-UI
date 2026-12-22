import type { CatalogRecord } from '../catalog/catalogUtils';
import type { PropDoc } from '../catalog/componentMeta';
import type { GallerySectionId } from '../registry/extensionHook';
import type { ResolvedWebEntry } from '../registry/webRegistry';

export const IMPORTED_STORAGE_KEY = 'kayan-ui:imported-components:v1';
export const IMPORTED_CHANGE_EVENT = 'kayan-ui:imported-components-changed';

export interface ParsedGitHubRepo {
  owner: string;
  repo: string;
  fullName: string;
  canonicalUrl: string;
}

const OWNER_OR_REPO_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;

/**
 * Strictly validates that a supplied URL points to a public GitHub repository
 * over HTTPS (no embedded credentials, no other hosts, no path traversal).
 */
export function parseGitHubRepoUrl(rawInput: string): ParsedGitHubRepo | null {
  const trimmed = rawInput.trim();
  if (!trimmed || trimmed.length > 300) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') return null;
  if (parsed.hostname.toLowerCase() !== 'github.com') return null;
  if (parsed.username || parsed.password) return null;
  if (parsed.port && parsed.port !== '443') return null;

  const segments = parsed.pathname.split('/').filter(Boolean);
  if (segments.length < 2) return null;

  const owner = segments[0];
  let repo = segments[1].replace(/\.git$/i, '');

  if (
    !owner ||
    !repo ||
    owner === '.' ||
    owner === '..' ||
    repo === '.' ||
    repo === '..' ||
    !OWNER_OR_REPO_REGEX.test(owner) ||
    !OWNER_OR_REPO_REGEX.test(repo)
  ) {
    return null;
  }

  return {
    owner,
    repo,
    fullName: `${owner}/${repo}`,
    canonicalUrl: `https://github.com/${owner}/${repo}`,
  };
}

export function isSafeHttpUrl(rawUrl: string | null | undefined): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const VALID_IMPORT_SECTIONS = new Set<GallerySectionId>([
  'components',
  'tabs-cards',
  'states-loading',
  'icons',
  'fonts',
  'motion',
  'shapes-effects',
  'three-d',
  'agents',
  'sections-templates',
  'design-systems',
]);

export const VALID_IMPORT_KINDS = new Set<string>(['component', 'effect', 'pattern']);

export interface ImportedComponentRecord {
  id: string;
  name: string;
  titleAr: string;
  descriptionAr: string;
  kind: 'component' | 'effect' | 'pattern';
  category: string;
  section: GallerySectionId;
  filePath: string;
  fileUrl: string;
  repoFullName: string;
  repoUrl: string;
  commitSha: string;
  license: string;
  dependencies: string[];
  props: PropDoc[];
  codeSnippet: string;
  synonymsAr: string[];
  importedAt: string;
}

export interface RepoImportApiResponse {
  repo: {
    fullName: string;
    url: string;
    description: string;
    defaultBranch: string;
    commitSha: string;
    license: string;
    analyzedFiles: number;
    stars: number;
  };
  components: ImportedComponentRecord[];
}

function slugifySegment(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export function buildImportedComponentId(repoFullName: string, name: string): string {
  const repoSlug = slugifySegment(repoFullName.replace('/', '-')) || 'repo';
  const nameSlug = slugifySegment(name) || 'component';
  return `gh-${repoSlug}-${nameSlug}`.slice(0, 96);
}

function clampText(value: unknown, maxLen: number, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  return value.trim().slice(0, maxLen);
}

export function sanitizeImportedComponent(
  raw: unknown,
): ImportedComponentRecord | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;

  const name = clampText(obj.name, 80);
  const titleAr = clampText(obj.titleAr, 120);
  const filePath = clampText(obj.filePath, 240);
  const repoFullName = clampText(obj.repoFullName, 140);
  const repoUrl = clampText(obj.repoUrl, 300);
  const fileUrl = clampText(obj.fileUrl, 400);

  if (!name || !titleAr || !filePath || !repoFullName) return null;
  if (!parseGitHubRepoUrl(repoUrl)) return null;
  if (!isSafeHttpUrl(fileUrl)) return null;

  const rawSection = clampText(obj.section, 40);
  const section: GallerySectionId = VALID_IMPORT_SECTIONS.has(rawSection as GallerySectionId)
    ? (rawSection as GallerySectionId)
    : 'components';

  const rawKind = clampText(obj.kind, 20);
  const kind: ImportedComponentRecord['kind'] = VALID_IMPORT_KINDS.has(rawKind)
    ? (rawKind as ImportedComponentRecord['kind'])
    : 'component';

  const idCandidate = clampText(obj.id, 96);
  const id =
    idCandidate && /^[a-z0-9-]+$/.test(idCandidate)
      ? idCandidate
      : buildImportedComponentId(repoFullName, name);

  const propsRaw = Array.isArray(obj.props) ? obj.props : [];
  const props: PropDoc[] = propsRaw
    .filter((p): p is Record<string, unknown> => Boolean(p && typeof p === 'object'))
    .slice(0, 12)
    .map((p) => ({
      name: clampText(p.name, 60, 'prop'),
      type: clampText(p.type, 80, 'unknown'),
      defaultValue: clampText(p.defaultValue, 60) || undefined,
      descriptionAr: clampText(p.descriptionAr, 200, 'خاصية مستخرجة من الملف المصدري.'),
    }));

  const dependencies = (Array.isArray(obj.dependencies) ? obj.dependencies : [])
    .filter((d): d is string => typeof d === 'string' && d.trim().length > 0)
    .map((d) => d.trim().slice(0, 80))
    .slice(0, 12);

  const synonymsAr = (Array.isArray(obj.synonymsAr) ? obj.synonymsAr : [])
    .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
    .map((s) => s.trim().slice(0, 48))
    .slice(0, 8);

  return {
    id,
    name,
    titleAr,
    descriptionAr: clampText(obj.descriptionAr, 420, 'مكوّن مستورد من مستودع GitHub.'),
    kind,
    category: clampText(obj.category, 60, 'primitives'),
    section,
    filePath,
    fileUrl,
    repoFullName,
    repoUrl,
    commitSha: clampText(obj.commitSha, 64, 'HEAD'),
    license: clampText(obj.license, 80, 'غير محدد'),
    dependencies,
    props,
    codeSnippet: clampText(obj.codeSnippet, 3200),
    synonymsAr,
    importedAt: clampText(obj.importedAt, 40, new Date().toISOString()),
  };
}

export function parseImportedComponents(raw: string | null): ImportedComponentRecord[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const list: ImportedComponentRecord[] = [];
    for (const item of parsed) {
      const clean = sanitizeImportedComponent(item);
      if (clean && !seen.has(clean.id)) {
        seen.add(clean.id);
        list.push(clean);
      }
    }
    return list;
  } catch {
    return [];
  }
}

export function mergeImportedComponents(
  existing: ImportedComponentRecord[],
  incoming: ImportedComponentRecord[],
): ImportedComponentRecord[] {
  const byId = new Map<string, ImportedComponentRecord>();
  for (const item of existing) {
    byId.set(item.id, item);
  }
  for (const item of incoming) {
    byId.set(item.id, item);
  }
  return Array.from(byId.values());
}

export function removeImportedComponentById(
  existing: ImportedComponentRecord[],
  itemId: string,
): ImportedComponentRecord[] {
  return existing.filter((item) => item.id !== itemId);
}

export function importedRecordToResolvedEntry(
  item: ImportedComponentRecord,
): ResolvedWebEntry {
  const record: CatalogRecord = {
    id: item.id,
    name: item.name,
    kind: item.kind,
    category: item.category,
    platforms: ['web'],
    status: 'review',
    states: ['default'],
    variants: ['imported'],
    supports: {
      rtl: true,
      dark: true,
      light: true,
      reduced_motion: true,
      keyboard: true,
    },
    implementations: {
      web: item.filePath,
    },
    provenance: {
      type: 'external-reference',
      source_id: item.repoFullName,
      license: item.license,
      attribution_required: true,
    },
  };

  const rawSearch = [
    item.id,
    item.name,
    item.titleAr,
    item.descriptionAr,
    item.category,
    item.repoFullName,
    item.filePath,
    item.license,
    'مستورد',
    'github',
    ...item.synonymsAr,
  ]
    .join(' ')
    .toLowerCase();

  return {
    record,
    section: item.section,
    meta: {
      titleAr: item.titleAr,
      descriptionAr: item.descriptionAr,
      exportName: item.name,
      packageName: item.repoFullName,
      props: item.props,
      codeExample: () => item.codeSnippet,
      supportsReplay: false,
    },
    previewStatus: 'live',
    componentKey: item.name,
    canonicalId: null,
    canCopyCode: item.codeSnippet.trim().length > 0,
    dependencies: item.dependencies.length > 0 ? item.dependencies : [item.repoFullName],
    synonymsAr: item.synonymsAr,
    sourceRecord: {
      id: item.repoFullName,
      type: 'external-reference',
      repository: item.repoUrl,
      license: item.license,
      version: item.commitSha.slice(0, 7),
      status: 'review',
      notes: `مستورد من ${item.filePath}`,
    },
    githubSourceUrl: isSafeHttpUrl(item.fileUrl) ? item.fileUrl : item.repoUrl,
    normalizedSearchText: rawSearch,
    isTrial: false,
  };
}

export function loadImportedComponents(): ImportedComponentRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    return parseImportedComponents(window.localStorage.getItem(IMPORTED_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function saveImportedComponents(items: ImportedComponentRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(IMPORTED_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(IMPORTED_CHANGE_EVENT, { detail: items }));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function subscribeImportedComponents(
  onChange: (items: ImportedComponentRecord[]) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const onCustom = () => onChange(loadImportedComponents());
  const onStorage = (event: StorageEvent) => {
    if (event.key === IMPORTED_STORAGE_KEY) {
      onChange(loadImportedComponents());
    }
  };
  window.addEventListener(IMPORTED_CHANGE_EVENT, onCustom);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(IMPORTED_CHANGE_EVENT, onCustom);
    window.removeEventListener('storage', onStorage);
  };
}

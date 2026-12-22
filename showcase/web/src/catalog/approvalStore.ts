import type { ResolvedWebEntry } from '../registry/webRegistry';

export type ApprovalStatus = 'approved' | 'review' | 'draft';

export const APPROVAL_STORAGE_KEY = 'kayan-ui:approvals:v1';
export const APPROVAL_CHANGE_EVENT = 'kayan-ui:approvals-changed';

export interface ApprovalStatusOption {
  value: ApprovalStatus;
  labelAr: string;
}

export const APPROVAL_STATUS_OPTIONS: ApprovalStatusOption[] = [
  { value: 'approved', labelAr: 'معتمد' },
  { value: 'review', labelAr: 'قيد المراجعة' },
  { value: 'draft', labelAr: 'مسوّدة' },
];

const VALID_APPROVAL_STATUSES = new Set<ApprovalStatus>(['approved', 'review', 'draft']);

export function isApprovalStatus(value: unknown): value is ApprovalStatus {
  return typeof value === 'string' && VALID_APPROVAL_STATUSES.has(value as ApprovalStatus);
}

export function normalizeApprovalStatus(value: string): ApprovalStatus {
  if (isApprovalStatus(value)) return value;
  return 'review';
}

export type ApprovalOverridesMap = Record<string, ApprovalStatus>;

export function parseApprovalOverrides(raw: string | null): ApprovalOverridesMap {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: ApprovalOverridesMap = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (key.length > 0 && key.length <= 160 && isApprovalStatus(val)) {
        out[key] = val;
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function getEffectiveStatus(
  itemId: string,
  baseStatus: string,
  overrides: ApprovalOverridesMap,
): string {
  const override = overrides[itemId];
  return override ?? baseStatus;
}

export function applyApprovalOverride(
  overrides: ApprovalOverridesMap,
  itemId: string,
  nextStatus: ApprovalStatus,
  baseStatus: string,
): ApprovalOverridesMap {
  const next: ApprovalOverridesMap = { ...overrides };
  if (nextStatus === baseStatus) {
    delete next[itemId];
  } else {
    next[itemId] = nextStatus;
  }
  return next;
}

export function toggleApprovedStatus(currentStatus: string): ApprovalStatus {
  return currentStatus === 'approved' ? 'review' : 'approved';
}

export function withApprovalOverrides(
  entries: ResolvedWebEntry[],
  overrides: ApprovalOverridesMap,
): ResolvedWebEntry[] {
  return entries.map((entry) => {
    const effective = getEffectiveStatus(entry.record.id, entry.record.status, overrides);
    if (effective === entry.record.status) return entry;
    return {
      ...entry,
      record: {
        ...entry.record,
        status: effective,
      },
    };
  });
}

export function loadApprovalOverrides(): ApprovalOverridesMap {
  if (typeof window === 'undefined') return {};
  try {
    return parseApprovalOverrides(window.localStorage.getItem(APPROVAL_STORAGE_KEY));
  } catch {
    return {};
  }
}

export function saveApprovalOverrides(overrides: ApprovalOverridesMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(APPROVAL_STORAGE_KEY, JSON.stringify(overrides));
    window.dispatchEvent(new CustomEvent(APPROVAL_CHANGE_EVENT, { detail: overrides }));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function setItemApprovalStatus(
  itemId: string,
  nextStatus: ApprovalStatus,
  baseStatus: string,
): ApprovalOverridesMap {
  const current = loadApprovalOverrides();
  const updated = applyApprovalOverride(current, itemId, nextStatus, baseStatus);
  saveApprovalOverrides(updated);
  return updated;
}

export function subscribeApprovalOverrides(
  onChange: (overrides: ApprovalOverridesMap) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const onCustom = () => onChange(loadApprovalOverrides());
  const onStorage = (event: StorageEvent) => {
    if (event.key === APPROVAL_STORAGE_KEY) {
      onChange(loadApprovalOverrides());
    }
  };
  window.addEventListener(APPROVAL_CHANGE_EVENT, onCustom);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(APPROVAL_CHANGE_EVENT, onCustom);
    window.removeEventListener('storage', onStorage);
  };
}

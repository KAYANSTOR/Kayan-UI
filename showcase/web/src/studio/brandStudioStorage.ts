import {
  createInitialStudioWorkspace,
  type AppliedScopeSnapshot,
  type StudioDraftRecord,
  type StudioWorkspaceState,
  validateImportedBrandDocument,
} from './brandStudioModel';

export const STUDIO_STORAGE_KEY = 'kayan-ui-brand-studio-v2';

export interface PersistedStudioState {
  schemaVersion: 2;
  activeDraftId: string;
  drafts: StudioDraftRecord[];
  appliedScope: AppliedScopeSnapshot | null;
}

export function createDefaultPersistedState(): PersistedStudioState {
  const initialWorkspace = createInitialStudioWorkspace();
  const initialDraft: StudioDraftRecord = {
    id: 'draft-default',
    name: 'مسودة الهوية الرئيسية',
    version: 1,
    updatedAt: new Date().toISOString(),
    workspace: initialWorkspace,
  };
  return {
    schemaVersion: 2,
    activeDraftId: initialDraft.id,
    drafts: [initialDraft],
    appliedScope: null,
  };
}

export function loadStudioPersistedState(): PersistedStudioState {
  if (typeof window === 'undefined') {
    return createDefaultPersistedState();
  }
  try {
    const raw = window.localStorage.getItem(STUDIO_STORAGE_KEY);
    if (!raw) return createDefaultPersistedState();
    const parsed = JSON.parse(raw) as Partial<PersistedStudioState>;
    if (
      !parsed ||
      parsed.schemaVersion !== 2 ||
      !Array.isArray(parsed.drafts) ||
      parsed.drafts.length === 0
    ) {
      return createDefaultPersistedState();
    }

    const validDrafts = parsed.drafts.filter((d) => {
      const check = validateImportedBrandDocument({
        schemaVersion: 2,
        exportedAt: d.updatedAt ?? new Date().toISOString(),
        source: 'kayan-ui-brand-studio-local',
        draftName: d.name,
        draftVersion: d.version,
        workspace: d.workspace,
      });
      return check.ok;
    });

    if (validDrafts.length === 0) {
      return createDefaultPersistedState();
    }

    const activeId = validDrafts.some((d) => d.id === parsed.activeDraftId)
      ? (parsed.activeDraftId as string)
      : validDrafts[0].id;

    return {
      schemaVersion: 2,
      activeDraftId: activeId,
      drafts: validDrafts,
      appliedScope: parsed.appliedScope ?? null,
    };
  } catch {
    return createDefaultPersistedState();
  }
}

export function saveStudioPersistedState(state: PersistedStudioState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or storage restriction inside embedded frames
  }
}

export function getActiveDraft(state: PersistedStudioState): StudioDraftRecord {
  return (
    state.drafts.find((d) => d.id === state.activeDraftId) ??
    state.drafts[0]
  );
}

export function cloneWorkspace(ws: StudioWorkspaceState): StudioWorkspaceState {
  return JSON.parse(JSON.stringify(ws)) as StudioWorkspaceState;
}

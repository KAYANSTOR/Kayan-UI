import {
  STUDIO_SCHEMA_VERSION,
  migrateStudioConfig,
  type StudioItemConfig,
  type StudioItemSchema,
} from './studioSchema';
import type { ResolvedWebEntry } from '../registry/webRegistry';

export const COMPONENT_STUDIO_STORAGE_KEY = 'kayan-ui:component-studio-presets:v1';

export interface SavedStudioPreset {
  id: string;
  itemId: string;
  name: string;
  schemaVersion: typeof STUDIO_SCHEMA_VERSION;
  createdAt: string;
  updatedAt: string;
  config: StudioItemConfig;
}

export type StudioPresetsStore = Record<string, SavedStudioPreset[]>;

const MAX_PRESETS_PER_ITEM = 25;
const MAX_PRESET_NAME_LEN = 60;

function hasLocalStorage(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function sanitizePresetName(raw: string): string {
  return raw.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, MAX_PRESET_NAME_LEN);
}

export function parsePresetsStore(rawJson: string | null): StudioPresetsStore {
  if (!rawJson) return {};
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean: StudioPresetsStore = {};
    for (const [itemId, list] of Object.entries(parsed)) {
      if (!Array.isArray(list) || !itemId || typeof itemId !== 'string') continue;
      const validList: SavedStudioPreset[] = [];
      for (const item of list) {
        if (!item || typeof item !== 'object') continue;
        const rec = item as Partial<SavedStudioPreset>;
        if (
          typeof rec.id !== 'string' ||
          typeof rec.name !== 'string' ||
          rec.itemId !== itemId ||
          !rec.config ||
          typeof rec.config !== 'object'
        ) {
          continue;
        }
        validList.push({
          id: rec.id,
          itemId,
          name: sanitizePresetName(rec.name) || 'إعداد محفوظ',
          schemaVersion:
            typeof rec.schemaVersion === 'number'
              ? (STUDIO_SCHEMA_VERSION as typeof STUDIO_SCHEMA_VERSION)
              : STUDIO_SCHEMA_VERSION,
          createdAt: typeof rec.createdAt === 'string' ? rec.createdAt : new Date().toISOString(),
          updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : new Date().toISOString(),
          config: rec.config as StudioItemConfig,
        });
      }
      if (validList.length > 0) {
        clean[itemId] = validList.slice(0, MAX_PRESETS_PER_ITEM);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function loadAllStudioPresets(): StudioPresetsStore {
  if (!hasLocalStorage()) return {};
  try {
    return parsePresetsStore(window.localStorage.getItem(COMPONENT_STUDIO_STORAGE_KEY));
  } catch {
    return {};
  }
}

export function saveAllStudioPresets(store: StudioPresetsStore): boolean {
  if (!hasLocalStorage()) return false;
  try {
    window.localStorage.setItem(COMPONENT_STUDIO_STORAGE_KEY, JSON.stringify(store));
    return true;
  } catch {
    return false;
  }
}

export function getPresetsForItem(store: StudioPresetsStore, itemId: string): SavedStudioPreset[] {
  return store[itemId] ?? [];
}

export function saveNamedPreset(
  store: StudioPresetsStore,
  itemId: string,
  name: string,
  config: StudioItemConfig,
  nowIso: string = new Date().toISOString(),
  idSeed?: string,
): { store: StudioPresetsStore; preset: SavedStudioPreset } {
  const cleanName = sanitizePresetName(name);
  if (!cleanName) {
    throw new Error('يرجى إدخال اسم واضح للإعداد قبل الحفظ.');
  }
  const safeConfig: StudioItemConfig = {
    schemaVersion: STUDIO_SCHEMA_VERSION,
    itemId,
    presetId: config.presetId,
    values: { ...config.values },
    design: { ...config.design },
    motion: { ...config.motion },
  };
  const id = idSeed ?? `preset-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const preset: SavedStudioPreset = {
    id,
    itemId,
    name: cleanName,
    schemaVersion: STUDIO_SCHEMA_VERSION,
    createdAt: nowIso,
    updatedAt: nowIso,
    config: safeConfig,
  };
  const existing = store[itemId] ?? [];
  const nextList = [preset, ...existing].slice(0, MAX_PRESETS_PER_ITEM);
  return {
    store: {
      ...store,
      [itemId]: nextList,
    },
    preset,
  };
}

export function renameNamedPreset(
  store: StudioPresetsStore,
  itemId: string,
  presetId: string,
  newName: string,
  nowIso: string = new Date().toISOString(),
): StudioPresetsStore {
  const cleanName = sanitizePresetName(newName);
  if (!cleanName) return store;
  const list = store[itemId];
  if (!list) return store;
  return {
    ...store,
    [itemId]: list.map((p) =>
      p.id === presetId ? { ...p, name: cleanName, updatedAt: nowIso } : p,
    ),
  };
}

export function deleteNamedPreset(
  store: StudioPresetsStore,
  itemId: string,
  presetId: string,
): StudioPresetsStore {
  const list = store[itemId];
  if (!list) return store;
  const nextList = list.filter((p) => p.id !== presetId);
  const nextStore = { ...store };
  if (nextList.length === 0) {
    delete nextStore[itemId];
  } else {
    nextStore[itemId] = nextList;
  }
  return nextStore;
}

export function restoreSavedPreset(
  preset: SavedStudioPreset,
  entry: ResolvedWebEntry,
  schema?: StudioItemSchema,
): StudioItemConfig {
  return migrateStudioConfig(preset.config, entry, schema);
}

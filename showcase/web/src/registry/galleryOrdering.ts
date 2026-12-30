import {
  groupEntriesByGallerySection,
  type GallerySectionId,
  type ResolvedWebEntry,
} from './webRegistry';

export interface GalleryDisplayGroup {
  id: string;
  sectionId?: GallerySectionId;
  titleAr: string;
  subtitleAr: string;
  isRecent?: boolean;
  items: ResolvedWebEntry[];
}

export interface BuildGalleryDisplayGroupsParams {
  filteredEntries: ResolvedWebEntry[];
  activeSection: GallerySectionId | 'all';
  newestOrderedIds: readonly string[];
}

/**
 * Pure gallery grouping & ordering helper:
 * - When `activeSection === 'all'`, lifts newly added components (`newestOrderedIds`)
 *   into a dedicated top section ("المكوّنات المضافة حديثًا") without duplicating them
 *   in the category groups below.
 * - When a specific category is selected, places any matching newly added components
 *   first within that category while preserving canonical ordering for the rest.
 */
export function buildGalleryDisplayGroups({
  filteredEntries,
  activeSection,
  newestOrderedIds,
}: BuildGalleryDisplayGroupsParams): GalleryDisplayGroup[] {
  const priorityById = new Map<string, number>();
  newestOrderedIds.forEach((id, index) => {
    if (!priorityById.has(id)) {
      priorityById.set(id, index);
    }
  });

  if (activeSection === 'all') {
    const recentItems: ResolvedWebEntry[] = [];
    const remainingItems: ResolvedWebEntry[] = [];

    for (const entry of filteredEntries) {
      if (priorityById.has(entry.record.id)) {
        recentItems.push(entry);
      } else {
        remainingItems.push(entry);
      }
    }

    recentItems.sort(
      (a, b) =>
        (priorityById.get(a.record.id) ?? Number.MAX_SAFE_INTEGER) -
        (priorityById.get(b.record.id) ?? Number.MAX_SAFE_INTEGER),
    );

    const standardGroups: GalleryDisplayGroup[] = groupEntriesByGallerySection(
      remainingItems,
      false,
    ).map((group) => ({
      id: group.section.id,
      sectionId: group.section.id,
      titleAr: group.section.titleAr,
      subtitleAr: group.section.subtitleAr,
      items: group.items,
    }));

    if (recentItems.length === 0) {
      return standardGroups;
    }

    const recentGroup: GalleryDisplayGroup = {
      id: 'recently-added',
      titleAr: 'المكوّنات المضافة حديثًا',
      subtitleAr:
        'أحدث مكوّنات Kayan UI المضافة: الموجة 3 · دفعة 1 (Tremor، Magic UI، Resizable Panels، Vaul، Sonner، Cult UI)، تليها الموجة 2 المكتملة (14 مكوّنًا عبر 3 دفعات) ومراحل الخطة 2–11.',
      isRecent: true,
      items: recentItems,
    };

    return [recentGroup, ...standardGroups];
  }

  return groupEntriesByGallerySection(filteredEntries, false).map((group) => {
    const sortedItems = [...group.items].sort((a, b) => {
      const pa = priorityById.get(a.record.id);
      const pb = priorityById.get(b.record.id);
      if (pa !== undefined && pb !== undefined) return pa - pb;
      if (pa !== undefined) return -1;
      if (pb !== undefined) return 1;
      return 0;
    });

    return {
      id: group.section.id,
      sectionId: group.section.id,
      titleAr: group.section.titleAr,
      subtitleAr: group.section.subtitleAr,
      items: sortedItems,
    };
  });
}

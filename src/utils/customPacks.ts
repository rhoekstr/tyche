import { storageGet, storageSet } from '@/utils/storage'
import type { ManifestEntry, Pack } from '@/types/pack'

const CUSTOM_PACKS_KEY = 'custom-packs'

export function loadCustomPacks(): Pack[] {
  return storageGet<Pack[]>(CUSTOM_PACKS_KEY) ?? []
}

export function findCustomPack(id: string): Pack | undefined {
  return loadCustomPacks().find((p) => p.id === id)
}

/** The user's lists in the shape Home shows. Imported ones can lack any of these details. */
export function customListEntries(): Pick<ManifestEntry, 'id' | 'meta'>[] {
  return loadCustomPacks().map(({ id, meta, items }) => {
    const count = items?.length ?? 0
    return {
      id,
      meta: {
        ...meta,
        title: meta?.title || id,
        description: meta?.description ?? '',
        icon: meta?.icon || '📋',
        tags: meta?.tags ?? [],
        hierarchy: { level1: 'Your Lists', level2: `${count} ${count === 1 ? 'item' : 'items'}` },
      },
    }
  })
}

export function saveCustomPack(pack: Pack) {
  const existing = loadCustomPacks()
  storageSet(CUSTOM_PACKS_KEY, [...existing.filter((p) => p.id !== pack.id), pack])
}

export function deleteCustomPack(id: string) {
  storageSet(CUSTOM_PACKS_KEY, loadCustomPacks().filter((p) => p.id !== id))
}

import { inferDefaultAnimation } from '@/utils/inferAnimation'
import { storageGet, storageSet } from '@/utils/storage'
import type { Pack } from '@/types/pack'

const CUSTOM_PACKS_KEY = 'custom-packs'

/** The user's own lists. Imported ones can lack any detail, so gaps are filled in here. */
export function loadCustomPacks(): Pack[] {
  const saved = storageGet<(Partial<Pack> & { id: string })[]>(CUSTOM_PACKS_KEY) ?? []
  return saved.map((pack) => {
    const items = Array.isArray(pack.items) ? pack.items : []
    const title = pack.meta?.title || pack.id
    return {
      version: '1.0',
      ...pack,
      items,
      meta: {
        source: 'custom',
        ...pack.meta,
        title,
        description: pack.meta?.description ?? '',
        icon: pack.meta?.icon || '📋',
        defaultAnimation: pack.meta?.defaultAnimation ?? inferDefaultAnimation(items.length),
        tags: pack.meta?.tags ?? [],
        hierarchy: pack.meta?.hierarchy ?? { level1: 'Custom', level2: title },
      },
    }
  })
}

export function findCustomPack(id: string): Pack | undefined {
  return loadCustomPacks().find((p) => p.id === id)
}

export function saveCustomPack(pack: Pack) {
  const existing = loadCustomPacks()
  storageSet(CUSTOM_PACKS_KEY, [...existing.filter((p) => p.id !== pack.id), pack])
}

export function deleteCustomPack(id: string) {
  storageSet(CUSTOM_PACKS_KEY, loadCustomPacks().filter((p) => p.id !== id))
}

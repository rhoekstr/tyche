import { registerPack } from '@/hooks/usePacks'
import { storageGet, storageSet } from '@/utils/storage'
import type { Pack } from '@/types/pack'

const CUSTOM_PACKS_KEY = 'custom-packs'

export function loadCustomPacks(): Pack[] {
  return storageGet<Pack[]>(CUSTOM_PACKS_KEY) ?? []
}

export function saveCustomPack(pack: Pack) {
  const existing = loadCustomPacks()
  storageSet(CUSTOM_PACKS_KEY, [...existing.filter((p) => p.id !== pack.id), pack])
  registerPack(pack)
}

export function deleteCustomPack(id: string) {
  storageSet(CUSTOM_PACKS_KEY, loadCustomPacks().filter((p) => p.id !== id))
}

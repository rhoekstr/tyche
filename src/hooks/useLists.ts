import { useMemo, useState } from 'react'
import { useManifest } from '@/hooks/usePacks'
import { loadCustomPacks } from '@/utils/customPacks'
import type { ManifestEntry } from '@/types/pack'

export type ListEntry = Pick<ManifestEntry, 'id' | 'meta'>

/** Every list there is to pick from: the user's own, and the built-in ones. */
export function useLists() {
  const { manifest, loading, error } = useManifest()
  const [yours] = useState<ListEntry[]>(() =>
    loadCustomPacks().map(({ id, meta, items }) => {
      const count = `${items.length} ${items.length === 1 ? 'item' : 'items'}`
      return { id, meta: { ...meta, hierarchy: { level1: 'Your Lists', level2: count } } }
    }),
  )
  const builtIn = useMemo<ListEntry[]>(() => {
    // A list of the user's with a built-in list's id replaces it.
    const ids = new Set(yours.map((e) => e.id))
    return (manifest?.packs ?? []).filter((e) => !ids.has(e.id))
  }, [yours, manifest])

  return { yours, builtIn, loading, error }
}

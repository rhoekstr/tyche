import { useEffect, useState } from 'react'
import { findCustomPack } from '@/utils/customPacks'
import type { Manifest, Pack } from '@/types/pack'

const MANIFEST_URL = `${import.meta.env.BASE_URL}data/manifest.json`

const packCache = new Map<string, Pack>()
let manifestCache: Manifest | null = null
let manifestPromise: Promise<Manifest> | null = null

function resolvePackUrl(path: string): string {
  if (path.startsWith('http')) return path
  const trimmed = path.startsWith('/') ? path.slice(1) : path
  return `${import.meta.env.BASE_URL}${trimmed}`
}

async function fetchManifest(): Promise<Manifest> {
  if (manifestCache) return manifestCache
  if (!manifestPromise) {
    manifestPromise = fetch(MANIFEST_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`manifest ${res.status}`)
        return res.json() as Promise<Manifest>
      })
      .then((m) => {
        manifestCache = m
        return m
      })
      .catch((err) => {
        manifestPromise = null
        throw err
      })
  }
  return manifestPromise
}

export async function fetchPack(id: string): Promise<Pack> {
  const cached = packCache.get(id)
  if (cached) return cached
  // Read from storage every time, so edits, imports and deletions show up.
  const custom = findCustomPack(id)
  if (custom) return custom
  const manifest = await fetchManifest()
  const entry = manifest.packs.find((p) => p.id === id)
  if (!entry) throw new Error(`Unknown pack: ${id}`)
  const res = await fetch(resolvePackUrl(entry.path))
  if (!res.ok) throw new Error(`Failed to load pack ${id}: ${res.status}`)
  const pack = (await res.json()) as Pack
  packCache.set(id, pack)
  return pack
}

export function useManifest() {
  const [manifest, setManifest] = useState<Manifest | null>(manifestCache)
  const [error, setError] = useState<Error | null>(null)
  const [loading, setLoading] = useState(!manifestCache)

  useEffect(() => {
    let cancelled = false
    fetchManifest()
      .then((m) => {
        if (!cancelled) setManifest(m)
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { manifest, loading, error }
}

export function usePack(id: string | null | undefined) {
  const [settled, setSettled] = useState<{ id: string; pack?: Pack; error?: Error } | null>(null)

  useEffect(() => {
    if (!id || packCache.has(id)) return
    let cancelled = false
    fetchPack(id)
      .then((pack) => {
        if (!cancelled) setSettled({ id, pack })
      })
      .catch((error: Error) => {
        if (!cancelled) setSettled({ id, error })
      })
    return () => {
      cancelled = true
    }
  }, [id])

  // Ignore an answer that belongs to a previously requested pack.
  const current = settled?.id === id ? settled : null
  const pack = (id && packCache.get(id)) || current?.pack || null
  const error = current?.error ?? null
  return { pack, loading: Boolean(id) && !pack && !error, error }
}

export function registerPack(pack: Pack): void {
  packCache.set(pack.id, pack)
}

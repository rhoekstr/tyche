import { afterEach, expect, it, vi } from 'vitest'
import { fetchPack } from './usePacks'

afterEach(() => vi.unstubAllGlobals())

it('opens a saved custom list that was not created in this visit', async () => {
  const saved = [{ id: 'custom-1', items: [{ value: 'one' }] }]
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => (key === 'tyche:custom-packs' ? JSON.stringify(saved) : null),
  })
  await expect(fetchPack('custom-1')).resolves.toMatchObject(saved[0]!)
})

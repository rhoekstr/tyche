import { afterEach, expect, it, vi } from 'vitest'
import { customListEntries } from './customPacks'

afterEach(() => vi.unstubAllGlobals())

it('fills in the details an imported list can lack', () => {
  const saved = [
    { id: 'mine', meta: { title: 'Mine', tags: ['x'], hierarchy: { level1: 'Food', level2: 'Mine' } }, items: [{ value: 'a' }] },
    { id: 'bare', meta: {}, items: [{ value: 'a' }, { value: 'b' }] },
    { id: 'broken' },
  ]
  vi.stubGlobal('localStorage', { getItem: () => JSON.stringify(saved) })
  const entries = customListEntries()
  expect(entries.map((e) => [e.meta.title, e.meta.hierarchy.level1, e.meta.hierarchy.level2])).toEqual([
    ['Mine', 'Your Lists', '1 item'],
    ['bare', 'Your Lists', '2 items'],
    ['broken', 'Your Lists', '0 items'],
  ])
  expect(entries.map((e) => e.meta.tags)).toEqual([['x'], [], []])
})

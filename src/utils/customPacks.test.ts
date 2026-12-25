import { afterEach, expect, it, vi } from 'vitest'
import { loadCustomPacks } from './customPacks'

afterEach(() => vi.unstubAllGlobals())

it('keeps complete lists as saved, and fills in what an imported one lacks', () => {
  const whole = {
    id: 'mine',
    version: '1.0',
    meta: {
      title: 'Mine',
      description: 'd',
      icon: '🌮',
      defaultAnimation: 'slot',
      tags: ['x'],
      hierarchy: { level1: 'Food', level2: 'Mine' },
      source: 'custom',
    },
    items: [{ value: 'a' }],
  }
  vi.stubGlobal('localStorage', { getItem: () => JSON.stringify([whole, { id: 'broken' }]) })
  const [first, second] = loadCustomPacks()
  expect(first).toEqual(whole)
  expect(second).toMatchObject({ id: 'broken', items: [], meta: { title: 'broken', icon: '📋', tags: [] } })
})

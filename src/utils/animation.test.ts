import { expect, it } from 'vitest'
import { spinProgress } from './animation'

it('keeps spin progress between 0 and 1', () => {
  expect(spinProgress(990, 1000, 1)).toBe(0)
  expect(spinProgress(1250, 1000, 1000)).toBe(0.25)
  expect(spinProgress(5000, 1000, 1)).toBe(1)
})

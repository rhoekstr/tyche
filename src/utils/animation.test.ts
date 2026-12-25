import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { randomItem, runSpin } from './animation'

let queue: Map<number, (now: number) => void>
let id = 0
const nextFrame = (now: number) => {
  const due = [...queue.values()]
  queue.clear()
  due.forEach((run) => run(now))
}

beforeEach(() => {
  queue = new Map()
  vi.stubGlobal('performance', { now: () => 1000 })
  vi.stubGlobal('requestAnimationFrame', (run: (now: number) => void) => (queue.set(++id, run), id))
  vi.stubGlobal('cancelAnimationFrame', (handle: number) => queue.delete(handle))
})
afterEach(() => vi.unstubAllGlobals())

it('runs a spin from 0 to 1 and finishes once', () => {
  const log: (string | number)[] = []
  runSpin(100, { start: () => log.push('start'), frame: (t) => log.push(t), done: () => log.push('done') })
  for (const now of [990, 1050, 1200, 1300]) nextFrame(now)
  expect(log).toEqual(['start', 0, 0.5, 1, 'done'])
})

it('stops when cancelled mid-spin', () => {
  const done = vi.fn()
  const cancel = runSpin(100, { frame() {}, done })
  nextFrame(1050)
  cancel()
  nextFrame(1200)
  expect(done).not.toHaveBeenCalled()
})

it('falls back when there is nothing to pick from', () => {
  expect(randomItem([], { value: 'only' })).toEqual({ value: 'only' })
})

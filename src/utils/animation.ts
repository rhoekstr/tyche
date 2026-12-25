import type { AnimationMode, PackItem } from '@/types/pack'

/** Every animation component takes these props; see Reference.md. */
export interface AnimationProps {
  pool: PackItem[]
  result: PackItem | null
  /** Bumped on each spin to force a re-trigger. */
  spinId: number
  isSpinning: boolean
  onComplete: () => void
  durationMs?: number
}

export const ANIMATION_MODES: { mode: AnimationMode; emoji: string; label: string }[] = [
  { mode: 'slot', emoji: '🎰', label: 'Slot' },
  { mode: 'coin', emoji: '🪙', label: 'Coin' },
  { mode: 'dice', emoji: '🎲', label: 'Dice' },
  { mode: 'card', emoji: '🃏', label: 'Card' },
  { mode: 'rps', emoji: '✊', label: 'RPS' },
]

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

/** A random item to show on a face mid-spin. */
export const randomItem = (pool: PackItem[], fallback: PackItem): PackItem =>
  pool[Math.floor(Math.random() * pool.length)] ?? fallback

interface Spin {
  /** Set up the opening faces, just before the first frame. */
  start?: () => void
  /** Draw one frame. `t` runs from 0 to 1. */
  frame: (t: number, now: number) => void
  /** Settle on the result, right after the last frame. */
  done: () => void
}

/** Run a spin on animation frames. Returns a function that cancels it. */
export function runSpin(durationMs: number, { start, frame, done }: Spin): () => void {
  const startedAt = performance.now()
  const tick = (now: number) => {
    // The first frame's timestamp can fall slightly before `startedAt`.
    const t = Math.min(Math.max((now - startedAt) / durationMs, 0), 1)
    frame(t, now)
    if (t < 1) raf = requestAnimationFrame(tick)
    else done()
  }
  let raf = requestAnimationFrame((now) => {
    start?.()
    tick(now)
  })
  return () => cancelAnimationFrame(raf)
}

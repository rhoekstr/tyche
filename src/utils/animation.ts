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

/** How far through a spin we are, from 0 to 1. The first frame's timestamp can
 *  fall slightly before `start`, so clamp both ends. */
export const spinProgress = (now: number, start: number, durationMs: number) =>
  Math.min(Math.max((now - start) / durationMs, 0), 1)

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

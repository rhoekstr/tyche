import { useCallback, useMemo, useState } from 'react'
import {
  drawWithReplacement,
  drawWithoutReplacement,
  filterItems,
  initDrawState,
  reconcileDrawState,
  type DrawState,
} from '@/utils/randomize'
import type { FilterValues, Pack, PackItem } from '@/types/pack'
import { resolveSampling } from '@/types/pack'

type RandomizerWarning =
  | { kind: 'empty-pool' }
  | { kind: 'pool-exhausted'; mode: 'warn' | 'block' }
  | null

export interface RandomizerApi {
  pool: PackItem[]
  result: PackItem | null
  isSpinning: boolean
  spinId: number
  remaining: number
  showRemaining: boolean
  warning: RandomizerWarning
  canSpin: boolean
  spin: () => void
  markSpinComplete: () => void
  reshuffle: () => void
  acknowledgeWarning: () => void
}

export function useRandomizer(
  pack: Pack | null,
  activeFilters: FilterValues | undefined,
): RandomizerApi {
  const sampling = useMemo(() => (pack ? resolveSampling(pack) : null), [pack])

  const pool = useMemo(() => {
    if (!pack) return []
    return filterItems(pack.items, pack.filters, activeFilters)
  }, [pack, activeFilters])

  const [drawState, setDrawState] = useState<DrawState>(() => initDrawState(pool))
  const [drawStateFor, setDrawStateFor] = useState(pack?.id)

  // A different pack starts with a fresh deck.
  if (pack && pack.id !== drawStateFor) {
    setDrawStateFor(pack.id)
    setDrawState(initDrawState(pool))
  }

  const [result, setResult] = useState<PackItem | null>(null)
  const [isSpinning, setIsSpinning] = useState(false)
  const [spinId, setSpinId] = useState(0)
  const [warning, setWarning] = useState<RandomizerWarning>(null)

  const remainingCount = sampling?.replacement
    ? pool.length
    : drawState.remaining.length

  const canSpin = Boolean(
    pack &&
      !isSpinning &&
      pool.length > 0 &&
      !(warning?.kind === 'pool-exhausted' && warning.mode === 'block'),
  )

  const spin = useCallback(() => {
    if (!pack || !sampling || isSpinning) return
    if (pool.length === 0) {
      setWarning({ kind: 'empty-pool' })
      return
    }

    if (sampling.replacement) {
      const item = drawWithReplacement(pool)
      setResult(item)
      setIsSpinning(true)
      setSpinId((s) => s + 1)
      return
    }

    const reconciled = reconcileDrawState(drawState, pool)
    const filteredRemaining = reconciled.remaining.filter((i) =>
      pool.some((p) => p.value === i.value),
    )
    const workingState: DrawState = {
      remaining: filteredRemaining,
      drawn: reconciled.drawn.filter((i) => pool.some((p) => p.value === i.value)),
    }

    const r = drawWithoutReplacement(workingState, pool)
    setDrawState(r.state)
    setResult(r.item)
    setIsSpinning(true)
    setSpinId((s) => s + 1)

    if (r.poolExhausted) {
      if (sampling.exhaustedBehavior === 'reshuffle') {
        setDrawState(initDrawState(pool))
      } else if (sampling.exhaustedBehavior === 'warn') {
        setWarning({ kind: 'pool-exhausted', mode: 'warn' })
        setDrawState(initDrawState(pool))
      } else {
        setWarning({ kind: 'pool-exhausted', mode: 'block' })
      }
    }
  }, [pack, sampling, pool, isSpinning, drawState])

  const markSpinComplete = useCallback(() => setIsSpinning(false), [])

  const reshuffle = useCallback(() => {
    setDrawState(initDrawState(pool))
    setWarning(null)
  }, [pool])

  const acknowledgeWarning = useCallback(() => setWarning(null), [])

  return {
    pool,
    result,
    isSpinning,
    spinId,
    remaining: remainingCount,
    showRemaining: sampling ? !sampling.replacement : false,
    warning,
    canSpin,
    spin,
    markSpinComplete,
    reshuffle,
    acknowledgeWarning,
  }
}

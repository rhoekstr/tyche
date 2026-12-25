import { useEffect, useRef, useState } from 'react'
import type { PackItem } from '@/types/pack'
import { easeOutCubic, randomItem, runSpin, type AnimationProps } from '@/utils/animation'

const TOTAL_ROTATION = 1440
const HALF_TURNS = TOTAL_ROTATION / 180

/** Flips a two-sided disc or card through four full turns, landing on `result`.
 *  Put `ref` on the element that turns, and show `front` and `back` on its faces. */
export function useFlip({ pool, result, spinId, isSpinning, onComplete }: AnimationProps, durationMs: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [front, setFront] = useState<PackItem | null>(result)
  const [back, setBack] = useState<PackItem | null>(null)

  useEffect(() => {
    const rotate = (deg: number) => {
      if (ref.current) ref.current.style.transform = `rotateY(${deg}deg)`
    }
    if (!isSpinning || !result) {
      rotate(0)
      return
    }

    let lastPhase = 0
    return runSpin(durationMs, {
      start() {
        setFront(randomItem(pool, result))
        setBack(randomItem(pool, result))
      },
      frame(t) {
        const deg = easeOutCubic(t) * TOTAL_ROTATION
        rotate(deg)

        // Change a face only while it is turned away. The front's last hidden
        // half turn locks in the result, so it is already showing by the time
        // the front comes back into view (no swap-pop).
        const phase = Math.floor(deg / 180)
        if (phase === lastPhase) return
        lastPhase = phase
        if (phase % 2 === 0) setBack(randomItem(pool, result))
        else setFront(phase === HALF_TURNS - 1 ? result : randomItem(pool, result))
      },
      done() {
        setFront(result)
        onComplete()
      },
    })
  }, [spinId, isSpinning, result, pool, durationMs, onComplete])

  return { ref, front: isSpinning && result ? front : result, back }
}

import { useCallback, useSyncExternalStore } from 'react'
import { storageGet, storageSet } from '@/utils/storage'
import type { UserPreferences } from '@/types/config'
import { DEFAULT_PREFERENCES } from '@/types/config'

const STORAGE_KEY = 'preferences'

/** Base durations (ms) per animation mode at 1× speed */
const BASE_DURATIONS: Record<string, number> = {
  slot: 1600,
  coin: 1200,
  dice: 1400,
  card: 1000,
  rps: 1300,
}

const SPEED_MULTIPLIER: Record<UserPreferences['animationSpeed'], number> = {
  slow: 2.0,
  normal: 1.0,
  fast: 0.5,
}

/** With motion reduced, animations jump straight to their final frame. */
const REDUCED_DURATION = 1

const osReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const listeners = new Set<() => void>()
let current = loadPreferences()

function loadPreferences(): UserPreferences {
  return { ...DEFAULT_PREFERENCES, ...storageGet<Partial<UserPreferences>>(STORAGE_KEY) }
}

/** True when either the app setting or the device asks for less motion. */
const isMotionReduced = () => current.reducedMotion || osReducedMotion.matches

function publish() {
  // index.css turns off CSS animations and transitions under this attribute.
  document.documentElement.toggleAttribute('data-reduced-motion', isMotionReduced())
  listeners.forEach((notify) => notify())
}

function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => {
    listeners.delete(notify)
  }
}

function updatePreferences(patch: Partial<UserPreferences>) {
  current = { ...current, ...patch }
  storageSet(STORAGE_KEY, current)
  publish()
}

osReducedMotion.addEventListener('change', publish)
// Sync across tabs
window.addEventListener('storage', (e) => {
  if (e.key !== `tyche:${STORAGE_KEY}`) return
  current = loadPreferences()
  publish()
})
publish()

export function usePreferences() {
  const prefs = useSyncExternalStore(subscribe, () => current)
  const reducedMotion = useSyncExternalStore(subscribe, isMotionReduced)

  /** Duration in ms for the given animation mode, adjusted by speed preference */
  const durationFor = useCallback(
    (mode: string): number => {
      if (reducedMotion) return REDUCED_DURATION
      const base = BASE_DURATIONS[mode] ?? 1400
      return Math.round(base * SPEED_MULTIPLIER[prefs.animationSpeed])
    },
    [prefs.animationSpeed, reducedMotion],
  )

  return { prefs, reducedMotion, updatePreferences, durationFor }
}

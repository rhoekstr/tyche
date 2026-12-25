import { createContext, useContext, useSyncExternalStore } from 'react'

function subscribe(notify: () => void) {
  window.addEventListener('popstate', notify)
  return () => window.removeEventListener('popstate', notify)
}

const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/'

/** The path of the page being shown, without a trailing slash. */
export const usePathname = () => useSyncExternalStore(subscribe, currentPath)

export function navigate(to: string) {
  if (to === window.location.pathname) return
  window.history.pushState(null, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export const PageId = createContext<string | undefined>(undefined)

/** The last part of the path, on a page registered as "/something/:id". */
export const usePageId = () => useContext(PageId)

export function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment)
  } catch {
    return segment
  }
}

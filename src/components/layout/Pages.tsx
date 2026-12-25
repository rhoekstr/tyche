import type { ReactNode } from 'react'
import { decodeSegment, PageId, usePathname } from '@/utils/navigation'

/** Shows the page for the current path. "/pack/:id" matches any single id. */
export default function Pages({ pages }: { pages: Record<string, ReactNode> }) {
  const path = usePathname()
  if (Object.hasOwn(pages, path)) return pages[path]

  const slash = path.lastIndexOf('/')
  const page = pages[`${path.slice(0, slash)}/:id`]
  return page ? <PageId.Provider value={decodeSegment(path.slice(slash + 1))}>{page}</PageId.Provider> : null
}

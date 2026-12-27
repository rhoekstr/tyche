import { useEffect, type ReactNode } from 'react'
import { decodeSegment, PageId, usePathname } from '@/utils/navigation'
import { pageTitle, SITE_URL } from '@/utils/pageInfo'

/** Shows the page for the current path. "/pack/:id" matches any single id. */
export default function Pages({ pages }: { pages: Record<string, ReactNode> }) {
  const path = usePathname()

  // Keep the tab title and the address phones share in step with the page.
  // A list's page sets its own title once the list has loaded.
  useEffect(() => {
    const title = pageTitle(path)
    if (title) document.title = title
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + path)
  }, [path])

  if (Object.hasOwn(pages, path)) return pages[path]

  const slash = path.lastIndexOf('/')
  const page = pages[`${path.slice(0, slash)}/:id`]
  return page ? <PageId.Provider value={decodeSegment(path.slice(slash + 1))}>{page}</PageId.Provider> : null
}

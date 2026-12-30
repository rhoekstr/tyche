import { readFileSync } from 'node:fs'
import type { Plugin } from 'vite'
import type { Manifest, Pack } from '../src/types/pack.ts'
import { listTitle, PAGES, SITE_URL } from '../src/utils/pageInfo.ts'

export interface Page {
  path: string
  title: string
  description: string
}

const IMAGE_ALT = 'Tyche: the World Cuisines list, with its slot machine reel stopped on Italian.'

const readJson = <T>(path: string) => JSON.parse(readFileSync(`public/${path}`, 'utf8')) as T

/** Every page of the site: the fixed ones, then one for each built-in list. */
export function allPages(): Page[] {
  const fixed = Object.entries(PAGES).map(([path, info]) => ({ path, ...info }))
  const lists = readJson<Manifest>('data/manifest.json').packs.map((entry) => {
    const { items } = readJson<Pack>(entry.path)
    const [a, b, c] = items.map((item) => item.value)
    return {
      path: `/pack/${entry.id}`,
      title: listTitle(entry.meta.title),
      description: `${entry.meta.description} ${items.length} to choose from, including ${a}, ${b} and ${c}.`,
    }
  })
  return [...fixed, ...lists]
}

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function head({ path, title, description }: Page): string {
  const url = SITE_URL + path
  const meta = (kind: 'name' | 'property', key: string, value: string) =>
    `<meta ${kind}="${key}" content="${escape(value)}" />`
  const tags = [
    `<title>${escape(title)}</title>`,
    meta('name', 'description', description),
    `<link rel="canonical" href="${escape(url)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'awryLabs'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', `${SITE_URL}/share.jpg`),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', IMAGE_ALT),
    meta('name', 'twitter:card', 'summary_large_image'),
  ]
  if (path === '/') {
    const site = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Tyche', url }
    tags.push(`<script type="application/ld+json">${JSON.stringify(site)}</script>`)
  }
  return tags.join('\n    ')
}

/** What a reader without JavaScript gets. The app replaces it when it starts. */
function intro({ path, title, description }: Page): string {
  const about =
    'Tyche is a free random picker that runs in your browser, with no account and no tracking. ' +
    'Choose a ready-made list or write your own, then spin a slot machine, coin, die, card or prism to get an answer.'
  const more = '<p><a href="https://awrylabs.com/tyche.html">About Tyche</a></p>'
  const own = path === '/' ? '' : `<h2>${escape(title)}</h2>`
  return `<div id="intro"><h1>Tyche</h1>${own}<p>${escape(description)}</p><p>${about}</p>${more}</div>`
}

export const renderPage = (template: string, page: Page) =>
  template.replace('<!--page-head-->', () => head(page)).replace('<!--page-intro-->', () => intro(page))

export const sitemap = (pages: Page[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path }) => `  <url><loc>${escape(SITE_URL + path)}</loc></url>`).join('\n')}
</urlset>
`

/** Writes an HTML file for every page. GitHub Pages serves about.html at /about,
 *  where about/index.html would redirect to /about/. */
export function pages(): Plugin {
  return {
    name: 'tyche-pages',
    enforce: 'post',
    transformIndexHtml(html, { server, originalUrl }) {
      if (!server) return html
      const all = allPages()
      const path = originalUrl?.split('?')[0]
      return renderPage(html, all.find((page) => page.path === path) ?? all[0]!)
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('The build made no index.html')
      const template = String(index.source)
      const all = allPages()
      for (const page of all) {
        const source = renderPage(template, page)
        if (page.path === '/') index.source = source
        else this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}.html`, source })
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(all) })
    },
  }
}

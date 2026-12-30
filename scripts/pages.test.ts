import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { allPages, renderPage, sitemap } from './pages'

const pages = allPages()
const template = readFileSync('index.html', 'utf8')

describe('pages', () => {
  it('gives every page its own path, title and description', () => {
    for (const key of ['path', 'title', 'description'] as const) {
      expect(new Set(pages.map((p) => p[key])).size).toBe(pages.length)
    }
  })

  it('points each page at its own address, and lists it in the sitemap', () => {
    const map = sitemap(pages)
    for (const page of pages) {
      const url = `https://tyche.awrylabs.com${page.path}`
      expect(renderPage(template, page)).toContain(`<link rel="canonical" href="${url}" />`)
      expect(map).toContain(`<loc>${url}</loc>`)
      expect(renderPage(template, page)).toContain('<a href="https://awrylabs.com/tyche.html">About Tyche</a>')
    }
  })

  it('escapes text and fills both places in the template', () => {
    const html = renderPage(template, { path: '/x', title: 'A & "B"', description: '<b> $& it' })
    expect(html).toContain('<title>A &amp; &quot;B&quot;</title>')
    expect(html).toContain('<p>&lt;b&gt; $&amp; it</p>')
    expect(html).not.toContain('<!--page-')
  })
})

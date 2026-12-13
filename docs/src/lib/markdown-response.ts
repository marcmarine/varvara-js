import { stripPreviewMarkers } from './docs-markdown'

export const SITE_URL = 'https://varvara.js.org'

// Serves a docs page's Markdown source, with absolute links so it can be read
// outside the site
export function markdownResponse(body = ''): Response {
  const markdown = stripPreviewMarkers(body).replace(/\]\(\//g, `](${SITE_URL}/`)
  return new Response(`${markdown.trim()}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}

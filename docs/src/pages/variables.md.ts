import { getEntry } from 'astro:content'
import type { APIRoute } from 'astro'
import { markdownResponse, mdxToMarkdown } from '../lib/mdx-to-markdown'

export const GET: APIRoute = async () => {
  const entry = await getEntry('docs', 'variables')
  return markdownResponse(mdxToMarkdown(entry?.body ?? ''))
}

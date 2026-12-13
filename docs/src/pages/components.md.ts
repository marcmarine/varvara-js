import { getCollection } from 'astro:content'
import type { APIRoute } from 'astro'
import { markdownResponse, SITE_URL } from '../lib/mdx-to-markdown'

export const GET: APIRoute = async () => {
  const components = await getCollection('components')
  const links = [
    ...components.map(({ id, data }) => ({ title: data.title, href: `/components/${id}.md` })),
    { title: 'Code Block', href: '/code-block.md' },
  ].sort((a, b) => a.title.localeCompare(b.title))

  return markdownResponse(`# Components

Every Varvara CSS component, as plain class names. Each page lists the component's CSS variables and example markup.

${links.map(({ title, href }) => `- [${title}](${SITE_URL}${href})`).join('\n')}
`)
}

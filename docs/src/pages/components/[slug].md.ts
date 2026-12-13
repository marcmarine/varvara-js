import { type CollectionEntry, getCollection } from 'astro:content'
import type { APIRoute, GetStaticPaths } from 'astro'
import { markdownResponse, mdxToMarkdown } from '../../lib/mdx-to-markdown'

export const getStaticPaths = (async () => {
  const components = await getCollection('components')
  return components.map((component) => ({
    params: { slug: component.id },
    props: component,
  }))
}) satisfies GetStaticPaths

export const GET: APIRoute<CollectionEntry<'components'>> = ({ props }) =>
  markdownResponse(mdxToMarkdown(props.body ?? ''))

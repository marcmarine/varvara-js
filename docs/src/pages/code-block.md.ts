import type { APIRoute } from 'astro'
import { markdownResponse, mdxToMarkdown } from '../lib/mdx-to-markdown'
import * as page from './code-block.mdx'
import source from './code-block.mdx?raw'

export const GET: APIRoute = () =>
  markdownResponse(
    mdxToMarkdown(source, {
      // The page's exports, such as DEMO_CODE, are used in its code blocks
      scope: page,
      intro: `# Code Block

A reusable Web Component, \`<va-code-block>\`, that renders code blocks with syntax highlighting and a copy button. Published as the separate \`va-code-block\` package; styled with Varvara CSS.

This component is in an early development stage. Check the [changelog](https://github.com/marcmarine/varvara-js/releases?q=va-code-block&expanded=true) to stay up to date with the latest changes.`,
    }),
  )

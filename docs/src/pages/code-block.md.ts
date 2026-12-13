import { getEntry } from 'astro:content'
import type { APIRoute } from 'astro'
import { markdownResponse } from '../lib/markdown-response'

// The page's header lives in code-block.astro, so it's repeated here
const INTRO = `# Code Block

A reusable Web Component, \`<va-code-block>\`, that renders code blocks with syntax highlighting and a copy button. Published as the separate \`va-code-block\` package; styled with Varvara CSS.

This component is in an early development stage. Check the [changelog](https://github.com/marcmarine/varvara-js/releases?q=va-code-block&expanded=true) to stay up to date with the latest changes.`

export const GET: APIRoute = async () =>
  markdownResponse(`${INTRO}\n\n${(await getEntry('docs', 'code-block'))?.body ?? ''}`)

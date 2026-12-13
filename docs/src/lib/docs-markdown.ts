// Sätteri plugin that renders the docs Markdown with the site's components: code blocks become
// <va-code-block>, and code blocks marked `preview` also render their HTML live.

import type { MdastPluginDefinition } from 'satteri'

const escapeHtml = (code: string) =>
  code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function codeBlock(code: string, language: string): string {
  return `<va-code-block language="${language}"><pre><code class="language-${language}">${escapeHtml(code)}</code></pre></va-code-block>`
}

// Same markup as the Example component
function example(code: string, language: string): string {
  return `<div class="mb-8">
<div class="p-8 flex items-center justify-center aspect-[16/8] bg-black/5 [&>va-code-block]:w-full">${code}</div>
${codeBlock(code, language)}
</div>`
}

export const docsPlugin: MdastPluginDefinition = {
  name: 'docs',
  code(node, ctx) {
    const language = node.lang ?? 'text'
    const value =
      node.meta === 'preview' ? example(node.value, language) : codeBlock(node.value, language)
    ctx.replaceNode(node, { type: 'html', value })
  },
  table(node, ctx) {
    ctx.setField(node, 'data', { hProperties: { class: 'va-table' } })
  },
  blockquote(node, ctx) {
    ctx.setField(node, 'data', {
      hProperties: { class: 'p-4 mb-4 font-medium border [&>p]:m-0 [&>p]:!px-0' },
    })
  },
}

// The `preview` marker only matters to the site, so the Markdown served to
// LLMs/agents leaves it out
export function stripPreviewMarkers(markdown: string): string {
  return markdown.replace(/^(```\w*) preview$/gm, '$1')
}

// The first example with a preview, used on the components index
export function firstPreview(markdown: string): string | undefined {
  return /^```html preview\n([\s\S]*?)\n```$/m.exec(markdown)?.[1]
}

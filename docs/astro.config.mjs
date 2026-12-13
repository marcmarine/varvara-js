import { satteri } from '@astrojs/markdown-satteri'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import { defineConfig } from 'astro/config'
import { docsPlugin } from './src/lib/docs-markdown'

export default defineConfig({
  site: 'https://varvara.js.org',
  integrations: [mdx(), react()],
  markdown: {
    // Code blocks are rendered as <va-code-block> by docsPlugin
    syntaxHighlight: false,
    processor: satteri({ mdastPlugins: [docsPlugin] }),
  },
})

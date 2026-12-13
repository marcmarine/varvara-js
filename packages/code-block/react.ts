// Types only: adds `<va-code-block>` to React's JSX with `import type {} from 'va-code-block/react'`
import type { DetailedHTMLProps, HTMLAttributes } from 'react'
import type { VaCodeBlock } from './index.js'

export interface VaCodeBlockAttributes
  extends DetailedHTMLProps<HTMLAttributes<VaCodeBlock>, VaCodeBlock> {
  /** Code to render; takes precedence over child content */
  text?: string
  /** Language used when the code has no `language-*` class */
  language?: string
  /** Alias of `language` */
  lang?: string
  /** `data-label` or language of the initially selected block */
  selected?: string
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'va-code-block': VaCodeBlockAttributes
    }
  }
}

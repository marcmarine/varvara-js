// Converts the MDX source of a docs page into plain Markdown for LLMs/agents:
// drops imports/exports and live previews, and turns code blocks into fences.

export const SITE_URL = 'https://varvara.js.org'

type Scope = Record<string, unknown>

interface Options {
  // Values for identifiers used in attribute expressions, e.g. `code={DEMO_CODE}`
  scope?: Scope
  // Drops everything before the first `## ` heading and puts this text instead
  intro?: string
}

interface Tag {
  name: string
  attributes: Record<string, unknown>
  selfClosing: boolean
  end: number
}

const CLOSING_QUOTES: Record<string, string> = { '"': '"', "'": "'", '`': '`' }

// Returns the index right after the string literal that starts at `start`
function skipString(source: string, start: number): number {
  const quote = CLOSING_QUOTES[source[start]]
  let i = start + 1
  while (i < source.length && source[i] !== quote) {
    if (source[i] === '\\') i++
    else if (quote === '`' && source[i] === '$' && source[i + 1] === '{')
      i = skipBraces(source, i + 1) - 1
    i++
  }
  return i + 1
}

// Returns the index right after the `}` matching the `{` at `start`
function skipBraces(source: string, start: number): number {
  let depth = 0
  let i = start
  while (i < source.length) {
    const char = source[i]
    if (char in CLOSING_QUOTES) {
      i = skipString(source, i)
      continue
    }
    if (char === '{') depth++
    else if (char === '}' && --depth === 0) return i + 1
    i++
  }
  return i
}

function evaluate(expression: string, scope: Scope): unknown {
  // `default` and other keywords can't be parameter names
  const names = Object.keys(scope).filter(
    (name) => /^[A-Za-z_$][\w$]*$/.test(name) && name !== 'default',
  )
  try {
    return new Function(...names, `return (${expression})`)(...names.map((name) => scope[name]))
  } catch {
    return undefined
  }
}

// Parses the JSX/HTML opening tag that starts at `start`
function parseTag(source: string, start: number, scope: Scope): Tag | undefined {
  const nameMatch = /^<([A-Za-z][\w.-]*)/.exec(source.slice(start))
  if (!nameMatch) return undefined
  const attributes: Record<string, unknown> = {}
  let i = start + nameMatch[0].length
  while (i < source.length) {
    while (/\s/.test(source[i])) i++
    if (source.startsWith('/>', i))
      return { name: nameMatch[1], attributes, selfClosing: true, end: i + 2 }
    if (source[i] === '>') return { name: nameMatch[1], attributes, selfClosing: false, end: i + 1 }
    const attribute = /^[\w:.-]+/.exec(source.slice(i))
    if (!attribute) return undefined
    i += attribute[0].length
    let value: unknown = true
    if (source[i] === '=') {
      i++
      if (source[i] === '{') {
        const end = skipBraces(source, i)
        value = evaluate(source.slice(i + 1, end - 1), scope)
        i = end
      } else {
        const end = skipString(source, i)
        value = source.slice(i + 1, end - 1)
        i = end
      }
    }
    attributes[attribute[0]] = value
  }
  return undefined
}

// Removes the indentation that every line but the first has in common, as in
// code written inside an indented template literal
function dedent(code: string): string {
  const [first, ...rest] = code.split('\n')
  const indents = rest
    .filter((line) => line.trim())
    .map((line) => /^[ \t]*/.exec(line)?.[0].length ?? 0)
  const indent = Math.min(...indents)
  if (!rest.length || !Number.isFinite(indent) || indent === 0) return code
  return [first, ...rest.map((line) => line.slice(indent))].join('\n')
}

function fence(code: unknown, language: unknown): string {
  const text = dedent(String(code ?? '').trim())
  return `\n\n\`\`\`${language ?? ''}\n${text}\n\`\`\`\n\n`
}

function absoluteUrl(href: unknown): string {
  const url = String(href ?? '')
  return url.startsWith('/') ? `${SITE_URL}${url}` : url
}

// Removes the top-level ESM statements (`import ...`, `export ...`) of an MDX body
function stripEsm(source: string): string {
  let output = ''
  let i = 0
  while (i < source.length) {
    const atLineStart = i === 0 || source[i - 1] === '\n'
    if (atLineStart && /^(import|export)\s/.test(source.slice(i, i + 7))) {
      // A statement ends at the first newline outside strings and brackets
      let depth = 0
      while (i < source.length) {
        const char = source[i]
        if (char in CLOSING_QUOTES) {
          i = skipString(source, i)
          continue
        }
        if ('{(['.includes(char)) depth++
        else if ('})]'.includes(char)) depth--
        else if (char === '\n' && depth <= 0) break
        i++
      }
      continue
    }
    output += source[i]
    i++
  }
  return output
}

export function mdxToMarkdown(mdx: string, { scope = {}, intro }: Options = {}): string {
  let source = stripEsm(mdx.replace(/^---\n[\s\S]*?\n---\n/, ''))

  if (intro !== undefined) {
    const firstSection = source.search(/^## /m)
    source = `${intro}\n\n${firstSection === -1 ? '' : source.slice(firstSection)}`
  }

  let output = ''
  let i = 0
  while (i < source.length) {
    const char = source[i]

    // Copy code spans and fences verbatim, so `<tags>` inside them are kept
    if (char === '`') {
      const ticks = /^`+/.exec(source.slice(i))?.[0] ?? '`'
      const close = source.indexOf(ticks, i + ticks.length)
      const end = close === -1 ? source.length : close + ticks.length
      output += source.slice(i, end)
      i = end
      continue
    }

    if (char === '<') {
      const closing = /^<\/([A-Za-z][\w.-]*)\s*>/.exec(source.slice(i))
      if (closing) {
        i += closing[0].length
        continue
      }

      const tag = parseTag(source, i, scope)
      if (tag) {
        // Drop the indentation before tags that start a line
        output = output.replace(/(^|\n)[ \t]+$/, '$1')
        const { name, attributes } = tag
        let end = tag.end
        // Skip the children of elements whose content is replaced
        const skipUntilClose = (tagName: string) => {
          if (tag.selfClosing) return
          const close = source.indexOf(`</${tagName}>`, end)
          if (close !== -1) end = close + tagName.length + 3
        }

        if (attributes.slot === 'preview') {
          skipUntilClose(name)
        } else if (name === 'CodeBlock') {
          output += fence(attributes.code, attributes.language)
        } else if (name === 'va-code-block') {
          output += fence(attributes.text, attributes.language ?? attributes.lang)
          skipUntilClose(name)
        } else if (name === 'a') {
          const close = source.indexOf('</a>', end)
          const text = source.slice(end, close === -1 ? end : close).trim()
          output += `[${text}](${absoluteUrl(attributes.href)})`
          end = close === -1 ? end : close + 4
        }
        // Any other element (Example, div...) is unwrapped: its children are kept
        i = end
        continue
      }
    }

    output += char
    i++
  }

  return `${output
    .replace(/\]\(\//g, `](${SITE_URL}/`)
    .replace(/^[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()}\n`
}

export function markdownResponse(markdown: string): Response {
  return new Response(markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}

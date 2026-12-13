---
title: Code Block
---

## Installation

### Using a CDN

Add the script to your page and the `<va-code-block>` element is ready to use:

```html
<script src="https://unpkg.com/va-code-block"></script>
```

### Using NPM

```bash
npm i va-code-block
```

Then import the package once in your JavaScript. Importing it registers the element:

```js
import 'va-code-block'
```

Styles are bundled inside the component, so you don't need to include Varvara CSS to use it.

## Usage

### With a code fallback

Place the code inside the element as a regular `<pre><code>` block, with the language as a `language-*` class. It stays readable for crawlers, AI agents and browsers without JavaScript, and is replaced by the highlighted version once the component loads:

```html
<va-code-block>
  <pre><code class="language-html">&lt;button class="va-button"&gt;Example button&lt;/button&gt;</code></pre>
</va-code-block>
```

As in any HTML, write `<` and `&` inside the code as `&lt;` and `&amp;`.

### With the `text` attribute

Alternatively, pass the code as a string in the `text` attribute:

```html
<va-code-block
  language="html"
  text='<button class="va-button">Example button</button>'
></va-code-block>
```

The code can't contain the quote character that wraps the attribute: use single quotes around code with double quotes, or the other way round. If both `text` and child content are present, `text` takes precedence.

### Multiple languages

Place several `<pre><code>` blocks inside the element and a select appears to switch between them. Each block takes its language from its `language-*` class, and its label from `data-label` on the `<pre>` (or the uppercased language):

```html preview
<va-code-block>
  <pre><code class="language-html">&lt;button class="va-button"&gt;Example button&lt;/button&gt;</code></pre>
  <pre data-label="JSX"><code class="language-jsx">const Button = () =&gt; &lt;button className="va-button"&gt;Example button&lt;/button&gt;</code></pre>
  <pre><code class="language-css">.va-button {
  --va-button-padding: var(--va-space-4);
}</code></pre>
</va-code-block>
```

Labels are useful when several blocks share a language. Use `selected` to choose the initial block:

```html preview
<va-code-block selected="bun">
  <pre data-label="npm"><code class="language-bash">npm i va-code-block</code></pre>
  <pre data-label="pnpm"><code class="language-bash">pnpm add va-code-block</code></pre>
  <pre data-label="bun"><code class="language-bash">bun add va-code-block</code></pre>
</va-code-block>
```

The copy button copies the active block. Without JavaScript, all blocks remain readable one after another.

### Dynamic updates

The component reacts to changes in its attributes and in its child content, so you can update it after the initial render:

```js
const el = document.querySelector('va-code-block')
el.setAttribute('text', 'console.log("hello")')
el.setAttribute('language', 'js')
```

### TypeScript

The package includes its types. `document.querySelector('va-code-block')` and `document.createElement('va-code-block')` return a `VaCodeBlock` without any extra setup.

To use the element in React's JSX with typed attributes, import the React types once in your project (they only contain types, nothing is added to the bundle):

```ts
import type {} from 'va-code-block/react'
```

## Attributes

| Attribute  | Description                                                                                                                  | Default value |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `text`     | The code snippet to display. Falls back to the child content.                                                                | `''`          |
| `language` | Language for syntax highlighting. A block's `language-*` class takes precedence. Also available as `lang`.                   | `'text'`      |
| `selected` | Active block when there are several, matched by `data-label` or language. Updated when the user picks another block.         | First block   |
| `fill`     | Stretches the block to the height of its container and scrolls the code inside.                                              | Not set       |

## Events

| Event    | Description                                                                                         |
| -------- | --------------------------------------------------------------------------------------------------- |
| `change` | Fired when the user selects another block. `event.detail` contains `label`, `language` and `value`. |

```js
el.addEventListener('change', (event) => {
  console.log(event.detail.value)
})
```

## Styling

The component renders inside a shadow root. Its internal elements are exposed as parts that you can style with `::part()`:

| Part              | Element                                                       |
| ----------------- | ------------------------------------------------------------- |
| `card`            | The outer container.                                          |
| `pre-content`     | The `<pre>` that holds the highlighted code.                  |
| `select`          | The language select, shown when there are several blocks.     |
| `actions`         | The bar below the code with the language and the copy button. |
| `language-button` | The language label, shown when there is a single block.       |
| `copy-button`     | The copy button.                                              |

```css
va-code-block::part(pre-content) {
  max-height: 20rem;
  overflow: auto;
}
```

By default the element is a block that grows with its code. To make it take up all the space of its container and scroll the code inside, add the `fill` attribute. The container needs a set height (or to be a flex or grid item with one):

```html
<div style="height: 20rem">
  <va-code-block fill language="js" text="…"></va-code-block>
</div>
```

The component also inherits Varvara CSS variables and the syntax highlighting colors (`--va-token-*`) from the page, so you can set them on `:root`, on any ancestor or on the element itself:

```css
:root {
  --va-font-size-ratio: 1.125;
  --va-border-color: gray;
  --va-token-keyword: crimson;
}
```

The code font size has its own variable, `--va-code-block-font-size`. When it is not set, the browser's default monospace size applies:

```css
va-code-block {
  --va-code-block-font-size: 0.875rem;
}
```

## Supported languages

Syntax highlighting is built-in with a lightweight tokenizer. No external dependencies required.

| Language   | Values                    |
| ---------- | ------------------------- |
| JavaScript | `javascript`, `js`, `jsx` |
| TypeScript | `typescript`, `ts`, `tsx` |
| CSS        | `css`                     |
| HTML       | `html`, `markup`, `xml`   |

Other languages, such as `bash`, render as plain text without errors and still show their label.

## More information

- [Web Components (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Web_components)
- [WEBCOMPONENTS.ORG](https://www.webcomponents.org/)
- [Varvara Code Block on GitHub](https://github.com/marcmarine/varvara-js/tree/main/packages/code-block)

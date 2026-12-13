# va-code-block

## 0.5.0

### Minor Changes

- 458d178: The element is now `display: block` by default, and the new `fill` attribute stretches it to the height of its container and scrolls the code inside.
- 44931e0: Added the `actions`, `language-button` and `copy-button` parts to style the actions bar and its buttons with `::part()`.
- ec5a7c0: Added types for the element: `va-code-block` is declared in `HTMLElementTagNameMap`, and `va-code-block/react` adds it to React's JSX.

### Patch Changes

- 7d82d34: Fixed importing the package in Node/SSR: the stylesheet is now created on first use, and the element is only registered when `customElements` exists.

## 0.4.0

### Minor Changes

- 7dd019e: Added the `--va-code-block-font-size` variable to set the code font size.
- 8e4edc4: Varvara CSS variables and `--va-token-*` colors are now inherited from the page, so they can be set on `:root` or any ancestor instead of only on the element.

### Patch Changes

- 023d839: Removed the unneeded `typescript` peer dependency, which caused install conflicts with TypeScript 7.

## 0.3.0

### Minor Changes

- 2b62070: Added support for multiple code blocks with a select to switch between languages, a `selected` attribute and a `change` event.
- c472643: Added support for reading code from light DOM content (e.g. a `<pre><code>` fallback readable without JavaScript) and the language from its `language-*` class.

## 0.2.1

### Patch Changes

- f92af94: Fixed CSS at-rule and function tokenization.
- c0f74ea: Created a single shared stylesheet constant instead of recreating it per instance.

## 0.2.0

### Minor Changes

- e7feb81: Added minimal built-in syntax highlighting for JavaScript/TypeScript, CSS and HTML.
- ca67056: Removed syntax highlighting dependency
- a22c350: Added `part` attribute to pre element for external styling via `::part()` selector.

### Patch Changes

- 497502a: Improved copy button state handling for consecutive copy actions
- 0c267c7: Added attribute observation and dynamic updates
- 3718d93: Added check before defining custom element
- 21839d1: Updated peer dependency to support TypeScript 6

## 0.1.1

### Patch Changes

- 50cfca6: Added module declaration file to `package.json`.
- aefa833: Apply `pre-wrap` to code blocks.
- fcf030b: Improved installation guide and added link to full documentation.
- eb07528: Renamed bundle file and updated homepage from `package.json`.
- d219d4b: Set default language value to unformatted text.

## 0.1.0

### Minor Changes

- 5cf5c96: Introduce initial release with core functionality.

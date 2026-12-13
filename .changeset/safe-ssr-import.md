---
"va-code-block": patch
---

Fixed importing the package in Node/SSR: the stylesheet is now created on first use, and the element is only registered when `customElements` exists.

---
title: Get started
---

# Get started

**Varvara CSS** is implemented using simple class names and easily customizable with CSS Variables.

You can use it alongside Tailwind CSS and with any JavaScript framework.

## Install

### Tailwind CSS

To use Varvara CSS with Tailwind CSS, first install the package:

```bash
npm i varvara-css
```

Make sure [Tailwind CSS](https://tailwindcss.com/docs/installation) is already configured in your project.

#### Tailwind CSS v4

Import the variables and components into Tailwind's layers in your main stylesheet, so utilities can override component styles:

```css
@import 'tailwindcss';
@import 'varvara-css/variables' layer(base);
@import 'varvara-css/components' layer(components);
```

You can also register it as a plugin with `@plugin 'varvara-css';`.

#### Tailwind CSS v3

> **Deprecated:** Tailwind CSS v3 support will be removed in 1.0.

Add the plugin to your `tailwind.config.js`:

```js
import varvara from 'varvara-css'

module.exports = {
    plugins: [varvara]
    // ...
}
```

### NPM

You can also integrate Varvara CSS into your own CSS build process.

Install the package:

```bash
npm i varvara-css
```

Then import it into your stylesheet:

```css
@import 'varvara-css/css';
```

> [!TIP]
> An @import rule must be defined at the top of the stylesheet

### CDN

For quick setups, you can load Varvara CSS directly from a CDN:

```css
@import url('https://unpkg.com/varvara-css');
```

Or include it in your HTML:

```html
<link href="https://unpkg.com/varvara-css" rel="stylesheet" type="text/css" />
```

Both methods include all CSS variables and components.

## Use

Once installed Varvara CSS, copy and paste [components](/components) classes to get started.

Simply add a component class like this:

```html
<button class="va-button">Example button</button>
```

## Customize

Each component already has its own CSS variables, with basic properties such as padding, background color, border, etc... You can modify to customize it.

```css
.va-button {
    --va-button-font-size: var(--va-font-size-2);
    --va-button-padding: var(--va-space-3);
    --va-button-border-width: var(--va-border-width);
    --va-button-border-color: var(--va-border-color);
    --va-button-background-color: var(--va-background-color-default);
}
```

Also you can override the styles if you prefer:

```css
.va-button {
  font-family: 'Rubik Variable', sans-serif;
}
```

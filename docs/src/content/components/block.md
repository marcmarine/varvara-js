---
title: Block
---

# Block

## Default

```html preview
<div class="va-block">
  <button class="va-button">add</button>
  <button class="va-button">random</button>
  <button class="va-button">notes</button>
</div>
```

## Horizontal

```html preview
<div class="va-block va-block--horizontal">
  <button class="va-button">back</button>
  <button class="va-button">add</button>
</div>
```

## Compound

```html preview
<div class="va-block text-center">
  <button class="va-button">translation</button>
  <div class="va-block va-block--horizontal">
    <button class="va-button">back</button>
    <button class="va-button">add</button>
  </div>
</div>
```

## Columns

Set the columns with `--va-block-columns`, which takes any `grid-template-columns` value.

```html preview
<div class="va-block" style="--va-block-columns: repeat(3, 1fr)">
  <button class="va-button">1</button>
  <button class="va-button">2</button>
  <button class="va-button">3</button>
  <button class="va-button">4</button>
  <button class="va-button">5</button>
  <button class="va-button">6</button>
  <button class="va-button">7</button>
</div>
```

## Proportions

```html preview
<div class="va-block" style="--va-block-columns: 1fr auto">
  <label>
    <span>Email</span>
    <input class="va-input" type="email" />
  </label>
  <button class="va-button va-button--action">subscribe</button>
</div>
```

## Responsive

Use `auto-fit` or `auto-fill` to fit as many columns as the width allows.

```html preview
<div class="va-block" style="--va-block-columns: repeat(auto-fit, minmax(8rem, 1fr))">
  <button class="va-button">one</button>
  <button class="va-button">two</button>
  <button class="va-button">three</button>
  <button class="va-button">four</button>
  <button class="va-button">five</button>
</div>
```

## Full row

Use `va-block__full` on a child to span every column.

```html preview
<div class="va-block" style="--va-block-columns: 1fr 1fr">
  <label class="va-block__full">
    <span>Name</span>
    <input class="va-input" type="text" />
  </label>
  <label>
    <span>City</span>
    <input class="va-input" type="text" />
  </label>
  <select class="va-select">
    <option disabled selected>Country</option>
    <option>Spain</option>
    <option>France</option>
  </select>
  <button class="va-button">cancel</button>
  <button class="va-button va-button--action">save</button>
</div>
```

## Inside a collapse

A block is a self-contained piece: its children keep their own padding instead of being indented with the collapse content.

```html preview
<details class="va-collapse w-full" open>
  <summary>
    <strong>Settings</strong>
  </summary>
  <div class="va-block">
    <label>
      <span>Name</span>
      <input class="va-input" type="text" />
    </label>
    <div class="va-block va-block--horizontal">
      <button class="va-button">cancel</button>
      <button class="va-button va-button--action">save</button>
    </div>
  </div>
</details>
```

## Padding

Add padding to the block to leave space around the children, for example to place a block inside a collapse without touching its edges.

```html preview
<details class="va-collapse w-full" open>
  <summary>
    <strong>Settings</strong>
  </summary>
  <div class="va-block p-3">
    <div class="va-block va-block--horizontal">
      <button class="va-button">cancel</button>
      <button class="va-button va-button--action">save</button>
    </div>
  </div>
</details>
```

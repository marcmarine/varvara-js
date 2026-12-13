# varvara-typedoc-theme

## 0.3.16

### Patch Changes

- Updated dependencies [a5d6b71]
  - varvara-css@0.11.0

## 0.3.15

### Patch Changes

- 023d839: Removed the unneeded `typescript` peer dependency, which caused install conflicts with TypeScript 7.

## 0.3.14

### Patch Changes

- Updated dependencies [c92c5f9]
- Updated dependencies [ad937ae]
- Updated dependencies [bbd36c0]
- Updated dependencies [a8db3f0]
- Updated dependencies [179b4b3]
- Updated dependencies [a1c5d45]
  - varvara-css@0.10.0

## 0.3.13

### Patch Changes

- c8ae77f: Fixed the `cacheBust` option not applying to the theme stylesheets.
- 0e2cdb8: Fixed navigation items with children, such as modules, not linking to their own page.
- 82e144f: Fixed a stray `0` appearing in the settings menu when no visibility filters are available.
- ddf8883: Fixed horizontal overflow caused by heading negative margins on small viewports.
- 8eb9b8c: Fixed theme stylesheets being copied to the `out` directory instead of the actual output path when using the `outputs` option.
- 136e82b: Fixed links from the `sidebarLinks` option being hidden on desktop viewports.
- 92e56f6: Fixed remote `favicon` URLs generating a broken link to a local asset.

## 0.3.12

### Patch Changes

- 6ac1e87: Fixed duplicate navigation links appearing in the sidebar on desktop viewports.

## 0.3.11

### Patch Changes

- 20d48da: Added `sidebarLinks` partial to the Varvara TypeDoc theme, styling sidebar navigation links with `va-button-group`, `va-button`, and the external link icon.

## 0.3.10

### Patch Changes

- 7f77afc: Updated peer dependency to support TypeScript 6

## 0.3.9

### Patch Changes

- Updated dependencies [9fe1423]
- Updated dependencies [96356ce]
- Updated dependencies [85dc4f9]
  - varvara-css@0.9.0

## 0.3.8

### Patch Changes

- d7de24f: Applied inheritance for background and text color to the body element.
- 146b634: Replaced the SVG icon with localized text for the search button.

## 0.3.7

### Patch Changes

- c30a7ee: Updated navigation link icons by replacing inline SVG with a new icon component.
- Updated dependencies [07c8e0a]
  - varvara-css@0.8.0

## 0.3.6

### Patch Changes

- 233d462: Make the main navigation structure always visible.
- b576fe8: Corrected page navigation indentation and padding.
- 54e6b40: Added ellipsis truncation to text navigation.

## 0.3.5

### Patch Changes

- ff891b2: Updated navigation logic to include grouped items and added CSS variables for tree indentation and spacing.
- b3a9f17: Added dark and light theme screenshots to the README.

## 0.3.4

### Patch Changes

- e5c5a19: Specified the source file in the Typedoc command to improve documentation.
- d238c46: Updated the `varvara-css` dependency to version 0.7.4 to fix navigation display issues.

## 0.3.3

### Patch Changes

- 89e88ba: Update `va-link` component default color
- 71784ce: Rename theme from `varvara` to `varvara-css`
- 2bb31c5: Improve appearance on small screens

## 0.3.2

### Patch Changes

- 18cfab7: Improve responsive layout styles
- a7c39d1: Fixed menu toggle button on mobile screens
- 033b011: Update styles for Varvara CSS v0.7.0
- Updated dependencies [07dda52]
  - varvara-css@0.7.0

## 0.3.1

### Patch Changes

- 7e4c7d0: Add styles for checkboxes with Varvara CSS v0.6.0

## 0.3.0

### Minor Changes

- ee6e1d0: Add compatibility for TypeDoc v0.28

### Patch Changes

- 987a250: Simplify theme implementation with Varvara CSS v0.5.2

## 0.2.1

### Patch Changes

- 99ae4fa: Update package description
- 7d927da: Adjust Varvara components to v0.5.0 changes

## 0.2.0

### Minor Changes

- 69b9b6e: Allow users to customize the theme appearance.

## 0.1.3

### Patch Changes

- 39d86c8: Fixed a display issue with the settings panel, which was not appearing correctly on certain pages.
- 34a0c8d: Added a live example to the README file.

## 0.1.2

### Patch Changes

- 5fd4176: Add assets directory to prevent plugin failures

## 0.1.1

### Patch Changes

- f822b3f: Include repository information in `package.json`

## 0.1.0

### Minor Changes

- 810b9c0: Added initial setup for the Varvara TypeDoc Theme

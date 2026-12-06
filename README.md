# Siddha UI React

A customizable, accessible, commerce-free React component system and interactive documentation showcase.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Installation and usage

Install the public repository now:

```bash
npm install github:Prasanna-dev/siddha-ui
```

The package keeps the name `siddha-ui-react`, so GitHub and registry installations use the same imports.

```jsx
import { Button, Card, Input } from "siddha-ui-react";
import "siddha-ui-react/styles.css";

export function WorkspaceForm() {
  return (
    <Card>
      <Input label="Workspace name" placeholder="Orbit redesign" />
      <Button>Create workspace</Button>
    </Card>
  );
}
```

React 18 or newer is required. The package includes ESM and CommonJS builds and keeps React as a peer dependency.

## Create and inspect the npm package

```bash
npm install
npm run build
npm run pack:check
npm pack
```

Install the generated archive using the filename printed by `npm pack`, for example
`npm install ./siddha-ui-react-1.1.0.tgz`.

After authenticating with `npm login`, publish the package with `npm publish --access public`.
The shorter `npm install siddha-ui-react` command becomes available only after that registry publication.

The page's **Component catalog** opens a documentation view for every item. Each detail page includes:

1. Installation and import instructions
2. A copyable React usage example
3. A live interactive example
4. Component-specific accessibility and state-management guidance

The side navigation filters and scrolls to the corresponding category. Use the header search or `Ctrl/Command + K` to find a component and open its documentation directly.

## Architecture

- Reusable primitives are implemented in `src/components.jsx`.
- `src/library.js` is the public component entry point.
- Theme and layout customization is controlled with CSS custom properties in `styles.css`.
- Demo content and records are isolated in `src/data.js`.
- User content is rendered by React; the project does not inject HTML or include commerce, cart, checkout, or payment code.

## Component surface

Actions, form controls, navigation, feedback, data display, and surface patterns are represented in the interactive catalog. Exported React primitives include:

- `Button`, `IconButton`, `ButtonGroup`, `Tabs`, `Pagination`
- `ContextMenu` for concise, target-specific actions with mouse and keyboard access
- `Input`, `Textarea`, `Select`, `DatePicker`, `AutoSelect`, `FileUpload`, `MultiSelect`
- `Checkbox`, `Radio`, `Switch`, `Slider`
- `Card`, `Grid`, `DataTable`, `Accordion`, `Divider`, `Breadcrumbs`
- `Alert`, `Toast`, `Progress`, `Skeleton`, `Tooltip`
- `Avatar`, `Badge`, `Dialog`, `Drawer`
- `Popover`, `Modal`

Context menus open on right-click or when their focusable target receives the Context Menu key or
Shift+F10. Keep important actions available elsewhere in the interface as well.

`FileUpload` accepts a caller-provided `accept` string and validates optional per-file `min` and
`max` size limits in bytes. Treat these client-side checks as guidance only; verify uploaded files
on the server.

Catalog entries marked **Pattern recipe** are examples composed from exported primitives, not
standalone components.

## Original work and third-party material

Components, styles, and catalog examples are maintained in this repository for Siddha UI. They
follow common web-platform and accessibility conventions; this does not claim exclusive ownership
or global uniqueness of familiar interface patterns.

Do not copy another project's implementation, styles, text, icons, or other assets into Siddha UI.
Use standards and framework documentation as references rather than copying their sample code. If
third-party material is necessary, record its source, creator, license, and permission in the change,
check that its terms are compatible with this project's MIT license, preserve required attribution,
and include any required notices in the published package. Do not distribute material whose origin
or terms are unclear. Repeat the provenance and license check against the actual npm package before
each release; the MIT license does not replace obligations for third-party material.

## Customization

Override tokens on `:root` to rebrand the entire system:

```css
:root {
  --primary: #6445e8;
  --radius-sm: 8px;
  --radius-md: 14px;
  --font-body: "DM Sans", sans-serif;
}
```

The light/dark theme is selected with `data-theme` on the document root. Motion respects the user's reduced-motion preference.

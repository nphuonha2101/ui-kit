# @nphuonha/ui-kit

![nphuonha UI — solid, borderless React UI kit](https://ui.nphuonha.id.vn/og.png)

**Solid, borderless React UI kit** for **Tailwind CSS v4**. It wraps the external Base UI primitives where they exist (`@base-ui/react` is a runtime dependency, installed automatically — not vendored in this repo); calendar, date/time, color and data-grid controls are first-party. Tonal surfaces, top-lit curves and an accent you can change at runtime.

[![npm version](https://img.shields.io/npm/v/%40nphuonha%2Fui-kit?style=flat-square)](https://www.npmjs.com/package/@nphuonha/ui-kit)
[![npm downloads](https://img.shields.io/npm/dm/%40nphuonha%2Fui-kit?style=flat-square)](https://www.npmjs.com/package/@nphuonha/ui-kit)
[![CI](https://github.com/nphuonha2101/ui-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/nphuonha2101/ui-kit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-4f46e5?style=flat-square)](./LICENSE)
[![Docs](https://img.shields.io/badge/docs-ui.nphuonha.id.vn-4f46e5?style=flat-square)](https://ui.nphuonha.id.vn)
[![Base UI](https://img.shields.io/badge/Base%20UI-1.9-4f46e5?style=flat-square)](https://base-ui.com)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-38bdf8?style=flat-square)](https://tailwindcss.com)

[Docs](https://ui.nphuonha.id.vn) · [Components](https://ui.nphuonha.id.vn/docs/components) · [Forms](https://ui.nphuonha.id.vn/docs/forms) · [Theming](https://ui.nphuonha.id.vn/docs/theming) · [Utilities](https://ui.nphuonha.id.vn/docs/utilities) · [Upgrading](https://ui.nphuonha.id.vn/docs/upgrading) · [For agents](https://ui.nphuonha.id.vn/docs/agents) · [llms.txt](https://ui.nphuonha.id.vn/llms.txt) · [Releases](https://github.com/nphuonha2101/ui-kit/releases)

## Why this kit

- **Base UI where it fits** — overlays and form primitives wrap the external `@base-ui/react` package (a dependency, not part of this repo); calendar, date/time, color and data-grid controls are first-party with the same a11y contract.
- **Owned visual language** — semantic tokens, solid filled surfaces and a top-lit curved edge; no gray outlined boxes.
- **Runtime accent** — generate the full primary palette from one color and re-tone the whole app.
- **Prop-driven API** — consistent variants, sizes, icons and loading semantics across components.

## Install

```bash
npm install @nphuonha/ui-kit
```

Peer dependencies (you provide): React 19, React DOM 19, Tailwind CSS 4. Runtime dependencies (`@base-ui/react`, TanStack Table/Virtual, sonner, Phosphor icons, cva/clsx/tailwind-merge) install automatically with the kit.

The published package ships compiled ESM + `.d.ts`, so it works with Next.js, Vite, Remix and other bundlers. No `transpilePackages` step is required.

## Usage

```tsx
import "@nphuonha/ui-kit/styles.css";
import { Button, Card, CardContent, Input, Toaster } from "@nphuonha/ui-kit";

export function App() {
  return (
    <div data-ui="kit">
      <Toaster />
      <Card>
        <CardContent className="flex gap-2 pt-5">
          <Input placeholder="Email" />
          <Button>Continue</Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

- Scope with `<div data-ui="kit">`. Kit CSS never touches anything outside
  this wrapper — no global reset, no `:root` tokens.
- Portalled overlays (`Dialog`, `AlertDialog`, `Sheet`, `Popover`, `Menu`,
  `Select`, `Combobox`, `Tooltip`, `PreviewCard`, `Toaster`) render into
  `<body>` and carry their own `data-ui="kit"` scope, so they work even
  outside the wrapper. Keep the `dark` class on `<html>` and apply
  `accentStyle` to `documentElement` so portals inherit dark mode + accent.
- Dark mode: add the `dark` class to `<html>`.
- Change the accent at runtime (on `documentElement` so portals inherit it):
```tsx
import { accentStyle } from "@nphuonha/ui-kit";

// Inline on the wrapper for simple cases…
<div data-ui="kit" style={accentStyle("#0d9488", "light")}>
  <App />
</div>

// …or on documentElement when using portalled overlays, so toasts,
// dialogs and menus outside the wrapper inherit the accent:
Object.assign(document.documentElement.style, accentStyle("#0d9488", "light"));
```

Or generate variables directly:

```ts
import { generateAccentVars } from "@nphuonha/ui-kit";

const vars = generateAccentVars("#0d9488", "dark");
```

Tailwind v4: the host app owns its reset via its own `@import "tailwindcss"`.
The kit stylesheet only adds theme tokens + utilities (no preflight) scoped
under `[data-ui="kit"]`. If your setup ignores `@source` from dependencies, add:

```css
@source "../node_modules/@nphuonha/ui-kit/dist/components";
```

## Granular imports

The main barrel is convenient. For smaller client bundles, import from a component subpath:

```tsx
import { Button, buttonVariants } from "@nphuonha/ui-kit/button";
import { Field } from "@nphuonha/ui-kit/field";
import { Input } from "@nphuonha/ui-kit/input";
```

Variants live in server-safe `*-variants.ts` files and can be used from server components.

## Icons

The kit uses **Phosphor** for its internal affordances (calendar, check, clock, eyedropper, minus, chevron, chevronDown, close, file, spinner, upload, user). User-facing icons are pack-agnostic — pass any component that accepts `size` and `className`:

```tsx
<Button startIcon={Plus}>New item</Button>
<IconButton aria-label="Search"><Search /></IconButton>
<Alert icon={Info} title="Heads up">...</Alert>
```

Swap the internal set with `IconProvider`:

```tsx
import { IconProvider } from "@nphuonha/ui-kit";
import { Check, ChevronUpDown, Loader, Minus, X } from "your-icon-pack";

<IconProvider
  icons={{ check: Check, minus: Minus, chevron: ChevronUpDown, close: X, spinner: Loader }}
>
  <App />
</IconProvider>
```

`Toaster` also accepts an `icons` prop for `success`, `info`, `warning`, `error`, `loading` and `close`.

## Base UI coverage

Not every component is Base UI. The kit wraps Base UI primitives where they exist and ships the rest first-party:

- **Base UI-backed**: `Dialog`, `AlertDialog`, `Sheet`, `Popover`, `Menu`, `Select`, `Combobox`, `ContextMenu`, `Tooltip`, `PreviewCard`, `Tabs`, `Accordion`, `Collapsible`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `Slider`, `NumberField`, `OTPField`, `Toggle`, `ToggleGroup`, `Toolbar`, `Progress`, `Meter`, `Avatar`, `ScrollArea`, `Fieldset`.
- **First-party** (no Base UI primitive in 1.9): `Calendar`, `DatePicker`, `DateTimePicker`, `TimeField`, `ColorPicker`, `DataTable`, `Table`, `FileUpload`, `Input`, `Textarea`, `Button`, `Badge`, `Card`, `Alert`, `Breadcrumb`, `Pagination`, `BottomNav`, `DesktopNav`, `MobileNav`, `Sidebar`, `PageHeader`, `StatCard`, `ActivityFeed`, `Field`/`Form`, `Kbd`, `Skeleton`, `Spinner`, `EmptyState`.
- **Third-party engines**: `Toaster` uses sonner; `DataTable` uses TanStack Table + Virtual on top of the kit's `Table` primitives; `Tiptap` is optional — install `@tiptap/core`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit` and `@tiptap/extension-placeholder`, then import from `@nphuonha/ui-kit/tiptap`.

## Components

`Accordion`, `ActivityFeed`, `Alert`, `AlertDialog`, `Avatar`, `Badge`, `BottomNav`, `Breadcrumb`, `Button`/`ButtonLink`, `Calendar`, `Card` (+Header/Title/Description/Content/Footer), `Checkbox`, `CheckboxGroup`, `Collapsible`, `ColorPicker`, `Combobox`, `ContextMenu`, `DataTable`, `DatePicker`, `DateTimePicker`, `DesktopNav`, `Dialog`, `EmptyState`, `Field`/`Label`, `Fieldset`, `FileUpload`, `IconButton`, `Input`, `Kbd`/`KbdGroup`, `Menu`, `Meter`, `MobileNav`, `NumberField`, `OTPField`, `PageHeader`, `Pagination`, `Popover`, `PreviewCard`, `Progress`, `RadioGroup`, `ScrollArea`, `Select`, `Separator`, `Sheet`, `Sidebar`, `Skeleton`, `Slider`, `Spinner`, `StatCard`, `Switch`, `Table`, `Tabs`, `Textarea`, `TimeField`, `Tiptap`, `Toaster`/`toast`, `Toggle`, `ToggleGroup`, `Toolbar`, `Tooltip`.

`BottomNav` and `DesktopNav` items accept an optional `activeIcon` to swap to a filled or alternate icon when selected. For dashboard shells, compose `Sidebar` + `PageHeader` + `StatCard` + `ActivityFeed`; `Sidebar` handles grouped navigation, nested submenus and the collapsed rail, while `MobileNav` covers small screens with the same item model. `StatCard.visual` takes a sparkline, mini bars or any chart you already use.

For forms, `Input` and `Textarea` work with react-hook-form's `register()`. Use `Controller` or the optional `FormField` wrapper from `@nphuonha/ui-kit/form` for `Calendar`, `ColorPicker`, `DatePicker`, `DateTimePicker`, `TimeField`, `FileUpload`, `Select`, `Combobox`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `Slider`, `NumberField` and `OTPField`. `Calendar`/`DatePicker` use `value`/`onValueChange` (DatePicker and DateTimePicker range modes use `{ from, to }`); `DateTimePicker` uses local `Date` values, `TimeField` uses `"HH:mm"` strings, `ColorPicker` uses `#rrggbb` strings; `FileUpload` uses `files`/`onFilesChange`; all accept `onBlur`/`aria-invalid`:

```tsx
import { Form, FormField } from "@nphuonha/ui-kit/form";
```

For required fields, set `required` on controls that own their label (`Checkbox`, `CheckboxGroup`, `Switch`, `RadioGroup`, `NumberField`, `OTPField`, `Calendar`, `ColorPicker`, `DatePicker`, `DateTimePicker`, `FileUpload`, `TimeField`) and on `Field`/`FormField` for `Input`, `Textarea`, `Select` and `Combobox`. With `FormField`, `required` controls the red mark and `rules` controls validation.

Install `react-hook-form` (optional peer dependency) when using the `form` entry.

Live previews, code and API reference: https://ui.nphuonha.id.vn

## Upgrading

Breaking API changes ship with a migration row: old code, new code, a search pattern and a fix. Point people and coding agents at:

- Guide: https://ui.nphuonha.id.vn/docs/upgrading
- Machine-readable: https://ui.nphuonha.id.vn/docs/upgrading/llms.txt

## License

MIT

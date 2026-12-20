# nphuonha UI

**Solid, borderless React UI kit** for **Tailwind CSS v4**. Base UI supplies primitives where they exist; calendar, date/time, color and data-grid controls are first-party. Tonal surfaces, top-lit curves and an accent you can change at runtime.

[![npm version](https://img.shields.io/npm/v/%40nphuonha%2Fui-kit?style=flat-square)](https://www.npmjs.com/package/@nphuonha/ui-kit)
[![CI/CD](https://github.com/nphuonha2101/ui-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/nphuonha2101/ui-kit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-4f46e5?style=flat-square)](./LICENSE)
[![Docs](https://img.shields.io/badge/docs-ui.nphuonha.id.vn-4f46e5?style=flat-square)](https://ui.nphuonha.id.vn)

[Docs](https://ui.nphuonha.id.vn) · [Components](https://ui.nphuonha.id.vn/docs/components) · [Theming](https://ui.nphuonha.id.vn/docs/theming) · [Utilities](https://ui.nphuonha.id.vn/docs/utilities) · [Upgrading](https://ui.nphuonha.id.vn/docs/upgrading) · [For agents](https://ui.nphuonha.id.vn/docs/agents) · [llms.txt](https://ui.nphuonha.id.vn/llms.txt) · [Releases](https://github.com/nphuonha2101/ui-kit/releases)

## Why this kit

- **Base UI where it fits** — overlays and form primitives use Base UI; calendar, date/time, color and data-grid controls are first-party with the same a11y contract.
- **Owned visual language** — semantic tokens, solid filled surfaces and a top-lit curved edge; no gray outlined boxes.
- **Runtime accent** — generate the full primary palette from one color and re-tone the whole app.
- **Prop-driven API** — consistent variants, sizes, icons and loading semantics across components.

## Install

```bash
npm install @nphuonha/ui-kit
```

Peer dependencies: **React 19**, **React DOM 19**, **Tailwind CSS 4**.

The package ships compiled ESM + TypeScript declarations. No `transpilePackages` step is required.

## Quick start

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

- Put `data-ui="kit"` on `<html>` when using portalled overlays (dialog, sheet, popover, select).
- Add the `dark` class to the same element for dark mode.
- If your Tailwind setup ignores `@source` from dependencies, add:

```css
@source "../node_modules/@nphuonha/ui-kit/dist/components";
```

## Theming

Semantic CSS variables drive the whole system:

- **Surfaces:** `--background`, `--card`, `--surface`, `--field`, `--popover`, `--muted`, `--switch-thumb`
- **Actions:** `--primary`, `--primary-foreground`, `--primary-hover`, `--primary-soft`, `--ring`
- **Status:** `--destructive`, `--success`, `--warning`, `--info`
- **Shape:** `--radius-2xs`, `--radius-xs`, `--radius-control`, `--radius-field`, `--radius-card`, `--radius-overlay`
- **Depth:** `--shadow-control`, `--shadow-soft`, `--shadow-raised`, `--shadow-overlay`
- **Lighting:** `--light-top`, `--light-sheen`, `--light-bottom`, `--light-rim`

Change the accent from one color:

```tsx
import { accentStyle } from "@nphuonha/ui-kit";

<div data-ui="kit" style={accentStyle("#0d9488", "light")}>
  <App />
</div>
```

Or generate the variables directly:

```ts
import { generateAccentVars } from "@nphuonha/ui-kit";

const vars = generateAccentVars("#0d9488", "dark");
```

## Utilities

Surface treatments, shadow levels, radii and semantic fills are documented with live examples: https://ui.nphuonha.id.vn/docs/utilities

## Components

`Accordion`, `ActivityFeed`, `Alert`, `AlertDialog`, `Avatar`, `Badge`, `BottomNav`, `Breadcrumb`, `Button`, `ButtonLink`, `Calendar`, `Card`, `Checkbox`, `CheckboxGroup`, `Collapsible`, `ColorPicker`, `Combobox`, `DataTable`, `DatePicker`, `DateTimePicker`, `DesktopNav`, `Dialog`, `EmptyState`, `Field`, `Fieldset`, `FileUpload`, `IconButton`, `Input`, `Kbd`, `Label`, `Menu`, `Meter`, `MobileNav`, `NumberField`, `OTPField`, `PageHeader`, `Pagination`, `Popover`, `PreviewCard`, `Progress`, `RadioGroup`, `ScrollArea`, `Select`, `Separator`, `Sheet`, `Sidebar`, `Skeleton`, `Slider`, `Spinner`, `StatCard`, `Switch`, `Table`, `Tabs`, `Textarea`, `TimeField`, `Tiptap`, `Toaster`, `Toggle`, `ToggleGroup`, `Toolbar`, `Tooltip`.

Each component page includes a live preview, copyable code, props and examples:

**[Browse the component docs →](https://ui.nphuonha.id.vn/docs/components)**

## Forms

`Input` and `Textarea` forward refs to the native elements, so react-hook-form's `register()` works directly. Custom controls (`Calendar`, `Checkbox`, `CheckboxGroup`, `ColorPicker`, `Combobox`, `DataTable`, `DatePicker`, `DateTimePicker`, `FileUpload`, `NumberField`, `OTPField`, `RadioGroup`, `Select`, `Slider`, `Switch`, `TimeField`) expose controlled value APIs — use `Controller` or the optional `FormField` wrapper. `Calendar`/`DatePicker` use `value`/`onValueChange` (DatePicker and DateTimePicker range modes use `{ from, to }`), `DateTimePicker` uses local `Date` instants plus `{ from, to }` in range mode, `TimeField` uses `"HH:mm"` strings, `ColorPicker` uses `#rrggbb` strings, `FileUpload` uses `files`/`onFilesChange`, and all accept `onBlur`/`aria-invalid` for form state:

```tsx
import { Input } from "@nphuonha/ui-kit";
import { Form, FormField } from "@nphuonha/ui-kit/form";

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
    <FormField
      control={form.control}
      name="email"
      label="Email"
      required
      rules={{ required: "Email is required" }}
      render={({ field }) => <Input type="email" {...field} />}
    />
  </form>
</Form>
```

For required fields, set `required` on controls that own their label (`Checkbox`, `CheckboxGroup`, `Switch`, `RadioGroup`, `NumberField`, `OTPField`, `Calendar`, `ColorPicker`, `DatePicker`, `DateTimePicker`, `FileUpload`, `TimeField`) and on `Field`/`FormField` for `Input`, `Textarea`, `Select` and `Combobox`. With `FormField`, `required` controls the red mark and `rules` controls validation.

`react-hook-form` is an optional peer dependency: `npm install react-hook-form`. Full guide: https://ui.nphuonha.id.vn/docs/forms

## Navigation

`BottomNav` and `DesktopNav` share the same item model. Items can include links, badges and an alternate icon for the active state:

```tsx
import { BottomNav, type BottomNavItem } from "@nphuonha/ui-kit";
import { HouseIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

const HouseActive = (props: { size?: number; className?: string }) => (
  <HouseIcon {...props} weight="fill" />
);

const items: BottomNavItem[] = [
  { value: "home", label: "Home", icon: HouseIcon, activeIcon: HouseActive },
  { value: "search", label: "Search", icon: MagnifyingGlassIcon, badge: 2 },
];

<BottomNav items={items} defaultValue="home" fixed />;
```

`DesktopNav` items can include `children` for submenus, including multiple levels:

```tsx
const items: DesktopNavItem[] = [
  { value: "overview", label: "Overview" },
  {
    value: "components",
    label: "Components",
    children: [
      { value: "buttons", label: "Buttons" },
      {
        value: "forms",
        label: "Forms",
        children: [{ value: "input", label: "Input" }],
      },
    ],
  },
];
```

The component docs include a three-segment header with logo/actions, a plain logo nav and a responsive `Sheet` menu for mobile.

## Dashboard

`Sidebar`, `PageHeader`, `StatCard` and `ActivityFeed` cover the common dashboard shell without adding a chart engine:

```tsx
import {
  ActivityFeed,
  Button,
  PageHeader,
  Sidebar,
  StatCard,
} from "@nphuonha/ui-kit";

<div className="flex min-h-svh">
  <Sidebar groups={groups} brand={<Brand />} footer={<Account />} />

  <main className="min-w-0 flex-1 p-6">
    <PageHeader
      title="Overview"
      description="What changed in the workspace this week."
      actions={<Button>New project</Button>}
    />

    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard
        label="Active users"
        value="12,480"
        trend={{ value: 8.1, label: "vs last month" }}
      />
    </div>

    <ActivityFeed items={events} className="mt-8 max-w-xl" />
  </main>
</div>
```

Use `MobileNav` with the same items for small screens. `Sidebar` items can nest; parents expand inline and open a multi-level flyout in the collapsed rail. `StatCard.visual` accepts a sparkline, mini bars or any chart you already use — the kit ships no chart dependency.

## AI agents

Point coding agents at the machine-readable guide:

- **Agent guide:** https://ui.nphuonha.id.vn/docs/agents
- **llms.txt:** https://ui.nphuonha.id.vn/llms.txt

The file includes setup rules, token conventions, icon patterns and the full component map.

## Upgrading

Breaking API changes are published with a migration row: old code, new code, a search pattern and a fix. Read the upgrade guide before bumping a major version:

- **Guide:** https://ui.nphuonha.id.vn/docs/upgrading
- **Agent context:** https://ui.nphuonha.id.vn/docs/upgrading/llms.txt

## Development

```bash
npm install
npm run dev        # docs site at http://localhost:3100
npm run typecheck
npm test -w @nphuonha/ui-kit
npm run build
```

Monorepo layout:

```text
packages/ui-kit/   @nphuonha/ui-kit
apps/demo/         Next.js docs site
```

## License

MIT

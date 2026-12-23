export type MigrationKind = "additive" | "behavior" | "rename" | "remove" | "replace";

export interface ApiMigration {
  id: string;
  kind: MigrationKind;
  surface: string;
  before: string;
  after: string;
  find: string;
  fix: string;
}

export interface ReleaseMigration {
  version: string;
  date: string;
  breaking: boolean;
  summary: string;
  changes: ApiMigration[];
}

/**
 * Release upgrade log. Newest release first; never rewrite shipped entries.
 *
 * Every breaking API change must be recorded here with an old → new snippet,
 * a searchable `find` pattern and a concise fix. Additive changes are listed
 * too, so agents can discover them while upgrading without treating them as
 * required migrations.
 */
export const releases: ReleaseMigration[] = [
  {
    version: "0.18.0",
    date: "2026-12-23",
    breaking: true,
    summary:
      "Minor release: Combobox search now ignores case, accents and Vietnamese đ/Đ by default and accepts a custom filter prop. Components gain localized labels props across calendars, time fields, pickers, dialogs, tables and form controls, with FileUpload size locale and Toaster aria label pass-through. Form and FormField move out of the root barrel to keep react-hook-form optional — import them from @nphuonha/ui-kit/form.",
    changes: [
      {
        id: "form-subpath-only-0-18-0",
        kind: "replace",
        surface: "index barrel (Form, FormField)",
        before:
          'import { Form, FormField } from "@nphuonha/ui-kit";',
        after:
          'import { Form, FormField } from "@nphuonha/ui-kit/form";',
        find: 'Form, FormField from "@nphuonha/ui-kit"',
        fix: 'Update root-barrel Form/FormField imports to "@nphuonha/ui-kit/form". The main barrel stays free of the optional react-hook-form peer so apps that never use Form no longer resolve it.',
      },
      {
        id: "combobox-search-filter-0-18-0",
        kind: "additive",
        surface: "Combobox",
        before:
          'Combobox matched only case-insensitive substrings of label/value and offered no custom filter; typing without diacritics missed labels such as "Đà Nẵng".',
        after:
          '<Combobox options={options} filter={(option, query) => option.label.toLowerCase().includes(query.toLowerCase())} />',
        find: "<Combobox",
        fix: "Nothing required. The default filter folds case, accents and đ/Đ and matches whitespace-separated tokens across label, description and value; pass filter(option, query) to override.",
      },
      {
        id: "localized-labels-0-18-0",
        kind: "additive",
        surface:
          "Calendar, DatePicker, DateTimePicker, TimeField, TimeDial, ColorPicker, FileUpload, Tiptap, Combobox, DataTable, Pagination, NumberField, OTPField, Sidebar, MobileNav, Dialog, Sheet, StatCard, FormField, Toaster",
        before:
          "Built-in action, accessible and validation copy was hardcoded English even where date, time or number formatting accepted locale.",
        after:
          '<Calendar locale="vi-VN" labels={{ previousMonth: "Tháng trước", nextMonth: "Tháng sau" }} />',
        find: "locale=",
        fix: "Nothing required. New optional labels props override built-in copy while keeping English defaults; FileUpload adds locale for file-size formatting, Toaster forwards container/custom/close aria labels, and TimeDial formats digits with locale.",
      },
    ],
  },
  {
    version: "0.17.0",
    date: "2026-12-20",
    breaking: false,
    summary:
      "Minor release: DateTimePicker gains an optional draggable clock dial with 12/24-hour rings, step snapping, min/max constraints, keyboard support and the segmented TimeField kept as a typing fallback. Checkbox, RadioGroup, Select, Sheet, Slider and FileUpload also receive tokenized motion polish. Existing imports and the default field picker keep working.",
    changes: [
      {
        id: "dial-time-picker-0-17-0",
        kind: "additive",
        surface: "DateTimePicker",
        before:
          "DateTimePicker only exposed the segmented TimeField inside its popup, so picking a time meant typing or stepping each segment with the keyboard.",
        after:
          '<DateTimePicker label="Reminder" value={value} onValueChange={setValue} timePicker="dial" />',
        find: "<DateTimePicker",
        fix: 'Nothing required. Pass timePicker="dial" to show the clock dial inside the popup; the segmented TimeField stays below as a typing fallback and timePicker defaults to "field". The dial supports 12/24-hour cycles, step snapping, min/max limits, pointer drag and arrow keys.',
      },
    ],
  },
  {
    version: "0.16.0",
    date: "2026-12-20",
    breaking: false,
    summary:
      "Minor release: dashboard primitives land as first-party components. Sidebar adds grouped navigation, nested submenus and a collapsed rail, PageHeader and StatCard cover page titles and KPIs, and ActivityFeed renders recent events. Existing imports, props and CSS entry points keep working.",
    changes: [
      {
        id: "dashboard-primitives-0-16-0",
        kind: "additive",
        surface: "Sidebar, PageHeader, StatCard, ActivityFeed",
        before:
          "Dashboard shells had to assemble navigation rails, KPI cards, page headers and activity timelines from lower-level primitives.",
        after:
          'import { ActivityFeed, PageHeader, Sidebar, StatCard } from "@nphuonha/ui-kit";',
        find: "dashboard",
        fix: "Nothing required. Sidebar takes labeled groups with nested items and optional brand/footer slots, PageHeader takes title/description/actions, StatCard takes a label, value, trend and visual slot, and ActivityFeed takes an items array. All four are also available from component subpaths.",
      },
    ],
  },
  {
    version: "0.15.5",
    date: "2026-11-30",
    breaking: false,
    summary:
      "Additive release: Tiptap adds an optional rich text editor with a tokenized toolbar, placeholder and light/dark themes. Theme toggles now reveal through a composited view transition with instant fallbacks. Existing imports keep working.",
    changes: [
      {
        id: "tiptap-editor-0-15-5",
        kind: "additive",
        surface: "Tiptap",
        before:
          "Rich text had to be composed from a separate editor engine and hand-written theme styles.",
        after:
          'import { Tiptap } from "@nphuonha/ui-kit/tiptap";\n\n<Tiptap content="<p>Hello</p>" onChange={(html) => save(html)} />',
        find: "rich text editor",
        fix: "Nothing required. Install the optional @tiptap/core, @tiptap/pm, @tiptap/react, @tiptap/starter-kit and @tiptap/extension-placeholder peers, then import from the /tiptap subpath. The main barrel stays Tiptap-free, and the editor inherits light/dark/accent tokens from [data-ui=\"kit\"].",
      },
      {
        id: "theme-reveal-0-15-5",
        kind: "behavior",
        surface: "Theme",
        before:
          "Theme flips switched the dark class and CSS variables instantly, with component transitions suppressed for one frame.",
        after:
          'startThemeTransition(() => { root.classList.toggle("dark", dark); }, { origin });',
        find: "classList.toggle(\"dark\"",
        fix: "Nothing required. The demo wraps flips in startThemeTransition; browsers without the View Transitions API and prefers-reduced-motion users still get the instant flip.",
      },
    ],
  },
  {
    version: "0.15.4",
    date: "2026-11-25",
    breaking: false,
    summary:
      "Patch release: focus rings on controls inside Dialog are no longer clipped at the edges. The dialog body now keeps a small clip-free gutter like Sheet does. No API changes.",
    changes: [
      {
        id: "dialog-focus-ring-clip-0-15-4",
        kind: "behavior",
        surface: "Dialog",
        before:
          "The scrollable dialog body was exactly as wide as its content, so a focused Input's ring-offset-2 + ring-2 shadow (4px outside the control) was clipped on the sides and bottom edge.",
        after:
          "The scroll wrapper uses p-1 with -m-1, which keeps the layout and spacing identical while giving focus rings and outlines 4px of clip-free room. Sheet already worked this way.",
        find: "<Dialog",
        fix: "Nothing required. Content size and position are unchanged; only the overflow clip moved outward.",
      },
    ],
  },
  {
    version: "0.15.3",
    date: "2026-11-25",
    breaking: false,
    summary:
      "Patch release: the curved-surface sheen now stays inside a narrow band at the top and bottom edges, so tall cards read as edge-lit instead of washed by a large vertical gradient. No API changes.",
    changes: [
      {
        id: "surface-sheen-band-0-15-3",
        kind: "behavior",
        surface: "surface-curved (Card, Dialog, Popover, Toast)",
        before:
          "The vertical sheen and bottom shade used percentage-based stops (transparent at 28% and 72% of height), so the highlight scaled with the element and covered a large share of tall cards.",
        after:
          "Both stops are capped to a 48px band at each edge (min(28%, 48px) and max(72%, calc(100% - 48px))). Tall surfaces keep a compact top-lit edge; small controls keep their previous proportions. The toast paint matches the shared surface gradient.",
        find: "surface-curved",
        fix: "Nothing required. If you overrode the gradient on a tall surface, check that the narrower band still reads as intended.",
      },
    ],
  },
  {
    version: "0.15.2",
    date: "2026-11-16",
    breaking: false,
    summary:
      "Patch release: Collapsible and Accordion panels now use a smooth, interruptible height transition and collapse fully to zero, so closing no longer snaps. No API changes.",
    changes: [
      {
        id: "collapsible-motion-0-15-2",
        kind: "behavior",
        surface: "Collapsible, Accordion",
        before:
          "Panel height was animated with keyframes on the padded element. Collapsible could not shrink below its bottom padding, so the last 16px disappeared in a snap on unmount, and toggling again mid-animation restarted from 0 or the full height.",
        after:
          "Panels transition their measured height and reverse smoothly from the current position when toggled mid-flight. Collapsible moves padding to an inner content wrapper, so the animated panel reaches exactly 0; contentClassName now applies to that wrapper.",
        find: "<Collapsible",
        fix: "Nothing required. contentClassName still targets the padded content area; only move panel-level classes such as overflow control to className if you previously relied on them.",
      },
    ],
  },
  {
    version: "0.15.0",
    date: "2026-11-12",
    breaking: false,
    summary:
      "Minor release: new ContextMenu component (right-click menu with the same entries API as Menu) and the missing Form barrel export is restored. No API changes to existing components.",
    changes: [
      {
        id: "context-menu-0-15-0",
        kind: "additive",
        surface: "ContextMenu",
        before:
          "No right-click menu component; Menu only opened from a click trigger element.",
        after:
          "ContextMenu renders a Base UI-backed right-click (long-press on touch) menu from a wrapping area. It accepts the same entries as Menu — items with icons, shortcuts and danger states, separators, labels, groups and submenus — plus side, align, sideOffset, triggerClassName and aria-label. Import from @nphuonha/ui-kit or @nphuonha/ui-kit/context-menu.",
        find: "ContextMenu",
        fix: "Nothing required. Use <ContextMenu items={[...]}>area</ContextMenu> where a right-click menu is needed.",
      },
      {
        id: "form-barrel-export-0-15-0",
        kind: "behavior",
        surface: "index barrel (Form, FormField)",
        before:
          "Form and FormField were only reachable via the @nphuonha/ui-kit/form subpath; the main barrel did not re-export them.",
        after:
          "The main barrel re-exports Form, FormField and FormFieldProps, so `import { Form } from \"@nphuonha/ui-kit\"` works like every other component.",
        find: "from \"@nphuonha/ui-kit/form\"",
        fix: "Nothing required. Barrel imports now work; subpath imports keep working unchanged.",
      },
    ],
  },
  {
    version: "0.14.3",
    date: "2026-11-12",
    breaking: false,
    summary:
      "Patch release: dark-theme accent palettes are generated in OKLCH with tightened chroma and slightly lowered lightness, so saturated reds, cyans and yellows no longer glare on dark surfaces. No API changes.",
    changes: [
      {
        id: "oklch-dark-accent-0-14-3",
        kind: "behavior",
        surface: "generateAccentVars, accentStyle",
        before:
          "Dark accents were derived in HSL at fixed lightness with full input saturation. Saturated inputs became neon on dark surfaces, and the palette could look noticeably brighter than its light-theme counterpart.",
        after:
          "Dark accents are derived in OKLCH at a consistent perceived lightness, with chroma scaled down and clamped to the sRGB gamut. Neutral inputs stay neutral, and --primary-foreground selects the higher-contrast of white and #111827.",
        find: "generateAccentVars(",
        fix: "Nothing required. Regenerate the accent variables and apply them to the root again; hard-coded hex values copied from an older generated palette should be refreshed.",
      },
    ],
  },
  {
    version: "0.14.2",
    date: "2026-11-12",
    breaking: false,
    summary:
      "Patch release: light-theme accent palettes are generated in OKLCH with consistent perceived lightness and capped chroma, so saturated cyans, greens and yellows no longer glare. Primary foreground contrast is also improved for custom accents. No API changes.",
    changes: [
      {
        id: "oklch-light-accent-0-14-2",
        kind: "behavior",
        surface: "generateAccentVars, accentStyle",
        before:
          "Light accents were derived in HSL. Saturated cyan, green and yellow inputs became much brighter than indigo at the same HSL lightness, which read as glare, and foreground text was chosen from a luminance threshold rather than actual contrast.",
        after:
          "Light accents are derived in OKLCH at a consistent perceived lightness, with chroma scaled down and clamped to the sRGB gamut. Neutral inputs stay neutral, and --primary-foreground selects the higher-contrast of white and #111827. Dark accents keep their existing palette shape with the improved foreground selection.",
        find: "generateAccentVars(",
        fix: "Nothing required. Regenerate the accent variables and apply them to the root again; hard-coded hex values copied from an older generated palette should be refreshed.",
      },
    ],
  },
  {
    version: "0.14.1",
    date: "2026-11-12",
    breaking: false,
    summary:
      "Patch release: portalled overlays inherit the live accent and dark palette from the enclosing kit scope instead of resetting to the default tokens. No API changes.",
    changes: [
      {
        id: "portal-accent-inheritance-0-14-1",
        kind: "behavior",
        surface: "Dialog, Sheet, Popover, PreviewCard, Menu, Select, Combobox, Tooltip, Toaster",
        before:
          "Portalled roots re-declared the default kit palette, so a runtime accent applied to <html> stopped at the portal boundary: dialogs, menus, popovers and toasts kept the default primary color.",
        after:
          "Portalled roots inherit the live token set — accent, ring and dark palette — from the enclosing kit scope. They still fall back to the default palette when rendered outside any data-ui=\"kit\" root.",
        find: '<html data-ui="kit"',
        fix: "Nothing required. For overlays to pick up a custom accent, apply accentStyle or generateAccentVars to <html> (or another ancestor of the portal root) rather than an inner wrapper div; CSS variables do not cross the portal boundary.",
      },
    ],
  },
  {
    version: "0.14.0",
    date: "2026-11-11",
    breaking: false,
    summary:
      "Additive release: ColorPicker (hex, presets, optional eyedropper), TimeField (accessible segmented HH:mm), DateTimePicker (local single/range selection with default 09:00/17:00 times) and MobileNav size/alignment options. No existing APIs change.",
    changes: [
      {
        id: "color-picker-0-14-0",
        kind: "additive",
        surface: "ColorPicker",
        before:
          "Color choice relied on a native <input type=\"color\">, which is hard to style, inconsistent across browsers and cannot show presets or a hex field.",
        after:
          'import { ColorPicker } from "@nphuonha/ui-kit";\n\n<ColorPicker label="Brand color" value={color} onValueChange={setColor} swatches={["#0d9488", "#e11d48"]} clearable />',
        find: '<input type="color"',
        fix: "Nothing required. Replace native color inputs with ColorPicker for a themed trigger, saturation/hue controls, hex input, presets and an optional eyedropper. Values are normalized #rrggbb strings.",
      },
      {
        id: "time-field-0-14-0",
        kind: "additive",
        surface: "TimeField",
        before:
          "Time entry used a native <input type=\"time\"> or free-form text, with inconsistent styling, parsing and keyboard behavior.",
        after:
          'import { TimeField } from "@nphuonha/ui-kit";\n\n<TimeField label="Opening time" value={time} onValueChange={setTime} hourCycle={24} step={15} clearable />',
        find: '<input type="time"',
        fix: "Nothing required. TimeField stores canonical 24-hour \"HH:mm\" strings, shows locale-ordered hour/minute (and AM/PM) segments, and supports step, min/max, required/error and a hidden input for forms.",
      },
      {
        id: "date-time-picker-0-14-0",
        kind: "additive",
        surface: "DateTimePicker",
        before:
          "Date and time selection required composing Calendar, a time input and popover state manually; native <input type=\"datetime-local\"> could not show a calendar or range.",
        after:
          'import { DateTimePicker } from "@nphuonha/ui-kit";\n\n<DateTimePicker label="Publish at" value={value} onValueChange={setValue} clearable showNow />',
        find: '<input type="datetime-local"',
        fix: "Nothing required. Single mode uses Date; range mode uses { from, to }. Values are local time, default times are 09:00/17:00 (override with defaultTime/defaultEndTime), and hidden inputs submit YYYY-MM-DDTHH:mm values.",
      },
      {
        id: "mobile-nav-size-0-14-0",
        kind: "additive",
        surface: "MobileNav",
        before:
          "MobileNav items used one compact size with no entrance motion or vertical placement control.",
        after:
          'import { MobileNav } from "@nphuonha/ui-kit";\n\n<MobileNav items={items} size="lg" itemsAlign="center" />',
        find: "<MobileNav",
        fix: "Nothing required. Pass size=\"lg\" for display-sized menu items and itemsAlign=\"center\" to center the list vertically in the sheet. Top-level items now stagger in when the menu opens; the animation honors prefers-reduced-motion.",
      },
    ],
  },
  {
    version: "0.13.1",
    date: "2026-11-11",
    breaking: false,
    summary:
      "Patch release: Dialog caps itself to the viewport and scrolls its body, keeping the header and footer in reach on short screens. scrollbar-styled uses the platform scrollbar width in Firefox instead of a hairline. No API changes.",
    changes: [
      {
        id: "dialog-viewport-scroll-0-13-1",
        kind: "behavior",
        surface: "Dialog",
        before:
          "The popup had no height cap, so long content could push the title or footer outside the viewport on short screens — with page scroll locked behind the modal, those parts were unreachable.",
        after:
          "The popup is capped at calc(100dvh - 2rem). The body becomes the scroll area while the header and footer stay fixed, so long release notes and forms remain fully reachable.",
        find: "<Dialog",
        fix: "Nothing required. Keep title and description short and pass long copy as children. Custom layouts rendered inside Dialog should keep min-h-0 so they can shrink and scroll.",
      },
      {
        id: "firefox-scrollbar-width-0-13-1",
        kind: "behavior",
        surface: "scrollbar-styled",
        before:
          "Firefox rendered scrollbar-styled with scrollbar-width: thin, which resolves to a hairline bar that is hard to see and drag.",
        after:
          "Firefox uses scrollbar-width: auto (the platform width); WebKit keeps the 8px custom bar. scrollbar-none still opts out.",
        find: "scrollbar-styled",
        fix: "Nothing required. Add scrollbar-none to any container that should keep the previous opt-out behavior.",
      },
    ],
  },
  {
    version: "0.13.0",
    date: "2026-11-11",
    breaking: false,
    summary:
      "Additive release: DataTable brings sorting (single and shift-click multi-sort), search, client-side pagination, row selection, column visibility, row virtualization, server-side pagination/sorting/filtering with loading skeletons, and custom action columns on top of the Table primitives. Existing imports and props keep working.",
    changes: [
      {
        id: "data-table-0-13-0",
        kind: "additive",
        surface: "DataTable",
        before:
          "Sortable, searchable or paginated tables had to be composed manually from Table primitives, an input, Pagination and Checkbox.",
        after:
          'import { DataTable, type DataTableColumn } from "@nphuonha/ui-kit";\n\n<DataTable caption="Invoices" columns={columns} rows={rows} getRowId={(row) => row.id} pageSize={10} searchable />',
        find: "<Table",
        fix: "Nothing required. Mark a column sortable with sortValue, set pageSize={0} to disable pagination, add searchable with getSearchText for render-only columns, add selectable for checkboxes, use manualPagination/manualSorting/manualFiltering with rowCount and loading for server data, multiSort for shift-click sorting, columnMenu for visibility, virtualized for long pages, or add an action column for row buttons and dialogs.",
      },
    ],
  },
  {
    version: "0.12.1",
    date: "2026-11-11",
    breaking: false,
    summary:
      "Patch release: the scrollbar-styled thumb is stronger so the page scrollbar stays perceivable. No API changes.",
    changes: [
      {
        id: "scrollbar-thumb-contrast-0-12-1",
        kind: "behavior",
        surface: "scrollbar-styled",
        before:
          "The resting thumb used muted-foreground at 32% (55% on hover), which could read as invisible on low-contrast displays — and Firefox has no hover state for scrollbar-color, so the faint rest tone was all it ever showed.",
        after:
          "The resting thumb uses muted-foreground at 50% (70% on hover in WebKit).",
        find: "scrollbar-styled",
        fix: "Nothing required. Override with your own scrollbar-color if you need the old tone.",
      },
    ],
  },
  {
    version: "0.12.0",
    date: "2026-11-11",
    breaking: false,
    summary:
      "Isolation release: kit CSS no longer touches anything outside <div data-ui=\"kit\"> — no Tailwind preflight, no :root tokens, no bare html/body resets. Portalled overlays carry their own scope, and Skeleton placeholders use a stronger tone.",
    changes: [
      {
        id: "style-isolation-0-12-0",
        kind: "behavior",
        surface: "styles.css / theme tokens",
        before:
          "The kit stylesheet imported full tailwindcss (including preflight) and defined --background/--foreground/... on :root, so importing the kit could reset and recolor the host page.",
        after:
          "The kit ships theme + utilities only (no preflight); all base rules and tokens live under [data-ui=\"kit\"]. The host app owns its reset with its own @import \"tailwindcss\".",
        find: '@nphuonha/ui-kit/styles.css',
        fix: "Add your own @import \"tailwindcss\" to your global CSS, keep kit usage inside <div data-ui=\"kit\">, and do not rely on kit tokens outside the wrapper.",
      },
      {
        id: "portal-scope-0-12-0",
        kind: "additive",
        surface:
          "Dialog / AlertDialog / Sheet / Popover / Menu / Select / Combobox / Tooltip / PreviewCard / Toaster",
        before:
          "Portalled overlays rendered into <body> depended on the wrapper's token scope and broke visually outside of it.",
        after:
          "Every portalled root carries its own data-ui=\"kit\" scope via the shared kitScope helper, so overlays render correctly even outside the wrapper.",
        find: "<Dialog",
        fix: "Nothing required. Keep .dark on <html> and apply accentStyle to documentElement so portals inherit dark mode and accent.",
      },
      {
        id: "skeleton-contrast-0-12-0",
        kind: "behavior",
        surface: "Skeleton",
        before:
          "Skeleton placeholders used bg-surface, which nearly disappeared against the page background.",
        after: "Skeleton placeholders use bg-surface-hover.",
        find: "<Skeleton",
        fix: "Nothing required. Override with className if you need the old tone.",
      },
    ],
  },
  {
    version: "0.11.0",
    date: "2026-11-10",
    breaking: false,
    summary:
      "Additive release: scrollbar-styled utility brings token-styled native scrollbars (thin track, pill thumb matching ScrollArea) to any page or scroll container. Existing APIs keep working.",
    changes: [
      {
        id: "scrollbar-styled-0-11-0",
        kind: "additive",
        surface: "scrollbar-styled",
        before:
          "Native scrollbars used the browser default; only ScrollArea had token-styled bars.",
        after:
          '<html className="scrollbar-styled"> for page-wide styling, or <div className="scrollbar-styled h-56 overflow-y-auto"> for one container.',
        find: "scrollbar-none",
        fix: "Nothing required. Put scrollbar-styled on <html> for page-wide effect (the viewport scrollbar follows the root element); scrollbar-none still opts out.",
      },
    ],
  },
  {
    version: "0.10.1",
    date: "2026-11-10",
    breaking: false,
    summary:
      "Patch release: Toolbar keeps its curved surface treatment. The container and its buttons/toggles are now positioned, so the surface rim renders on the toolbar instead of leaking onto an ancestor. No API changes.",
    changes: [
      {
        id: "toolbar-surface-0-10-1",
        kind: "behavior",
        surface: "Toolbar",
        before:
          "The Toolbar container and its buttons/toggles were unpositioned, so the surface-curved-soft rim painted onto the nearest positioned ancestor and the toolbar looked flat.",
        after:
          "Toolbar and its button/toggle items are relatively positioned, so the surface rim and the pressed toggle treatment render on the controls themselves.",
        find: "<Toolbar",
        fix: "Nothing required. Update to 0.10.1; markup and props are unchanged.",
      },
    ],
  },
  {
    version: "0.10.0",
    date: "2026-11-10",
    breaking: false,
    summary:
      "Additive release: Toolbar brings roving keyboard focus to action bars, formatting controls and compact forms. Existing APIs keep working.",
    changes: [
      {
        id: "toolbar-0-10-0",
        kind: "additive",
        surface: "Toolbar",
        before:
          "Toolbars had to be composed manually from buttons, links and inputs, without shared keyboard navigation.",
        after:
          'import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator, ToolbarToggle } from "@nphuonha/ui-kit";\n\n<Toolbar aria-label="Formatting">\n  <ToolbarToggle aria-label="Bold" defaultPressed>B</ToolbarToggle>\n  <ToolbarSeparator />\n  <ToolbarButton>Undo</ToolbarButton>\n</Toolbar>',
        find: 'from "@nphuonha/ui-kit"',
        fix: "Nothing required. Use ToolbarButton with render to compose menus, popovers or selects; place a single ToolbarInput last in a horizontal toolbar.",
      },
    ],
  },
  {
    version: "0.9.0",
    date: "2026-11-10",
    breaking: false,
    summary:
      "Additive release: Combobox, Menu, CheckboxGroup, Fieldset, OTPField, Collapsible, Meter and PreviewCard, plus Field/FormField validation support for the new form controls. Existing APIs keep working.",
    changes: [
      {
        id: "new-components-0-9-0",
        kind: "additive",
        surface:
          "Combobox / Menu / CheckboxGroup / Fieldset / OTPField / Collapsible / Meter / PreviewCard",
        before:
          "Searchable selects, action menus, checkbox groups, fieldsets, OTP codes, standalone disclosures, meters and hover previews had to be composed manually.",
        after:
          'import { Collapsible, Combobox, Fieldset, Menu, Meter, OTPField, PreviewCard } from "@nphuonha/ui-kit";\nimport { CheckboxGroup } from "@nphuonha/ui-kit/checkbox-group";',
        find: 'from "@nphuonha/ui-kit"',
        fix: "Nothing required. Subpath exports are available for every new component. Menu uses a trigger plus items; Collapsible uses title/content; Meter accepts low/high/optimum for threshold tones.",
      },
      {
        id: "combobox-validation-0-9-0",
        kind: "additive",
        surface: "Combobox / Field / FormField",
        before:
          "A searchable select could not share the kit's label, required, error and aria wiring.",
        after:
          '<Field label="Framework" required error={errors.framework?.message}>\n  <Combobox value={value} onValueChange={setValue} options={options} />\n</Field>',
        find: "<Combobox",
        fix: "Nothing required. Combobox is label-less like Select: use Field or FormField for label/description/error. required also reaches the native input, and aria-invalid/aria-describedby/aria-labelledby are forwarded.",
      },
      {
        id: "group-otp-validation-0-9-0",
        kind: "additive",
        surface: "CheckboxGroup / OTPField",
        before:
          "Multi-checkbox groups and one-time-code inputs had no shared label, required mark or error wiring.",
        after:
          '<CheckboxGroup label="Channels" required error={error} value={value} onValueChange={setValue} options={options} />\n\n<OTPField label="Verification code" required onValueComplete={verify} />',
        find: "<CheckboxGroup",
        fix: "Nothing required. Both own their label and error message, so use Controller rather than FormField when both are used with react-hook-form. OTPField forwards required/name to the native control and supports autoSubmit.",
      },
    ],
  },
  {
    version: "0.8.0",
    date: "2026-11-09",
    breaking: false,
    summary:
      "Additive release: Calendar, DatePicker and FileUpload, consistent required marks and error wiring across form controls, and stronger Field/FormField integration. Existing APIs keep working.",
    changes: [
      {
        id: "form-components-0-8-0",
        kind: "additive",
        surface: "Calendar / DatePicker / FileUpload",
        before:
          "Date pickers and file uploads had to be composed manually from Popover, Calendar and a native file input.",
        after:
          'import { Calendar, DatePicker, FileUpload } from "@nphuonha/ui-kit";',
        find: 'from "@nphuonha/ui-kit"',
        fix: 'Nothing required. DatePicker is the input-style popup field; Calendar stays inline for single/range grids. FileUpload is UI-only and reports File[] through onFilesChange.',
      },
      {
        id: "date-picker-range",
        kind: "additive",
        surface: "DatePicker",
        before: "DatePicker only supported a single date.",
        after:
          '<DatePicker mode="range" value={range} onValueChange={setRange} />',
        find: "<DatePicker",
        fix: 'Nothing required. Range mode uses CalendarRange ({ from, to }) and closes after both endpoints are selected.',
      },
      {
        id: "required-marks",
        kind: "behavior",
        surface: "Checkbox / Switch / RadioGroup / Select / Field",
        before:
          "Some controls accepted required for native validation but did not render the red mark. Field did not forward required to its control.",
        after:
          '<Checkbox label="Terms" required />\n\n<Field label="Email" required><Input /></Field>',
        find: "<Checkbox",
        fix: "Nothing required. Label-owning controls and Field now render the mark and forward required. With FormField, keep required for the mark and rules for validation.",
      },
      {
        id: "formfield-aria-wiring",
        kind: "behavior",
        surface: "FormField",
        before:
          "FormField always injected aria-invalid/aria-describedby and error booleans, which could override a child's own state and create dangling aria references.",
        after:
          '<FormField control={control} name="email" label="Email" required rules={{ required: "Email is required" }} render={({ field }) => <Input {...field} />} />',
        find: "<FormField",
        fix: "Nothing required. Keep label/required/error on FormField and value/onChange/onBlur on the child. Do not pass the same error message to both.",
      },
      {
        id: "checkbox-switch-errors",
        kind: "additive",
        surface: "Checkbox / Switch",
        before:
          "error only toggled the invalid style; it could not render or link an error message.",
        after: '<Checkbox label="Terms" error="You must accept the terms" />',
        find: "<Checkbox",
        fix: "Nothing required. error now accepts a ReactNode, renders role=alert and links the message with aria-describedby.",
      },
      {
        id: "slider-aria",
        kind: "behavior",
        surface: "Slider",
        before:
          "FormField labels and error/description ids were not forwarded to the range input, leaving it unnamed or unlinked.",
        after:
          '<FormField control={control} name="volume" label="Volume" render={({ field }) => <Slider value={field.value} onValueChange={field.onChange} />} />',
        find: "<Slider",
        fix: "Nothing required. Slider now forwards aria-label, aria-labelledby, aria-describedby and aria-invalid to the actual range input.",
      },
      {
        id: "popover-aria-label",
        kind: "additive",
        surface: "Popover",
        before:
          "A popover without a visible title had no way to provide an accessible name.",
        after: '<Popover aria-label="Filters" trigger={<Button>Filters</Button>}>...</Popover>',
        find: "<Popover",
        fix: "Nothing required. Pass aria-label when the popup has no title.",
      },
      {
        id: "form-icons",
        kind: "additive",
        surface: "IconProvider",
        before:
          "Date and upload affordances used direct Phosphor imports instead of the kit icon contract.",
        after:
          'icons={{ calendar: CalendarIcon, file: FileIcon, upload: UploadIcon }}',
        find: "<IconProvider",
        fix: "Nothing required. calendar, file and upload now join the replaceable internal icon set.",
      },
    ],
  },
  {
    version: "0.7.0",
    date: "2026-11-09",
    breaking: false,
    summary:
      "Additive release: MobileNav, nested DesktopNav submenus, a Sheet header slot and animated nav indicators. Existing APIs and imports keep working.",
    changes: [
      {
        id: "mobile-nav",
        kind: "additive",
        surface: "MobileNav",
        before:
          "Mobile navigation required composing Sheet, a trigger and collapsible groups manually.",
        after:
          'import { MobileNav } from "@nphuonha/ui-kit";\n\n<MobileNav items={items} logo={<BrandMark />} />',
        find: "<Sheet",
        fix: 'Nothing required. Use MobileNav for a logo header, collapsible groups and multi-level mobile navigation. Sheet now also accepts header and aria-label for custom menus.',
      },
      {
        id: "desktop-nav-submenus",
        kind: "additive",
        surface: "DesktopNav",
        before:
          "DesktopNav only accepted a flat item list.",
        after:
          'const items = [{ value: "components", label: "Components", children: [{ value: "buttons", label: "Buttons" }] }];',
        find: "DesktopNavItem",
        fix: "Nothing required. Add children to any item to render a submenu; children can nest recursively.",
      },
      {
        id: "sheet-header-aria-label",
        kind: "additive",
        surface: "Sheet",
        before:
          "Sheet had no logo slot and required a visible title for its accessible name.",
        after:
          '<Sheet header={<BrandMark />} aria-label="Menu">...</Sheet>',
        find: "<Sheet",
        fix: "Nothing required. Use header for logos and aria-label when omitting the visible title.",
      },
      {
        id: "depth-and-shape-tokens",
        kind: "additive",
        surface: "Theme tokens",
        before:
          "Small active indicators used Tailwind's shadow-sm and micro controls used arbitrary radius values.",
        after:
          'className="shadow-control rounded-xs"',
        find: "shadow-sm",
        fix: "Nothing required. shadow-control, rounded-xs and rounded-2xs are available alongside the existing soft/raised/overlay shadows and shape tokens.",
      },
      {
        id: "nav-active-motion",
        kind: "behavior",
        surface: "BottomNav / DesktopNav",
        before:
          "Active items changed state without moving the active indicator.",
        after:
          "<BottomNav items={items} value={active} onValueChange={setActive} />",
        find: "<BottomNav",
        fix: "Nothing required. Active pills now slide between items and honor prefers-reduced-motion automatically.",
      },
    ],
  },
  {
    version: "0.6.0",
    date: "2026-11-09",
    breaking: false,
    summary:
      "Additive release: five new components, ButtonLink for navigation, and a clearer disabled state for buttons. Existing imports and props keep working.",
    changes: [
      {
        id: "new-components-0-6-0",
        kind: "additive",
        surface: "Components",
        before:
          "Accordion, Avatar, Progress, Skeleton and Toggle were not part of the kit.",
        after:
          'import { Accordion, Avatar, Progress, Skeleton, Toggle } from "@nphuonha/ui-kit";',
        find: 'from "@nphuonha/ui-kit"',
        fix: 'Nothing required. Each component also ships a subpath such as "@nphuonha/ui-kit/progress".',
      },
      {
        id: "button-link",
        kind: "additive",
        surface: "ButtonLink",
        before:
          "Navigation links had to reuse buttonVariants manually on an anchor element.",
        after:
          '<ButtonLink href="/docs" variant="secondary">Read the docs</ButtonLink>',
        find: "buttonVariants({",
        fix: "Nothing required. Keep buttonVariants for custom elements or switch to ButtonLink for styled anchors and framework links via render.",
      },
      {
        id: "button-disabled-state",
        kind: "behavior",
        surface: "Button",
        before:
          "Disabled buttons were dimmed but used pointer-events-none, so they showed no disabled cursor and could still match hover styles.",
        after: "<Button disabled>Save</Button>",
        find: "<Button",
        fix: "Nothing required. Disabled buttons now show cursor-not-allowed, flatten their shadow and ignore hover styles.",
      },
    ],
  },
  {
    version: "0.5.0",
    date: "2026-11-08",
    breaking: false,
    summary:
      "ScrollArea scrollbars now auto-hide by default and can be hidden entirely. The new prop is additive; the default visual behavior changes.",
    changes: [
      {
        id: "scroll-area-scrollbar-visibility",
        kind: "behavior",
        surface: "ScrollArea.scrollbar",
        before: "Custom scrollbars stayed visible whenever content overflowed.",
        after: 'scrollbar="auto" | "hidden" (default: "auto")',
        find: "<ScrollArea",
        fix: "Nothing required. auto reveals the bar on hover, focus or scroll; hidden removes the bar while scrolling still works.",
      },
    ],
  },
  {
    version: "0.4.1",
    date: "2026-11-08",
    breaking: false,
    summary:
      "Patch release. Keeps the toast close-button focus ring compact and adds the upgrading guide. No API changes.",
    changes: [],
  },
  {
    version: "0.4.0",
    date: "2026-11-08",
    breaking: false,
    summary:
      "Additive release. Existing imports, props and CSS entry points keep working.",
    changes: [
      {
        id: "select-ref-onblur",
        kind: "additive",
        surface: "Select",
        before: "The trigger did not forward a ref or expose onBlur.",
        after: "<Select ref={ref} onBlur={onBlur} />",
        find: "<Select",
        fix: "Nothing required. Attach ref/onBlur only when needed; both land on the trigger button.",
      },
      {
        id: "toaster-close-icon",
        kind: "behavior",
        surface: "Toaster.icons",
        before: "Passing icons only overrode status icons; close fell back to Sonner.",
        after: "icons={{ close: <XIcon /> }}",
        find: "icons={{",
        fix: "Nothing required. The kit close icon is merged in by default and can be overridden with icons.close.",
      },
      {
        id: "new-component-subpaths",
        kind: "additive",
        surface: "Package exports",
        before: "New components were only available from the root barrel.",
        after: 'import { Table } from "@nphuonha/ui-kit/table";',
        find: 'from "@nphuonha/ui-kit"',
        fix: "Nothing required. Keep root imports or switch to subpaths for smaller client bundles.",
      },
    ],
  },
];

export const latestRelease = releases[0];

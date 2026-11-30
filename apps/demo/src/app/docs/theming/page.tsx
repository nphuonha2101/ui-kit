import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { PageHeader } from "@/components/docs/page-header";
import { ThemingPlayground } from "@/components/docs/theming-playground";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Theming",
  description:
    "Semantic CSS variables, dark mode and runtime accent generation for @nphuonha/ui-kit.",
  path: "/docs/theming/",
});

const tokens = [
  ["Surfaces", "--background, --card, --surface, --field, --popover, --muted, --switch-thumb"],
  ["Actions", "--primary, --primary-foreground, --primary-hover, --primary-soft, --ring"],
  ["Status", "--destructive, --success, --warning, --info"],
  ["Shape", "--radius-2xs, --radius-xs, --radius-control, --radius-field, --radius-card, --radius-overlay"],
  ["Depth", "--shadow-control, --shadow-soft, --shadow-raised, --shadow-overlay"],
  ["Lighting", "--light-top, --light-sheen, --light-bottom, --light-rim"],
];

export default function ThemingPage() {
  return (
    <div className="max-w-3xl">
      <PageHeader
        title="Theming"
        description="Semantic CSS variables, a dark token set and runtime accent generation. Change one color and the whole system re-tones."
      />

      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.025em]">Try it</h2>
          <ThemingPlayground />
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.025em]">Semantic tokens</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            Components only read semantic tokens. Override them on the element that carries{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs">data-ui=&quot;kit&quot;</code>{" "}
            (or on any descendant) to re-theme a subtree.
          </p>
          <div className="surface-curved relative overflow-hidden rounded-card bg-card shadow-soft">
            <dl className="divide-y divide-border/60 text-sm">
              {tokens.map(([label, value]) => (
                <div key={label} className="grid gap-1 px-4 py-3 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-medium text-foreground">{label}</dt>
                  <dd className="font-mono text-xs leading-6 text-muted-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="text-sm leading-7 text-muted-foreground">
            The default light/dark values live in{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs">packages/ui-kit/src/styles/theme.css</code>.
            Components never use app-specific variables or raw paints where a token exists.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.025em]">Accent generation</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs">generateAccentVars(color, mode)</code>{" "}
            derives a full primary scale from one color: primary, foreground, hover, active,
            soft and ring. The docs site applies the result to{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs">&lt;html&gt;</code>{" "}
            so portalled overlays inherit it.
          </p>
          <CodeBlock
            filename="accent.tsx"
            code={`import { accentStyle } from "@nphuonha/ui-kit";

<div data-ui="kit" style={accentStyle("#0d9488", "light")}>
  <App />
</div>

// Or generate the variables directly:
import { generateAccentVars } from "@nphuonha/ui-kit";
const vars = generateAccentVars("#0d9488", "dark");`}
          />
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.025em]">Dark mode</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            Add <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs">.dark</code>{" "}
            to the same element as{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs">data-ui=&quot;kit&quot;</code>.
            Accent variables should be regenerated for the active mode:
          </p>
          <CodeBlock
            filename="theme.ts"
            code={`const mode = isDark ? "dark" : "light";
const vars = generateAccentVars(accent, mode);

for (const [key, value] of Object.entries(vars)) {
  document.documentElement.style.setProperty(key, value);
}`}
          />
          <p className="text-sm leading-7 text-muted-foreground">
            For a smooth flip, wrap every visual change (the class{" "}
            <em>and</em> mode-dependent accent vars) in{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs">startThemeTransition</code>.
            It runs the update inside a view transition and reveals the new snapshot as a circle
            expanding from the click position — the animation runs on the compositor instead of
            restyling every element. Browsers without the View Transitions API and users who prefer
            reduced motion get an instant flip.
          </p>
          <CodeBlock
            filename="theme-flip.ts"
            code={`import {
  startThemeTransition,
  themeOriginFromEvent,
} from "@nphuonha/ui-kit";

toggle.addEventListener("click", (event) => {
  startThemeTransition(() => {
    document.documentElement.classList.toggle("dark");
    // Reapply mode-dependent accent vars here, in the same update.
  }, { origin: themeOriginFromEvent(event) });
});`}
          />
          <p className="text-sm leading-7 text-muted-foreground">
            Disable the browser&apos;s default crossfade so the circular reveal can drive the
            snapshot:
          </p>
          <CodeBlock
            filename="globals.css"
            code={`::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}`}
          />
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold tracking-[-0.025em]">Surfaces and shadows</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            Depth comes from the surface utilities, shape tokens and three shadow levels.
            Pair <code className="text-[13px] font-semibold text-foreground">surface-curved</code> with{" "}
            <code className="text-[13px] font-semibold text-foreground">rounded-card</code> and{" "}
            <code className="text-[13px] font-semibold text-foreground">shadow-soft</code> for a card,
            or use <code className="text-[13px] font-semibold text-foreground">surface-inset</code> for
            native fields. See{" "}
            <Link href="/docs/utilities" className="docs-link">
              Utilities
            </Link>{" "}
            for the full class reference, no-shadow options and live examples.
          </p>
          <CodeBlock
            filename="Card example"
            code={`<div className="surface-curved relative rounded-card bg-card shadow-soft">
  ...
</div>`}
          />
        </section>
      </div>
    </div>
  );
}

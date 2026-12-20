import type { ComponentSnippets } from "@/content/types";

export const snippets: ComponentSnippets = {
  "preview": `"use client";

import {
  CaretUpDownIcon,
  ChartLineUpIcon,
  ClockCounterClockwiseIcon,
  GearSixIcon,
  SquaresFourIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import { Avatar, Sidebar, type SidebarGroup } from "@nphuonha/ui-kit";

const groups: SidebarGroup[] = [
  {
    label: "Workspace",
    items: [
      { value: "overview", label: "Overview", icon: SquaresFourIcon, href: "#" },
      {
        value: "analytics",
        label: "Analytics",
        icon: ChartLineUpIcon,
        children: [
          { value: "traffic", label: "Traffic", href: "#" },
          {
            value: "funnels",
            label: "Funnels",
            children: [
              { value: "signup", label: "Sign-up", href: "#" },
              { value: "checkout", label: "Checkout", href: "#" },
            ],
          },
        ],
      },
      {
        value: "activity",
        label: "Activity",
        icon: ClockCounterClockwiseIcon,
        href: "#",
        badge: 4,
      },
    ],
  },
  {
    label: "Manage",
    items: [
      { value: "team", label: "Team", icon: UsersThreeIcon, href: "#" },
      { value: "settings", label: "Settings", icon: GearSixIcon, href: "#" },
    ],
  },
];

function BrandMark() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-control bg-primary text-primary-foreground shadow-[var(--shadow-control)]">
      <SquaresFourIcon size={16} weight="fill" />
    </span>
  );
}

function Brand() {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <BrandMark />
      <span className="truncate text-sm font-semibold tracking-[-0.01em]">Acme</span>
    </div>
  );
}

function AccountFooter() {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-2 rounded-control p-1 text-left outline-none transition-colors hover:bg-surface focus-visible:ring-2 focus-visible:ring-ring/40"
    >
      <Avatar alt="Mai Nguyen" size="sm" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium">Mai Nguyen</span>
        <span className="block truncate text-[11px] text-muted-foreground">
          mai@acme.com
        </span>
      </span>
      <CaretUpDownIcon size={12} className="shrink-0 text-muted-foreground" />
    </button>
  );
}

export function Example() {
  return (
    <div className="flex h-[42rem] w-fit max-w-full overflow-hidden rounded-card bg-background sm:w-full sm:max-w-3xl">
      <Sidebar
        groups={groups}
        defaultValue="traffic"
        brand={<Brand />}
        brandCollapsed={<BrandMark />}
        footer={<AccountFooter />}
        footerCollapsed={<Avatar alt="Mai Nguyen" size="sm" />}
        className="sm:rounded-r-none"
      />
      <div className="hidden min-w-0 flex-1 p-4 sm:block">
        <div className="surface-curved relative h-full rounded-card bg-card p-5 shadow-[var(--shadow-soft)]" />
      </div>
    </div>
  );
}`,
  "usage": `const groups: SidebarGroup[] = [
  {
    label: "Workspace",
    items: [
      { value: "overview", label: "Overview", icon: SquaresFourIcon, href: "/" },
      {
        value: "reports",
        label: "Reports",
        icon: ChartLineUpIcon,
        children: [
          { value: "revenue", label: "Revenue", href: "/reports/revenue" },
          { value: "retention", label: "Retention", href: "/reports/retention" },
        ],
      },
      { value: "activity", label: "Activity", icon: ClockIcon, href: "/activity", badge: 4 },
    ],
  },
];

<Sidebar
  groups={groups}
  value={active}
  onValueChange={setActive}
  brand={<WorkspaceMark />}
  footer={<AccountMenu />}
/>`,
  "examples": {
    "sidebar-collapsed": `import {
  ChartLineUpIcon,
  ClockCounterClockwiseIcon,
  SquaresFourIcon,
} from "@phosphor-icons/react";
import { Avatar, Sidebar, type SidebarGroup } from "@nphuonha/ui-kit";

const groups: SidebarGroup[] = [
  {
    label: "Workspace",
    items: [
      { value: "overview", label: "Overview", icon: SquaresFourIcon, href: "#" },
      {
        value: "analytics",
        label: "Analytics",
        icon: ChartLineUpIcon,
        children: [
          { value: "traffic", label: "Traffic", href: "#" },
          {
            value: "funnels",
            label: "Funnels",
            children: [
              { value: "signup", label: "Sign-up", href: "#" },
              { value: "checkout", label: "Checkout", href: "#" },
            ],
          },
        ],
      },
      {
        value: "activity",
        label: "Activity",
        icon: ClockCounterClockwiseIcon,
        href: "#",
        badge: 4,
      },
    ],
  },
];

export function Example() {
  return (
    <div className="flex h-[42rem] w-fit max-w-full overflow-hidden rounded-card bg-background sm:w-full sm:max-w-3xl">
      <Sidebar
        groups={groups}
        defaultValue="traffic"
        defaultCollapsed
        collapsible={false}
        brand={<span className="text-sm font-semibold">Acme</span>}
        brandCollapsed={
          <span className="flex size-8 items-center justify-center rounded-control bg-primary text-primary-foreground">
            <SquaresFourIcon size={16} weight="fill" />
          </span>
        }
        footerCollapsed={<Avatar alt="Mai Nguyen" size="sm" />}
        className="sm:rounded-r-none"
      />
      <div className="hidden min-w-0 flex-1 items-center justify-center p-4 sm:flex">
        <p className="text-sm text-muted-foreground">Page content</p>
      </div>
    </div>
  );
}`
  }
};

import type { ComponentSnippets } from "@/content/types";

export const snippets: ComponentSnippets = {
  "preview": `import {
  ChartLineDownIcon,
  CurrencyDollarIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import { StatCard } from "@nphuonha/ui-kit";

export function Example() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard
        label="Monthly revenue"
        value="$48,200"
        hint="Net of refunds"
        icon={CurrencyDollarIcon}
        iconTone="primary"
        trend={{ value: "12.4%", direction: "up", label: "vs last month" }}
      />
      <StatCard
        label="Active users"
        value="12,480"
        hint="Last 30 days"
        icon={UsersThreeIcon}
        iconTone="success"
        trend={{ value: "8.1%", direction: "up", label: "vs last month" }}
      />
      <StatCard
        label="Churn rate"
        value="2.4%"
        hint="30-day average"
        icon={ChartLineDownIcon}
        iconTone="warning"
        trend={{
          value: "0.6%",
          direction: "down",
          intent: "positive",
          label: "vs last month",
        }}
      />
    </div>
  );
}`,
  "usage": `<StatCard
  label="Active users"
  value="12,480"
  hint="Last 30 days"
  icon={UsersThreeIcon}
  iconTone="success"
  trend={{ value: 8.1, direction: "up", label: "vs last month" }}
  visual={<Sparkline data={weekly} />}
/>`,
  "examples": {
    "stat-card-visual": `import { PulseIcon } from "@phosphor-icons/react";
import { StatCard } from "@nphuonha/ui-kit";

export function Example() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <StatCard
        label="Weekly sessions"
        value="8,910"
        hint="Last 12 weeks"
        icon={PulseIcon}
        iconTone="primary"
        trend={{ value: "18.2%", direction: "up", label: "vs previous period" }}
        visual={
          <div aria-hidden className="flex h-12 items-end gap-1">
            <span className="h-4 flex-1 rounded-xs bg-primary/20" />
            <span className="h-6 flex-1 rounded-xs bg-primary/20" />
            <span className="h-5 flex-1 rounded-xs bg-primary/20" />
            <span className="h-8 flex-1 rounded-xs bg-primary/20" />
            <span className="h-7 flex-1 rounded-xs bg-primary/20" />
            <span className="h-9 flex-1 rounded-xs bg-primary/20" />
            <span className="h-8 flex-1 rounded-xs bg-primary/20" />
            <span className="h-10 flex-1 rounded-xs bg-primary/20" />
            <span className="h-9 flex-1 rounded-xs bg-primary/20" />
            <span className="h-11 flex-1 rounded-xs bg-primary/20" />
            <span className="h-10 flex-1 rounded-xs bg-primary/20" />
            <span className="h-12 flex-1 rounded-xs bg-primary" />
          </div>
        }
      />
    </div>
  );
}`
  }
};

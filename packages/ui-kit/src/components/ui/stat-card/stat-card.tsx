import * as React from "react";
import { TrendDownIcon, TrendUpIcon } from "@phosphor-icons/react";
import { cn, type IconComponent } from "../../../lib/utils";

export type StatCardTone = "neutral" | "primary" | "success" | "warning" | "danger";

export type StatCardTrendDirection = "up" | "down" | "flat";

export type StatCardTrendIntent = "positive" | "negative" | "neutral";

export interface StatCardTrend {
  /** Formatted change, for example "12.4%" or "$1,240". */
  value: React.ReactNode;
  /** Supporting context, for example "vs last month". */
  label?: React.ReactNode;
  /**
   * Arrow direction. Inferred from the sign when value is a number; defaults
   * to flat for formatted strings.
   */
  direction?: StatCardTrendDirection;
  /**
   * Whether the change is good or bad. Defaults to positive for up, negative
   * for down and neutral for flat, so a falling churn rate can opt into
   * positive while the arrow still points down.
   */
  intent?: StatCardTrendIntent;
}

export interface StatCardLabels {
  /** Screen-reader direction label for rising trends.
   * @default "Up"
   */
  up?: string;
  /** Screen-reader direction label for falling trends.
   * @default "Down"
   */
  down?: string;
  /** Screen-reader direction label for flat trends.
   * @default "No change"
   */
  flat?: string;
}

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Small metric name above the value. */
  label: React.ReactNode;
  /** Formatted metric value. */
  value: React.ReactNode;
  /** Supporting line under the value, such as the comparison window. */
  hint?: React.ReactNode;
  /** Optional leading metric icon, shown in a tinted well. */
  icon?: IconComponent;
  /** Semantic tint for the icon well. */
  iconTone?: StatCardTone;
  /** Change pill with an arrow and optional context. */
  trend?: StatCardTrend;
  /** Slot below the value, such as a sparkline, mini bars or a Meter. */
  visual?: React.ReactNode;
  /** Localized labels for trend direction announcements. */
  labels?: StatCardLabels;
}

const iconToneClasses: Record<StatCardTone, string> = {
  neutral: "bg-surface text-muted-foreground",
  primary: "bg-primary-soft text-primary-soft-foreground",
  success: "bg-success/12 text-success",
  warning: "bg-warning/14 text-warning",
  danger: "bg-destructive/12 text-destructive",
};

const trendToneClasses: Record<StatCardTrendIntent, string> = {
  positive: "bg-success/12 text-success",
  negative: "bg-destructive/12 text-destructive",
  neutral: "bg-surface text-muted-foreground",
};

const directionLabels: Record<StatCardTrendDirection, string> = {
  up: "Up",
  down: "Down",
  flat: "No change",
};

function resolveDirection(trend: StatCardTrend): StatCardTrendDirection {
  if (trend.direction) return trend.direction;
  if (typeof trend.value === "number") {
    if (trend.value > 0) return "up";
    if (trend.value < 0) return "down";
  }
  return "flat";
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  iconTone = "neutral",
  trend,
  visual,
  labels,
  className,
  ...props
}: StatCardProps) {
  const direction = trend ? resolveDirection(trend) : "flat";
  const intent =
    trend?.intent ??
    (direction === "up"
      ? "positive"
      : direction === "down"
        ? "negative"
        : "neutral");

  return (
    <div
      className={cn(
        "surface-curved relative flex min-w-0 flex-col gap-4 rounded-card bg-card p-5 text-card-foreground shadow-[var(--shadow-soft)]",
        className,
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className="mt-1.5 break-words text-2xl font-semibold leading-tight tracking-[-0.03em] tabular-nums text-foreground">
            {value}
          </div>
          {hint != null ? (
            <p className="mt-1 text-xs leading-5 text-muted-foreground">{hint}</p>
          ) : null}
        </div>

        {Icon ? (
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-full",
              iconToneClasses[iconTone],
            )}
          >
            <Icon size={17} />
          </span>
        ) : null}
      </div>

      {trend ? (
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-pill px-1.5 py-0.5 text-xs font-semibold tabular-nums",
              trendToneClasses[intent],
            )}
          >
            {direction === "flat" ? (
              <span aria-hidden className="h-px w-2.5 bg-current" />
            ) : direction === "up" ? (
              <TrendUpIcon aria-hidden size={12} weight="bold" />
            ) : (
              <TrendDownIcon aria-hidden size={12} weight="bold" />
            )}
            <span className="sr-only">
              {labels?.[direction] ?? directionLabels[direction]}{" "}
            </span>
            {trend.value}
          </span>
          {trend.label != null ? (
            <span className="text-xs text-muted-foreground">{trend.label}</span>
          ) : null}
        </div>
      ) : null}

      {visual != null ? <div className="mt-auto min-w-0">{visual}</div> : null}
    </div>
  );
}

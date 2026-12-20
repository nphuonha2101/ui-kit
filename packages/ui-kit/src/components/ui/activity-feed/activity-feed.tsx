import * as React from "react";
import { cn, type IconComponent } from "../../../lib/utils";

export type ActivityFeedTone =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "danger";

export interface ActivityFeedItem {
  /** Stable React key. */
  id: string;
  /** Main event line. Links when href is set. */
  title: React.ReactNode;
  /** Supporting detail under the title. */
  description?: React.ReactNode;
  /** Short relative or absolute time shown at the end of the row. */
  timestamp?: React.ReactNode;
  /** Machine-readable ISO date for the <time> element. */
  dateTime?: string;
  /** Icon shown in the timeline marker. */
  icon?: IconComponent;
  /** Custom marker content, such as an Avatar. Takes precedence over icon. */
  avatar?: React.ReactNode;
  /** Semantic tint for the marker. */
  tone?: ActivityFeedTone;
  /** Makes the title a link. */
  href?: string;
}

export interface ActivityFeedProps
  extends Omit<React.HTMLAttributes<HTMLOListElement>, "children"> {
  /** Events in display order. */
  items: ActivityFeedItem[];
  /**
   * Row density.
   * @default "default"
   */
  size?: "sm" | "default";
  /**
   * Draws the connector line between markers.
   * @default true
   */
  showLine?: boolean;
  /**
   * Accessible name for the event list.
   * @default "Activity feed"
   */
  "aria-label"?: string;
}

const toneClasses: Record<ActivityFeedTone, string> = {
  neutral: "bg-surface text-muted-foreground",
  primary: "bg-primary-soft text-primary-soft-foreground",
  success: "bg-success/12 text-success",
  warning: "bg-warning/14 text-warning",
  danger: "bg-destructive/12 text-destructive",
};

export function ActivityFeed({
  items,
  size = "default",
  showLine = true,
  className,
  "aria-label": ariaLabel = "Activity feed",
  ...props
}: ActivityFeedProps) {
  const compact = size === "sm";

  return (
    <ol
      aria-label={ariaLabel}
      className={cn("flex list-none flex-col", className)}
      {...props}
    >
      {items.map((item, index) => {
        const last = index === items.length - 1;
        const Icon = item.icon;
        const tone = item.tone ?? "neutral";

        return (
          <li
            key={item.id}
            className={cn("relative flex gap-3", compact ? "pb-4 last:pb-0" : "pb-5 last:pb-0")}
          >
            {showLine && !last ? (
              <span
                aria-hidden
                className={cn(
                  "absolute w-px bg-border",
                  compact ? "left-3.5 top-7 bottom-0" : "left-4 top-8 bottom-0",
                )}
              />
            ) : null}

            <div
              className={cn(
                "relative flex shrink-0 justify-center",
                compact ? "w-7" : "w-8",
              )}
            >
              {item.avatar != null ? (
                <span className="relative z-10 flex shrink-0">{item.avatar}</span>
              ) : (
                <span
                  className={cn(
                    "surface-curved-soft relative z-10 flex items-center justify-center rounded-full",
                    compact ? "size-7" : "size-8",
                    toneClasses[tone],
                  )}
                >
                  {Icon ? (
                    <Icon size={compact ? 14 : 15} />
                  ) : (
                    <span
                      aria-hidden
                      className={cn(
                        "rounded-full bg-current",
                        compact ? "size-1" : "size-1.5",
                      )}
                    />
                  )}
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {item.href ? (
                    <a
                      href={item.href}
                      className={cn(
                        "rounded-xs font-medium text-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                        compact ? "text-[13px] leading-5" : "text-sm leading-5",
                      )}
                    >
                      {item.title}
                    </a>
                  ) : (
                    <p
                      className={cn(
                        "font-medium text-foreground",
                        compact ? "text-[13px] leading-5" : "text-sm leading-5",
                      )}
                    >
                      {item.title}
                    </p>
                  )}

                  {item.description != null ? (
                    <p
                      className={cn(
                        "mt-0.5 text-muted-foreground",
                        compact ? "text-xs leading-5" : "text-sm leading-6",
                      )}
                    >
                      {item.description}
                    </p>
                  ) : null}
                </div>

                {item.timestamp != null ? (
                  <time
                    dateTime={item.dateTime}
                    className={cn(
                      "shrink-0 pt-0.5 text-right tabular-nums text-muted-foreground",
                      compact ? "text-[11px] leading-4" : "text-xs leading-5",
                    )}
                  >
                    {item.timestamp}
                  </time>
                ) : null}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

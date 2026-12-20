import * as React from "react";
import { cn } from "../../../lib/utils";

/**
 * @docs children Extra content below the title row, such as tabs or filters.
 */
export interface PageHeaderProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Title slot, rendered as the page h1. */
  title: React.ReactNode;
  /** Supporting copy under the title. */
  description?: React.ReactNode;
  /** Breadcrumb or back link above the title. */
  breadcrumb?: React.ReactNode;
  /** Primary and secondary actions, aligned with the title on wide screens. */
  actions?: React.ReactNode;
  /**
   * Heading scale. Use "compact" inside settings panels and nested routes.
   * @default "default"
   */
  size?: "default" | "compact";
}

export function PageHeader({
  title,
  description,
  breadcrumb,
  actions,
  size = "default",
  className,
  children,
  ...props
}: PageHeaderProps) {
  const compact = size === "compact";

  return (
    <header
      className={cn("flex min-w-0 flex-col", compact ? "gap-3" : "gap-4", className)}
      {...props}
    >
      {breadcrumb != null ? <div className="min-w-0">{breadcrumb}</div> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <h1
            className={cn(
              "font-semibold tracking-[-0.035em] text-foreground",
              compact ? "text-xl" : "text-2xl md:text-3xl",
            )}
          >
            {title}
          </h1>
          {description != null ? (
            <p
              className={cn(
                "max-w-2xl text-muted-foreground",
                compact ? "mt-1 text-sm leading-6" : "mt-1.5 text-sm leading-6 md:text-[15px] md:leading-7",
              )}
            >
              {description}
            </p>
          ) : null}
        </div>

        {actions != null ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </div>

      {children != null ? <div className="min-w-0">{children}</div> : null}
    </header>
  );
}

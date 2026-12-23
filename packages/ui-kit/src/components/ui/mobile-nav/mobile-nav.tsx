"use client";

import * as React from "react";
import { cn, type IconComponent } from "../../../lib/utils";
import { useKitIcon } from "../_shared/icon-provider";
import { IconButton } from "../icon-button";
import { Sheet } from "../sheet";
import type { DesktopNavItem } from "../desktop-nav";

export type MobileNavItem = DesktopNavItem;
export type MobileNavSize = "default" | "lg";

export interface MobileNavLabels {
  /** Accessible label for the default trigger button.
   * @default "Open menu"
   */
  openMenu?: string;
  /** Accessible label for the navigation landmark.
   * @default "Mobile navigation"
   */
  navigation?: string;
  /** Fallback sheet name when no visible title is provided.
   * @default "Menu"
   */
  menu?: string;
  /** Accessible label for the sheet close button.
   * @default "Close"
   */
  close?: string;
}

export interface MobileNavProps {
  /**
   * Navigation items. Items with children render as collapsible groups and can nest further.
   * @type MobileNavItem[]
   */
  items: MobileNavItem[];
  /** Controlled open state. */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Controlled active value. */
  value?: string;
  /** Uncontrolled initial active value. */
  defaultValue?: string;
  /** Called when a leaf item is selected. */
  onValueChange?: (value: string) => void;
  /** Custom trigger. Defaults to an IconButton with a menu icon. */
  trigger?: React.ReactElement;
  /** Brand or page mark shown above the menu. */
  logo?: React.ReactNode;
  /** Optional visible menu title. */
  title?: React.ReactNode;
  /** Optional supporting copy. */
  description?: React.ReactNode;
  /** Extra content below the navigation, such as account or theme controls. */
  children?: React.ReactNode;
  /** Actions rendered at the bottom of the menu. */
  footer?: React.ReactNode;
  /** Panel edge. */
  side?: "right" | "left" | "bottom";
  /**
   * Item size. Use "lg" for full-screen menus with larger tap targets.
   * @default "default"
   */
  size?: MobileNavSize;
  /**
   * Vertical placement of the item list. Center keeps large items in easy
   * thumb reach on full-screen menus.
   * @default "start"
   */
  itemsAlign?: "start" | "center";
  className?: string;
  /** Localized labels for default trigger, navigation and sheet controls. */
  labels?: MobileNavLabels;
  /** Accessible name when no visible title is provided. */
  "aria-label"?: string;
}

function containsValue(item: MobileNavItem, value?: string): boolean {
  if (!value) return false;
  if (item.value === value) return true;
  return item.children?.some((child) => containsValue(child, value)) ?? false;
}

function NavBadge({
  badge,
  active,
}: {
  badge: React.ReactNode;
  active: boolean;
}) {
  return (
    <span
      className={cn(
        "ml-auto rounded-pill px-1.5 py-0.5 text-[10px] font-semibold leading-4",
        active
          ? "bg-card text-foreground"
          : "bg-surface-hover text-muted-foreground",
      )}
    >
      {badge}
    </span>
  );
}

function MobileNavLeaf({
  item,
  activeValue,
  onSelect,
  depth,
  size,
}: {
  item: MobileNavItem;
  activeValue?: string;
  onSelect: (value: string) => void;
  depth: number;
  size: MobileNavSize;
}) {
  const active = item.value === activeValue;
  const large = size === "lg";
  const Icon: IconComponent | undefined =
    (active && item.activeIcon) || item.icon;
  const className = cn(
    "flex w-full items-center text-left transition-colors duration-[var(--duration-ui)] ease-[var(--ease-out-ui)]",
    large
      ? depth === 0
        ? "min-h-12 gap-3 py-1 text-[1.75rem] font-semibold leading-tight tracking-[-0.04em] hover:text-foreground"
        : "min-h-10 gap-2.5 py-0.5 text-base hover:text-foreground"
      : "min-h-10 gap-2 rounded-control px-3 text-sm hover:bg-surface",
    active
      ? large
        ? "text-primary"
        : "bg-primary-soft font-medium text-primary-soft-foreground"
      : depth === 0
        ? large
          ? "text-muted-foreground"
          : "text-foreground"
        : "text-muted-foreground",
    item.disabled && "pointer-events-none opacity-45",
  );
  const iconSize = large ? (depth === 0 ? 20 : 18) : 17;
  const content = (
    <>
      {Icon ? (
        <Icon
          size={iconSize}
          className={cn(
            "shrink-0",
            active ? "text-primary-soft-foreground" : "text-muted-foreground",
          )}
        />
      ) : null}
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.badge != null ? (
        <NavBadge badge={item.badge} active={active} />
      ) : null}
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        aria-current={active ? "page" : undefined}
        aria-disabled={item.disabled || undefined}
        tabIndex={item.disabled ? -1 : undefined}
        className={className}
        onClick={(event) => {
          if (item.disabled) {
            event.preventDefault();
            return;
          }
          onSelect(item.value);
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled={item.disabled}
      aria-current={active ? "page" : undefined}
      className={className}
      onClick={() => onSelect(item.value)}
    >
      {content}
    </button>
  );
}

function MobileNavGroup({
  item,
  activeValue,
  onSelect,
  depth,
  size,
}: {
  item: MobileNavItem;
  activeValue?: string;
  onSelect: (value: string) => void;
  depth: number;
  size: MobileNavSize;
}) {
  const [open, setOpen] = React.useState(false);
  const ChevronDownIcon = useKitIcon("chevronDown");
  const Icon = item.icon;
  const subtreeActive = containsValue(item, activeValue);
  const large = size === "lg";

  return (
    <div className="flex flex-col">
      <button
        type="button"
        aria-expanded={open}
        disabled={item.disabled}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "flex w-full items-center text-left font-medium transition-colors duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] disabled:pointer-events-none disabled:opacity-45",
          large
            ? depth === 0
              ? "min-h-12 gap-3 py-1 text-[1.75rem] font-semibold leading-tight tracking-[-0.04em] hover:text-foreground"
              : "min-h-10 gap-2.5 py-0.5 text-base hover:text-foreground"
            : "min-h-10 gap-2 rounded-control px-3 text-sm hover:bg-surface",
          large
            ? subtreeActive
              ? "text-primary"
              : "text-muted-foreground"
            : "text-foreground",
        )}
      >
        {Icon ? (
          <Icon
            size={large ? (depth === 0 ? 20 : 18) : 17}
            className="shrink-0 text-muted-foreground"
          />
        ) : null}
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
        {item.badge != null ? (
          <NavBadge badge={item.badge} active={subtreeActive} />
        ) : null}
        <ChevronDownIcon
          size={large ? 18 : 15}
          className={cn(
            "shrink-0 text-muted-foreground transition-transform duration-[var(--duration-ui)] ease-[var(--ease-out-ui)]",
            open && "rotate-180",
          )}
        />
      </button>
      <div
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className={cn("pt-1", open && "mobile-nav-item")}>
            <MobileNavItems
              items={item.children ?? []}
              activeValue={activeValue}
              onSelect={onSelect}
              depth={depth + 1}
              size={size}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileNavItems({
  items,
  activeValue,
  onSelect,
  depth = 0,
  size,
}: {
  items: MobileNavItem[];
  activeValue?: string;
  onSelect: (value: string) => void;
  depth?: number;
  size: MobileNavSize;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-0.5",
        depth > 0 && "ml-3 border-l border-border/60 pl-3",
      )}
    >
      {items.map((item, index) => {
        const content = item.children?.length ? (
          <MobileNavGroup
            item={item}
            activeValue={activeValue}
            onSelect={onSelect}
            depth={depth}
            size={size}
          />
        ) : (
          <MobileNavLeaf
            item={item}
            activeValue={activeValue}
            onSelect={onSelect}
            depth={depth}
            size={size}
          />
        );

        if (depth > 0) {
          return <React.Fragment key={item.value}>{content}</React.Fragment>;
        }

        return (
          <div
            key={item.value}
            className="mobile-nav-item"
            style={{ animationDelay: `${index * 45}ms` }}
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}

export function MobileNav({
  items,
  open,
  defaultOpen,
  onOpenChange,
  value,
  defaultValue,
  onValueChange,
  trigger,
  logo,
  title,
  description,
  children,
  footer,
  side = "right",
  size = "default",
  itemsAlign = "start",
  className,
  labels,
  "aria-label": ariaLabel,
}: MobileNavProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen ?? false);
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const activeValue = value ?? uncontrolledValue;
  const sheetOpen = open ?? uncontrolledOpen;
  const MenuIcon = useKitIcon("menu");

  const setSheetOpen = (next: boolean) => {
    if (open === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  const select = (next: string) => {
    if (value === undefined) setUncontrolledValue(next);
    onValueChange?.(next);
    setSheetOpen(false);
  };

  return (
    <Sheet
      open={sheetOpen}
      onOpenChange={setSheetOpen}
      trigger={
        trigger ?? (
          <IconButton
            aria-label={labels?.openMenu ?? "Open menu"}
            variant="ghost"
            size="icon"
          >
            <MenuIcon size={18} />
          </IconButton>
        )
      }
      header={logo}
      title={title}
      description={description}
      footer={footer}
      side={side}
      className={className}
      labels={labels?.close ? { close: labels.close } : undefined}
      aria-label={
        title ? undefined : (ariaLabel ?? labels?.menu ?? "Menu")
      }
    >
      <nav
        aria-label={labels?.navigation ?? "Mobile navigation"}
        className={cn(
          "w-full",
          itemsAlign === "center" && "flex min-h-full flex-col justify-center",
        )}
      >
        <MobileNavItems
          items={items}
          activeValue={activeValue}
          onSelect={select}
          size={size}
        />
      </nav>
      {children ? <div className="mt-6">{children}</div> : null}
    </Sheet>
  );
}

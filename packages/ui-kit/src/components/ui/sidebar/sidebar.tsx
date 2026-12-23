"use client";

import * as React from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn, type IconComponent } from "../../../lib/utils";
import { useKitIcon } from "../_shared/icon-provider";
import { kitScope } from "../_shared/scope";
import { IconButton } from "../icon-button";
import { Tooltip } from "../tooltip";

export interface SidebarItem {
  /** Stable value used for selection, open state and React keys. */
  value: string;
  /** Visible item label. Also used as the tooltip in the collapsed rail. */
  label: React.ReactNode;
  /** Optional leading icon. */
  icon?: IconComponent;
  /** Icon swapped in while the item is active. */
  activeIcon?: IconComponent;
  /** Renders a leaf item as a link. Ignored when the item has children. */
  href?: string;
  /** Trailing count or short status text. Collapses to a dot in the rail. */
  badge?: React.ReactNode;
  /** Disables the item without removing it from the list. */
  disabled?: boolean;
  /** Nested items. Parents expand inline, or open a flyout in the collapsed rail. */
  children?: SidebarItem[];
}

export interface SidebarGroup {
  /** Group heading. Hidden while the sidebar is collapsed. */
  label?: React.ReactNode;
  /** Stable key when the label is not a string. */
  value?: string;
  /** Navigation entries in this group. */
  items: SidebarItem[];
}

export interface SidebarLabels {
  /** Accessible label for the expand toggle in the collapsed rail.
   * @default "Expand sidebar"
   */
  expand?: string;
  /** Accessible label for the collapse toggle in the expanded sidebar.
   * @default "Collapse sidebar"
   */
  collapse?: string;
}

/**
 * @docs aria-label Accessible name for the navigation landmark.
 */
export interface SidebarProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Labeled navigation groups, rendered top to bottom. Items can nest. */
  groups: SidebarGroup[];
  /** Controlled active value. */
  value?: string;
  /** Uncontrolled initial active value. */
  defaultValue?: string;
  /** Called when a leaf item is selected. Links keep their normal navigation. */
  onValueChange?: (value: string) => void;
  /** Brand or workspace mark shown above the navigation. */
  brand?: React.ReactNode;
  /** Compact mark shown instead of brand while collapsed. Falls back to brand. */
  brandCollapsed?: React.ReactNode;
  /** Account, workspace switcher or secondary actions pinned below the navigation. */
  footer?: React.ReactNode;
  /** Compact footer shown instead of footer while collapsed. Hidden by default in the rail. */
  footerCollapsed?: React.ReactNode;
  /** Controlled collapsed rail state. */
  collapsed?: boolean;
  /** Uncontrolled initial collapsed state. */
  defaultCollapsed?: boolean;
  /** Called when the rail is collapsed or expanded. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Renders the built-in collapse toggle in the footer. */
  collapsible?: boolean;
  /** Localized labels for the collapse toggle. */
  labels?: SidebarLabels;
}

const badgeClass =
  "ml-auto rounded-pill px-1.5 py-0.5 text-[10px] font-semibold leading-4";

const menuPopupClass =
  "surface-curved relative z-50 min-w-52 max-h-[min(70vh,360px)] origin-[var(--transform-origin)] overflow-y-auto rounded-overlay bg-popover p-1.5 text-popover-foreground shadow-[var(--shadow-overlay)] outline-none transition-[opacity,transform] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0";

const menuItemClass =
  "flex cursor-default select-none items-center gap-2 rounded-control px-2.5 py-2 text-sm text-foreground outline-none transition-colors duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] data-[highlighted]:bg-surface data-[disabled]:pointer-events-none data-[disabled]:opacity-45";

function containsValue(item: SidebarItem, value?: string): boolean {
  if (!value) return false;
  if (item.value === value) return true;
  return item.children?.some((child) => containsValue(child, value)) ?? false;
}

function findAncestorPath(
  items: SidebarItem[],
  value?: string,
  path: string[] = [],
): string[] | null {
  if (!value) return null;

  for (const item of items) {
    if (item.value === value) return path;
    if (item.children?.length) {
      const found = findAncestorPath(item.children, value, [...path, item.value]);
      if (found) return found;
    }
  }

  return null;
}

function SidebarBadge({
  badge,
  active,
  collapsed,
}: {
  badge: React.ReactNode;
  active: boolean;
  collapsed: boolean;
}) {
  if (badge == null) return null;

  if (collapsed) {
    return (
      <>
        <span
          aria-hidden
          className="absolute right-2 top-2 size-1.5 rounded-full bg-primary shadow-[var(--shadow-control)]"
        />
        <span className="sr-only">{badge}</span>
      </>
    );
  }

  return (
    <span
      className={cn(
        badgeClass,
        active
          ? "bg-card text-foreground"
          : "bg-surface-hover text-muted-foreground",
      )}
    >
      {badge}
    </span>
  );
}

export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  (
    {
      groups,
      value,
      defaultValue,
      onValueChange,
      brand,
      brandCollapsed,
      footer,
      footerCollapsed,
      collapsed,
      defaultCollapsed = false,
      onCollapsedChange,
      collapsible = true,
      labels,
      className,
      "aria-label": ariaLabel = "Sidebar navigation",
      ...props
    },
    ref,
  ) => {
    const [uncontrolledCollapsed, setUncontrolledCollapsed] =
      React.useState(defaultCollapsed);
    const isCollapsed = collapsed ?? uncontrolledCollapsed;

    const [uncontrolledValue, setUncontrolledValue] =
      React.useState(defaultValue);
    const activeValue = value ?? uncontrolledValue;

    const [openValues, setOpenValues] = React.useState<Set<string>>(
      () =>
        new Set(
          findAncestorPath(
            groups.flatMap((group) => group.items),
            activeValue,
          ) ?? [],
        ),
    );

    React.useEffect(() => {
      const path = findAncestorPath(
        groups.flatMap((group) => group.items),
        activeValue,
      );
      if (!path?.length) return;

      setOpenValues((current) => {
        if (path.every((entry) => current.has(entry))) return current;
        const next = new Set(current);
        path.forEach((entry) => next.add(entry));
        return next;
      });
    }, [activeValue, groups]);

    const ChevronLeftIcon = useKitIcon("chevronLeft");
    const ChevronRightIcon = useKitIcon("chevronRight");
    const ChevronDownIcon = useKitIcon("chevronDown");
    const groupBaseId = React.useId();

    const select = (next: string) => {
      if (value === undefined) setUncontrolledValue(next);
      onValueChange?.(next);
    };

    const setCollapsed = (next: boolean) => {
      if (collapsed === undefined) setUncontrolledCollapsed(next);
      onCollapsedChange?.(next);
    };

    const toggleOpen = (target: string) => {
      setOpenValues((current) => {
        const next = new Set(current);
        if (next.has(target)) next.delete(target);
        else next.add(target);
        return next;
      });
    };

    const hasBrand = brand != null || brandCollapsed != null;
    const hasFooter = footer != null || footerCollapsed != null;
    const activeBrand = isCollapsed ? brandCollapsed ?? brand : brand;
    const activeFooter = isCollapsed ? footerCollapsed : footer;

    const renderExpandedItems = (
      items: SidebarItem[],
      depth: number,
      pathPrefix: string,
      labelledBy?: string,
    ): React.ReactNode => (
      <ul
        aria-labelledby={labelledBy}
        className={cn(
          "flex list-none flex-col gap-1",
          depth > 0 && "ml-4 border-l border-border/60 pl-2",
        )}
      >
        {items.map((item, index) => {
          const itemPath = `${pathPrefix}-${index}`;
          const active = item.value === activeValue;
          const subtreeActive = containsValue(item, activeValue);
          const hasChildren = Boolean(item.children?.length);
          const open = openValues.has(item.value);
          const ItemIcon = (active && item.activeIcon) || item.icon;
          const itemClass = cn(
            "relative flex w-full items-center gap-2.5 rounded-control px-3 text-left text-sm font-medium outline-none transition-[background-color,color,box-shadow] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
            depth > 0 ? "h-9 text-[13px]" : "h-10",
            active
              ? "bg-primary-soft text-primary-soft-foreground"
              : subtreeActive
                ? "text-foreground hover:bg-surface"
                : "text-muted-foreground hover:bg-surface hover:text-foreground",
            item.disabled && "pointer-events-none opacity-45",
          );
          const content = (
            <>
              {ItemIcon ? (
                <ItemIcon
                  size={depth > 0 ? 16 : 18}
                  className={cn(
                    "shrink-0",
                    active
                      ? "text-primary-soft-foreground"
                      : subtreeActive
                        ? "text-foreground"
                        : "text-muted-foreground",
                  )}
                />
              ) : null}
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              <SidebarBadge
                badge={item.badge}
                active={active}
                collapsed={false}
              />
              {hasChildren ? (
                <ChevronDownIcon
                  size={13}
                  className={cn(
                    "shrink-0 text-muted-foreground transition-transform duration-[var(--duration-ui)] ease-[var(--ease-out-ui)]",
                    open && "rotate-180",
                  )}
                />
              ) : null}
            </>
          );

          if (hasChildren) {
            const submenuId = `${groupBaseId}-sub-${itemPath}`;

            return (
              <li key={item.value}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={submenuId}
                  disabled={item.disabled}
                  className={itemClass}
                  onClick={() => toggleOpen(item.value)}
                >
                  {content}
                </button>

                <div
                  id={submenuId}
                  aria-hidden={!open}
                  inert={!open}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)]",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    {renderExpandedItems(item.children!, depth + 1, itemPath)}
                  </div>
                </div>
              </li>
            );
          }

          const node = item.href ? (
            <a
              href={item.href}
              aria-current={active ? "page" : undefined}
              aria-disabled={item.disabled || undefined}
              tabIndex={item.disabled ? -1 : undefined}
              className={itemClass}
              onClick={(event) => {
                if (item.disabled) {
                  event.preventDefault();
                  return;
                }
                select(item.value);
              }}
            >
              {content}
            </a>
          ) : (
            <button
              type="button"
              disabled={item.disabled}
              aria-current={active ? "page" : undefined}
              className={itemClass}
              onClick={() => select(item.value)}
            >
              {content}
            </button>
          );

          return (
            <li key={item.value} className="relative">
              {node}
            </li>
          );
        })}
      </ul>
    );

    const renderMenuItems = (items: SidebarItem[]): React.ReactNode =>
      items.map((item) => {
        const itemActive = item.value === activeValue;
        const subtreeActive = containsValue(item, activeValue);
        const ItemIcon = (itemActive && item.activeIcon) || item.icon;
        const label = (
          <>
            {ItemIcon ? (
              <ItemIcon
                size={15}
                className={cn(
                  "shrink-0",
                  itemActive
                    ? "text-primary-soft-foreground"
                    : subtreeActive
                      ? "text-foreground"
                      : "text-muted-foreground",
                )}
              />
            ) : null}
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            {item.badge != null ? (
              <span
                className={cn(
                  badgeClass,
                  itemActive
                    ? "bg-card text-foreground"
                    : "bg-surface-hover text-muted-foreground",
                )}
              >
                {item.badge}
              </span>
            ) : null}
          </>
        );

        if (item.children?.length) {
          return (
            <MenuPrimitive.SubmenuRoot key={item.value}>
              <MenuPrimitive.SubmenuTrigger
                className={cn(
                  menuItemClass,
                  subtreeActive && "text-foreground",
                )}
                disabled={item.disabled}
                openOnHover
                delay={100}
              >
                {label}
                <ChevronRightIcon
                  size={14}
                  className="ml-1 shrink-0 text-muted-foreground"
                />
              </MenuPrimitive.SubmenuTrigger>
              <MenuPrimitive.Portal>
                <MenuPrimitive.Positioner
                  sideOffset={6}
                  alignOffset={-4}
                  className="z-50 outline-none"
                >
                  <MenuPrimitive.Popup
                    {...kitScope}
                    className={menuPopupClass}
                  >
                    {renderMenuItems(item.children)}
                  </MenuPrimitive.Popup>
                </MenuPrimitive.Positioner>
              </MenuPrimitive.Portal>
            </MenuPrimitive.SubmenuRoot>
          );
        }

        const itemWithActive = cn(
          menuItemClass,
          itemActive &&
            "bg-primary-soft font-medium text-primary-soft-foreground",
          item.disabled && "pointer-events-none opacity-45",
        );

        if (item.href) {
          return (
            <MenuPrimitive.LinkItem
              key={item.value}
              href={item.href}
              closeOnClick
              aria-current={itemActive ? "page" : undefined}
              aria-disabled={item.disabled || undefined}
              className={itemWithActive}
              onClick={(event) => {
                if (item.disabled) {
                  event.preventDefault();
                  return;
                }
                select(item.value);
              }}
            >
              {label}
            </MenuPrimitive.LinkItem>
          );
        }

        return (
          <MenuPrimitive.Item
            key={item.value}
            disabled={item.disabled}
            closeOnClick
            aria-current={itemActive ? "page" : undefined}
            className={itemWithActive}
            onClick={() => select(item.value)}
          >
            {label}
          </MenuPrimitive.Item>
        );
      });

    const renderCollapsedItems = (
      items: SidebarItem[],
      labelledBy?: string,
    ): React.ReactNode => (
      <ul
        aria-labelledby={labelledBy}
        className="flex list-none flex-col gap-1"
      >
        {items.map((item) => {
        const active = item.value === activeValue;
        const subtreeActive = containsValue(item, activeValue);
        const hasChildren = Boolean(item.children?.length);
        const visualActive = active || (hasChildren && subtreeActive);
        const ItemIcon = (active && item.activeIcon) || item.icon;
        const itemClass = cn(
          "relative flex h-10 w-full items-center justify-center rounded-control px-0 text-left text-sm font-medium outline-none transition-[background-color,color,box-shadow] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
          visualActive
            ? "bg-primary-soft text-primary-soft-foreground"
            : "text-muted-foreground hover:bg-surface hover:text-foreground",
          item.disabled && "pointer-events-none opacity-45",
        );
        const content = (
          <>
            {ItemIcon ? (
              <ItemIcon
                size={18}
                className={cn(
                  "shrink-0",
                  visualActive
                    ? "text-primary-soft-foreground"
                    : "text-muted-foreground",
                )}
              />
            ) : null}
            <span className="sr-only">{item.label}</span>
            <SidebarBadge badge={item.badge} active={visualActive} collapsed />
            {hasChildren ? (
              <ChevronRightIcon
                size={10}
                className="absolute bottom-1 right-1 text-muted-foreground"
              />
            ) : null}
          </>
        );

        if (hasChildren) {
          return (
            <li key={item.value} className="relative">
              <MenuPrimitive.Root modal={false}>
                <MenuPrimitive.Trigger
                  className={itemClass}
                  disabled={item.disabled}
                  openOnHover
                  delay={100}
                >
                  {content}
                </MenuPrimitive.Trigger>
                <MenuPrimitive.Portal>
                  <MenuPrimitive.Positioner
                    side="right"
                    align="start"
                    sideOffset={8}
                    className="z-50 outline-none"
                  >
                    <MenuPrimitive.Popup
                      {...kitScope}
                      className={menuPopupClass}
                    >
                      {renderMenuItems(item.children!)}
                    </MenuPrimitive.Popup>
                  </MenuPrimitive.Positioner>
                </MenuPrimitive.Portal>
              </MenuPrimitive.Root>
            </li>
          );
        }

        const node = item.href ? (
          <a
            href={item.href}
            aria-current={active ? "page" : undefined}
            aria-disabled={item.disabled || undefined}
            tabIndex={item.disabled ? -1 : undefined}
            className={itemClass}
            onClick={(event) => {
              if (item.disabled) {
                event.preventDefault();
                return;
              }
              select(item.value);
            }}
          >
            {content}
          </a>
        ) : (
          <button
            type="button"
            disabled={item.disabled}
            aria-current={active ? "page" : undefined}
            className={itemClass}
            onClick={() => select(item.value)}
          >
            {content}
          </button>
        );

        return (
          <li key={item.value} className="relative">
            {item.disabled ? (
              node
            ) : (
              <Tooltip content={item.label} side="right" align="center">
                {node}
              </Tooltip>
            )}
          </li>
        );
        })}
      </ul>
    );

    const toggleLabel = isCollapsed
      ? (labels?.expand ?? "Expand sidebar")
      : (labels?.collapse ?? "Collapse sidebar");
    const toggle = (
      <IconButton
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={toggleLabel}
        onClick={() => setCollapsed(!isCollapsed)}
      >
        {isCollapsed ? (
          <ChevronRightIcon size={16} />
        ) : (
          <ChevronLeftIcon size={16} />
        )}
      </IconButton>
    );

    return (
      <aside
        ref={ref}
        data-collapsed={isCollapsed ? "true" : undefined}
        className={cn(
          // Keep `relative`: surface-curved paints an absolute ::before rim.
          "surface-curved relative flex h-full min-h-0 shrink-0 flex-col overflow-hidden rounded-card bg-card text-card-foreground shadow-[var(--shadow-soft)] transition-[width] duration-[var(--duration-ui-slow)] ease-[var(--ease-out-ui)]",
          isCollapsed ? "w-[76px]" : "w-64",
          className,
        )}
        {...props}
      >
        {hasBrand ? (
          <div
            className={cn(
              "flex h-16 shrink-0 items-center gap-2",
              isCollapsed ? "justify-center px-2" : "px-4",
            )}
          >
            <div className="flex min-w-0 items-center">{activeBrand}</div>
          </div>
        ) : null}

        <nav
          aria-label={ariaLabel}
          className={cn(
            "flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto scrollbar-none",
            isCollapsed ? "px-2 py-3" : "px-3 py-3",
          )}
        >
          {groups.map((group, index) => {
            const groupLabelId =
              group.label != null && !isCollapsed
                ? `${groupBaseId}-group-${index}`
                : undefined;

            return (
              <div
                key={group.value ?? `group-${index}`}
                className="flex flex-col gap-1"
              >
                {groupLabelId ? (
                  <p
                    id={groupLabelId}
                    className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {group.label}
                  </p>
                ) : null}

                {isCollapsed
                  ? renderCollapsedItems(group.items, groupLabelId)
                  : renderExpandedItems(
                      group.items,
                      0,
                      `g${index}`,
                      groupLabelId,
                    )}
              </div>
            );
          })}
        </nav>

        {hasFooter || collapsible ? (
          <div
            className={cn(
              "mt-auto flex shrink-0 flex-col gap-2",
              isCollapsed ? "items-center p-2" : "p-3 pt-1",
            )}
          >
            {hasFooter && activeFooter != null ? (
              <div
                className={cn(
                  "min-w-0",
                  isCollapsed && "flex w-full justify-center",
                )}
              >
                {activeFooter}
              </div>
            ) : null}

            {collapsible ? (
              <div
                className={cn(
                  "flex",
                  isCollapsed ? "justify-center" : "justify-end",
                )}
              >
                {isCollapsed ? (
                  <Tooltip content={toggleLabel} side="right">
                    {toggle}
                  </Tooltip>
                ) : (
                  toggle
                )}
              </div>
            ) : null}
          </div>
        ) : null}
      </aside>
    );
  },
);

Sidebar.displayName = "Sidebar";

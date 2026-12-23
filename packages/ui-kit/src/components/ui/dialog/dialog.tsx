"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "../../../lib/utils";
import { IconButton } from "../icon-button";
import { useKitIcon } from "../_shared/icon-provider";
import { kitScope } from "../_shared/scope";

export interface DialogLabels {
  /** Accessible label for the built-in close button.
   * @default "Close"
   */
  close?: string;
}

export interface DialogProps {
  /** Controlled open state. */
  open?: boolean;
  /** Uncontrolled initial state. */
  defaultOpen?: boolean;
  /** Called when the dialog opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog. */
  trigger?: React.ReactElement;
  /** Dialog title. */
  title?: React.ReactNode;
  /** Supporting description. */
  description?: React.ReactNode;
  children: React.ReactNode;
  /** Actions rendered at the bottom. */
  footer?: React.ReactNode;
  className?: string;
  /** Shows the close icon button. */
  showClose?: boolean;
  /** Localized labels for built-in controls. */
  labels?: DialogLabels;
  "aria-label"?: string;
}

export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
  className,
  showClose = true,
  labels,
  "aria-label": ariaLabel,
}: DialogProps) {
  const CloseIcon = useKitIcon("close");
  return (
    <DialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger ? <DialogPrimitive.Trigger render={trigger} /> : null}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop {...kitScope} className="fixed inset-0 z-50 bg-overlay backdrop-blur-[2px] transition-opacity duration-[var(--duration-ui-slow)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <DialogPrimitive.Popup
          {...kitScope}
          aria-label={ariaLabel}
          className={cn(
            "surface-curved fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-5 rounded-overlay bg-popover p-6 text-popover-foreground shadow-[var(--shadow-overlay)] outline-none",
            "transition-[opacity,transform] duration-[var(--duration-ui-slow)] ease-[var(--ease-out-ui)]",
            "data-[starting-style]:opacity-0 data-[starting-style]:-translate-x-1/2 data-[starting-style]:-translate-y-[47%] data-[starting-style]:scale-[0.97]",
            "data-[ending-style]:opacity-0 data-[ending-style]:-translate-x-1/2 data-[ending-style]:-translate-y-[47%] data-[ending-style]:scale-[0.97]",
            className,
          )}
        >
          {(title || description || showClose) && (
            <div className="flex shrink-0 items-start justify-between gap-4">
              <div className="grid gap-1">
                {title ? <DialogPrimitive.Title className="text-lg font-semibold tracking-[-0.02em] leading-tight">{title}</DialogPrimitive.Title> : null}
                {description ? <DialogPrimitive.Description className="text-sm leading-relaxed text-muted-foreground">{description}</DialogPrimitive.Description> : null}
              </div>
              {showClose ? (
                <DialogPrimitive.Close
                  render={<IconButton aria-label={labels?.close ?? "Close"} variant="ghost" size="icon-sm" className="-mr-2 -mt-2 shrink-0"><CloseIcon size={16} /></IconButton>}
                />
              ) : null}
            </div>
          )}
          {/* Negative margin + padding keeps the layout unchanged while giving
           * focus rings and outlines 4px of room before the scroll clip. */}
          <div className="-m-1 min-h-0 min-w-0 overflow-y-auto overscroll-contain p-1">
            {children}
          </div>
          {footer ? (
            <div className="flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              {footer}
            </div>
          ) : null}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

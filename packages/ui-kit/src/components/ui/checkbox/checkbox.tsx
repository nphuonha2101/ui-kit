"use client";

import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn, hasErrorContent } from "../../../lib/utils";
import { useKitIcon } from "../_shared/icon-provider";

/**
 * @docs checked Controlled checked state.
 * @docs defaultChecked Initial unchecked state.
 * @docs indeterminate Shows the mixed state.
 * @docs disabled Disables the control.
 */
export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, "children"> {
  /** Visible label. */
  label?: React.ReactNode;
  /** Helper text. */
  description?: React.ReactNode;
  /** Error message and invalid state. */
  error?: React.ReactNode;
  /** Marks the label and native input as required. */
  required?: boolean;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    {
      className,
      label,
      description,
      error,
      required,
      id,
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref,
  ) => {
    const CheckIcon = useKitIcon("check");
    const MinusIcon = useKitIcon("minus");
    const autoId = React.useId();
    const controlId = id ?? autoId;
    const hasErrorMessage = hasErrorContent(error);
    const descriptionId = description ? `${controlId}-description` : undefined;
    const errorId = hasErrorMessage ? `${controlId}-error` : undefined;
    const describedBy =
      [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
      undefined;
    const invalid = Boolean(error) || Boolean(ariaInvalid);
    const control = (
      <CheckboxPrimitive.Root
        ref={ref}
        id={controlId}
        required={required}
        aria-required={required || undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={cn(
          "surface-inset peer inline-flex size-5 shrink-0 items-center justify-center rounded-xs bg-field text-primary-foreground transition-[background-color,box-shadow] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[checked]:bg-primary data-[indeterminate]:bg-primary disabled:cursor-not-allowed disabled:opacity-45",
          invalid && "bg-destructive/15 data-[checked]:bg-destructive",
          className,
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator className="grid place-items-center text-current transition-[scale,opacity] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] data-[starting-style]:scale-75 data-[starting-style]:opacity-0 data-[ending-style]:scale-75 data-[ending-style]:opacity-0">
          <CheckIcon
            size={13}
            className="col-start-1 row-start-1 transition-[scale,opacity] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] in-data-[indeterminate]:scale-75 in-data-[indeterminate]:opacity-0"
          />
          <MinusIcon
            size={13}
            className="col-start-1 row-start-1 scale-75 opacity-0 transition-[scale,opacity] duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] in-data-[indeterminate]:scale-100 in-data-[indeterminate]:opacity-100"
          />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
    if (!label && !description && !hasErrorMessage) return control;
    return (
      <div className="flex items-start gap-2.5">
        {control}
        <div className="grid gap-0.5 pt-0.5">
          {label ? (
            <label htmlFor={controlId} className="cursor-pointer text-sm font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-45">
              {label}
              {required ? (
                <span aria-hidden="true" className="ml-0.5 text-destructive">
                  *
                </span>
              ) : null}
            </label>
          ) : null}
          {description ? <p id={descriptionId} className="text-xs text-muted-foreground">{description}</p> : null}
          {hasErrorMessage ? (
            <p id={errorId} role="alert" className="text-xs font-medium text-destructive">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    );
  },
);
Checkbox.displayName = "Checkbox";

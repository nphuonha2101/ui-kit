"use client";

import * as React from "react";
import { cn, hasErrorContent } from "../../../lib/utils";
import { PickerTrigger } from "../_shared/picker-trigger";
import { Button } from "../button";
import {
  Calendar,
  type CalendarLabels,
  type CalendarRange,
  type CalendarWeekStartsOn,
} from "../calendar";
import { Label } from "../label";
import { Popover } from "../popover";

export interface DatePickerLabels {
  /** Visible label for the Today shortcut button.
   * @default "Today"
   */
  today?: React.ReactNode;
  /** Visible label for the Clear action button.
   * @default "Clear"
   */
  clear?: React.ReactNode;
  /** Screen-reader text marking a required field.
   * @default "Required"
   */
  required?: string;
  /** Accessible name for the popup in single mode.
   * @default "Choose a date"
   */
  chooseDate?: string;
  /** Accessible name for the popup in range mode.
   * @default "Choose a date range"
   */
  chooseDateRange?: string;
  /** Labels passed through to the embedded Calendar. */
  calendar?: CalendarLabels;
}

interface DatePickerBaseProps {
  /** Initial month shown in the popup. */
  defaultMonth?: Date;
  /** Blur handler for react-hook-form. */
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
  /** Earliest selectable day. */
  min?: Date;
  /** Latest selectable day. */
  max?: Date;
  /** Disables individual days. */
  dateDisabled?: (date: Date) => boolean;
  /** Locale used for the trigger label and calendar. */
  locale?: Intl.LocalesArgument;
  /** First day of the week. Defaults to the locale's week info. */
  weekStartsOn?: CalendarWeekStartsOn;
  /**
   * Renders days from the previous and next months.
   * @default true
   */
  showOutsideDays?: boolean;
  /** Disables the trigger. */
  disabled?: boolean;
  /** Marks the label as required. Use form rules to enforce the value. */
  required?: boolean;
  /** Adds a Clear action to the popup. */
  clearable?: boolean;
  /** Adds a Today action to the popup. */
  showToday?: boolean;
  id?: string;
  /** Name for a hidden input with a YYYY-MM-DD value. */
  name?: string;
  /**
   * Name for the range end hidden input.
   * @default name + "-end"
   */
  endName?: string;
  /** Visible label. */
  label?: React.ReactNode;
  /** Helper text. */
  description?: React.ReactNode;
  /** Error message and invalid state. */
  error?: React.ReactNode;
  /**
   * Text shown when no date is selected. Defaults to "Pick a date" in single
   * mode and "Pick a date range" in range mode.
   */
  placeholder?: React.ReactNode;
  /** Localized labels for the popup actions, required marker and calendar. */
  labels?: DatePickerLabels;
  className?: string;
  popoverClassName?: string;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  /**
   * Selection model. Range uses { from, to } values.
   * @default "single"
   */
  mode?: "single";
  /** Controlled selection. Date for single, { from, to } for range. */
  value?: Date | null;
  /** Initial selection for uncontrolled usage. */
  defaultValue?: Date | null;
  /** Called when the selection changes. Range mode reports { from, to }. @type (value: Date | CalendarRange | null) => void */
  onValueChange?: (value: Date | null) => void;
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  /**
   * Selection model. Range uses { from, to } values.
   */
  mode: "range";
  /** Controlled selection. Date for single, { from, to } for range. */
  value?: CalendarRange | null;
  /** Initial selection for uncontrolled usage. */
  defaultValue?: CalendarRange | null;
  /** Called when the selection changes. Range mode reports { from, to }. @type (value: Date | CalendarRange | null) => void */
  onValueChange?: (value: CalendarRange) => void;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

type DatePickerValue = Date | CalendarRange | null;

const EMPTY_RANGE: CalendarRange = { from: null, to: null };

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toDay(date?: Date | null) {
  if (!date || Number.isNaN(date.getTime())) return null;
  return startOfDay(date);
}

function normalizeRange(range?: CalendarRange | null): CalendarRange {
  if (!range) return EMPTY_RANGE;
  const from = toDay(range.from);
  const to = toDay(range.to);
  if (from && to && to < from) return { from: to, to: from };
  return { from, to };
}

function toInputValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  function DatePicker(props, ref) {
    const {
      defaultMonth,
      onBlur,
      min,
      max,
      dateDisabled,
      locale,
      weekStartsOn,
      showOutsideDays,
      disabled,
      required,
      clearable = false,
      showToday = false,
      id,
      name,
      endName,
      label,
      description,
      error,
      placeholder,
      labels,
      className,
      popoverClassName,
      side = "bottom",
      align = "start",
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
    } = props as DatePickerBaseProps;

    const isRange = props.mode === "range";
    const autoId = React.useId();
    const triggerId = id ?? autoId;
    const descriptionId = description ? `${triggerId}-description` : undefined;
    const requiredId = required ? `${triggerId}-required` : undefined;
    const hasErrorMessage = hasErrorContent(error);
    const errorId = hasErrorMessage ? `${triggerId}-error` : undefined;
    const defaultRange = isRange
      ? normalizeRange(props.defaultValue as CalendarRange | null | undefined)
      : EMPTY_RANGE;
    const defaultSingle = isRange
      ? null
      : toDay(props.defaultValue as Date | null | undefined);
    const [internalValue, setInternalValue] = React.useState<DatePickerValue>(
      () => (isRange ? defaultRange : defaultSingle),
    );
    const [open, setOpen] = React.useState(false);
    const controlled = props.value !== undefined;
    const value = controlled ? props.value : internalValue;
    const selectedDate = isRange ? null : toDay(value as Date | null);
    const selectedRange = isRange
      ? normalizeRange(value as CalendarRange | null)
      : EMPTY_RANGE;
    const hasValue = isRange ? Boolean(selectedRange.from) : Boolean(selectedDate);
    const invalid = Boolean(error) || Boolean(ariaInvalid);
    const localeKey = JSON.stringify(locale ?? null);
    const formatter = React.useMemo(
      () =>
        new Intl.DateTimeFormat(locale, {
          dateStyle: "medium",
        }),
      [localeKey],
    );
    const placeholderText =
      placeholder ?? (isRange ? "Pick a date range" : "Pick a date");

    const commit = (nextValue: DatePickerValue) => {
      if (!controlled) setInternalValue(nextValue);
      if (isRange) {
        (
          props.onValueChange as
            | ((nextValue: CalendarRange) => void)
            | undefined
        )?.(nextValue as CalendarRange);
      } else {
        (
          props.onValueChange as
            | ((nextValue: Date | null) => void)
            | undefined
        )?.(nextValue as Date | null);
      }
    };

    const clear = () => commit(isRange ? EMPTY_RANGE : null);

    const isUnavailable = (date: Date) => {
      const day = startOfDay(date);
      if (min && day < startOfDay(min)) return true;
      if (max && day > startOfDay(max)) return true;
      return dateDisabled?.(day) ?? false;
    };

    const describedBy =
      [ariaDescribedBy, descriptionId, errorId, requiredId]
        .filter(Boolean)
        .join(" ") || undefined;
    const displayValue = isRange
      ? selectedRange.from
        ? selectedRange.to
          ? `${formatter.format(selectedRange.from)} – ${formatter.format(selectedRange.to)}`
          : `${formatter.format(selectedRange.from)} – …`
        : placeholderText
      : selectedDate
        ? formatter.format(selectedDate)
        : placeholderText;

    const footer =
      clearable || showToday ? (
        <div className="flex items-center justify-between gap-2 pt-1">
          {showToday ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => {
                const today = startOfDay(new Date());
                if (isUnavailable(today)) return;
                commit(isRange ? { from: today, to: today } : today);
                setOpen(false);
              }}
            >
              {labels?.today ?? "Today"}
            </Button>
          ) : (
            <span />
          )}
          {clearable ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => {
                clear();
                setOpen(false);
              }}
            >
              {labels?.clear ?? "Clear"}
            </Button>
          ) : null}
        </div>
      ) : null;

    const calendarCommonProps = {
      locale,
      defaultMonth,
      weekStartsOn,
      showOutsideDays,
      min,
      max,
      disabled: dateDisabled,
      footer,
      labels: labels?.calendar,
    };

    return (
      <div className={cn("flex flex-col gap-1.5", className)}>
        {label ? (
          <Label htmlFor={triggerId} requiredMark={required}>
            {label}
          </Label>
        ) : null}

        {name && !isRange ? (
          <input
            type="hidden"
            name={name}
            value={selectedDate ? toInputValue(selectedDate) : ""}
          />
        ) : null}
        {name && isRange ? (
          <>
            <input
              type="hidden"
              name={name}
              value={
                selectedRange.from ? toInputValue(selectedRange.from) : ""
              }
            />
            <input
              type="hidden"
              name={endName ?? `${name}-end`}
              value={selectedRange.to ? toInputValue(selectedRange.to) : ""}
            />
          </>
        ) : null}
        {requiredId ? (
          <span id={requiredId} className="sr-only">
            {labels?.required ?? "Required"}
          </span>
        ) : null}

        <Popover
          open={open}
          onOpenChange={setOpen}
          side={side}
          align={align}
          aria-label={
            typeof label === "string"
              ? label
              : isRange
                ? (labels?.chooseDateRange ?? "Choose a date range")
                : (labels?.chooseDate ?? "Choose a date")
          }
          className={cn("w-auto p-2.5", popoverClassName)}
          trigger={
            <PickerTrigger
              ref={ref}
              id={triggerId}
              disabled={disabled}
              invalid={invalid}
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledBy}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
              onBlur={onBlur}
              placeholder={!hasValue}
            >
              {displayValue}
            </PickerTrigger>
          }
        >
          {isRange ? (
            <Calendar
              {...calendarCommonProps}
              mode="range"
              value={selectedRange}
              onValueChange={(next) => {
                commit(next);
                if (next.from && next.to) setOpen(false);
              }}
            />
          ) : (
            <Calendar
              {...calendarCommonProps}
              mode="single"
              value={selectedDate}
              onValueChange={(next) => {
                commit(next);
                if (next) setOpen(false);
              }}
            />
          )}
        </Popover>

        {description ? (
          <p id={descriptionId} className="text-xs text-muted-foreground">
            {description}
          </p>
        ) : null}
        {hasErrorMessage ? (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-medium text-destructive"
          >
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
DatePicker.displayName = "DatePicker";

"use client";

import * as React from "react";
import { cn } from "../../../lib/utils";
import {
  formatTime,
  minutesToTime,
  normalizeStep,
  parseTime,
  resolveHourCycle,
  type TimeParts,
} from "./time-utils";
import {
  DIAL_CENTER,
  DIAL_DISK_RADIUS,
  DIAL_VIEWBOX,
  clampDialTime,
  dialAngleToMinute,
  dialHourFromAngle,
  dialRingForRadius,
  getDayPeriodLabel,
  hourDialPoint,
  hourForPeriod,
  minuteDialPoint,
  periodOfHour,
  pointToAngle,
  stepDialHour,
  toDisplayHour,
  type TimeDialMode,
  type TimeDialPeriod,
} from "./time-dial-utils";

export interface TimeDialLabels {
  /** Fallback accessible name for the dial group.
   * @default "Time dial"
   */
  label?: string;
  /** Accessible label for the hour mode toggle.
   * @default "Edit hour"
   */
  editHour?: string;
  /** Accessible label for the minute mode toggle.
   * @default "Edit minute"
   */
  editMinute?: string;
  /** Accessible label for the AM/PM group.
   * @default "AM/PM"
   */
  amPm?: string;
  /** Spoken mode name while editing hours.
   * @default "hour mode"
   */
  hourMode?: string;
  /** Spoken mode name while editing minutes.
   * @default "minute mode"
   */
  minuteMode?: string;
  /** Keyboard instruction appended to the dial's accessible name.
   * @default "Use arrow keys to adjust."
   */
  keyboardHint?: string;
}

export interface TimeDialProps {
  /** Controlled value in 24-hour "HH:mm" form. */
  value: string | null;
  /** Called with a valid "HH:mm" value after a drag or keyboard change. */
  onValueChange: (value: string) => void;
  /** Display cycle. Defaults to the locale's preferred cycle. */
  hourCycle?: 12 | 24;
  /** Locale used for AM/PM labels and digits. */
  locale?: Intl.LocalesArgument;
  /** Minute increment used for snapping and keyboard steps. */
  step?: number;
  /** Earliest allowed time in "HH:mm" form. */
  min?: string | null;
  /** Latest allowed time in "HH:mm" form. */
  max?: string | null;
  /** Disables pointer and keyboard interaction. */
  disabled?: boolean;
  className?: string;
  /** Localized labels for modes, controls and keyboard hint. */
  labels?: TimeDialLabels;
  /** Accessible name for the dial group. */
  "aria-label"?: string;
}

function createNumberFormatter(
  locale: Intl.LocalesArgument | undefined,
  minimumIntegerDigits: number,
) {
  try {
    return new Intl.NumberFormat(locale, {
      minimumIntegerDigits,
      useGrouping: false,
    });
  } catch {
    return new Intl.NumberFormat("en-US", {
      minimumIntegerDigits,
      useGrouping: false,
    });
  }
}

export function TimeDial({
  value,
  onValueChange,
  hourCycle,
  locale,
  step,
  min,
  max,
  disabled = false,
  className,
  labels,
  "aria-label": ariaLabel,
}: TimeDialProps) {
  const cycle = resolveHourCycle(locale, hourCycle);
  const safeStep = normalizeStep(step);
  const paddedNumber = createNumberFormatter(locale, 2);
  const plainNumber = createNumberFormatter(locale, 1);
  const pad = (input: number) => paddedNumber.format(input);
  const plain = (input: number) => plainNumber.format(input);
  const parsedValue = parseTime(value);
  const parts: TimeParts = parsedValue ?? { hour: 0, minute: 0 };
  const partsRef = React.useRef(parts);
  partsRef.current = parts;

  const [mode, setMode] = React.useState<TimeDialMode>("hour");
  const rootRef = React.useRef<HTMLDivElement>(null);
  const svgRef = React.useRef<SVGSVGElement>(null);
  const draggingPointerRef = React.useRef<number | null>(null);

  const emit = (next: TimeParts) => {
    const clamped = clampDialTime(next, min, max);
    partsRef.current = clamped;
    const nextValue = formatTime(clamped.hour, clamped.minute);
    const currentValue = parsedValue
      ? formatTime(parsedValue.hour, parsedValue.minute)
      : null;
    if (nextValue !== currentValue) onValueChange(nextValue);
  };

  const pointFromPointer = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return null;
    const x = ((event.clientX - rect.left) / rect.width) * DIAL_VIEWBOX;
    const y = ((event.clientY - rect.top) / rect.height) * DIAL_VIEWBOX;
    return { dx: x - DIAL_CENTER, dy: y - DIAL_CENTER };
  };

  const applyPoint = (point: { dx: number; dy: number }) => {
    const radius = Math.hypot(point.dx, point.dy);
    if (radius < 28 || radius > DIAL_DISK_RADIUS + 4) return;

    const current = partsRef.current;
    const angle = pointToAngle(point);

    if (mode === "minute") {
      emit({
        hour: current.hour,
        minute: dialAngleToMinute(angle, safeStep),
      });
      return;
    }

    const ring = cycle === 24 ? dialRingForRadius(radius) : "outer";
    emit({
      hour: dialHourFromAngle(angle, {
        hourCycle: cycle,
        ring,
        period: periodOfHour(current.hour),
      }),
      minute: current.minute,
    });
  };

  const handlePointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    if (disabled) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.isPrimary === false) return;

    const point = pointFromPointer(event);
    if (!point) return;
    const radius = Math.hypot(point.dx, point.dy);
    if (radius < 28 || radius > DIAL_DISK_RADIUS + 4) return;

    event.preventDefault();
    rootRef.current?.focus({ preventScroll: true });
    draggingPointerRef.current = event.pointerId;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    applyPoint(point);
  };

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    if (disabled) return;
    if (draggingPointerRef.current !== event.pointerId) return;
    const point = pointFromPointer(event);
    if (point) applyPoint(point);
  };

  const endDrag = (event: React.PointerEvent<SVGSVGElement>) => {
    if (draggingPointerRef.current !== event.pointerId) return;
    draggingPointerRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Pointer capture can already be released by the browser.
    }
  };

  const handlePointerUp = (event: React.PointerEvent<SVGSVGElement>) => {
    if (draggingPointerRef.current !== event.pointerId) return;
    endDrag(event);
    if (mode === "hour") setMode("minute");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;

    let direction = 0;
    if (event.key === "ArrowUp" || event.key === "ArrowRight") direction = 1;
    else if (event.key === "ArrowDown" || event.key === "ArrowLeft") {
      direction = -1;
    }
    if (!direction) return;

    event.preventDefault();
    const current = partsRef.current;

    if (mode === "minute") {
      emit(
        minutesToTime(
          current.hour * 60 + current.minute + direction * safeStep,
        ),
      );
      return;
    }

    emit({
      ...current,
      hour: stepDialHour(current.hour, direction as -1 | 1),
    });
  };

  const displayHour = cycle === 12 ? toDisplayHour(parts.hour) : parts.hour;
  const period = periodOfHour(parts.hour);
  const amLabel = getDayPeriodLabel(locale, "am");
  const pmLabel = getDayPeriodLabel(locale, "pm");
  const displayValue = `${pad(parts.hour)}:${pad(parts.minute)}`;
  const activePoint =
    mode === "hour"
      ? hourDialPoint(parts.hour, cycle)
      : minuteDialPoint(parts.minute);
  const activeLabel =
    mode === "hour" ? pad(displayHour) : pad(parts.minute);
  const resolvedAriaLabel = ariaLabel ?? labels?.label ?? "Time dial";
  const modeLabel =
    mode === "hour"
      ? (labels?.hourMode ?? "hour mode")
      : (labels?.minuteMode ?? "minute mode");
  const keyboardHint = labels?.keyboardHint ?? "Use arrow keys to adjust.";

  const hourLabels =
    cycle === 24
      ? Array.from({ length: 12 }, (_, index) => [
          { label: pad(index), radius: 88, angle: index * 30 },
          { label: pad(index + 12), radius: 56, angle: index * 30 },
        ]).flat()
      : Array.from({ length: 12 }, (_, index) => {
          const display = index === 0 ? 12 : index;
          return { label: plain(display), radius: 88, angle: index * 30 };
        });

  const minuteLabels = Array.from({ length: 12 }, (_, index) => {
    const minute = index * 5;
    return { label: pad(minute), radius: 88, angle: minute * 6 };
  });

  const ticks = Array.from({ length: 60 }, (_, index) => {
    const angle = index * 6;
    const major = index % 5 === 0;
    const radians = (angle * Math.PI) / 180;
    const inner = major ? 100 : 103;
    const outer = 108;
    return {
      key: index,
      x1: DIAL_CENTER + Math.sin(radians) * inner,
      y1: DIAL_CENTER - Math.cos(radians) * inner,
      x2: DIAL_CENTER + Math.sin(radians) * outer,
      y2: DIAL_CENTER - Math.cos(radians) * outer,
      major,
    };
  });

  const dialMarkers = mode === "hour" ? hourLabels : minuteLabels;

  return (
    <div
      ref={rootRef}
      role="group"
      tabIndex={disabled ? -1 : 0}
      aria-label={`${resolvedAriaLabel}, ${modeLabel}, ${displayValue}. ${keyboardHint}`}
      aria-disabled={disabled || undefined}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative w-[220px] max-w-full rounded-full outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        disabled && "cursor-not-allowed opacity-45",
        className,
      )}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${DIAL_VIEWBOX} ${DIAL_VIEWBOX}`}
        aria-hidden="true"
        className="block h-auto w-full touch-none select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <circle
          cx={DIAL_CENTER}
          cy={DIAL_CENTER}
          r={DIAL_DISK_RADIUS}
          className="fill-surface stroke-border"
          strokeWidth={1}
        />
        {ticks.map((tick) => (
          <line
            key={tick.key}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            className="stroke-border"
            strokeWidth={tick.major ? 1.5 : 1}
            strokeLinecap="round"
          />
        ))}
        {dialMarkers.map((item) => {
          const point = {
            x: DIAL_CENTER + Math.sin((item.angle * Math.PI) / 180) * item.radius,
            y: DIAL_CENTER - Math.cos((item.angle * Math.PI) / 180) * item.radius,
          };
          return (
            <text
              key={`${mode}-${item.label}-${item.radius}`}
              x={point.x}
              y={point.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={item.radius < 70 ? 9 : 11}
              className="pointer-events-none fill-muted-foreground font-medium"
            >
              {item.label}
            </text>
          );
        })}
        <line
          x1={DIAL_CENTER}
          y1={DIAL_CENTER}
          x2={activePoint.x}
          y2={activePoint.y}
          className="stroke-primary"
          strokeWidth={2}
          strokeLinecap="round"
        />
        <circle
          cx={DIAL_CENTER}
          cy={DIAL_CENTER}
          r={4}
          className="fill-primary"
        />
        <circle
          cx={activePoint.x}
          cy={activePoint.y}
          r={13}
          className="fill-primary"
        />
        <text
          x={activePoint.x}
          y={activePoint.y}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={10}
          className="pointer-events-none fill-primary-foreground font-semibold"
        >
          {activeLabel}
        </text>
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
        <div className="pointer-events-auto flex items-center gap-0.5 rounded-control bg-card px-1 py-0.5 shadow-[var(--shadow-control)]">
          <button
            type="button"
            disabled={disabled}
            aria-label={labels?.editHour ?? "Edit hour"}
            aria-pressed={mode === "hour"}
            onClick={() => setMode("hour")}
            className={cn(
              "rounded-xs px-1.5 py-0.5 text-base font-semibold tabular-nums outline-none transition-colors duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none",
              mode === "hour"
                ? "bg-primary-soft text-primary-soft-foreground"
                : "text-foreground hover:bg-surface",
            )}
          >
            {pad(displayHour)}
          </button>
          <span className="text-base font-semibold text-muted-foreground">
            :
          </span>
          <button
            type="button"
            disabled={disabled}
            aria-label={labels?.editMinute ?? "Edit minute"}
            aria-pressed={mode === "minute"}
            onClick={() => setMode("minute")}
            className={cn(
              "rounded-xs px-1.5 py-0.5 text-base font-semibold tabular-nums outline-none transition-colors duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none",
              mode === "minute"
                ? "bg-primary-soft text-primary-soft-foreground"
                : "text-foreground hover:bg-surface",
            )}
          >
            {pad(parts.minute)}
          </button>
        </div>

        {cycle === 12 ? (
          <div
            role="group"
            aria-label={labels?.amPm ?? "AM/PM"}
            className="pointer-events-auto flex items-center gap-0.5 rounded-pill bg-surface p-0.5"
          >
            {(
              [
                ["am", amLabel],
                ["pm", pmLabel],
              ] as const
            ).map(([periodValue, label]) => (
              <button
                key={periodValue}
                type="button"
                disabled={disabled}
                aria-label={label}
                aria-pressed={period === periodValue}
                onClick={() =>
                  emit({
                    ...partsRef.current,
                    hour: hourForPeriod(
                      toDisplayHour(partsRef.current.hour),
                      periodValue as TimeDialPeriod,
                    ),
                  })
                }
                className={cn(
                  "rounded-pill px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-none outline-none transition-colors duration-[var(--duration-ui)] ease-[var(--ease-out-ui)] focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none",
                  period === periodValue
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

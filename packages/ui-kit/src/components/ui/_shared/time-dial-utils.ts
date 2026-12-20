import {
  minutesToTime,
  normalizeStep,
  parseTimeToMinutes,
  timeToMinutes,
  type TimeParts,
} from "./time-utils";

export type TimeDialMode = "hour" | "minute";
export type TimeDialPeriod = "am" | "pm";
export type TimeDialRing = "outer" | "inner";

export const DIAL_VIEWBOX = 240;
export const DIAL_CENTER = 120;
export const DIAL_DISK_RADIUS = 112;
export const DIAL_OUTER_RADIUS = 90;
export const DIAL_INNER_RADIUS = 60;
export const DIAL_RING_THRESHOLD = (DIAL_OUTER_RADIUS + DIAL_INNER_RADIUS) / 2;

export interface DialPoint {
  dx: number;
  dy: number;
}

export function normalizeAngle(degrees: number) {
  return ((degrees % 360) + 360) % 360;
}

/** Angle from 12 o'clock, clockwise, in degrees [0, 360). */
export function pointToAngle(point: DialPoint) {
  return normalizeAngle((Math.atan2(point.dx, -point.dy) * 180) / Math.PI);
}

export function polarPoint(angle: number, radius: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: DIAL_CENTER + Math.sin(radians) * radius,
    y: DIAL_CENTER - Math.cos(radians) * radius,
  };
}

/** Snap an angle to the closest allowed minute on the circular dial. */
export function dialAngleToMinute(angle: number, step?: number) {
  const safeStep = normalizeStep(step);
  const rawMinute = normalizeAngle(angle) / 6;
  let best = 0;
  let bestDistance = Infinity;

  for (let candidate = 0; candidate <= 59; candidate += safeStep) {
    const diff = Math.abs(candidate - rawMinute);
    const circularDiff = Math.min(diff, 60 - diff);
    if (circularDiff < bestDistance) {
      bestDistance = circularDiff;
      best = candidate;
    }
  }

  return best;
}

export function dialAngleToHourIndex(angle: number) {
  return Math.round(normalizeAngle(angle) / 30) % 12;
}

export function periodOfHour(hour: number): TimeDialPeriod {
  return hour >= 12 ? "pm" : "am";
}

export function toDisplayHour(hour: number) {
  return hour % 12 || 12;
}

export function hourForPeriod(displayHour: number, period: TimeDialPeriod) {
  return (displayHour % 12) + (period === "pm" ? 12 : 0);
}

export function dialRingForRadius(radius: number): TimeDialRing {
  return radius < DIAL_RING_THRESHOLD ? "inner" : "outer";
}

/** Map a dial angle (+ ring for 24-hour mode) to an internal hour 0..23. */
export function dialHourFromAngle(
  angle: number,
  options: {
    hourCycle: 12 | 24;
    period?: TimeDialPeriod;
    ring?: TimeDialRing;
  },
) {
  const index = dialAngleToHourIndex(angle);

  if (options.hourCycle === 24) {
    return index + (options.ring === "inner" ? 12 : 0);
  }

  const displayHour = index === 0 ? 12 : index;
  return hourForPeriod(displayHour, options.period ?? "am");
}

export function hourDialPoint(hour: number, hourCycle: 12 | 24) {
  const index = ((hour % 12) + 12) % 12;
  const radius =
    hourCycle === 24 && hour >= 12 ? DIAL_INNER_RADIUS : DIAL_OUTER_RADIUS;
  return polarPoint(index * 30, radius);
}

export function minuteDialPoint(minute: number) {
  const normalized = ((minute % 60) + 60) % 60;
  return polarPoint(normalized * 6, DIAL_OUTER_RADIUS);
}

export function clampDialTime(
  parts: TimeParts,
  min?: string | null,
  max?: string | null,
): TimeParts {
  let total = timeToMinutes(parts);
  const minMinutes = parseTimeToMinutes(min);
  const maxMinutes = parseTimeToMinutes(max);

  if (minMinutes != null && total < minMinutes) total = minMinutes;
  if (maxMinutes != null && total > maxMinutes) total = maxMinutes;

  return minutesToTime(total);
}

export function stepDialHour(hour: number, direction: -1 | 1) {
  return (hour + direction + 24) % 24;
}

export function getDayPeriodLabel(
  locale: Intl.LocalesArgument | undefined,
  period: TimeDialPeriod,
) {
  try {
    const formatter = new Intl.DateTimeFormat(locale, {
      hour: "numeric",
      hour12: true,
    });
    const sample = new Date(2000, 0, 1, period === "am" ? 9 : 15, 0);
    const label = formatter
      .formatToParts(sample)
      .find((part) => part.type === "dayPeriod")?.value;
    return label ?? (period === "am" ? "AM" : "PM");
  } catch {
    return period === "am" ? "AM" : "PM";
  }
}

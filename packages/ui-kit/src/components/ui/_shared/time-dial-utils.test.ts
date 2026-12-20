import { describe, expect, it } from "vitest";
import {
  DIAL_CENTER,
  DIAL_INNER_RADIUS,
  DIAL_OUTER_RADIUS,
  clampDialTime,
  dialAngleToHourIndex,
  dialAngleToMinute,
  dialHourFromAngle,
  hourDialPoint,
  hourForPeriod,
  minuteDialPoint,
  pointToAngle,
  stepDialHour,
  toDisplayHour,
} from "./time-dial-utils";

describe("time dial utils", () => {
  it("maps pointer coordinates to clockwise angles from 12 o'clock", () => {
    expect(pointToAngle({ dx: 0, dy: -10 })).toBeCloseTo(0);
    expect(pointToAngle({ dx: 10, dy: 0 })).toBeCloseTo(90);
    expect(pointToAngle({ dx: 0, dy: 10 })).toBeCloseTo(180);
    expect(pointToAngle({ dx: -10, dy: 0 })).toBeCloseTo(270);
  });

  it("snaps minute angles to the configured step around the circle", () => {
    expect(dialAngleToMinute(0)).toBe(0);
    expect(dialAngleToMinute(90)).toBe(15);
    expect(dialAngleToMinute(92, 15)).toBe(15);
    expect(dialAngleToMinute(354, 15)).toBe(0);
    expect(dialAngleToMinute(180, 30)).toBe(30);
    expect(dialAngleToMinute(42, 7)).toBe(7);
    expect(dialAngleToMinute(354, 7)).toBe(0);
  });

  it("maps hour angles for 12-hour and 24-hour rings", () => {
    expect(dialAngleToHourIndex(0)).toBe(0);
    expect(dialAngleToHourIndex(90)).toBe(3);
    expect(dialAngleToHourIndex(354)).toBe(0);
    expect(dialHourFromAngle(0, { hourCycle: 12, period: "am" })).toBe(0);
    expect(dialHourFromAngle(0, { hourCycle: 12, period: "pm" })).toBe(12);
    expect(dialHourFromAngle(90, { hourCycle: 12, period: "am" })).toBe(3);
    expect(dialHourFromAngle(90, { hourCycle: 12, period: "pm" })).toBe(15);

    expect(
      dialHourFromAngle(90, { hourCycle: 24, ring: "outer" }),
    ).toBe(3);
    expect(
      dialHourFromAngle(90, { hourCycle: 24, ring: "inner" }),
    ).toBe(15);
    expect(
      dialHourFromAngle(330, { hourCycle: 24, ring: "inner" }),
    ).toBe(23);
  });

  it("computes hand points for hours and minutes", () => {
    expect(hourDialPoint(0, 12).x).toBeCloseTo(DIAL_CENTER);
    expect(hourDialPoint(0, 12).y).toBeCloseTo(
      DIAL_CENTER - DIAL_OUTER_RADIUS,
    );
    expect(hourDialPoint(3, 24).x).toBeCloseTo(DIAL_CENTER + DIAL_OUTER_RADIUS);
    expect(hourDialPoint(15, 24).x).toBeCloseTo(DIAL_CENTER + DIAL_INNER_RADIUS);
    expect(minuteDialPoint(15).x).toBeCloseTo(DIAL_CENTER + DIAL_OUTER_RADIUS);
    expect(minuteDialPoint(30).y).toBeCloseTo(DIAL_CENTER + DIAL_OUTER_RADIUS);
  });

  it("converts display hours and periods both ways", () => {
    expect(toDisplayHour(0)).toBe(12);
    expect(toDisplayHour(12)).toBe(12);
    expect(toDisplayHour(15)).toBe(3);
    expect(hourForPeriod(12, "am")).toBe(0);
    expect(hourForPeriod(12, "pm")).toBe(12);
    expect(hourForPeriod(3, "pm")).toBe(15);
  });

  it("clamps dial times to min and max", () => {
    expect(
      clampDialTime({ hour: 7, minute: 30 }, "08:00", "18:00"),
    ).toEqual({ hour: 8, minute: 0 });
    expect(
      clampDialTime({ hour: 19, minute: 10 }, "08:00", "18:00"),
    ).toEqual({ hour: 18, minute: 0 });
    expect(
      clampDialTime({ hour: 12, minute: 15 }, "08:00", "18:00"),
    ).toEqual({ hour: 12, minute: 15 });
  });

  it("steps hours across noon and midnight", () => {
    expect(stepDialHour(23, 1)).toBe(0);
    expect(stepDialHour(0, -1)).toBe(23);
    expect(stepDialHour(11, 1)).toBe(12);
    expect(stepDialHour(12, 1)).toBe(13);
    expect(stepDialHour(0, -1)).toBe(23);
    expect(stepDialHour(12, -1)).toBe(11);
  });
});

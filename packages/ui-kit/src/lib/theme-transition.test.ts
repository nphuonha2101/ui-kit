import { describe, expect, it, vi } from "vitest";
import { startThemeTransition, themeOriginFromEvent } from "./theme-transition";

function installViewTransition() {
  const ready = { then: vi.fn().mockReturnThis(), catch: vi.fn() };
  const finished = { then: vi.fn() };
  const startViewTransition = vi.fn((callback: () => void) => {
    callback();
    return { ready, finished };
  });
  Object.defineProperty(document, "startViewTransition", {
    value: startViewTransition,
    configurable: true,
  });
  return startViewTransition;
}

describe("startThemeTransition", () => {
  it("applies the update synchronously when the API is unavailable", () => {
    const update = vi.fn();
    expect(startThemeTransition(update)).toBe(false);
    expect(update).toHaveBeenCalledTimes(1);
  });

  it("skips the transition when reduced motion is preferred", () => {
    const startViewTransition = installViewTransition();
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockReturnValue({ matches: true }) as typeof window.matchMedia;
    try {
      const update = vi.fn();
      expect(startThemeTransition(update)).toBe(false);
      expect(update).toHaveBeenCalledTimes(1);
      expect(startViewTransition).not.toHaveBeenCalled();
    } finally {
      window.matchMedia = originalMatchMedia;
      Reflect.deleteProperty(document, "startViewTransition");
    }
  });

  it("runs the update inside a view transition when supported", () => {
    const startViewTransition = installViewTransition();
    try {
      const update = vi.fn();
      const onFinished = vi.fn();
      expect(startThemeTransition(update, { onFinished })).toBe(true);
      expect(startViewTransition).toHaveBeenCalledTimes(1);
      expect(update).toHaveBeenCalledTimes(1);
    } finally {
      Reflect.deleteProperty(document, "startViewTransition");
    }
  });
});

describe("themeOriginFromEvent", () => {
  it("uses the pointer position for mouse and touch clicks", () => {
    expect(
      themeOriginFromEvent({ clientX: 30, clientY: 48, detail: 1, currentTarget: null }),
    ).toEqual({ x: 30, y: 48 });
  });

  it("falls back to the control center for keyboard activation", () => {
    const rect = { left: 100, top: 200, width: 40, height: 40 };
    expect(
      themeOriginFromEvent({
        clientX: 0,
        clientY: 0,
        detail: 0,
        currentTarget: { getBoundingClientRect: () => rect as DOMRect },
      }),
    ).toEqual({ x: 120, y: 220 });
  });

  it("falls back to the viewport center without a target", () => {
    expect(
      themeOriginFromEvent({ clientX: 0, clientY: 0, detail: 0, currentTarget: null }),
    ).toEqual({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  });
});

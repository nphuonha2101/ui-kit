export type ThemeTransitionOrigin = { x: number; y: number };

export interface ThemeTransitionOptions {
  /** Point the circular reveal expands from (e.g. the clicked control). Defaults to the viewport center. */
  origin?: ThemeTransitionOrigin;
  /** Reveal duration. Defaults to 420ms. */
  durationMs?: number;
  /** Reveal easing. Defaults to the kit's --ease-out-ui curve. */
  easing?: string;
  /** Fires once the transition settles (finished or skipped). Only called when a transition actually started. */
  onFinished?: () => void;
}

const DEFAULT_DURATION_MS = 420;
const DEFAULT_EASING = "cubic-bezier(0.2, 0.8, 0.2, 1)";

function prefersReducedMotion() {
  return (
    typeof window === "object" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function viewportCenter(): ThemeTransitionOrigin {
  return {
    x: (typeof window === "object" ? window.innerWidth : 0) / 2,
    y: (typeof window === "object" ? window.innerHeight : 0) / 2,
  };
}

function revealRadius(origin: ThemeTransitionOrigin) {
  return Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
}

/**
 * Run a DOM update (e.g. flipping the `.dark` class) inside a same-document
 * view transition. The browser snapshots the old and new state and animates
 * between the two textures on the compositor, so even large pages swap
 * themes without restyling every element mid-flight — no jank, no flash.
 *
 * The default crossfade is expected to be disabled by the host app
 * (`::view-transition-old(root), ::view-transition-new(root) { animation: none }`)
 * so the reveal below can drive the snapshot instead. Falls back to applying
 * the update synchronously when the View Transitions API is unavailable or
 * reduced motion is preferred. Returns whether a transition was started.
 */
export function startThemeTransition(
  update: () => void,
  options: ThemeTransitionOptions = {},
): boolean {
  if (
    typeof document === "undefined" ||
    typeof document.startViewTransition !== "function" ||
    prefersReducedMotion()
  ) {
    update();
    return false;
  }

  const origin = options.origin ?? viewportCenter();
  const transition = document.startViewTransition(update);

  transition.ready
    .then(() => {
      const radius = revealRadius(origin);
      // Circular reveal expanding from the toggle — a compositor-side
      // clip-path animation on the new snapshot.
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${origin.x}px ${origin.y}px)`,
            `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
          ],
        },
        {
          duration: options.durationMs ?? DEFAULT_DURATION_MS,
          easing: options.easing ?? DEFAULT_EASING,
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // Skipped transitions reject `ready`; the DOM is already in its final state.
    });

  // `finished` rejects only when the update callback throws; settle either way
  // so a failed flip never surfaces as an unhandled rejection.
  const settle = () => options.onFinished?.();
  transition.finished.then(settle, settle);

  return true;
}

/**
 * Best-effort origin for a theme toggle click: the pointer position for
 * mouse/touch, the control's center for keyboard activation (`detail === 0`),
 * so the reveal always starts on the control the user acted on.
 */
export function themeOriginFromEvent(event: {
  clientX: number;
  clientY: number;
  detail: number;
  currentTarget: { getBoundingClientRect: () => DOMRect } | null;
}): ThemeTransitionOrigin {
  if (event.detail !== 0) return { x: event.clientX, y: event.clientY };
  const rect = event.currentTarget?.getBoundingClientRect();
  if (!rect) return viewportCenter();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

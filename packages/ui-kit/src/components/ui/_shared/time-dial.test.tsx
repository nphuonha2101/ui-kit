import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TimeDial } from "./time-dial";

function DialHarness({
  initial = "09:30",
  hourCycle = 24,
  step,
  min,
  max,
  locale = "en-US",
}: {
  initial?: string | null;
  hourCycle?: 12 | 24;
  step?: number;
  min?: string;
  max?: string;
  locale?: string;
}) {
  const [value, setValue] = React.useState<string | null>(initial);
  return (
    <>
      <TimeDial
        value={value}
        onValueChange={setValue}
        hourCycle={hourCycle}
        step={step}
        min={min}
        max={max}
        locale={locale}
      />
      <output data-testid="value">{value ?? "none"}</output>
    </>
  );
}

describe("TimeDial", () => {
  it("adjusts hours and minutes with the keyboard", async () => {
    const user = userEvent.setup();
    render(<DialHarness />);

    const dial = screen.getByRole("group", { name: /Time dial, hour mode/ });
    dial.focus();
    await user.keyboard("{ArrowUp}");
    expect(screen.getByTestId("value")).toHaveTextContent("10:30");

    await user.click(screen.getByRole("button", { name: "Edit minute" }));
    await user.keyboard("{ArrowDown}");
    expect(screen.getByTestId("value")).toHaveTextContent("10:29");
    await user.keyboard("{ArrowDown}");
    expect(screen.getByTestId("value")).toHaveTextContent("10:28");
  });

  it("switches AM/PM in 12-hour mode", async () => {
    const user = userEvent.setup();
    render(<DialHarness hourCycle={12} initial="09:30" />);

    await user.click(screen.getByRole("button", { name: "PM" }));
    expect(screen.getByTestId("value")).toHaveTextContent("21:30");
    expect(screen.getByRole("button", { name: "PM" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(screen.getByRole("button", { name: "AM" }));
    expect(screen.getByTestId("value")).toHaveTextContent("09:30");
  });

  it("steps by the configured minute increment and clamps to min/max", async () => {
    const user = userEvent.setup();
    render(<DialHarness initial="09:00" step={15} min="08:00" max="09:00" />);

    const dial = screen.getByRole("group", { name: /Time dial, hour mode/ });
    dial.focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByTestId("value")).toHaveTextContent("08:00");
    await user.keyboard("{ArrowDown}");
    expect(screen.getByTestId("value")).toHaveTextContent("08:00");

    await user.click(screen.getByRole("button", { name: "Edit minute" }));
    await user.keyboard("{ArrowUp}");
    expect(screen.getByTestId("value")).toHaveTextContent("08:15");
  });

  it("selects hours and minutes by dragging on the dial", () => {
    const { container } = render(<DialHarness initial="09:30" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    svg!.getBoundingClientRect = () =>
      ({
        x: 0,
        y: 0,
        left: 0,
        top: 0,
        right: 240,
        bottom: 240,
        width: 240,
        height: 240,
        toJSON: () => ({}),
      }) as DOMRect;

    fireEvent.pointerDown(svg!, {
      pointerId: 1,
      isPrimary: true,
      button: 0,
      pointerType: "mouse",
      clientX: 210,
      clientY: 120,
    });
    expect(screen.getByTestId("value")).toHaveTextContent("03:30");

    fireEvent.pointerMove(svg!, {
      pointerId: 1,
      clientX: 120,
      clientY: 210,
    });
    expect(screen.getByTestId("value")).toHaveTextContent("06:30");

    fireEvent.pointerUp(svg!, {
      pointerId: 1,
      clientX: 120,
      clientY: 210,
    });
    expect(
      screen.getByRole("button", { name: "Edit minute" }),
    ).toHaveAttribute("aria-pressed", "true");

    fireEvent.pointerDown(svg!, {
      pointerId: 2,
      isPrimary: true,
      button: 0,
      pointerType: "mouse",
      clientX: 120,
      clientY: 30,
    });
    expect(screen.getByTestId("value")).toHaveTextContent("06:00");
    fireEvent.pointerUp(svg!, {
      pointerId: 2,
      clientX: 120,
      clientY: 30,
    });
  });

  it("uses the inner ring for afternoon hours in 24-hour mode", () => {
    const { container } = render(<DialHarness initial="09:30" />);
    const svg = container.querySelector("svg")!;
    svg.getBoundingClientRect = () =>
      ({
        x: 0,
        y: 0,
        left: 0,
        top: 0,
        right: 240,
        bottom: 240,
        width: 240,
        height: 240,
        toJSON: () => ({}),
      }) as DOMRect;

    fireEvent.pointerDown(svg, {
      pointerId: 3,
      isPrimary: true,
      button: 0,
      pointerType: "mouse",
      clientX: 180,
      clientY: 120,
    });
    expect(screen.getByTestId("value")).toHaveTextContent("15:30");
    fireEvent.pointerUp(svg, { pointerId: 3 });
  });
});

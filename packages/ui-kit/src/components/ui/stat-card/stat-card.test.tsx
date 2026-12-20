import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatCard } from "./stat-card";

function TestIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className={className}
      aria-hidden="true"
    />
  );
}

describe("StatCard", () => {
  it("renders its label, value, hint and icon", () => {
    const { container } = render(
      <StatCard
        label="Monthly revenue"
        value="$48,200"
        hint="Net of refunds"
        icon={TestIcon}
        iconTone="success"
      />,
    );

    expect(screen.getByText("Monthly revenue")).toBeInTheDocument();
    expect(screen.getByText("$48,200")).toBeInTheDocument();
    expect(screen.getByText("Net of refunds")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("infers trend direction and exposes it to assistive technology", () => {
    render(
      <StatCard
        label="Active users"
        value="12,480"
        trend={{ value: 12.4, label: "vs last month" }}
      />,
    );

    expect(screen.getByText("Up", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("12.4")).toHaveClass("text-success");
    expect(screen.getByText("vs last month")).toBeInTheDocument();
  });

  it("lets a falling metric read as positive", () => {
    render(
      <StatCard
        label="Churn"
        value="2.4%"
        trend={{
          value: "0.6%",
          direction: "down",
          intent: "positive",
          label: "vs last month",
        }}
      />,
    );

    expect(screen.getByText("Down", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("0.6%")).toHaveClass("text-success");
  });

  it("renders a custom visual slot", () => {
    render(
      <StatCard
        label="Sessions"
        value="8,910"
        visual={<div data-testid="sparkline" />}
      />,
    );

    expect(screen.getByTestId("sparkline")).toBeInTheDocument();
  });
});

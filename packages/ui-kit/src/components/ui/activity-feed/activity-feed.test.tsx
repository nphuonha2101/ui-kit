import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ActivityFeed, type ActivityFeedItem } from "./activity-feed";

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

const items: ActivityFeedItem[] = [
  {
    id: "1",
    title: "Mai invited three teammates",
    description: "Product workspace",
    timestamp: "2m ago",
    dateTime: "2026-12-14T10:42:00Z",
    icon: TestIcon,
    tone: "primary",
  },
  {
    id: "2",
    title: "Invoice paid",
    description: "Acme Studio · $1,240",
    timestamp: "1h ago",
    dateTime: "2026-12-14T09:42:00Z",
    avatar: <span data-testid="avatar">MN</span>,
    href: "/invoices/1",
  },
];

describe("ActivityFeed", () => {
  it("renders a labeled ordered list of events", () => {
    render(<ActivityFeed items={items} />);

    const list = screen.getByRole("list", { name: "Activity feed" });
    expect(list).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Mai invited three teammates")).toBeInTheDocument();
    expect(screen.getByTestId("avatar")).toBeInTheDocument();
  });

  it("renders links and machine-readable timestamps", () => {
    render(<ActivityFeed items={items} />);

    const link = screen.getByRole("link", { name: "Invoice paid" });
    expect(link).toHaveAttribute("href", "/invoices/1");

    const time = screen.getByText("2m ago");
    expect(time.tagName).toBe("TIME");
    expect(time).toHaveAttribute("datetime", "2026-12-14T10:42:00Z");
  });

  it("supports a compact density", () => {
    render(<ActivityFeed items={items} size="sm" aria-label="Recent events" />);

    expect(screen.getByRole("list", { name: "Recent events" })).toBeInTheDocument();
    expect(screen.getByText("Mai invited three teammates")).toHaveClass(
      "text-[13px]",
    );
  });
});

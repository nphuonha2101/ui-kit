import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Sidebar, type SidebarGroup } from "./sidebar";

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

const groups: SidebarGroup[] = [
  {
    label: "Workspace",
    items: [
      { value: "overview", label: "Overview", icon: TestIcon, href: "/overview" },
      {
        value: "reports",
        label: "Reports",
        icon: TestIcon,
        badge: 2,
        children: [
          { value: "revenue", label: "Revenue", href: "/revenue" },
          { value: "retention", label: "Retention" },
        ],
      },
    ],
  },
  {
    label: "Settings",
    items: [{ value: "team", label: "Team", icon: TestIcon }],
  },
];

describe("Sidebar", () => {
  it("renders grouped navigation and reports selection", () => {
    const onValueChange = vi.fn();
    render(
      <Sidebar
        groups={groups}
        defaultValue="overview"
        onValueChange={onValueChange}
      />,
    );

    const nav = screen.getByRole("navigation", { name: "Sidebar navigation" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByText("Workspace")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /Overview/ });
    expect(link).toHaveAttribute("href", "/overview");
    expect(link).toHaveAttribute("aria-current", "page");

    fireEvent.click(screen.getByRole("button", { name: /Team/ }));
    expect(onValueChange).toHaveBeenCalledWith("team");
  });

  it("expands nested items inline", () => {
    render(<Sidebar groups={groups} />);
    const parent = screen.getByRole("button", { name: /Reports/ });

    expect(parent).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(parent);
    expect(parent).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Revenue" })).toBeInTheDocument();
  });

  it("opens ancestors of the active item", () => {
    render(<Sidebar groups={groups} defaultValue="retention" />);

    expect(screen.getByRole("button", { name: /Reports/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("button", { name: "Retention" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("opens nested items as a flyout in the collapsed rail", async () => {
    const user = userEvent.setup();
    render(<Sidebar groups={groups} defaultCollapsed />);

    await user.click(screen.getByRole("button", { name: /Reports/ }));
    expect(
      await screen.findByRole("menuitem", { name: "Revenue" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: "Retention" }),
    ).toBeInTheDocument();
  });

  it("collapses to a rail with compact slots", () => {
    const onCollapsedChange = vi.fn();
    render(
      <Sidebar
        groups={groups}
        brand={<span>Acme Studio</span>}
        brandCollapsed={<span>AS</span>}
        footer={<span>mai@acme.com</span>}
        footerCollapsed={<span>MN</span>}
        onCollapsedChange={onCollapsedChange}
      />,
    );

    expect(screen.getByText("Acme Studio")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));

    expect(onCollapsedChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("AS")).toBeInTheDocument();
    expect(screen.queryByText("Acme Studio")).not.toBeInTheDocument();
    expect(screen.getByText("MN")).toBeInTheDocument();
    expect(screen.queryByText("mai@acme.com")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Expand sidebar" }),
    ).toBeInTheDocument();
  });

  it("keeps labels accessible when the rail is collapsed", () => {
    render(<Sidebar groups={groups} defaultCollapsed />);

    expect(
      screen.getByRole("link", { name: /Overview/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Reports/ }),
    ).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageHeader } from "./page-header";

describe("PageHeader", () => {
  it("renders a page heading, description and actions", () => {
    render(
      <PageHeader
        breadcrumb={<span>Workspace / Team</span>}
        title="Team members"
        description="Invite teammates and manage their access."
        actions={<button type="button">Invite</button>}
      />,
    );

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Team members");
    expect(
      screen.getByText("Invite teammates and manage their access."),
    ).toBeInTheDocument();
    expect(screen.getByText("Workspace / Team")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Invite" })).toBeInTheDocument();
  });

  it("renders extra content below the title row", () => {
    render(
      <PageHeader title="Billing" size="compact">
        <nav aria-label="Billing sections">Tabs</nav>
      </PageHeader>,
    );

    expect(screen.getByRole("navigation", { name: "Billing sections" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("text-xl");
  });
});

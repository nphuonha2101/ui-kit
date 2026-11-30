import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tiptap } from "./tiptap";

describe("Tiptap", () => {
  it("renders an accessible editor with a formatting toolbar", () => {
    render(<Tiptap ariaLabel="Notes" placeholder="Start writing…" />);
    expect(screen.getByLabelText("Notes")).toBeInTheDocument();
    expect(screen.getByRole("toolbar", { name: "Formatting" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bold" })).toBeEnabled();
  });

  it("can hide the toolbar", () => {
    render(<Tiptap toolbar={false} ariaLabel="Notes" />);
    expect(screen.queryByRole("toolbar")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Notes")).toBeInTheDocument();
  });

  it("renders read-only without editing commands", () => {
    render(<Tiptap editable={false} content="<p>Hello</p>" ariaLabel="Notes" />);
    expect(screen.getByLabelText("Notes")).toHaveAttribute("contenteditable", "false");
  });
});

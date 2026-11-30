import { test, expect } from "@playwright/test";
import { waitForHydration } from "./helpers";

test("Tiptap demo edits HTML and follows the kit theme", async ({ page }) => {
  await page.goto("/docs/components/tiptap");
  // ProseMirror renders the editable node imperatively, so wait on a React
  // ancestor for hydration instead of the editor's own DOM node.
  await waitForHydration(page, "header");

  const editor = page.getByLabel("Demo editor");
  const output = page.locator("[data-tiptap-output]");

  await expect(editor).toBeVisible();
  const toolbar = page.getByRole("toolbar", { name: "Formatting" });
  await expect(toolbar).toBeVisible();
  await expect(toolbar).toHaveCSS("border-radius", "12px");
  await expect(page.getByRole("button", { name: "Bold" })).toBeEnabled();

  const surface = await editor.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      radius: style.borderRadius,
      padding: style.padding,
      boxShadow: style.boxShadow,
    };
  });
  expect(surface.radius).toBe("12px");
  expect(surface.padding).toBe("12px 16px");
  expect(surface.boxShadow).not.toBe("none");

  await editor.fill("Hello from Tiptap");
  await editor.focus();
  await page.keyboard.press("Control+A");
  const bold = page.getByRole("button", { name: "Bold" });
  await bold.click();
  await expect(output).toContainText(/<strong>.*Hello from Tiptap/);
  await expect(bold).toHaveAttribute("aria-pressed", "true");

  const lightColor = await editor.evaluate((element) => getComputedStyle(element).color);
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  const darkColor = await editor.evaluate((element) => getComputedStyle(element).color);
  expect(darkColor).not.toBe(lightColor);
});

test("Tiptap renders its placeholder for empty content", async ({ page }) => {
  await page.goto("/docs/components/tiptap");
  await waitForHydration(page, "header");

  const editor = page.getByLabel("Demo editor");
  await editor.fill("");
  const empty = editor.locator("p").first();
  await expect(empty).toHaveAttribute("data-placeholder", "Write something…");
  const content = await empty.evaluate((element) =>
    getComputedStyle(element, "::before").content,
  );
  expect(content).toContain("Write something");
});

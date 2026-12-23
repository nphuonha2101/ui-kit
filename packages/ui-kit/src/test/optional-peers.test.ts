import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("main barrel", () => {
  it("keeps optional-peer modules on their subpaths", () => {
    const candidates = [
      path.resolve(process.cwd(), "packages/ui-kit/src/index.ts"),
      path.resolve(process.cwd(), "src/index.ts"),
    ];
    const indexPath = candidates.find((candidate) => fs.existsSync(candidate));
    expect(indexPath).toBeTruthy();
    const source = fs
      .readFileSync(indexPath!, "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "");

    expect(source).not.toMatch(/from\s+["'][^"']*\/form["']/);
    expect(source).not.toMatch(/from\s+["'][^"']*\/tiptap["']/);
  });
});

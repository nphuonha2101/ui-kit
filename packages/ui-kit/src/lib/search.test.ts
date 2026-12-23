import { describe, expect, it } from "vitest";
import { matchesSearchTokens, normalizeSearchText } from "./search";

describe("search text helpers", () => {
  it("folds case, diacritics and Vietnamese đ", () => {
    expect(normalizeSearchText("Nguyễn Văn An")).toBe("nguyen van an");
    expect(normalizeSearchText("Đà Nẵng")).toBe("da nang");
    expect(normalizeSearchText("Thành phố Hồ Chí Minh")).toBe(
      "thanh pho ho chi minh",
    );
  });

  it("matches accent-insensitive multi-token queries", () => {
    const fields = ["Nguyễn Văn An", "Kỹ sư phần mềm", "nguyen"];
    expect(matchesSearchTokens("", fields)).toBe(true);
    expect(matchesSearchTokens("nguyen", fields)).toBe(true);
    expect(matchesSearchTokens("Nguyễn Văn", fields)).toBe(true);
    expect(matchesSearchTokens("van an", fields)).toBe(true);
    expect(matchesSearchTokens("ky su", fields)).toBe(true);
    expect(matchesSearchTokens("da nang", fields)).toBe(false);
  });

  it("requires every token to match", () => {
    const fields = ["Trần Thị Bích", "Thiết kế"];
    expect(matchesSearchTokens("tran bich", fields)).toBe(true);
    expect(matchesSearchTokens("tran xyz", fields)).toBe(false);
  });
});

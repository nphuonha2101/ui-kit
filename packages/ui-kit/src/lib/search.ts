/** Fold case, diacritics and Vietnamese đ so search works with or without accents. */
export function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();
}

/** Match every whitespace-separated query token against any of the fields. */
export function matchesSearchTokens(
  query: string,
  fields: Array<string | null | undefined>,
) {
  const tokens = normalizeSearchText(query).trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const haystack = normalizeSearchText(fields.filter(Boolean).join(" "));
  return tokens.every((token) => haystack.includes(token));
}

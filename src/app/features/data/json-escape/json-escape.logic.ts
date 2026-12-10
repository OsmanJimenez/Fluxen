export function escapeTextForJson(raw: string, wrapWithQuotes = true): string {
  const escaped = JSON.stringify(raw);
  return wrapWithQuotes ? escaped : escaped.slice(1, -1);
}

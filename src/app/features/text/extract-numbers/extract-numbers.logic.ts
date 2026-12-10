export function extractMatches(text: string, deduplicate = true): string[] {
  const raw = (text.match(/-?\d+(?:\.\d+)?/g) ?? []).map((m) => m.replace(/[.,;:!?]+$/, ''));
  return deduplicate ? Array.from(new Set(raw)) : raw;
}

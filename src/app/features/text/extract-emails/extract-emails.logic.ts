export function extractMatches(text: string, deduplicate = true): string[] {
  const raw = (text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) ?? []).map((m) => m.replace(/[.,;:!?]+$/, ''));
  return deduplicate ? Array.from(new Set(raw)) : raw;
}

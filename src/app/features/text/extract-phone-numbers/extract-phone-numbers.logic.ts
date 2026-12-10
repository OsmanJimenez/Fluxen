export function extractMatches(text: string, deduplicate = true): string[] {
  const raw = (text.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})[\s.-]?\d{3,4}[\s.-]?\d{3,4}/g) ?? []).map((m) => m.replace(/[.,;:!?]+$/, ''));
  return deduplicate ? Array.from(new Set(raw)) : raw;
}

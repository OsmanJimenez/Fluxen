export function extractMatches(text: string, deduplicate = true): string[] {
  const raw = (text.match(/@[\p{L}\p{N}._-]+/gu) ?? []).map((m) => m.replace(/[.,;:!?]+$/, ''));
  return deduplicate ? Array.from(new Set(raw)) : raw;
}

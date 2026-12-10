export interface SocialPlatformLimit {
  readonly id: string;
  readonly name: string;
  readonly limit: number;
  readonly used: number;
  readonly remaining: number;
  readonly percent: number;
  readonly overLimit: boolean;
}

export interface SocialCounterReport {
  readonly characters: number;
  readonly words: number;
  readonly lines: number;
  readonly hashtags: number;
  readonly mentions: number;
  readonly urls: number;
  readonly platforms: readonly SocialPlatformLimit[];
}

const PLATFORM_DEFS: readonly { id: string; name: string; limit: number }[] = [
  { id: 'x', name: 'X / Twitter (Post)', limit: 280 },
  { id: 'bluesky', name: 'Bluesky', limit: 300 },
  { id: 'threads', name: 'Threads', limit: 500 },
  { id: 'mastodon', name: 'Mastodon (default)', limit: 500 },
  { id: 'instagram', name: 'Instagram Caption', limit: 2200 },
  { id: 'tiktok', name: 'TikTok Caption', limit: 2200 },
  { id: 'linkedin', name: 'LinkedIn Post', limit: 3000 },
  { id: 'youtube-title', name: 'YouTube Título', limit: 100 },
  { id: 'youtube-desc', name: 'YouTube Descripción', limit: 5000 },
];

export function analyzeSocialText(text: string): SocialCounterReport {
  const characters = Array.from(text).length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const lines = text ? text.replace(/\r\n?/g, '\n').split('\n').length : 0;
  const hashtags = (text.match(/(^|\s)#[\p{L}\p{N}_]+/gu) ?? []).length;
  const mentions = (text.match(/(^|\s)@[\p{L}\p{N}._-]+/gu) ?? []).length;
  const urls = (text.match(/https?:\/\/\S+/gi) ?? []).length;

  const platforms: SocialPlatformLimit[] = PLATFORM_DEFS.map((p) => {
    const remaining = p.limit - characters;
    const percent = Math.min(100, Math.round((characters / p.limit) * 100));
    return {
      id: p.id,
      name: p.name,
      limit: p.limit,
      used: characters,
      remaining,
      percent,
      overLimit: remaining < 0,
    };
  });

  return {
    characters,
    words,
    lines,
    hashtags,
    mentions,
    urls,
    platforms,
  };
}

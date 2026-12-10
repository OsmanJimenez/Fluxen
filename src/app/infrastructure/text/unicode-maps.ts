const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function buildOffsetMap(upperStart: number, lowerStart: number, digitStart?: number): Map<string, string> {
  const m = new Map<string, string>();
  for (let i = 0; i < 26; i++) {
    m.set(UPPER[i], String.fromCodePoint(upperStart + i));
    m.set(LOWER[i], String.fromCodePoint(lowerStart + i));
  }
  if (digitStart !== undefined) {
    for (let i = 0; i < 10; i++) m.set(DIGITS[i], String.fromCodePoint(digitStart + i));
  }
  return m;
}

export const BOLD_MAP = buildOffsetMap(0x1d400, 0x1d41a, 0x1d7ce);
export const SANS_BOLD_MAP = buildOffsetMap(0x1d5d4, 0x1d5ee, 0x1d7ec);
export const ITALIC_MAP = buildOffsetMap(0x1d608, 0x1d622);
export const CURSIVE_MAP = buildOffsetMap(0x1d4d0, 0x1d4ea);
export const MONO_MAP = buildOffsetMap(0x1d670, 0x1d68a, 0x1d7f6);
export const BUBBLE_MAP = buildOffsetMap(0x24b6, 0x24d0);

const SMALL_CAPS_STR = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ';
export const SMALL_CAPS_MAP = new Map<string, string>(
  Array.from(LOWER, (ch, i) => [ch, SMALL_CAPS_STR[i]]),
);

const UPSIDE_DOWN_PAIRS: readonly [string, string][] = [
  ['a', 'ɐ'], ['b', 'q'], ['c', 'ɔ'], ['d', 'p'], ['e', 'ǝ'], ['f', 'ɟ'], ['g', 'ƃ'],
  ['h', 'ɥ'], ['i', 'ı'], ['j', 'ɾ'], ['k', 'ʞ'], ['l', 'l'], ['m', 'ɯ'], ['n', 'u'],
  ['o', 'o'], ['p', 'd'], ['q', 'b'], ['r', 'ɹ'], ['s', 's'], ['t', 'ʇ'], ['u', 'n'],
  ['v', 'ʌ'], ['w', 'ʍ'], ['x', 'x'], ['y', 'ʎ'], ['z', 'z'], ['?', '¿'], ['!', '¡'],
  ['.', '˙'], [',', "'"],
];
export const UPSIDE_DOWN_MAP = new Map<string, string>(UPSIDE_DOWN_PAIRS);

export function applyCharMap(text: string, map: ReadonlyMap<string, string>): string {
  return Array.from(text, (ch) => map.get(ch) ?? ch).join('');
}

export function applyCombiningMark(text: string, mark: string): string {
  return Array.from(text, (ch) => (ch === '\n' || ch === '\r' || ch === ' ' ? ch : ch + mark)).join('');
}

export function flipTextUpsideDown(text: string): string {
  return Array.from(text)
    .reverse()
    .map((ch) => UPSIDE_DOWN_MAP.get(ch.toLowerCase()) ?? ch)
    .join('');
}

export function normalizeFancyUnicodeToPlain(text: string): string {
  const reverseCircled = new Map<string, string>();
  for (const [plain, styled] of BUBBLE_MAP.entries()) reverseCircled.set(styled, plain);
  for (const [plain, styled] of SMALL_CAPS_MAP.entries()) reverseCircled.set(styled, plain);

  const strippedMarks = text.replace(/[\u0336\u0332\u0335\u0305]/g, '');
  const mapped = Array.from(strippedMarks, (ch) => reverseCircled.get(ch) ?? ch).join('');
  return mapped.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
}

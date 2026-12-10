import {
  applyCharMap,
  applyCombiningMark,
  BOLD_MAP,
  BUBBLE_MAP,
  CURSIVE_MAP,
  flipTextUpsideDown,
  ITALIC_MAP,
  MONO_MAP,
  SANS_BOLD_MAP,
  SMALL_CAPS_MAP,
} from '../../../infrastructure/text/unicode-maps';

export interface FancyStyleVariant {
  readonly name: string;
  readonly value: string;
}

export function generateFancyTextVariants(text: string): readonly FancyStyleVariant[] {
  return [
    { name: 'Serif Bold', value: applyCharMap(text, BOLD_MAP) },
    { name: 'Sans Bold', value: applyCharMap(text, SANS_BOLD_MAP) },
    { name: 'Italic', value: applyCharMap(text, ITALIC_MAP) },
    { name: 'Cursive Script', value: applyCharMap(text, CURSIVE_MAP) },
    { name: 'Monospace', value: applyCharMap(text, MONO_MAP) },
    { name: 'Bubbles', value: applyCharMap(text, BUBBLE_MAP) },
    { name: 'Small Caps', value: applyCharMap(text, SMALL_CAPS_MAP) },
    { name: 'Strikethrough', value: applyCombiningMark(text, '\u0336') },
    { name: 'Underline', value: applyCombiningMark(text, '\u0332') },
    { name: 'Upside Down', value: flipTextUpsideDown(text) },
  ];
}

import { morseToText, textToMorse } from '../../../infrastructure/developer/encoding-helpers';
export function encodeMorse(t: string): string { return textToMorse(t); }
export function decodeMorse(m: string): string { return morseToText(m); }
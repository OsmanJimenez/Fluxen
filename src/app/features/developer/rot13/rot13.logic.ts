import { rot13Transform } from '../../../infrastructure/developer/encoding-helpers';
export function applyRot13(t: string): string { return rot13Transform(t); }
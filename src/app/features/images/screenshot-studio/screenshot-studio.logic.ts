import { MockupFrameKind, computeMockupDimensions } from '../../../infrastructure/images/mockup-canvas';

export const STUDIO_FRAME_MODES: ReadonlyArray<{ kind: MockupFrameKind; label: string }> = [
  { kind: 'studio', label: 'Limpio (Solo sombra)' },
  { kind: 'macos', label: 'macOS' },
  { kind: 'windows', label: 'Windows 11' },
  { kind: 'browser', label: 'Navegador' },
  { kind: 'laptop', label: 'Portátil' },
  { kind: 'phone', label: 'Teléfono' },
];

export function computeStudioDimensions(imgW: number, imgH: number, kind: MockupFrameKind, paddingPx: number) {
  return computeMockupDimensions(imgW, imgH, kind, paddingPx);
}

import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import {
  computeStitchedCanvasSize,
  stitchImageFiles,
} from '../../../infrastructure/images/canvas-stitcher';

export function computeHorizontalStitchSize(
  sizes: ReadonlyArray<{ width: number; height: number }>,
  gapPx: number,
): { width: number; height: number } {
  return computeStitchedCanvasSize(sizes, 'horizontal', gapPx);
}

export async function stitchHorizontal(
  files: readonly File[],
  gapPx: number,
  bgColor: string,
  align: 'start' | 'center' | 'end',
  format: CanvasOutputFormat,
) {
  return stitchImageFiles(files, {
    direction: 'horizontal',
    gapPx,
    bgColor,
    align,
    format,
  });
}

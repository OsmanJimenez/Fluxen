import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import {
  computeStitchedCanvasSize,
  stitchImageFiles,
} from '../../../infrastructure/images/canvas-stitcher';

export function computeVerticalStitchSize(
  sizes: ReadonlyArray<{ width: number; height: number }>,
  gapPx: number,
): { width: number; height: number } {
  return computeStitchedCanvasSize(sizes, 'vertical', gapPx);
}

export async function stitchVertical(
  files: readonly File[],
  gapPx: number,
  bgColor: string,
  align: 'start' | 'center' | 'end',
  format: CanvasOutputFormat,
) {
  return stitchImageFiles(files, {
    direction: 'vertical',
    gapPx,
    bgColor,
    align,
    format,
  });
}

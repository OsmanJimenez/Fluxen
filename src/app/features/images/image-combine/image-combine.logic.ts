import {
  computeStitchedCanvasSize,
  stitchImageFiles,
} from '../../../infrastructure/images/canvas-stitcher';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';

export interface CombineOptions {
  readonly direction: 'horizontal' | 'vertical';
  readonly gapPx: number;
  readonly bgColor: string;
  readonly align: 'start' | 'center' | 'end';
  readonly format: CanvasOutputFormat;
}

export function previewCombinedSize(
  sizes: ReadonlyArray<{ width: number; height: number }>,
  direction: 'horizontal' | 'vertical',
  gapPx: number,
): { width: number; height: number } {
  return computeStitchedCanvasSize(sizes, direction, gapPx);
}

export async function combineImages(files: readonly File[], options: CombineOptions) {
  return stitchImageFiles(files, options);
}

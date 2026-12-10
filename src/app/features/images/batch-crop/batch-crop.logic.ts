import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import {
  computeCenterCropRect,
  transformImageCanvas,
} from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export interface CropRatioPreset {
  readonly id: string;
  readonly label: string;
  readonly ratio: number;
}

export const BATCH_CROP_RATIOS: readonly CropRatioPreset[] = [
  { id: '1:1', label: '1:1 (Cuadrado)', ratio: 1 },
  { id: '4:5', label: '4:5 (Instagram)', ratio: 4 / 5 },
  { id: '16:9', label: '16:9 (Widescreen)', ratio: 16 / 9 },
  { id: '9:16', label: '9:16 (Stories/Reels)', ratio: 9 / 16 },
  { id: '4:3', label: '4:3 (Clásico)', ratio: 4 / 3 },
  { id: '3:2', label: '3:2 (Fotografía)', ratio: 3 / 2 },
];

export function computeBatchCropPreview(
  srcW: number,
  srcH: number,
  ratio: number,
): { sx: number; sy: number; sw: number; sh: number } {
  return computeCenterCropRect(srcW, srcH, ratio);
}

export async function cropBatchItem(
  file: File,
  ratio: number,
  format: CanvasOutputFormat,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, {
    format,
    cropAspectRatio: ratio,
  });
  return {
    outputName: replaceExtension(file.name, format),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

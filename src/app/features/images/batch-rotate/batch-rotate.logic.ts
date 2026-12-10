import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export type BatchRotationAngle = 0 | 90 | 180 | 270;

export interface BatchRotateConfig {
  readonly angle: BatchRotationAngle;
  readonly flipH: boolean;
  readonly flipV: boolean;
  readonly format: CanvasOutputFormat;
}

export function rotatedDimensions(
  width: number,
  height: number,
  angle: BatchRotationAngle,
): { width: number; height: number } {
  return angle === 90 || angle === 270
    ? { width: height, height: width }
    : { width, height };
}

export async function rotateBatchItem(
  file: File,
  config: BatchRotateConfig,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, {
    format: config.format,
    rotateDeg: config.angle,
    flipH: config.flipH,
    flipV: config.flipV,
  });
  return {
    outputName: replaceExtension(file.name, config.format),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

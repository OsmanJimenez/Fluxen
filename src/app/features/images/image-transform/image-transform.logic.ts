import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import {
  CanvasTransformSpec,
  transformImageCanvas,
} from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export interface ImageTransformConfig {
  readonly rotateDeg: 0 | 90 | 180 | 270;
  readonly flipH: boolean;
  readonly flipV: boolean;
  readonly cropRatio: number | null;
  readonly format: CanvasOutputFormat;
}

export function buildImageTransformSpec(config: ImageTransformConfig): CanvasTransformSpec {
  return {
    format: config.format,
    rotateDeg: config.rotateDeg,
    flipH: config.flipH,
    flipV: config.flipV,
    cropAspectRatio: config.cropRatio ?? undefined,
    background: '#ffffff',
  };
}

export async function runImageTransformItem(
  file: File,
  config: ImageTransformConfig,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, buildImageTransformSpec(config));
  return {
    outputName: replaceExtension(file.name, config.format),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

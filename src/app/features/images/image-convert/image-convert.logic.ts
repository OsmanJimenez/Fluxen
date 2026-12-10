import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export interface ImageConvertOptions {
  readonly format: CanvasOutputFormat;
  readonly quality: number;
  readonly background: string;
  readonly maxWidth?: number;
}

export function buildConvertedFileName(sourceName: string, format: CanvasOutputFormat): string {
  return replaceExtension(sourceName, format);
}

export async function convertImageFile(
  file: File,
  options: ImageConvertOptions,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, {
    format: options.format,
    quality: options.quality,
    background: options.background,
    maxWidth: options.maxWidth,
  });
  return {
    outputName: buildConvertedFileName(file.name, options.format),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

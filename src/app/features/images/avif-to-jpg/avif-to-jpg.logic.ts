import { replaceExtension } from '../../../infrastructure/files/file-download';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export interface AvifToJpgOptions {
  readonly quality: number;
  readonly background: string;
}

export function normalizeJpgQuality(qualityPct: number): number {
  return Math.max(0.1, Math.min(1, qualityPct / 100));
}

export async function convertAvifToJpg(
  file: File,
  options: AvifToJpgOptions,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, {
    format: 'jpg',
    quality: options.quality,
    background: options.background,
  });
  return {
    outputName: replaceExtension(file.name, 'jpg'),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

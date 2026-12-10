import { replaceExtension } from '../../../infrastructure/files/file-download';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export function clampPngWebpQuality(qualityPct: number): number {
  return Math.max(0.1, Math.min(1, qualityPct / 100));
}

export async function convertPngToWebp(
  file: File,
  qualityPct: number,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, {
    format: 'webp',
    quality: clampPngWebpQuality(qualityPct),
  });
  return {
    outputName: replaceExtension(file.name, 'webp'),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

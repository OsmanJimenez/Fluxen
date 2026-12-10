import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export interface BatchCompressConfig {
  readonly format: CanvasOutputFormat;
  readonly qualityPct: number;
  readonly maxWidth?: number;
}

export function normalizeBatchQuality(pct: number): number {
  return Math.max(0.15, Math.min(1, pct / 100));
}

export async function compressBatchItem(
  file: File,
  config: BatchCompressConfig,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, {
    format: config.format,
    quality: normalizeBatchQuality(config.qualityPct),
    maxWidth: config.maxWidth,
    background: '#ffffff',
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

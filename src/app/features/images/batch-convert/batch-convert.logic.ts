import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export interface BatchConvertConfig {
  readonly targetFormat: CanvasOutputFormat;
  readonly qualityPct: number;
  readonly jpgBackground: string;
}

export function resolveBatchConvertName(name: string, targetFormat: CanvasOutputFormat): string {
  return replaceExtension(name, targetFormat);
}

export async function convertBatchItem(
  file: File,
  config: BatchConvertConfig,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, {
    format: config.targetFormat,
    quality: Math.max(0.1, Math.min(1, config.qualityPct / 100)),
    background: config.jpgBackground,
  });
  return {
    outputName: resolveBatchConvertName(file.name, config.targetFormat),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

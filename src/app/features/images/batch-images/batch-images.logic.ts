import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import {
  CanvasTransformSpec,
  transformImageCanvas,
} from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export interface BatchImagesPipelineConfig {
  readonly format: CanvasOutputFormat;
  readonly qualityPct: number;
  readonly maxWidth: number | null;
  readonly rotateDeg: 0 | 90 | 180 | 270;
  readonly prefix: string;
}

export function buildBatchOutputFileName(
  originalName: string,
  format: CanvasOutputFormat,
  prefix: string,
): string {
  const renamed = replaceExtension(originalName, format);
  const safePrefix = prefix.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  return safePrefix ? `${safePrefix}${renamed}` : renamed;
}

export function buildBatchImagesSpec(config: BatchImagesPipelineConfig): CanvasTransformSpec {
  return {
    format: config.format,
    quality: Math.max(0.15, Math.min(1, config.qualityPct / 100)),
    maxWidth: config.maxWidth && config.maxWidth > 0 ? config.maxWidth : undefined,
    rotateDeg: config.rotateDeg,
    background: '#ffffff',
  };
}

export async function processBatchImagePipeline(
  file: File,
  config: BatchImagesPipelineConfig,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, buildBatchImagesSpec(config));
  return {
    outputName: buildBatchOutputFileName(file.name, config.format, config.prefix),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

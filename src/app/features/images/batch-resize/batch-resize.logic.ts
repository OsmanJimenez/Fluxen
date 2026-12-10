import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import {
  CanvasTransformSpec,
  computeOutputSize,
  transformImageCanvas,
} from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export type BatchResizeMode = 'fit-width' | 'fit-height' | 'percent' | 'exact';

export interface BatchResizeConfig {
  readonly mode: BatchResizeMode;
  readonly width: number;
  readonly height: number;
  readonly percent: number;
  readonly format: CanvasOutputFormat;
}

export function buildBatchResizeSpec(config: BatchResizeConfig): CanvasTransformSpec {
  if (config.mode === 'fit-width') {
    return { format: config.format, targetWidth: Math.max(1, Math.round(config.width)) };
  }
  if (config.mode === 'fit-height') {
    return { format: config.format, targetHeight: Math.max(1, Math.round(config.height)) };
  }
  if (config.mode === 'percent') {
    return { format: config.format, scalePercent: Math.max(5, Math.min(400, config.percent)) };
  }
  return {
    format: config.format,
    targetWidth: Math.max(1, Math.round(config.width)),
    targetHeight: Math.max(1, Math.round(config.height)),
  };
}

export function previewBatchResizeDimensions(
  srcW: number,
  srcH: number,
  config: BatchResizeConfig,
): { width: number; height: number } {
  return computeOutputSize(srcW, srcH, buildBatchResizeSpec(config));
}

export async function resizeBatchItem(
  file: File,
  config: BatchResizeConfig,
): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, buildBatchResizeSpec(config));
  return {
    outputName: replaceExtension(file.name, config.format),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

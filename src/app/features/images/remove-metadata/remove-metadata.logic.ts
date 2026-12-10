import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export function inferCleanFormat(file: File): CanvasOutputFormat {
  const mime = file.type.toLowerCase();
  if (mime.includes('jpeg') || mime.includes('jpg')) return 'jpg';
  if (mime.includes('webp')) return 'webp';
  return 'png';
}

export function buildCleanFileName(name: string, format: CanvasOutputFormat): string {
  const base = name.replace(/\.[^.]+$/, '');
  return replaceExtension(`${base}-clean`, format);
}

export async function stripImageMetadata(file: File): Promise<BatchImageItemResult> {
  const format = inferCleanFormat(file);
  const out = await transformImageCanvas(file, {
    format,
    quality: 0.95,
    background: '#ffffff',
  });
  return {
    outputName: buildCleanFileName(file.name, format),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

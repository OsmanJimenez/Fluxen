import { replaceExtension } from '../../../infrastructure/files/file-download';
import { CanvasOutputFormat } from '../../../infrastructure/images/canvas-io';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export function resolveSanitizedFormat(file: File): CanvasOutputFormat {
  const mime = file.type.toLowerCase();
  if (mime.includes('jpeg') || mime.includes('jpg')) return 'jpg';
  if (mime.includes('webp')) return 'webp';
  return 'png';
}

export function buildSanitizedFileName(originalName: string, format: CanvasOutputFormat): string {
  const stem = originalName.replace(/\.[^.]+$/, '');
  return replaceExtension(`${stem}-no-exif`, format);
}

export async function sanitizeExifFromImage(
  file: File,
  quality = 0.94,
): Promise<BatchImageItemResult> {
  const format = resolveSanitizedFormat(file);
  const encoded = await transformImageCanvas(file, {
    format,
    quality,
    background: '#ffffff',
  });
  return {
    outputName: buildSanitizedFileName(file.name, format),
    blob: encoded.blob,
    width: encoded.width,
    height: encoded.height,
    originalBytes: encoded.originalBytes,
    outputBytes: encoded.outputBytes,
  };
}

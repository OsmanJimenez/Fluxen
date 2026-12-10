import { replaceExtension } from '../../../infrastructure/files/file-download';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export function buildGifPngName(sourceName: string): string {
  return replaceExtension(sourceName, 'png');
}

export async function convertGifToPng(file: File): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, { format: 'png' });
  return {
    outputName: buildGifPngName(file.name),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

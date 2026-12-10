import { replaceExtension } from '../../../infrastructure/files/file-download';
import { transformImageCanvas } from '../../../infrastructure/images/image-codec-pipeline';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export function buildAvifPngName(sourceName: string): string {
  return replaceExtension(sourceName, 'png');
}

export async function convertAvifToPng(file: File): Promise<BatchImageItemResult> {
  const out = await transformImageCanvas(file, { format: 'png' });
  return {
    outputName: buildAvifPngName(file.name),
    blob: out.blob,
    width: out.width,
    height: out.height,
    originalBytes: out.originalBytes,
    outputBytes: out.outputBytes,
  };
}

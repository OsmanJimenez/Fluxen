import { inspectMediaWithMediabunny, MediaInspectionMetadata } from '../../../infrastructure/media/video-pipeline';

export async function inspectVideoFile(file: File): Promise<MediaInspectionMetadata> {
  return inspectMediaWithMediabunny(file);
}

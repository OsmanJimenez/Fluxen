import { computeMockupDimensions } from '../../../infrastructure/images/mockup-canvas';

export function computeMacosFrameSize(imgW: number, imgH: number, paddingPx: number) {
  return computeMockupDimensions(imgW, imgH, 'macos', paddingPx);
}

import { computeMockupDimensions } from '../../../infrastructure/images/mockup-canvas';

export function computeWindowsFrameSize(imgW: number, imgH: number, paddingPx: number) {
  return computeMockupDimensions(imgW, imgH, 'windows', paddingPx);
}

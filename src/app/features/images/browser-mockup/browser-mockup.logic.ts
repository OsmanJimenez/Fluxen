import { computeMockupDimensions } from '../../../infrastructure/images/mockup-canvas';

export function computeBrowserMockupSize(imgW: number, imgH: number, paddingPx: number) {
  return computeMockupDimensions(imgW, imgH, 'browser', paddingPx);
}

import { computeMockupDimensions } from '../../../infrastructure/images/mockup-canvas';

export function computePhoneMockupSize(imgW: number, imgH: number, paddingPx: number) {
  return computeMockupDimensions(imgW, imgH, 'phone', paddingPx);
}

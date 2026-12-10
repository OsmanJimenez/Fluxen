import { computeMockupDimensions } from '../../../infrastructure/images/mockup-canvas';

export function computeLaptopMockupSize(imgW: number, imgH: number, paddingPx: number) {
  return computeMockupDimensions(imgW, imgH, 'laptop', paddingPx);
}

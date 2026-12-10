import { generateQrMatrix, QrEccLevel, qrMatrixToSvg } from '../../../infrastructure/utilities/qr-encoder';
export function buildQrSvg(text: string, ecc: QrEccLevel, fg = '#0f172a', bg = '#ffffff'): { svg: string; version: number; size: number; error: string | null } {
  try {
    const qr = generateQrMatrix(text || 'https://fluxen.app', ecc);
    return { svg: qrMatrixToSvg(qr, { fg, bg }), version: qr.version, size: qr.size, error: null };
  } catch (e) {
    return { svg: '', version: 0, size: 0, error: e instanceof Error ? e.message : 'Error generando QR' };
  }
}
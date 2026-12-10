import { generateQrMatrix, qrMatrixToSvg } from '../../../infrastructure/utilities/qr-encoder';
export interface VCardData { fullName: string; org: string; phone: string; email: string; url: string; }
export function buildVCardPayload(d: VCardData): string {
  return ['BEGIN:VCARD', 'VERSION:3.0', `FN:${d.fullName}`, d.org ? `ORG:${d.org}` : '', d.phone ? `TEL:${d.phone}` : '', d.email ? `EMAIL:${d.email}` : '', d.url ? `URL:${d.url}` : '', 'END:VCARD'].filter(Boolean).join('\r\n');
}
export function buildVCardQr(d: VCardData) {
  const payload = buildVCardPayload(d);
  try { return { payload, svg: qrMatrixToSvg(generateQrMatrix(payload, 'M')), error: null as string | null }; }
  catch (e) { return { payload, svg: '', error: e instanceof Error ? e.message : 'Error' }; }
}
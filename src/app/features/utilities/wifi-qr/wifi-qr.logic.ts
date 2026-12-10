import { generateQrMatrix, qrMatrixToSvg } from '../../../infrastructure/utilities/qr-encoder';
function escWifi(v: string): string { return v.replace(/([\\;,:"])/g, '\\$1'); }
export function buildWifiPayload(ssid: string, password: string, encryption: 'WPA' | 'WEP' | 'nopass', hidden = false): string {
  return `WIFI:T:${encryption};S:${escWifi(ssid)};P:${encryption === 'nopass' ? '' : escWifi(password)};H:${hidden ? 'true' : 'false'};;`;
}
export function buildWifiQr(ssid: string, password: string, encryption: 'WPA' | 'WEP' | 'nopass', hidden = false) {
  const payload = buildWifiPayload(ssid, password, encryption, hidden);
  try { return { payload, svg: qrMatrixToSvg(generateQrMatrix(payload, 'M')), error: null as string | null }; }
  catch (e) { return { payload, svg: '', error: e instanceof Error ? e.message : 'Error' }; }
}
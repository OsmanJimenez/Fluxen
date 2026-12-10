export interface QrScanResult { values: string[]; supported: boolean; message: string; }
export function isBarcodeDetectorSupported(): boolean {
  return typeof globalThis !== 'undefined' && 'BarcodeDetector' in globalThis;
}
export async function scanQrFromImageFile(file: File): Promise<QrScanResult> {
  if (!isBarcodeDetectorSupported()) {
    return { values: [], supported: false, message: 'Tu navegador no soporta la API nativa BarcodeDetector (disponible en Chrome/Edge/Android).' };
  }
  const DetectorCtor = (globalThis as unknown as { BarcodeDetector: new (opts: { formats: string[] }) => { detect: (img: ImageBitmap) => Promise<Array<{ rawValue: string }>> } }).BarcodeDetector;
  const bitmap = await createImageBitmap(file);
  try {
    const detector = new DetectorCtor({ formats: ['qr_code'] });
    const found = await detector.detect(bitmap);
    const values = found.map((f) => f.rawValue).filter(Boolean);
    return { values, supported: true, message: values.length ? `Se detectaron ${values.length} código(s) QR.` : 'No se detectó ningún código QR en la imagen.' };
  } finally {
    bitmap.close();
  }
}
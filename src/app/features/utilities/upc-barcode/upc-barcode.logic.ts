import { BarcodeFormat, encodeBarcode } from '../../../infrastructure/utilities/barcode-encoder';
export function generateBarcodeSvg(value: string, format: BarcodeFormat) {
  try { return { result: encodeBarcode(value, format), error: null as string | null }; }
  catch (e) { return { result: null, error: e instanceof Error ? e.message : 'Error generando código de barras' }; }
}
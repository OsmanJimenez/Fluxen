import {
  BinaryExifReport,
  parseBinaryExifReport,
} from '../../../infrastructure/images/exif-binary-parser';

export type ExifPrivacyLevel = 'Limpio' | 'Metadatos detectados' | 'Alerta GPS';

export interface ExifInspectionResult {
  readonly report: BinaryExifReport;
  readonly privacyLevel: ExifPrivacyLevel;
  readonly privacyTone: 'success' | 'warning' | 'error';
  readonly jsonExport: string;
}

export function inspectExifArrayBuffer(
  buffer: ArrayBuffer,
  fileName: string,
): ExifInspectionResult {
  const report = parseBinaryExifReport(buffer, fileName);
  let privacyLevel: ExifPrivacyLevel = 'Limpio';
  let privacyTone: 'success' | 'warning' | 'error' = 'success';

  if (report.hasGps) {
    privacyLevel = 'Alerta GPS';
    privacyTone = 'error';
  } else if (report.sensitiveCount > 0 || report.hasExif) {
    privacyLevel = 'Metadatos detectados';
    privacyTone = 'warning';
  }

  return {
    report,
    privacyLevel,
    privacyTone,
    jsonExport: JSON.stringify(report, null, 2),
  };
}

export async function inspectExifFile(file: File): Promise<ExifInspectionResult> {
  const buffer = await file.arrayBuffer();
  return inspectExifArrayBuffer(buffer, file.name);
}

import { loadPdfLibDoc } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfStructureSummary {
  readonly version: string;
  readonly pageCount: number;
  readonly formFieldCount: number;
  readonly title: string;
  readonly author: string;
  readonly isEncrypted: boolean;
  readonly isTagged: boolean;
  readonly fonts: readonly string[];
  readonly colorSpaces: readonly string[];
  readonly jsonReport: string;
}

export async function inspectPdfFullStructure(file: File): Promise<PdfStructureSummary> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const latin1 = new TextDecoder('latin1').decode(bytes);
  const verMatch = /%PDF-(\d+\.\d+)/.exec(latin1.slice(0, 1024));
  const version = verMatch ? verMatch[1] : 'desconocida';

  const doc = await loadPdfLibDoc(bytes);
  const fonts = Array.from(
    new Set(Array.from(latin1.matchAll(/\/BaseFont\s*\/([^\s\/\[\]<>()]+)/g)).map((m) => m[1])),
  );
  const knownCs = ['DeviceRGB', 'DeviceCMYK', 'DeviceGray', 'ICCBased', 'Separation', 'Indexed'];
  const colorSpaces = knownCs.filter((cs) => new RegExp(`\\/${cs}\\b`).test(latin1));

  const summary = {
    version,
    pageCount: doc.getPageCount(),
    formFieldCount: doc.getForm().getFields().length,
    title: doc.getTitle() ?? '',
    author: doc.getAuthor() ?? '',
    isEncrypted: /\/Encrypt\b/.test(latin1),
    isTagged: /\/StructTreeRoot\b/.test(latin1),
    fonts,
    colorSpaces,
  };

  return {
    ...summary,
    jsonReport: JSON.stringify(summary, null, 2),
  };
}

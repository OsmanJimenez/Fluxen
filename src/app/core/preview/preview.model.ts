export type PreviewKind =
  | 'full'
  | 'partial'
  | 'structural'
  | 'thumbnail'
  | 'info'
  | 'unsupported';

export interface PdfDocumentSummary {
  readonly fileIndex: number;
  readonly file: File;
  readonly fileName: string;
  readonly pageCount: number;
  readonly sizeBytes: number;
  readonly coverUrl: string | null;
}

export interface PdfPageItem {
  readonly uid: string;
  readonly fileIndex: number;
  readonly fileName: string;
  readonly sourcePageIndex: number; // 0-based
  readonly rotation: number; // 0, 90, 180, 270
  readonly selected: boolean;
  readonly deleted: boolean;
  readonly thumbnailUrl: string | null;
}

export interface PdfPageInstruction {
  readonly fileIndex: number;
  readonly sourcePageIndex: number;
  readonly rotation: number;
}

export interface TabularPreviewData {
  readonly kind: 'full' | 'partial';
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
  readonly totalRows: number;
  readonly sheetNames?: readonly string[];
  readonly activeSheet?: string;
  readonly truncated: boolean;
}

export interface JsonPreviewData {
  readonly kind: 'full' | 'partial';
  readonly formatted: string;
  readonly isValid: boolean;
  readonly errorMessage?: string;
  readonly topLevelType: string;
  readonly itemCount?: number;
  readonly truncated: boolean;
}

export interface ArchiveEntryItem {
  readonly path: string;
  readonly name: string;
  readonly size: number;
  readonly compressedSize: number;
  readonly isDirectory: boolean;
  readonly safe: boolean;
  readonly selected: boolean;
}

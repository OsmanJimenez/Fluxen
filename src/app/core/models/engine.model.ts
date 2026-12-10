export type EngineId =
  | 'native-canvas'
  | 'pdf-lib'
  | 'pdfjs'
  | 'ooxml-pdf'
  | 'mediabunny'
  | 'zip-js'
  | 'papaparse'
  | 'ooxml-csv'
  | 'web-crypto'
  | 'file-inspector'
  | 'dev-text'
  | 'calculator'
  | 'barcode'
  | 'business-doc'
  | 'design-social'
  | 'data-studio'
  | 'web-audio'
  | 'media-capture'
  | 'http-client';

export interface EngineDescriptor {
  readonly id: EngineId;
  readonly name: string;
  readonly version: string;
  readonly license: string;
  readonly runtime: 'native' | 'js' | 'wasm' | 'worker';
  readonly requiresCrossOriginIsolation: boolean;
  readonly offlineCapable: boolean;
  readonly estimatedDownloadKb: number;
  readonly description: string;
}

export interface EngineProgress {
  readonly mode: 'determinate' | 'indeterminate';
  readonly percent?: number;
  readonly stage: string;
}

export interface EngineOutputFile {
  readonly blob: Blob;
  readonly fileName: string;
  readonly mimeType: string;
  readonly metadata?: Readonly<Record<string, string | number | boolean>>;
}

export interface EngineExecutionContext {
  readonly files: readonly File[];
  readonly params: Readonly<Record<string, unknown>>;
  readonly signal: AbortSignal;
  readonly onProgress: (progress: EngineProgress) => void;
}

export interface EngineResult {
  readonly outputs: readonly EngineOutputFile[];
  readonly summary?: Readonly<Record<string, string | number>>;
  readonly warnings?: readonly string[];
  readonly report?: unknown;
}

export interface EngineAdapter {
  readonly descriptor: EngineDescriptor;
  execute(
    operationId: string,
    context: EngineExecutionContext
  ): Promise<EngineResult>;
}


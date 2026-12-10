export type FileCategory =
  | 'images'
  | 'pdf'
  | 'office'
  | 'video'
  | 'audio'
  | 'archives'
  | 'data'
  | 'utilities'
  | 'developer'
  | 'text'
  | 'design'
  | 'business'
  | 'social'
  | 'security';

export interface FileFormatDefinition {
  readonly id: string;
  readonly name: string;
  readonly extensions: readonly string[];
  readonly mimeTypes: readonly string[];
  readonly category: FileCategory;
  readonly canRead: boolean;
  readonly canWrite: boolean;
  readonly canPreview: boolean;
  readonly description: string;
}

export interface ConversionEdge {
  readonly from: string;
  readonly to: string;
  readonly toolId: string;
  readonly engineId: string;
  readonly fidelity: 'lossless' | 'lossy' | 'structural';
  readonly warning?: string;
}

export interface DetectedFileInfo {
  readonly file: File;
  readonly extension: string;
  readonly declaredMime: string;
  readonly detectedFormatId: string;
  readonly detectedMime: string;
  readonly detectedSignature: string;
  readonly extensionMismatch: boolean;
  readonly sizeBytes: number;
  readonly headerHex: string;
}


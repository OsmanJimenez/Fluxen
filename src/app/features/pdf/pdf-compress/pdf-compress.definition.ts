import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_COMPRESS_DEFINITION: ToolDefinition = {
  "id": "pdf-compress",
  "name": "Compress PDF",
  "shortDescription": "Compress PDF 100% local en tu navegador sin subir datos a servidores.",
  "description": "Compress PDF 100% local en tu navegador sin subir datos a servidores.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "pdf-lib",
  "operationId": "pdf-compress",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "pdf",
    "compress",
    "compress pdf",
    "pdf"
  ]
};

export const PDF_COMPRESS_MANIFEST: FeatureManifest = {
  id: 'pdf-compress',
  title: "Compress PDF",
  shortDescription: "Compress PDF 100% local en tu navegador sin subir datos a servidores.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-compress',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-compress.component').then((m) => m.PdfCompressComponent),
};

export const PDF_COMPRESS_FEATURE: FeatureEntry = {
  definition: PDF_COMPRESS_DEFINITION,
  manifest: PDF_COMPRESS_MANIFEST,
};

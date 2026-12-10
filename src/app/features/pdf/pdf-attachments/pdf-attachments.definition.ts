import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_ATTACHMENTS_DEFINITION: ToolDefinition = {
  "id": "pdf-attachments",
  "name": "PDF Attachment Extractor",
  "shortDescription": "PDF PDF Attachment Extractor List and save files embedded inside a PDF",
  "description": "PDF PDF Attachment Extractor List and save files embedded inside a PDF",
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
  "operationId": "pdf-attachments",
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
    "attachments",
    "pdf attachment extractor",
    "pdf"
  ]
};

export const PDF_ATTACHMENTS_MANIFEST: FeatureManifest = {
  id: 'pdf-attachments',
  title: "PDF Attachment Extractor",
  shortDescription: "PDF PDF Attachment Extractor List and save files embedded inside a PDF",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-attachments',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-attachments.component').then((m) => m.PdfAttachmentsComponent),
};

export const PDF_ATTACHMENTS_FEATURE: FeatureEntry = {
  definition: PDF_ATTACHMENTS_DEFINITION,
  manifest: PDF_ATTACHMENTS_MANIFEST,
};

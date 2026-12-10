import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_REDACT_DEFINITION: ToolDefinition = {
  "id": "pdf-redact",
  "name": "PDF Redact",
  "shortDescription": "PDF Redact PDF (secure) Black out text so it’s truly removed, search or draw, then flatten",
  "description": "PDF Redact PDF (secure) Black out text so it’s truly removed, search or draw, then flatten",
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
  "operationId": "pdf-redact",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "La censura irreversible de PDF requiere rasterización selectiva por coordenadas interactivas aún en desarrollo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "blocked",
  "parameters": [],
  "keywords": [
    "pdf",
    "redact",
    "pdf redact",
    "pdf"
  ]
};

export const PDF_REDACT_MANIFEST: FeatureManifest = {
  id: 'pdf-redact',
  title: "PDF Redact",
  shortDescription: "PDF Redact PDF (secure) Black out text so it’s truly removed, search or draw, then flatten",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-redact',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-redact.component').then((m) => m.PdfRedactComponent),
};

export const PDF_REDACT_FEATURE: FeatureEntry = {
  definition: PDF_REDACT_DEFINITION,
  manifest: PDF_REDACT_MANIFEST,
};

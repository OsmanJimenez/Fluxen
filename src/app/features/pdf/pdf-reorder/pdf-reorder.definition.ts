import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_REORDER_DEFINITION: ToolDefinition = {
  "id": "pdf-reorder",
  "name": "Reorder Pages",
  "shortDescription": "PDF Reorder Pages Drag pages into a new order",
  "description": "PDF Reorder Pages Drag pages into a new order",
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
  "operationId": "pdf-reorder",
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
    "reorder",
    "reorder pages",
    "pdf"
  ]
};

export const PDF_REORDER_MANIFEST: FeatureManifest = {
  id: 'pdf-reorder',
  title: "Reorder Pages",
  shortDescription: "PDF Reorder Pages Drag pages into a new order",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-reorder',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-reorder.component').then((m) => m.PdfReorderComponent),
};

export const PDF_REORDER_FEATURE: FeatureEntry = {
  definition: PDF_REORDER_DEFINITION,
  manifest: PDF_REORDER_MANIFEST,
};

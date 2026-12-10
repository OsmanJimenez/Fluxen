import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_VIEWER_DEFINITION: ToolDefinition = {
  "id": "pdf-viewer",
  "name": "PDF Viewer",
  "shortDescription": "PDF PDF Viewer Fast, private PDF reading with zoom and search",
  "description": "PDF PDF Viewer Fast, private PDF reading with zoom and search",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "pdf-session",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "pdfjs",
  "operationId": "pdf-viewer",
  "operationType": "inspect",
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
    "viewer",
    "pdf viewer",
    "pdf"
  ]
};

export const PDF_VIEWER_MANIFEST: FeatureManifest = {
  id: 'pdf-viewer',
  title: "PDF Viewer",
  shortDescription: "PDF PDF Viewer Fast, private PDF reading with zoom and search",
  category: 'pdf',
  experienceKind: 'viewer',
  route: 'tool/pdf-viewer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-viewer.component').then((m) => m.PdfViewerComponent),
};

export const PDF_VIEWER_FEATURE: FeatureEntry = {
  definition: PDF_VIEWER_DEFINITION,
  manifest: PDF_VIEWER_MANIFEST,
};

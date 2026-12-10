import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_BOOKLET_DEFINITION: ToolDefinition = {
  "id": "pdf-booklet",
  "name": "PDF Booklet Maker",
  "shortDescription": "PDF PDF Booklet Maker Impose pages for printing and folding into a booklet",
  "description": "PDF PDF Booklet Maker Impose pages for printing and folding into a booklet",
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
  "operationId": "pdf-booklet",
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
    "booklet",
    "pdf booklet maker",
    "pdf"
  ]
};

export const PDF_BOOKLET_MANIFEST: FeatureManifest = {
  id: 'pdf-booklet',
  title: "PDF Booklet Maker",
  shortDescription: "PDF PDF Booklet Maker Impose pages for printing and folding into a booklet",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-booklet',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-booklet.component').then((m) => m.PdfBookletComponent),
};

export const PDF_BOOKLET_FEATURE: FeatureEntry = {
  definition: PDF_BOOKLET_DEFINITION,
  manifest: PDF_BOOKLET_MANIFEST,
};

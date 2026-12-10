import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_PAGE_NUMBERS_DEFINITION: ToolDefinition = {
  "id": "pdf-page-numbers",
  "name": "Add Page Numbers",
  "shortDescription": "PDF Add Page Numbers Number pages with your choice of format and position",
  "description": "PDF Add Page Numbers Number pages with your choice of format and position",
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
  "operationId": "pdf-page-numbers",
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
    "page",
    "numbers",
    "add page numbers",
    "pdf"
  ]
};

export const PDF_PAGE_NUMBERS_MANIFEST: FeatureManifest = {
  id: 'pdf-page-numbers',
  title: "Add Page Numbers",
  shortDescription: "PDF Add Page Numbers Number pages with your choice of format and position",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-page-numbers',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-page-numbers.component').then((m) => m.PdfPageNumbersComponent),
};

export const PDF_PAGE_NUMBERS_FEATURE: FeatureEntry = {
  definition: PDF_PAGE_NUMBERS_DEFINITION,
  manifest: PDF_PAGE_NUMBERS_MANIFEST,
};

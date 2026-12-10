import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_PAGE_NUMBERS_DEFINITION: ToolDefinition = {
  "id": "pdf-page-numbers",
  "name": "Numerar páginas PDF",
  "shortDescription": "Inserta numeración personalizable en cabecera o pie de página.",
  "description": "Inserta numeración personalizable en cabecera o pie de página.",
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
  title: "Numerar páginas PDF",
  shortDescription: "Inserta numeración personalizable en cabecera o pie de página.",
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

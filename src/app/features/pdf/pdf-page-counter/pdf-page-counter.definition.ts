import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_PAGE_COUNTER_DEFINITION: ToolDefinition = {
  "id": "pdf-page-counter",
  "name": "PDF Page Contador",
  "shortDescription": "PDF Page Contador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "PDF Page Contador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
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
  "operationId": "pdf-page-counter",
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
    "counter",
    "pdf page counter",
    "pdf"
  ]
};

export const PDF_PAGE_COUNTER_MANIFEST: FeatureManifest = {
  id: 'pdf-page-counter',
  title: "PDF Page Contador",
  shortDescription: "PDF Page Contador: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-page-counter',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-page-counter.component').then((m) => m.PdfPageCounterComponent),
};

export const PDF_PAGE_COUNTER_FEATURE: FeatureEntry = {
  definition: PDF_PAGE_COUNTER_DEFINITION,
  manifest: PDF_PAGE_COUNTER_MANIFEST,
};

import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_PAGE_DIMENSIONS_DEFINITION: ToolDefinition = {
  "id": "pdf-page-dimensions",
  "name": "PDF Page Tamaño & Orientation",
  "shortDescription": "PDF Page Tamaño & Orientation: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  "description": "PDF Page Tamaño & Orientation: gestiona y transforma documentos pdf con vista previa y exportación directa.",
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
  "operationId": "pdf-page-dimensions",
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
    "dimensions",
    "pdf page size & orientation",
    "pdf"
  ]
};

export const PDF_PAGE_DIMENSIONS_MANIFEST: FeatureManifest = {
  id: 'pdf-page-dimensions',
  title: "PDF Page Tamaño & Orientation",
  shortDescription: "PDF Page Tamaño & Orientation: gestiona y transforma documentos pdf con vista previa y exportación directa.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-page-dimensions',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-page-dimensions.component').then((m) => m.PdfPageDimensionsComponent),
};

export const PDF_PAGE_DIMENSIONS_FEATURE: FeatureEntry = {
  definition: PDF_PAGE_DIMENSIONS_DEFINITION,
  manifest: PDF_PAGE_DIMENSIONS_MANIFEST,
};

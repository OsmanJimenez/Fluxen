import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_DELETE_PAGES_DEFINITION: ToolDefinition = {
  "id": "pdf-delete-pages",
  "name": "Eliminar páginas PDF",
  "shortDescription": "Quita páginas específicas de un documento PDF.",
  "description": "Quita páginas específicas de un documento PDF.",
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
  "operationId": "pdf-delete-pages",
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
  "parameters": [
    {
      "key": "pageRange",
      "label": "Páginas a eliminar (ej. 1,3-4)",
      "type": "text",
      "defaultValue": "1"
    }
  ],
  "keywords": [
    "pdf",
    "delete",
    "pages",
    "delete pages",
    "pdf"
  ]
};

export const PDF_DELETE_PAGES_MANIFEST: FeatureManifest = {
  id: 'pdf-delete-pages',
  title: "Eliminar páginas PDF",
  shortDescription: "Quita páginas específicas de un documento PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-delete-pages',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-delete-pages.component').then((m) => m.PdfDeletePagesComponent),
};

export const PDF_DELETE_PAGES_FEATURE: FeatureEntry = {
  definition: PDF_DELETE_PAGES_DEFINITION,
  manifest: PDF_DELETE_PAGES_MANIFEST,
};

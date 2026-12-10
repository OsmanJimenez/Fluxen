import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_DUPLICATE_DEFINITION: ToolDefinition = {
  "id": "pdf-duplicate",
  "name": "Duplicar páginas PDF",
  "shortDescription": "Repite páginas seleccionadas dentro del mismo documento PDF.",
  "description": "Repite páginas seleccionadas dentro del mismo documento PDF.",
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
  "operationId": "pdf-duplicate",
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
    "duplicate",
    "duplicate pages",
    "pdf"
  ]
};

export const PDF_DUPLICATE_MANIFEST: FeatureManifest = {
  id: 'pdf-duplicate',
  title: "Duplicar páginas PDF",
  shortDescription: "Repite páginas seleccionadas dentro del mismo documento PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-duplicate',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-duplicate.component').then((m) => m.PdfDuplicateComponent),
};

export const PDF_DUPLICATE_FEATURE: FeatureEntry = {
  definition: PDF_DUPLICATE_DEFINITION,
  manifest: PDF_DUPLICATE_MANIFEST,
};

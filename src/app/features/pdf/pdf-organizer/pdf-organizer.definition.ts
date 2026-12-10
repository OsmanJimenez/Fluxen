import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_ORGANIZER_DEFINITION: ToolDefinition = {
  "id": "pdf-organizer",
  "name": "Organizador de PDF",
  "shortDescription": "Visualiza miniaturas, rota, elimina y reordena páginas en un solo lugar.",
  "description": "Visualiza miniaturas, rota, elimina y reordena páginas en un solo lugar.",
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
  "operationId": "pdf-organizer",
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
    "organizer",
    "page organizer",
    "pdf"
  ]
};

export const PDF_ORGANIZER_MANIFEST: FeatureManifest = {
  id: 'pdf-organizer',
  title: "Organizador de PDF",
  shortDescription: "Visualiza miniaturas, rota, elimina y reordena páginas en un solo lugar.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-organizer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-organizer.component').then((m) => m.PdfOrganizerComponent),
};

export const PDF_ORGANIZER_FEATURE: FeatureEntry = {
  definition: PDF_ORGANIZER_DEFINITION,
  manifest: PDF_ORGANIZER_MANIFEST,
};

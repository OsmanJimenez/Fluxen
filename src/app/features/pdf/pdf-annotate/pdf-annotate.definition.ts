import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_ANNOTATE_DEFINITION: ToolDefinition = {
  "id": "pdf-annotate",
  "name": "Anotar PDF",
  "shortDescription": "Inserta notas y resaltados directamente en las páginas del PDF.",
  "description": "Inserta notas y resaltados directamente en las páginas del PDF.",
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
  "operationId": "pdf-annotate",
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
    "annotate",
    "pdf annotator",
    "pdf"
  ]
};

export const PDF_ANNOTATE_MANIFEST: FeatureManifest = {
  id: 'pdf-annotate',
  title: "Anotar PDF",
  shortDescription: "Inserta notas y resaltados directamente en las páginas del PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-annotate',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-annotate.component').then((m) => m.PdfAnnotateComponent),
};

export const PDF_ANNOTATE_FEATURE: FeatureEntry = {
  definition: PDF_ANNOTATE_DEFINITION,
  manifest: PDF_ANNOTATE_MANIFEST,
};

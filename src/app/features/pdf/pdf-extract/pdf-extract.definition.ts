import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_EXTRACT_DEFINITION: ToolDefinition = {
  "id": "pdf-extract",
  "name": "Extraer páginas PDF",
  "shortDescription": "Crea un nuevo PDF conservando únicamente las páginas elegidas.",
  "description": "Crea un nuevo PDF conservando únicamente las páginas elegidas.",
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
  "operationId": "pdf-extract",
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
    "extract",
    "extract pages",
    "pdf"
  ]
};

export const PDF_EXTRACT_MANIFEST: FeatureManifest = {
  id: 'pdf-extract',
  title: "Extraer páginas PDF",
  shortDescription: "Crea un nuevo PDF conservando únicamente las páginas elegidas.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-extract',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-extract.component').then((m) => m.PdfExtractComponent),
};

export const PDF_EXTRACT_FEATURE: FeatureEntry = {
  definition: PDF_EXTRACT_DEFINITION,
  manifest: PDF_EXTRACT_MANIFEST,
};

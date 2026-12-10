import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_FLATTEN_DEFINITION: ToolDefinition = {
  "id": "pdf-flatten",
  "name": "Aplanar PDF",
  "shortDescription": "Consolida campos de formulario y anotaciones en contenido fijo.",
  "description": "Consolida campos de formulario y anotaciones en contenido fijo.",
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
  "operationId": "pdf-flatten",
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
    "flatten",
    "flatten pdf form",
    "pdf"
  ]
};

export const PDF_FLATTEN_MANIFEST: FeatureManifest = {
  id: 'pdf-flatten',
  title: "Aplanar PDF",
  shortDescription: "Consolida campos de formulario y anotaciones en contenido fijo.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-flatten',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-flatten.component').then((m) => m.PdfFlattenComponent),
};

export const PDF_FLATTEN_FEATURE: FeatureEntry = {
  definition: PDF_FLATTEN_DEFINITION,
  manifest: PDF_FLATTEN_MANIFEST,
};

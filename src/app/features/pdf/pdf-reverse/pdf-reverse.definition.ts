import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_REVERSE_DEFINITION: ToolDefinition = {
  "id": "pdf-reverse",
  "name": "Invertir orden PDF",
  "shortDescription": "Invierte la secuencia completa de páginas de un PDF.",
  "description": "Invierte la secuencia completa de páginas de un PDF.",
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
  "operationId": "pdf-reverse",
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
    "reverse",
    "reverse pages",
    "pdf"
  ]
};

export const PDF_REVERSE_MANIFEST: FeatureManifest = {
  id: 'pdf-reverse',
  title: "Invertir orden PDF",
  shortDescription: "Invierte la secuencia completa de páginas de un PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-reverse',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-reverse.component').then((m) => m.PdfReverseComponent),
};

export const PDF_REVERSE_FEATURE: FeatureEntry = {
  definition: PDF_REVERSE_DEFINITION,
  manifest: PDF_REVERSE_MANIFEST,
};

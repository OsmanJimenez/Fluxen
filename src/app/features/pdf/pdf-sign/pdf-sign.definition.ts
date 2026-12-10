import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_SIGN_DEFINITION: ToolDefinition = {
  "id": "pdf-sign",
  "name": "Firmar PDF",
  "shortDescription": "Dibuja o inserta tu firma visual sobre el documento PDF.",
  "description": "Dibuja o inserta tu firma visual sobre el documento PDF.",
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
  "operationId": "pdf-sign",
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
    "sign",
    "sign pdf",
    "pdf"
  ]
};

export const PDF_SIGN_MANIFEST: FeatureManifest = {
  id: 'pdf-sign',
  title: "Firmar PDF",
  shortDescription: "Dibuja o inserta tu firma visual sobre el documento PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-sign',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-sign.component').then((m) => m.PdfSignComponent),
};

export const PDF_SIGN_FEATURE: FeatureEntry = {
  definition: PDF_SIGN_DEFINITION,
  manifest: PDF_SIGN_MANIFEST,
};

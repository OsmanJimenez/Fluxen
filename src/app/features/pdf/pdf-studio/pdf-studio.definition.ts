import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_STUDIO_DEFINITION: ToolDefinition = {
  "id": "pdf-studio",
  "name": "Estudio PDF",
  "shortDescription": "Edita, combina, anota y reorganiza documentos PDF de forma integral.",
  "description": "Edita, combina, anota y reorganiza documentos PDF de forma integral.",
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
  "operationId": "pdf-studio",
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
    "studio",
    "pdf studio",
    "pdf"
  ]
};

export const PDF_STUDIO_MANIFEST: FeatureManifest = {
  id: 'pdf-studio',
  title: "Estudio PDF",
  shortDescription: "Edita, combina, anota y reorganiza documentos PDF de forma integral.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-studio',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-studio.component').then((m) => m.PdfStudioComponent),
};

export const PDF_STUDIO_FEATURE: FeatureEntry = {
  definition: PDF_STUDIO_DEFINITION,
  manifest: PDF_STUDIO_MANIFEST,
};

import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_BATES_DEFINITION: ToolDefinition = {
  "id": "pdf-bates",
  "name": "Numeración Bates PDF",
  "shortDescription": "Aplica numeración secuencial legal con prefijo y relleno numérico.",
  "description": "Aplica numeración secuencial legal con prefijo y relleno numérico.",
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
  "operationId": "pdf-bates",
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
      "key": "prefix",
      "label": "Prefijo Bates",
      "type": "text",
      "defaultValue": "EXP-"
    }
  ],
  "keywords": [
    "pdf",
    "bates",
    "bates numbering",
    "pdf"
  ]
};

export const PDF_BATES_MANIFEST: FeatureManifest = {
  id: 'pdf-bates',
  title: "Numeración Bates PDF",
  shortDescription: "Aplica numeración secuencial legal con prefijo y relleno numérico.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-bates',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-bates.component').then((m) => m.PdfBatesComponent),
};

export const PDF_BATES_FEATURE: FeatureEntry = {
  definition: PDF_BATES_DEFINITION,
  manifest: PDF_BATES_MANIFEST,
};

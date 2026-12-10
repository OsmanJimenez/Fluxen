import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BUBBLE_TEXT_DEFINITION: ToolDefinition = {
  "id": "bubble-text",
  "name": "Burbuja Texto",
  "shortDescription": "Burbuja Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Burbuja Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "category": "text",
  "icon": "fx-text",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "bubble-text",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "bubble",
    "text",
    "bubble text",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const BUBBLE_TEXT_MANIFEST: FeatureManifest = {
  id: 'bubble-text',
  title: "Burbuja Texto",
  shortDescription: "Burbuja Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/bubble-text',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./bubble-text.component').then((m) => m.BubbleTextComponent),
};

export const BUBBLE_TEXT_FEATURE: FeatureEntry = {
  definition: BUBBLE_TEXT_DEFINITION,
  manifest: BUBBLE_TEXT_MANIFEST,
};

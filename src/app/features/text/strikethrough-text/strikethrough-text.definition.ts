import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const STRIKETHROUGH_TEXT_DEFINITION: ToolDefinition = {
  "id": "strikethrough-text",
  "name": "Tachado Texto",
  "shortDescription": "Tachado Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Tachado Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "strikethrough-text",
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
    "strikethrough",
    "text",
    "strikethrough text",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const STRIKETHROUGH_TEXT_MANIFEST: FeatureManifest = {
  id: 'strikethrough-text',
  title: "Tachado Texto",
  shortDescription: "Tachado Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/strikethrough-text',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./strikethrough-text.component').then((m) => m.StrikethroughTextComponent),
};

export const STRIKETHROUGH_TEXT_FEATURE: FeatureEntry = {
  definition: STRIKETHROUGH_TEXT_DEFINITION,
  manifest: STRIKETHROUGH_TEXT_MANIFEST,
};

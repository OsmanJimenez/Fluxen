import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SMALL_CAPS_TEXT_DEFINITION: ToolDefinition = {
  "id": "small-caps-text",
  "name": "Versalitas Texto",
  "shortDescription": "Versalitas Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Versalitas Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "small-caps-text",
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
    "small",
    "caps",
    "text",
    "small caps text",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SMALL_CAPS_TEXT_MANIFEST: FeatureManifest = {
  id: 'small-caps-text',
  title: "Versalitas Texto",
  shortDescription: "Versalitas Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/small-caps-text',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./small-caps-text.component').then((m) => m.SmallCapsTextComponent),
};

export const SMALL_CAPS_TEXT_FEATURE: FeatureEntry = {
  definition: SMALL_CAPS_TEXT_DEFINITION,
  manifest: SMALL_CAPS_TEXT_MANIFEST,
};

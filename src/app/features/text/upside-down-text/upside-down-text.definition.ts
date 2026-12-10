import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UPSIDE_DOWN_TEXT_DEFINITION: ToolDefinition = {
  "id": "upside-down-text",
  "name": "Invertido Texto",
  "shortDescription": "Invertido Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Invertido Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "upside-down-text",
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
    "upside",
    "down",
    "text",
    "upside down text",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const UPSIDE_DOWN_TEXT_MANIFEST: FeatureManifest = {
  id: 'upside-down-text',
  title: "Invertido Texto",
  shortDescription: "Invertido Texto: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/upside-down-text',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./upside-down-text.component').then((m) => m.UpsideDownTextComponent),
};

export const UPSIDE_DOWN_TEXT_FEATURE: FeatureEntry = {
  definition: UPSIDE_DOWN_TEXT_DEFINITION,
  manifest: UPSIDE_DOWN_TEXT_MANIFEST,
};

import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CHARACTER_COUNTER_DEFINITION: ToolDefinition = {
  "id": "character-counter",
  "name": "Caracteres Contador",
  "shortDescription": "Caracteres Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Caracteres Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "character-counter",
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
    "character",
    "counter",
    "character counter",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const CHARACTER_COUNTER_MANIFEST: FeatureManifest = {
  id: 'character-counter',
  title: "Caracteres Contador",
  shortDescription: "Caracteres Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/character-counter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./character-counter.component').then((m) => m.CharacterCounterComponent),
};

export const CHARACTER_COUNTER_FEATURE: FeatureEntry = {
  definition: CHARACTER_COUNTER_DEFINITION,
  manifest: CHARACTER_COUNTER_MANIFEST,
};

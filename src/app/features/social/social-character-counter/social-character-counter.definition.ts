import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SOCIAL_CHARACTER_COUNTER_DEFINITION: ToolDefinition = {
  "id": "social-character-counter",
  "name": "Social Caracteres Contador",
  "shortDescription": "Social Caracteres Contador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "description": "Social Caracteres Contador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  "category": "social",
  "icon": "fx-social",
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
  "operationId": "social-character-counter",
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
    "social",
    "character",
    "counter",
    "social character counter",
    "social"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SOCIAL_CHARACTER_COUNTER_MANIFEST: FeatureManifest = {
  id: 'social-character-counter',
  title: "Social Caracteres Contador",
  shortDescription: "Social Caracteres Contador: prepara gráficos y contenidos para redes sociales con vista previa y exportación directa.",
  category: 'social',
  experienceKind: 'transformer',
  route: 'tool/social-character-counter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./social-character-counter.component').then((m) => m.SocialCharacterCounterComponent),
};

export const SOCIAL_CHARACTER_COUNTER_FEATURE: FeatureEntry = {
  definition: SOCIAL_CHARACTER_COUNTER_DEFINITION,
  manifest: SOCIAL_CHARACTER_COUNTER_MANIFEST,
};

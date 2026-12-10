import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RANDOM_NAME_DEFINITION: ToolDefinition = {
  "id": "random-name",
  "name": "Aleatorio Nombres Generador",
  "shortDescription": "Aleatorio Nombres Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Aleatorio Nombres Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "random-name",
  "operationType": "calculate",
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
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "random",
    "name",
    "random name generator",
    "utilities"
  ]
};

export const RANDOM_NAME_MANIFEST: FeatureManifest = {
  id: 'random-name',
  title: "Aleatorio Nombres Generador",
  shortDescription: "Aleatorio Nombres Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/random-name',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./random-name.component').then((m) => m.RandomNameComponent),
};

export const RANDOM_NAME_FEATURE: FeatureEntry = {
  definition: RANDOM_NAME_DEFINITION,
  manifest: RANDOM_NAME_MANIFEST,
};

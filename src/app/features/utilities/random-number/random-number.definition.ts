import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RANDOM_NUMBER_DEFINITION: ToolDefinition = {
  "id": "random-number",
  "name": "Aleatorio Número Generador",
  "shortDescription": "Aleatorio Número Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Aleatorio Número Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "random-number",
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
    "number",
    "random number generator",
    "utilities"
  ]
};

export const RANDOM_NUMBER_MANIFEST: FeatureManifest = {
  id: 'random-number',
  title: "Aleatorio Número Generador",
  shortDescription: "Aleatorio Número Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/random-number',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./random-number.component').then((m) => m.RandomNumberComponent),
};

export const RANDOM_NUMBER_FEATURE: FeatureEntry = {
  definition: RANDOM_NUMBER_DEFINITION,
  manifest: RANDOM_NUMBER_MANIFEST,
};

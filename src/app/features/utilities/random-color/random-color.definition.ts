import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RANDOM_COLOR_DEFINITION: ToolDefinition = {
  "id": "random-color",
  "name": "Aleatorio Color Generador",
  "shortDescription": "Aleatorio Color Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Aleatorio Color Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "random-color",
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
    "color",
    "random color generator",
    "utilities"
  ]
};

export const RANDOM_COLOR_MANIFEST: FeatureManifest = {
  id: 'random-color',
  title: "Aleatorio Color Generador",
  shortDescription: "Aleatorio Color Generador: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/random-color',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./random-color.component').then((m) => m.RandomColorComponent),
};

export const RANDOM_COLOR_FEATURE: FeatureEntry = {
  definition: RANDOM_COLOR_DEFINITION,
  manifest: RANDOM_COLOR_MANIFEST,
};

import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CALORIE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "calorie-calculator",
  "name": "Calculadora de calorías (TDEE)",
  "shortDescription": "Calcula metabolismo basal y calorías diarias para mantener, bajar o subir peso.",
  "description": "Calcula metabolismo basal y calorías diarias para mantener, bajar o subir peso.",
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
  "operationId": "calorie-calculator",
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
    "calorie",
    "calculator",
    "calorie calculator (tdee)",
    "utilities"
  ]
};

export const CALORIE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'calorie-calculator',
  title: "Calculadora de calorías (TDEE)",
  shortDescription: "Calcula metabolismo basal y calorías diarias para mantener, bajar o subir peso.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/calorie-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./calorie-calculator.component').then((m) => m.CalorieCalculatorComponent),
};

export const CALORIE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: CALORIE_CALCULATOR_DEFINITION,
  manifest: CALORIE_CALCULATOR_MANIFEST,
};

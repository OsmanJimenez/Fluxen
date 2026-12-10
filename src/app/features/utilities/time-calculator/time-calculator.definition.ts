import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TIME_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "time-calculator",
  "name": "Time Calculator",
  "shortDescription": "Time Calculator Add and subtract hours, minutes and seconds",
  "description": "Time Calculator Add and subtract hours, minutes and seconds",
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
  "operationId": "time-calculator",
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
    "time",
    "calculator",
    "time calculator",
    "utilities"
  ]
};

export const TIME_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'time-calculator',
  title: "Time Calculator",
  shortDescription: "Time Calculator Add and subtract hours, minutes and seconds",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/time-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./time-calculator.component').then((m) => m.TimeCalculatorComponent),
};

export const TIME_CALCULATOR_FEATURE: FeatureEntry = {
  definition: TIME_CALCULATOR_DEFINITION,
  manifest: TIME_CALCULATOR_MANIFEST,
};

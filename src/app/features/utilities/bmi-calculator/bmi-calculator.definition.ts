import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BMI_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "bmi-calculator",
  "name": "BMI Calculator",
  "shortDescription": "BMI Calculator Body mass index and the healthy weight range for your height",
  "description": "BMI Calculator Body mass index and the healthy weight range for your height",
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
  "operationId": "bmi-calculator",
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
    "bmi",
    "calculator",
    "bmi calculator",
    "utilities"
  ]
};

export const BMI_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'bmi-calculator',
  title: "BMI Calculator",
  shortDescription: "BMI Calculator Body mass index and the healthy weight range for your height",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/bmi-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./bmi-calculator.component').then((m) => m.BmiCalculatorComponent),
};

export const BMI_CALCULATOR_FEATURE: FeatureEntry = {
  definition: BMI_CALCULATOR_DEFINITION,
  manifest: BMI_CALCULATOR_MANIFEST,
};

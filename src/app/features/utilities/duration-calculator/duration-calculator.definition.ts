import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DURATION_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "duration-calculator",
  "name": "Duration Calculadora",
  "shortDescription": "Duration Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Duration Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "duration-calculator",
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
    "duration",
    "calculator",
    "duration calculator",
    "utilities"
  ]
};

export const DURATION_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'duration-calculator',
  title: "Duration Calculadora",
  shortDescription: "Duration Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/duration-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./duration-calculator.component').then((m) => m.DurationCalculatorComponent),
};

export const DURATION_CALCULATOR_FEATURE: FeatureEntry = {
  definition: DURATION_CALCULATOR_DEFINITION,
  manifest: DURATION_CALCULATOR_MANIFEST,
};

import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PACE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "pace-calculator",
  "name": "Ritmo de carrera Calculadora",
  "shortDescription": "Ritmo de carrera Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Ritmo de carrera Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "pace-calculator",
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
    "pace",
    "calculator",
    "running pace calculator",
    "utilities"
  ]
};

export const PACE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'pace-calculator',
  title: "Ritmo de carrera Calculadora",
  shortDescription: "Ritmo de carrera Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/pace-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./pace-calculator.component').then((m) => m.PaceCalculatorComponent),
};

export const PACE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: PACE_CALCULATOR_DEFINITION,
  manifest: PACE_CALCULATOR_MANIFEST,
};

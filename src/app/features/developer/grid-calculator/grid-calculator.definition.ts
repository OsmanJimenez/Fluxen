import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GRID_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "grid-calculator",
  "name": "8px Rejilla Calculadora",
  "shortDescription": "8px Rejilla Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "8px Rejilla Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "grid-calculator",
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
    "grid",
    "calculator",
    "8px grid calculator",
    "developer"
  ]
};

export const GRID_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'grid-calculator',
  title: "8px Rejilla Calculadora",
  shortDescription: "8px Rejilla Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/grid-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./grid-calculator.component').then((m) => m.GridCalculatorComponent),
};

export const GRID_CALCULATOR_FEATURE: FeatureEntry = {
  definition: GRID_CALCULATOR_DEFINITION,
  manifest: GRID_CALCULATOR_MANIFEST,
};

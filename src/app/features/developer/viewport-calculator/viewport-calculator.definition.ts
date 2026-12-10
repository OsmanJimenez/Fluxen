import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const VIEWPORT_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "viewport-calculator",
  "name": "Unidades de viewport Calculadora",
  "shortDescription": "Unidades de viewport Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Unidades de viewport Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "viewport-calculator",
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
    "viewport",
    "calculator",
    "viewport unit calculator",
    "developer"
  ]
};

export const VIEWPORT_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'viewport-calculator',
  title: "Unidades de viewport Calculadora",
  shortDescription: "Unidades de viewport Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/viewport-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./viewport-calculator.component').then((m) => m.ViewportCalculatorComponent),
};

export const VIEWPORT_CALCULATOR_FEATURE: FeatureEntry = {
  definition: VIEWPORT_CALCULATOR_DEFINITION,
  manifest: VIEWPORT_CALCULATOR_MANIFEST,
};

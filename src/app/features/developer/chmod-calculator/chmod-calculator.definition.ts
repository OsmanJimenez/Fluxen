import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CHMOD_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "chmod-calculator",
  "name": "Calculadora chmod",
  "shortDescription": "Calcula permisos Unix en formato octal, simbólico y umask.",
  "description": "Calcula permisos Unix en formato octal, simbólico y umask.",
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
  "operationId": "chmod-calculator",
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
    "chmod",
    "calculator",
    "chmod calculator",
    "developer"
  ]
};

export const CHMOD_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'chmod-calculator',
  title: "Calculadora chmod",
  shortDescription: "Calcula permisos Unix en formato octal, simbólico y umask.",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/chmod-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./chmod-calculator.component').then((m) => m.ChmodCalculatorComponent),
};

export const CHMOD_CALCULATOR_FEATURE: FeatureEntry = {
  definition: CHMOD_CALCULATOR_DEFINITION,
  manifest: CHMOD_CALCULATOR_MANIFEST,
};

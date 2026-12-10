import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const GOLDEN_RATIO_DEFINITION: ToolDefinition = {
  "id": "golden-ratio",
  "name": "Golden Razones Calculadora",
  "shortDescription": "Golden Razones Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Golden Razones Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "golden-ratio",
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
    "golden",
    "ratio",
    "golden ratio calculator",
    "developer"
  ]
};

export const GOLDEN_RATIO_MANIFEST: FeatureManifest = {
  id: 'golden-ratio',
  title: "Golden Razones Calculadora",
  shortDescription: "Golden Razones Calculadora: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/golden-ratio',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./golden-ratio.component').then((m) => m.GoldenRatioComponent),
};

export const GOLDEN_RATIO_FEATURE: FeatureEntry = {
  definition: GOLDEN_RATIO_DEFINITION,
  manifest: GOLDEN_RATIO_MANIFEST,
};

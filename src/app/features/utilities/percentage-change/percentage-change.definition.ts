import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PERCENTAGE_CHANGE_DEFINITION: ToolDefinition = {
  "id": "percentage-change",
  "name": "Cambio porcentual",
  "shortDescription": "Cambio porcentual: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Cambio porcentual: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "percentage-change",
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
    "percentage",
    "change",
    "percentage change",
    "utilities"
  ]
};

export const PERCENTAGE_CHANGE_MANIFEST: FeatureManifest = {
  id: 'percentage-change',
  title: "Cambio porcentual",
  shortDescription: "Cambio porcentual: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/percentage-change',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./percentage-change.component').then((m) => m.PercentageChangeComponent),
};

export const PERCENTAGE_CHANGE_FEATURE: FeatureEntry = {
  definition: PERCENTAGE_CHANGE_DEFINITION,
  manifest: PERCENTAGE_CHANGE_MANIFEST,
};

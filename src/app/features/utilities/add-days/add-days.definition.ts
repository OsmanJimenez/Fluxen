import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ADD_DAYS_DEFINITION: ToolDefinition = {
  "id": "add-days",
  "name": "Añadir / Subtract Días",
  "shortDescription": "Añadir / Subtract Días: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Añadir / Subtract Días: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "add-days",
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
    "add",
    "days",
    "add / subtract days",
    "utilities"
  ]
};

export const ADD_DAYS_MANIFEST: FeatureManifest = {
  id: 'add-days',
  title: "Añadir / Subtract Días",
  shortDescription: "Añadir / Subtract Días: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/add-days',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./add-days.component').then((m) => m.AddDaysComponent),
};

export const ADD_DAYS_FEATURE: FeatureEntry = {
  definition: ADD_DAYS_DEFINITION,
  manifest: ADD_DAYS_MANIFEST,
};

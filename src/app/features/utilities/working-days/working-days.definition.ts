import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WORKING_DAYS_DEFINITION: ToolDefinition = {
  "id": "working-days",
  "name": "Laborables Días Calculadora",
  "shortDescription": "Laborables Días Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Laborables Días Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "working-days",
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
    "working",
    "days",
    "working days calculator",
    "utilities"
  ]
};

export const WORKING_DAYS_MANIFEST: FeatureManifest = {
  id: 'working-days',
  title: "Laborables Días Calculadora",
  shortDescription: "Laborables Días Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/working-days',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./working-days.component').then((m) => m.WorkingDaysComponent),
};

export const WORKING_DAYS_FEATURE: FeatureEntry = {
  definition: WORKING_DAYS_DEFINITION,
  manifest: WORKING_DAYS_MANIFEST,
};

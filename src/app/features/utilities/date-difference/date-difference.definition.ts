import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DATE_DIFFERENCE_DEFINITION: ToolDefinition = {
  "id": "date-difference",
  "name": "Fecha Diferencia",
  "shortDescription": "Fecha Diferencia: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Fecha Diferencia: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "date-difference",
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
    "date",
    "difference",
    "date difference",
    "utilities"
  ]
};

export const DATE_DIFFERENCE_MANIFEST: FeatureManifest = {
  id: 'date-difference',
  title: "Fecha Diferencia",
  shortDescription: "Fecha Diferencia: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/date-difference',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./date-difference.component').then((m) => m.DateDifferenceComponent),
};

export const DATE_DIFFERENCE_FEATURE: FeatureEntry = {
  definition: DATE_DIFFERENCE_DEFINITION,
  manifest: DATE_DIFFERENCE_MANIFEST,
};

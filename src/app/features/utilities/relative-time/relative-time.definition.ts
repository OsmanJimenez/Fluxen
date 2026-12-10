import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RELATIVE_TIME_DEFINITION: ToolDefinition = {
  "id": "relative-time",
  "name": "Relative Tiempo",
  "shortDescription": "Relative Tiempo: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Relative Tiempo: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "relative-time",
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
    "relative",
    "time",
    "relative time",
    "utilities"
  ]
};

export const RELATIVE_TIME_MANIFEST: FeatureManifest = {
  id: 'relative-time',
  title: "Relative Tiempo",
  shortDescription: "Relative Tiempo: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/relative-time',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./relative-time.component').then((m) => m.RelativeTimeComponent),
};

export const RELATIVE_TIME_FEATURE: FeatureEntry = {
  definition: RELATIVE_TIME_DEFINITION,
  manifest: RELATIVE_TIME_MANIFEST,
};

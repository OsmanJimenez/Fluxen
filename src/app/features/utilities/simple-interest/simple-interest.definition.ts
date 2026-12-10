import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SIMPLE_INTEREST_DEFINITION: ToolDefinition = {
  "id": "simple-interest",
  "name": "Interés simple",
  "shortDescription": "Interés simple: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Interés simple: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "simple-interest",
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
    "simple",
    "interest",
    "simple interest",
    "utilities"
  ]
};

export const SIMPLE_INTEREST_MANIFEST: FeatureManifest = {
  id: 'simple-interest',
  title: "Interés simple",
  shortDescription: "Interés simple: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/simple-interest',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./simple-interest.component').then((m) => m.SimpleInterestComponent),
};

export const SIMPLE_INTEREST_FEATURE: FeatureEntry = {
  definition: SIMPLE_INTEREST_DEFINITION,
  manifest: SIMPLE_INTEREST_MANIFEST,
};

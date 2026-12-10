import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SPLIT_BILL_DEFINITION: ToolDefinition = {
  "id": "split-bill",
  "name": "Dividir cuenta Calculadora",
  "shortDescription": "Dividir cuenta Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Dividir cuenta Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "split-bill",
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
    "split",
    "bill",
    "split bill calculator",
    "utilities"
  ]
};

export const SPLIT_BILL_MANIFEST: FeatureManifest = {
  id: 'split-bill',
  title: "Dividir cuenta Calculadora",
  shortDescription: "Dividir cuenta Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/split-bill',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./split-bill.component').then((m) => m.SplitBillComponent),
};

export const SPLIT_BILL_FEATURE: FeatureEntry = {
  definition: SPLIT_BILL_DEFINITION,
  manifest: SPLIT_BILL_MANIFEST,
};

import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WEIGHT_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "weight-converter",
  "name": "Peso Conversor",
  "shortDescription": "Peso Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Peso Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "weight-converter",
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
    "weight",
    "converter",
    "weight converter",
    "utilities"
  ]
};

export const WEIGHT_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'weight-converter',
  title: "Peso Conversor",
  shortDescription: "Peso Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/weight-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./weight-converter.component').then((m) => m.WeightConverterComponent),
};

export const WEIGHT_CONVERTER_FEATURE: FeatureEntry = {
  definition: WEIGHT_CONVERTER_DEFINITION,
  manifest: WEIGHT_CONVERTER_MANIFEST,
};

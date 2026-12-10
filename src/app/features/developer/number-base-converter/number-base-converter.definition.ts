import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const NUMBER_BASE_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "number-base-converter",
  "name": "Número Base Conversor",
  "shortDescription": "Número Base Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Número Base Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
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
  "operationId": "number-base-converter",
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
    "number",
    "base",
    "converter",
    "number base converter",
    "developer"
  ]
};

export const NUMBER_BASE_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'number-base-converter',
  title: "Número Base Conversor",
  shortDescription: "Número Base Conversor: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'calculator',
  route: 'tool/number-base-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./number-base-converter.component').then((m) => m.NumberBaseConverterComponent),
};

export const NUMBER_BASE_CONVERTER_FEATURE: FeatureEntry = {
  definition: NUMBER_BASE_CONVERTER_DEFINITION,
  manifest: NUMBER_BASE_CONVERTER_MANIFEST,
};

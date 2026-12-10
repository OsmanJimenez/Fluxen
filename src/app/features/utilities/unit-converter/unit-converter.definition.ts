import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const UNIT_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "unit-converter",
  "name": "Unit Converter",
  "shortDescription": "Unit Converter 100% local en tu navegador sin subir datos a servidores.",
  "description": "Unit Converter 100% local en tu navegador sin subir datos a servidores.",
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
  "operationId": "unit-converter",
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
    "unit",
    "converter",
    "unit converter",
    "utilities"
  ]
};

export const UNIT_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'unit-converter',
  title: "Unit Converter",
  shortDescription: "Unit Converter 100% local en tu navegador sin subir datos a servidores.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/unit-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./unit-converter.component').then((m) => m.UnitConverterComponent),
};

export const UNIT_CONVERTER_FEATURE: FeatureEntry = {
  definition: UNIT_CONVERTER_DEFINITION,
  manifest: UNIT_CONVERTER_MANIFEST,
};

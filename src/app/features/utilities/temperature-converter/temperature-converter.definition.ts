import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TEMPERATURE_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "temperature-converter",
  "name": "Temperatura Conversor",
  "shortDescription": "Temperatura Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Temperatura Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "temperature-converter",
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
    "temperature",
    "converter",
    "temperature converter",
    "utilities"
  ]
};

export const TEMPERATURE_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'temperature-converter',
  title: "Temperatura Conversor",
  shortDescription: "Temperatura Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/temperature-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./temperature-converter.component').then((m) => m.TemperatureConverterComponent),
};

export const TEMPERATURE_CONVERTER_FEATURE: FeatureEntry = {
  definition: TEMPERATURE_CONVERTER_DEFINITION,
  manifest: TEMPERATURE_CONVERTER_MANIFEST,
};

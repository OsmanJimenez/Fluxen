import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TIMEZONE_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "timezone-converter",
  "name": "Tiempo Zone Conversor",
  "shortDescription": "Tiempo Zone Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Tiempo Zone Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "timezone-converter",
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
    "timezone",
    "converter",
    "time zone converter",
    "utilities"
  ]
};

export const TIMEZONE_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'timezone-converter',
  title: "Tiempo Zone Conversor",
  shortDescription: "Tiempo Zone Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/timezone-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./timezone-converter.component').then((m) => m.TimezoneConverterComponent),
};

export const TIMEZONE_CONVERTER_FEATURE: FeatureEntry = {
  definition: TIMEZONE_CONVERTER_DEFINITION,
  manifest: TIMEZONE_CONVERTER_MANIFEST,
};

import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const BYTES_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "bytes-converter",
  "name": "Bytes Conversor",
  "shortDescription": "Bytes Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Bytes Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "bytes-converter",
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
    "bytes",
    "converter",
    "bytes converter",
    "utilities"
  ]
};

export const BYTES_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'bytes-converter',
  title: "Bytes Conversor",
  shortDescription: "Bytes Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/bytes-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./bytes-converter.component').then((m) => m.BytesConverterComponent),
};

export const BYTES_CONVERTER_FEATURE: FeatureEntry = {
  definition: BYTES_CONVERTER_DEFINITION,
  manifest: BYTES_CONVERTER_MANIFEST,
};

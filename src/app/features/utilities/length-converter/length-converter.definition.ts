import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LENGTH_CONVERTER_DEFINITION: ToolDefinition = {
  "id": "length-converter",
  "name": "Longitud Conversor",
  "shortDescription": "Longitud Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Longitud Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "length-converter",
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
    "length",
    "converter",
    "length converter",
    "utilities"
  ]
};

export const LENGTH_CONVERTER_MANIFEST: FeatureManifest = {
  id: 'length-converter',
  title: "Longitud Conversor",
  shortDescription: "Longitud Conversor: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/length-converter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./length-converter.component').then((m) => m.LengthConverterComponent),
};

export const LENGTH_CONVERTER_FEATURE: FeatureEntry = {
  definition: LENGTH_CONVERTER_DEFINITION,
  manifest: LENGTH_CONVERTER_MANIFEST,
};
